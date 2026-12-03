import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      jwt: v.string(),
      regionName: v.optional(v.string(), 'REGION_STATE_CA'),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
