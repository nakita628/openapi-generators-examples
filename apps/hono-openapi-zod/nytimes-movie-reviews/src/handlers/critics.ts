import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CriticSchema } from '../components'

export const criticsHandler = new Hono().get(
  '/critics/:resource-type.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                copyright: z.string().exactOptional(),
                num_results: z.int().exactOptional(),
                results: z.array(CriticSchema).exactOptional(),
                status: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'An array of Movie Critics',
      },
    },
  }),
  validator('param', z.object({ 'resource-type': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
