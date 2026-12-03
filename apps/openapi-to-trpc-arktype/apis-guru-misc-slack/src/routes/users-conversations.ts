import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const usersConversationsRouter = t.router({
  getUsersConversations: t.procedure
    .input(
      type({
        'token?': 'string',
        'user?': 'string',
        'types?': 'string',
        'exclude_archived?': 'boolean',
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
        '+': 'delete',
      }).describe(
        'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
