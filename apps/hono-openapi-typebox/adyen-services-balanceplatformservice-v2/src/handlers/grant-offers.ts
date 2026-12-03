import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GrantOfferSchema, GrantOffersSchema, RestServiceErrorSchema } from '../components'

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

export const grantOffersHandler = new Hono()
  .get(
    '/grantOffers',
    describeRoute({
      tags: ['Grant offers'],
      summary: 'Get all available grant offers',
      description:
        'Returns a list of all [grant offers](https://docs.adyen.com/platforms/capital#grant-offers) available for `accountHolderId` specified as a query parameter.',
      operationId: 'get-grantOffers',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GrantOffersSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      deprecated: true,
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ accountHolderId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grantOffers/:grantOfferId',
    describeRoute({
      tags: ['Grant offers'],
      summary: 'Get a grant offer',
      description: 'Returns the details of a single grant offer.',
      operationId: 'get-grantOffers-grantOfferId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GrantOfferSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      deprecated: true,
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ grantOfferId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
