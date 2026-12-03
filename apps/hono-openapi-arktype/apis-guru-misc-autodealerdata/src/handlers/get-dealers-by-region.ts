import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DealershipDataPaginatedRespSchema, HTTPValidationErrorSchema } from '../components'

export const getDealersByRegionHandler = new Hono().get(
  '/getDealersByRegion',
  describeRoute({
    description:
      'Premium. Dealership information in a given region. Returns name, address, state, zipCode, and IDs. Results are paginated with up to 30 results per page.',
    operationId: 'getDealers_getDealersByRegion_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DealershipDataPaginatedRespSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Premium. Dealers in a region.',
    tags: ['Dealership Data', 'Premium', 'Developer Plan Or Greater'],
  }),
  validator(
    'query',
    type({
      jwt: 'string',
      'regionName?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
