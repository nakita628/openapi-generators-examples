import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociateWebsiteAuthorizationProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const associateWebsiteAuthorizationProviderRouter = t.router({
  postAssociateWebsiteAuthorizationProvider: t.procedure
    .input(
      type({
        FleetArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the fleet.'),
        AuthorizationProviderType: type("'SAML'").describe('The authorization provider type.'),
        'DomainName?': type('string')
          .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
          .describe(
            'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
          ),
      }),
    )
    .output(AssociateWebsiteAuthorizationProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
