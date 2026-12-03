import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CalculateGrantOfferRequestSchema,
  CalculatedGrantOfferSchema,
  CreateGrantOfferRequestSchema,
  DefaultErrorResponseEntitySchema,
  FinancingTypeSchema,
  GetDynamicOffersResponseSchema,
  GrantOfferSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(GetDynamicOffersResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountHolderId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          financingType: Schema.optionalKey(FinancingTypeSchema),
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
              schema: resolver(Schema.toStandardSchemaV1(CalculatedGrantOfferSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CalculateGrantOfferRequestSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GrantOfferSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateGrantOfferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
