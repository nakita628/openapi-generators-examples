import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetPublisherProfilesByAccountIdResponseSchema } from '../components'

const t = initTRPC.create()

export const publisherRouter = t.router({
  getPublisherAccountIdProfiles: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'number.integer',
      }),
    )
    .output(GetPublisherProfilesByAccountIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
