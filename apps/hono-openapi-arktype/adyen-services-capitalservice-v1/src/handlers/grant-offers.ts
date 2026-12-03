import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DefaultErrorResponseEntitySchema,
  GrantOfferSchema,
  GrantOffersSchema,
} from '../components'

export const grantOffersHandler = new Hono()
  .get(
    '/grantOffers',
    describeRoute({
      tags: ['Grant offers'],
      summary: 'Get all available static offers',
      description:
        'Returns a list of all [static offers](https://docs.adyen.com/capital/get-grant-offers/static-offers) available for `accountHolderId` specified as a query parameter. This also includes static offers created for financing amounts that the user selected from [dynamic offers](https://docs.adyen.com/capital/get-grant-offers/dynamic-offers/).',
      operationId: 'get-grantOffers',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: { 'application/json': { schema: resolver(GrantOffersSchema) } },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        accountHolderId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grantOffers/:id',
    describeRoute({
      tags: ['Grant offers'],
      summary: 'Get the details of a static offer',
      description: 'Returns the details of the specified static offer.',
      operationId: 'get-grantOffers-id',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: { 'application/json': { schema: resolver(GrantOfferSchema) } },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
