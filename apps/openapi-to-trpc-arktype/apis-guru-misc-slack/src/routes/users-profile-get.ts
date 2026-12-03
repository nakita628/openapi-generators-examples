import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

const t = initTRPC.create()

export const usersProfileGetRouter = t.router({
  getUsersProfileGet: t.procedure
    .input(type({ token: 'string', 'include_labels?': 'boolean', 'user?': 'string' }))
    .output(
      type({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema, '+': 'reject' }).describe(
        'Schema for successful response from users.profile.get method',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
