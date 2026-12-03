import { t, type UnwrapSchema } from 'elysia'

export const AssociatewebsiteauthorizationproviderModel = {
  AssociateWebsiteAuthorizationProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateWebsiteAuthorizationProviderBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    AuthorizationProviderType: t.Literal('SAML', {
      description: 'The authorization provider type.',
    }),
    DomainName: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\\.)+[a-zA-Z0-9]+$',
        minLength: 1,
        maxLength: 253,
        description:
          'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
      }),
    ),
  }),
} as const

export type AssociatewebsiteauthorizationproviderModel = {
  [k in keyof typeof AssociatewebsiteauthorizationproviderModel]: UnwrapSchema<
    (typeof AssociatewebsiteauthorizationproviderModel)[k]
  >
}
