import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomAppSchema } from '../components'

const t = initTRPC.create()

export const playcustomappRouter = t.router({
  postPlaycustomappV1AccountsAccountCustomApps: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        account: 'string',
      }),
    )
    .output(CustomAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
