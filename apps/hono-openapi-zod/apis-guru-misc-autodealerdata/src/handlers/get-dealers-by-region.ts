import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      jwt: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
