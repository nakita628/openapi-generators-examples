import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SiteVerificationWebResourceGettokenResponseSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  postToken: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'site?': type({
          'identifier?': type('string').describe(
            'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
          ),
          'type?': type('string').describe(
            'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
          ),
        }).describe('The site for which a verification token will be generated.'),
        'verificationMethod?': type('string').describe(
          "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
        ),
      }),
    )
    .output(SiteVerificationWebResourceGettokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
