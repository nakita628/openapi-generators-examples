import { t, type UnwrapSchema } from 'elysia'

export const UpdateidentityproviderconfigurationModel = {
  UpdateIdentityProviderConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIdentityProviderConfigurationBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    IdentityProviderType: t.Literal('SAML', { description: 'The type of identity provider.' }),
    IdentityProviderSamlMetadata: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 204800,
        description:
          'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
      }),
    ),
  }),
} as const

export type UpdateidentityproviderconfigurationModel = {
  [k in keyof typeof UpdateidentityproviderconfigurationModel]: UnwrapSchema<
    (typeof UpdateidentityproviderconfigurationModel)[k]
  >
}
