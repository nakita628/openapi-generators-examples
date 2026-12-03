import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .output(
      type({
        'operations?': type(
          type({ 'limit?': 'number', 'name?': 'string', 'overage?': 'number', 'usage?': 'number' }),
        ).array(),
        'user?': type({
          'avatar?': 'string',
          'email?': 'string',
          'fullName?': 'string',
          'id?': 'string',
          'isPublic?': 'boolean',
          'username?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
