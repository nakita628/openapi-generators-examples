import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const domainRouter = t.router({
  getDomainDomainname: t.procedure
    .input(type({ domainname: 'string' }))
    .output(
      type({
        '@id?': type('string').describe("The URL of the domain's JSON representation."),
        'logo?': type('string').describe(
          'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
        ),
        'members?': type('unknown[]').describe('The tenants included in a domain.'),
        'name?': type('string').describe('The displayed domain name.'),
        'profile?': type('string').describe("The URL of the domain's webpage."),
        'sub?': type('string').describe(
          'The fully qualified DNS name of the domain (e.g. phantauth.net).',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
