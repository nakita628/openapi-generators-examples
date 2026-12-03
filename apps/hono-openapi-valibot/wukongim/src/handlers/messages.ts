import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { MessageResponseSchema, MessagesSearchRequestSchema } from '../components'

export const messagesHandler = new Hono().post(
  '/messages',
  describeRoute({
    summary: 'Search Messages',
    description: 'Search for multiple messages',
    tags: ['Message'],
    responses: {
      '200': {
        description: 'Messages found',
        content: { 'application/json': { schema: resolver(v.array(MessageResponseSchema)) } },
      },
    },
  }),
  validator('json', MessagesSearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
