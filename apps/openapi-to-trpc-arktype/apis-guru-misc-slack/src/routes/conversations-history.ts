import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsMessageSchema } from '../components'

const t = initTRPC.create()

export const conversationsHistoryRouter = t.router({
  getConversationsHistory: t.procedure
    .input(
      type({
        'token?': 'string',
        'channel?': 'string',
        'latest?': 'number',
        'oldest?': 'number',
        'inclusive?': 'boolean',
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        channel_actions_count: 'number.integer',
        channel_actions_ts: 'unknown',
        has_more: 'boolean',
        messages: type(type(ObjsMessageSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ok: DefsOkTrueSchema,
        pin_count: 'number.integer',
        '+': 'reject',
      }).describe('Schema for successful response from conversations.history method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
