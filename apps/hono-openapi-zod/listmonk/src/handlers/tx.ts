import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TransactionalMessageSchema } from '../components'

export const txHandler = new Hono().post(
  '/tx',
  describeRoute({
    tags: ['Transactional'],
    description: 'send message to a subscriber',
    operationId: 'transactWithSubscriber',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(z.object({ data: z.boolean().exactOptional() })) },
        },
      },
    },
  }),
  validator('json', TransactionalMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
