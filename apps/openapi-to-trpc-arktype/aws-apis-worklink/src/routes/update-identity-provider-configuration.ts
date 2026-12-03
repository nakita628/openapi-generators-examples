import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UpdateIdentityProviderConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const updateIdentityProviderConfigurationRouter = t.router({
  postUpdateIdentityProviderConfiguration: t.procedure
    .input(
      type({
        FleetArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the fleet.'),
        IdentityProviderType: type("'SAML'").describe('The type of identity provider.'),
        'IdentityProviderSamlMetadata?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'),
          )
          .describe(
            'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
          ),
      }),
    )
    .output(UpdateIdentityProviderConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
