import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsListRouter = t.router({
  getConversationsList: t.procedure
    .input(
      type({
        'token?': 'string',
        'exclude_archived?': 'boolean',
        'types?': 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        channels: type(ObjsConversationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ok: DefsOkTrueSchema,
        'response_metadata?': type({ next_cursor: 'string', '+': 'reject' }),
        '+': 'reject',
      }).describe('Schema for successful response from conversations.list method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
