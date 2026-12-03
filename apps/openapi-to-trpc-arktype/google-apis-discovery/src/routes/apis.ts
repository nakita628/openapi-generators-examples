import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DirectoryListSchema, RestDescriptionSchema } from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApis: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'name?': 'string',
        'preferred?': 'boolean',
      }),
    )
    .output(DirectoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiVersionRest: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        api: 'string',
        version: 'string',
      }),
    )
    .output(RestDescriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
