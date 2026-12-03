import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

const t = initTRPC.create()

export const usersProfileSetRouter = t.router({
  postUsersProfileSet: t.procedure
    .output(
      type({
        'email_pending?': 'string.email',
        ok: DefsOkTrueSchema,
        profile: ObjsUserProfileSchema,
        username: 'string',
        '+': 'reject',
      }).describe('Schema for successful response from users.profile.set method'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
