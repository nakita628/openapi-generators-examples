import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateaccountpasswordpolicyModel = {
  GET_UpdateAccountPasswordPolicyQuery: t.Object({
    MinimumPasswordLength: t.Optional(t.Integer({ minimum: 6, maximum: 128 })),
    RequireSymbols: t.Optional(t.Boolean()),
    RequireNumbers: t.Optional(t.Boolean()),
    RequireUppercaseCharacters: t.Optional(t.Boolean()),
    RequireLowercaseCharacters: t.Optional(t.Boolean()),
    AllowUsersToChangePassword: t.Optional(t.Boolean()),
    MaxPasswordAge: t.Optional(t.Integer({ minimum: 1, maximum: 1095 })),
    PasswordReusePrevention: t.Optional(t.Integer({ minimum: 1, maximum: 24 })),
    HardExpiry: t.Optional(t.Boolean()),
    Action: t.Literal('UpdateAccountPasswordPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UpdateAccountPasswordPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateAccountPasswordPolicyQuery: t.Object({
    Action: t.Literal('UpdateAccountPasswordPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UpdateAccountPasswordPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateaccountpasswordpolicyModel = {
  [k in keyof typeof ActionUpdateaccountpasswordpolicyModel]: UnwrapSchema<
    (typeof ActionUpdateaccountpasswordpolicyModel)[k]
  >
}
