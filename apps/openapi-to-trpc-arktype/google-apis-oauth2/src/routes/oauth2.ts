import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TokeninfoSchema, UserinfoSchema } from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2V2Tokeninfo: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'access_token?': 'string',
        'id_token?': 'string',
      }),
    )
    .output(TokeninfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2V2Userinfo: t.procedure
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
