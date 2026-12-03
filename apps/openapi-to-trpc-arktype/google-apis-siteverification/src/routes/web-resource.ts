import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SiteVerificationWebResourceListResponseSchema,
  SiteVerificationWebResourceResourceSchema,
} from '../components'

const t = initTRPC.create()

export const webResourceRouter = t.router({
  getWebResource: t.procedure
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
    .output(SiteVerificationWebResourceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebResource: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        verificationMethod: 'string',
        'id?': type('string').describe(
          'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
        ),
        'owners?': type('string[]').describe('The email addresses of all verified owners.'),
        'site?': type({
          'identifier?': type('string').describe(
            'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
          ),
          'type?': type('string').describe(
            'The site type. Can be SITE or INET_DOMAIN (domain name).',
          ),
        }).describe('The address and type of a site that is verified or will be verified.'),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebResourceId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        id: 'string',
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebResourceId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        id: 'string',
        'owners?': type('string[]').describe('The email addresses of all verified owners.'),
        'site?': type({
          'identifier?': type('string').describe(
            'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
          ),
          'type?': type('string').describe(
            'The site type. Can be SITE or INET_DOMAIN (domain name).',
          ),
        }).describe('The address and type of a site that is verified or will be verified.'),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebResourceId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebResourceId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        id: 'string',
        'owners?': type('string[]').describe('The email addresses of all verified owners.'),
        'site?': type({
          'identifier?': type('string').describe(
            'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
          ),
          'type?': type('string').describe(
            'The site type. Can be SITE or INET_DOMAIN (domain name).',
          ),
        }).describe('The address and type of a site that is verified or will be verified.'),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
