import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MerchantStatusResponseSchema, PinterestLibErrorSchema } from '../components'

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

export const merchantHandler = new Hono().get(
  '/merchant/:merchant_id/status',
  describeRoute({
    operationId: 'merchant_status/get',
    summary: 'Get merchant status',
    description: 'Get the approval status of a merchant, including any pending reasons.',
    responses: {
      '200': {
        description: 'The request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MerchantStatusResponseSchema)),
          },
        },
      },
      '400': {
        description: 'The request could not be understood by the server due to unexpected data.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
        },
      },
      '401': {
        description: 'Authentication is required and has either failed or not been provided.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
        },
      },
      '403': {
        description:
          'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
        },
      },
      '404': {
        description: 'The requested resource could not be found on this server.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
        },
      },
      '429': {
        description:
          'The user has sent too many requests in a given amount of time and is being rate limited.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected error response.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
        },
      },
    },
    security: [{ pinterest_oauth2: ['catalogs:read'] }],
    tags: ['merchant_status'],
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ merchant_id: Type.String({ pattern: '^\\d+$' }) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
