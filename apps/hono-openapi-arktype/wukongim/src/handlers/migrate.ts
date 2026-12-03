import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'status?': type('string').describe('Migration status'),
                'message?': type('string').describe('Migration message'),
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
