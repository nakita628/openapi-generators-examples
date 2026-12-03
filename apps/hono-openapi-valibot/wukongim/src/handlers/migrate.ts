import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  status: v.pipe(v.string(), v.description('Migration status')),
                  message: v.pipe(v.string(), v.description('Migration message')),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
