import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AftermarketListingActionSchema,
  AftermarketListingExpiryCreateSchema,
  ErrorSchema,
  ErrorLimitSchema,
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

export const v1Handler = new Hono()
  .delete(
    '/v1/aftermarket/listings',
    describeRoute({
      operationId: 'deleteListings',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(AftermarketListingActionSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: '\tRequired parameters must be specified in correct format',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Remove listings from GoDaddy Auction',
      tags: ['v1'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ domains: Type.Array(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/aftermarket/listings/expiry',
    describeRoute({
      operationId: 'addExpiryListings',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'text/javascript': {
              schema: resolver(toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(AftermarketListingActionSchema)) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Required parameters must be specified in correct format<br>Too many Listings provided<br>Invalid Losing Registrar Id',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Add expiry listings into GoDaddy Auction',
      tags: ['v1'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(AftermarketListingExpiryCreateSchema))),
    (c) => { throw new Error('Not implemented') },
  )
