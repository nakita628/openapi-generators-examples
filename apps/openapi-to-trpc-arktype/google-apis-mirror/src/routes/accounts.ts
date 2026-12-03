import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AuthTokenSchema, UserDataSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  postAccountsUserTokenAccountTypeAccountName: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        userToken: 'string',
        accountType: 'string',
        accountName: 'string',
        'authTokens?': type(AuthTokenSchema).array(),
        'features?': 'string[]',
        'password?': 'string',
        'userData?': type(UserDataSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
