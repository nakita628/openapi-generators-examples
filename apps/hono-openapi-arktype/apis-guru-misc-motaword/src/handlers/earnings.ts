import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { EarningsSchema, ErrorSchema } from '../components'

export const earningsHandler = new Hono().get(
  '/earnings',
  describeRoute({
    description:
      'View your vendor earnings from your translation activites. Includes real-time earnings from ongoing projects, and fixed earnings from completed projects, as well as total earnings and string edits.',
    operationId: 'getEarnings',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(EarningsSchema) } },
        description: 'Earnings for vendors',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'UserNotFound',
      },
    },
    summary: 'View your vendor earnings',
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
