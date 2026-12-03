import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVerifiedAccessTrustProviderRouter = t.router({
  getActionCreateVerifiedAccessTrustProvider: t.procedure
    .input(
      type({
        TrustProviderType: "'user' | 'device'",
        'UserTrustProviderType?': "'iam-identity-center' | 'oidc'",
        'DeviceTrustProviderType?': "'jamf' | 'crowdstrike'",
        'OidcOptions?': type({
          'Issuer?': type(StringSchema).and(type('unknown').describe('The OIDC issuer.')),
          'AuthorizationEndpoint?': type(StringSchema).and(
            type('unknown').describe('The OIDC authorization endpoint.'),
          ),
          'TokenEndpoint?': type(StringSchema).and(
            type('unknown').describe('The OIDC token endpoint.'),
          ),
          'UserInfoEndpoint?': type(StringSchema).and(
            type('unknown').describe('The OIDC user info endpoint.'),
          ),
          'ClientId?': type(StringSchema).and(type('unknown').describe('The client identifier.')),
          'ClientSecret?': type(StringSchema).and(type('unknown').describe('The client secret.')),
          'Scope?': type(StringSchema).and(
            type('unknown').describe(
              "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.",
            ),
          ),
        }).describe('Options for an OIDC-based, user-identity type trust provider.'),
        'DeviceOptions?': type({
          'TenantId?': type(StringSchema).and(
            type('unknown').describe(
              'The ID of the tenant application with the device-identity provider.',
            ),
          ),
        }).describe('Options for a device-identity type trust provider.'),
        PolicyReferenceName: 'string',
        'Description?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'CreateVerifiedAccessTrustProvider'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVerifiedAccessTrustProvider: t.procedure
    .input(type({ Action: "'CreateVerifiedAccessTrustProvider'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
