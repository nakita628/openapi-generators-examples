import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const migrateHandler = new Hono().get(
  '/migrate/result',
  describeRoute({
    summary: 'Get Migration Result',
    description: 'Get the result of database migration operations',
    tags: ['System'],
    responses: {
      '200': {
        description: 'Migration result',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                status: z.string().meta({ description: 'Migration status' }).exactOptional(),
                message: z.string().meta({ description: 'Migration message' }).exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
