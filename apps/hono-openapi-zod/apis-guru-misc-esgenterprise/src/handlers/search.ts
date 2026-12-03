import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                company_name: z.string().exactOptional(),
                environment_score: z.number().exactOptional(),
                governance_score: z.number().exactOptional(),
                last_processing_date: z.iso.date().exactOptional(),
                social_score: z.number().exactOptional(),
                total: z.number().exactOptional(),
              }),
            ),
          },
        },
        description: 'An array of ESG Ratings',
        headers: { 'x-next': { description: 'ESG ratings', schema: { type: 'string' } } },
      },
    },
    security: [{ api_key: [] }],
    summary: 'List all company ESG Ratings',
    tags: ['rating'],
  }),
  validator('query', z.object({ q: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
