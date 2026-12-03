import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DealershipDataRespSchema, HTTPValidationErrorSchema } from '../components'

export const getDealersHandler = new Hono().get(
  '/getDealers',
  describeRoute({
    description:
      'Premium. Dealership information in a given zip code using the first 4 digits. Returns name, address, state, zipCode, and IDs.\nFor example a call with the zip code 92701 would return dealers with zip codes in the range [92700, 92709]',
    operationId: 'getDealers_getDealers_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DealershipDataRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Premium. Dealers in a zip code.',
    tags: ['Dealership Data', 'Premium', 'Developer Plan Or Greater'],
  }),
  validator(
    'query',
    type({
      jwt: 'string',
      zipCode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
