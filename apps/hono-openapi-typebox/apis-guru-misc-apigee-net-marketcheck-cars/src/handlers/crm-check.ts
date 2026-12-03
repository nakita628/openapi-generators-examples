import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CRMResponseSchema, ErrorSchema } from '../components'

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

export const crmCheckHandler = new Hono().get(
  '/crm_check/car/:vin',
  describeRoute({
    description: 'Check whether particular vin has had a listing after stipulated date or not',
    operationId: 'crmCheck',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CRMResponseSchema)) },
        },
        description: 'CRM check for given vin',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Error',
      },
    },
    summary: 'CRM check of a particular vin',
    tags: ['CRM Cleanse API'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ vin: Type.String({ minLength: 10 }) }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        api_key: Type.Optional(Type.String()),
        sale_date: Type.String({ minLength: 8 }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
