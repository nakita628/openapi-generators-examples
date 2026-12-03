import { t, type UnwrapSchema } from 'elysia'

export const DescribeidentityproviderconfigurationModel = {
  DescribeIdentityProviderConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeIdentityProviderConfigurationBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
  }),
} as const

export type DescribeidentityproviderconfigurationModel = {
  [k in keyof typeof DescribeidentityproviderconfigurationModel]: UnwrapSchema<
    (typeof DescribeidentityproviderconfigurationModel)[k]
  >
}
