import { t, type UnwrapSchema } from 'elysia'

export const FederationModel = {
  GetRoleCredentialsQuery: t.Object({ role_name: t.String(), account_id: t.String() }),
  GetRoleCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-sso_bearer_token': t.String(),
  }),
} as const

export type FederationModel = {
  [k in keyof typeof FederationModel]: UnwrapSchema<(typeof FederationModel)[k]>
}
