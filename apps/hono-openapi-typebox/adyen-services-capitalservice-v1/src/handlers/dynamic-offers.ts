import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CalculateGrantOfferRequestSchema,
  CalculatedGrantOfferSchema,
  CreateGrantOfferRequestSchema,
  DefaultErrorResponseEntitySchema,
  FinancingTypeSchema,
  GetDynamicOffersResponseSchema,
  GrantOfferSchema,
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

export const dynamicOffersHandler = new Hono()
  .get(
    '/dynamicOffers',
    describeRoute({
      tags: ['Dynamic offers'],
      summary: 'Get all available dynamic offers',
      description:
        'Returns a list of all [dynamic offers](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/) available for `accountHolderId` specified as a query parameter.',
      operationId: 'get-dynamicOffers',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDynamicOffersResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountHolderId: Type.String({ minLength: 1 }),
          financingType: Type.Optional(FinancingTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dynamicOffers/:id/calculate',
    describeRoute({
      tags: ['Dynamic offers'],
      summary: 'Calculate a preliminary offer for a selected financing amount',
      description:
        'Calculates a preliminary offer for the financing amount that the user selected from a [dynamic offer](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/). The preliminary offer is for informational purposes only and cannot be used to initiate a grant.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 120 requests per minute.\n\n- Test environments: 120 requests per minute.\n\n',
      operationId: 'post-dynamicOffers-id-calculate',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CalculatedGrantOfferSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ minLength: 1 }) }))),
    validator('json', toStandardSchemaV1(CalculateGrantOfferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dynamicOffers/:id/grantOffer',
    describeRoute({
      tags: ['Dynamic offers'],
      summary: 'Create a static offer for a selected financing amount',
      description:
        'Creates a static offer for the financing amount that the user selected from the [dynamic offer](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/).\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 30 requests per minute.\n\n- Test environments: 30 requests per minute.\n\n',
      operationId: 'post-dynamicOffers-id-grantOffer',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GrantOfferSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ minLength: 1 }) }))),
    validator('json', toStandardSchemaV1(CreateGrantOfferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
