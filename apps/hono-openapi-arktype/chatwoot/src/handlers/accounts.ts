import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ConversationMessagesSchema } from '../components'

export const accountsHandler = new Hono().get(
  '/accounts/:account_id/conversations/:conversation_id/messages',
  describeRoute({
    tags: ['Conversation'],
    summary: 'Get messages from a conversation',
    description: 'Returns all messages from a specific conversation',
    operationId: 'getConversationMessages',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ConversationMessagesSchema) } },
      },
    },
  }),
  validator(
    'param',
    type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
