import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorConflictSchema,
  ErrorServiceUnavailableSchema,
  MarketplaceLicenseRenewalResponseSchema,
  RenewMarketplaceLicenseRequestSchema,
} from '../components'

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

export const pluginsMarketplaceHandler = new Hono().post(
  '/plugins-marketplace/licenses/renew',
  describeRoute({
    operationId: 'renewMarketplaceLicense',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MarketplaceLicenseRenewalResponseSchema)),
          },
        },
        description: 'OK',
      },
      '404': { description: 'Marketplace license token not found.' },
      '409': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
        },
        description: 'Invalid arguments: wrong or missing parameters',
      },
      '503': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
          },
        },
        description: 'Service is currently unavailable',
      },
    },
    security: [],
    summary: 'Renew a marketplace license token.',
    tags: ['plugins-marketplace'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
  validator('json', toStandardSchemaV1(RenewMarketplaceLicenseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
