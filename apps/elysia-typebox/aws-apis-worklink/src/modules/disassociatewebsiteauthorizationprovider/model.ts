import { t, type UnwrapSchema } from 'elysia'

export const DisassociatewebsiteauthorizationproviderModel = {
  DisassociateWebsiteAuthorizationProviderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateWebsiteAuthorizationProviderBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    AuthorizationProviderId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'A unique identifier for the authorization provider.',
    }),
  }),
} as const

export type DisassociatewebsiteauthorizationproviderModel = {
  [k in keyof typeof DisassociatewebsiteauthorizationproviderModel]: UnwrapSchema<
    (typeof DisassociatewebsiteauthorizationproviderModel)[k]
  >
}
