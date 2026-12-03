import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiErrorSchema, WhoIsResponseSchema } from '../components'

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

export const whoisHandler = new Hono().get(
  '/whois/:id4n',
  describeRoute({
    operationId: 'resolveWhoIsEntry',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(WhoIsResponseSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(WhoIsResponseSchema)) },
        },
        description: 'OK',
      },
      '202': { description: 'Accepted' },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Forbidden',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Not Found',
      },
      '405': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Method not allowed',
      },
      '406': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Not Acceptable',
      },
      '415': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Internal Server Error',
      },
    },
    summary: 'Resolve owner of id4n',
    tags: ['Public Services', 'WhoIs'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
