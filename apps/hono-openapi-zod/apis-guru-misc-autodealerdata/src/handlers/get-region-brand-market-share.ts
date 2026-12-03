import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

export const getRegionBrandMarketShareHandler = new Hono().get(
  '/getRegionBrandMarketShare',
  describeRoute({
    description:
      'Market share of a given brand in a given region by number of vehicles sold over the last 45 days.',
    operationId: 'getRegionBrandMarketShare_getRegionBrandMarketShare_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Market share of a brand in region',
    tags: ['Sales Data', 'Analyst Plan Or Greater'],
  }),
  validator(
    'query',
    z.object({
      jwt: z.string(),
      brandName: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
