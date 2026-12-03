import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
