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

export const dbaasServiceMetricsHandler = new Hono().post(
  '/dbaas-service-metrics/:service-name',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ metrics: Type.Optional(Type.Object({})) })),
            ),
          },
        },
      },
    },
    description: 'Get metrics of DBaaS service',
    summary: 'Get metrics of DBaaS service',
    operationId: 'get-dbaas-service-metrics',
  }),
  validator('param', toStandardSchemaV1(Type.Object({ 'service-name': Type.String() }))),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        period: Type.Optional(
          Type.Union(
            [
              Type.Literal('hour'),
              Type.Literal('week'),
              Type.Literal('year'),
              Type.Literal('month'),
              Type.Literal('day'),
            ],
            { description: 'Metrics time period (default: hour)' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
