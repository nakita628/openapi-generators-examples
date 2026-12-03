import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociationSessionSchema } from '../components'

const t = initTRPC.create()

export const associationsessionsRouter = t.router({
  getAssociationsessionsStart: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        productCode: type("'AFC' | 'AFG' | 'AFMC' | 'AFS' | 'AFV'").array(),
        websiteUrl: 'string',
        'callbackUrl?': 'string',
        'userLocale?': 'string',
        'websiteLocale?': 'string',
      }),
    )
    .output(AssociationSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsessionsVerify: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        token: 'string',
      }),
    )
    .output(AssociationSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
