import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserinfoSchema } from '../components'

const t = initTRPC.create()

export const userinfoRouter = t.router({
  getUserinfoV2Me: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    )
    .output(UserinfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
