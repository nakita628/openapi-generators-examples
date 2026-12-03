import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const usageReportHandler = new Hono().get(
  '/usage-report',
  describeRoute({
    tags: ['organization'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  usage: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          from: Type.Optional(
                            Type.String({ description: 'Period Start Date', readOnly: true }),
                          ),
                          to: Type.Optional(
                            Type.String({ description: 'Period End Date', readOnly: true }),
                          ),
                          product: Type.Optional(
                            Type.String({ description: 'Product', readOnly: true }),
                          ),
                          variable: Type.Optional(
                            Type.String({ description: 'Variable', readOnly: true }),
                          ),
                          description: Type.Optional(
                            Type.String({ description: 'Description', readOnly: true }),
                          ),
                          quantity: Type.Optional(
                            Type.String({ description: 'Quantity', readOnly: true }),
                          ),
                          unit: Type.Optional(Type.String({ description: 'Unit', readOnly: true })),
                        },
                        { description: 'Usage' },
                      ),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    description: 'Returns aggregated usage reports for an organization',
    summary: 'Retrieve organization usage reports',
    operationId: 'get-usage-report',
  }),
  validator('query', toStandardSchemaV1(Type.Object({ period: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
