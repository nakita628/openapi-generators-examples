import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplicationSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(
      type({
        'invitationKey?': 'string',
        'addonBetaInvitationKey?': 'string',
        'email?': 'string',
        'pass?': 'string',
        'url_next?': 'string',
        'terms?': 'string',
        'address?': 'string',
        'city?': 'string',
        'country?': 'string',
        'lang?': 'string',
        'name?': 'string',
        password: 'string',
        'phone?': 'string',
        'zipcode?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(type({ id: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdApplications: t.procedure
    .input(type({ id: 'string' }))
    .output(type(ApplicationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGitInfo: t.procedure.input(type({ userId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
