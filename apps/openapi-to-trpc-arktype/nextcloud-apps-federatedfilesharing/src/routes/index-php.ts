import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  postIndexPhpAppsFederatedfilesharingCreateFederatedShare: t.procedure
    .input(
      type({
        shareWith: type('string').describe('Username to share with'),
        token: type('string').describe('Token of the share'),
        'password?': type('string').describe('Password of the share'),
      }),
    )
    .output(type({ remoteUrl: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
