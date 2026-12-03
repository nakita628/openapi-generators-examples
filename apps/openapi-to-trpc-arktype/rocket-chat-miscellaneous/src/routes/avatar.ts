import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const avatarRouter = t.router({
  getAvatarContactContactId: t.procedure
    .input(
      type({
        contactId: 'string',
        'rc_uid?': 'string',
        'rc_token?': 'string',
        'format?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
