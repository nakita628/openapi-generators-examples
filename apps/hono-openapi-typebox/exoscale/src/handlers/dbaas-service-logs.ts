import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DbaasServiceLogsSchema, EnumSortOrderSchema } from '../components'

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

export const dbaasServiceLogsHandler = new Hono().post(
  '/dbaas-service-logs/:service-name',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DbaasServiceLogsSchema)) },
        },
      },
    },
    description: 'Get logs of DBaaS service',
    summary: 'Get logs of DBaaS service',
    operationId: 'get-dbaas-service-logs',
  }),
  validator('param', toStandardSchemaV1(Type.Object({ 'service-name': Type.String() }))),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        limit: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 500,
            description: 'How many log entries to receive at most, up to 500 (default: 100)',
          }),
        ),
        'sort-order': Type.Optional(EnumSortOrderSchema),
        offset: Type.Optional(Type.String({ description: 'Opaque offset identifier' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
