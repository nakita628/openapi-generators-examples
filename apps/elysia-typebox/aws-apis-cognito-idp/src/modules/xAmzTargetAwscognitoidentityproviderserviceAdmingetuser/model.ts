import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscognitoidentityproviderserviceAdmingetuserModel = {
  AdminGetUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCognitoIdentityProviderService.AdminGetUser'),
  }),
} as const

export type XAmzTargetAwscognitoidentityproviderserviceAdmingetuserModel = {
  [k in keyof typeof XAmzTargetAwscognitoidentityproviderserviceAdmingetuserModel]: UnwrapSchema<
    (typeof XAmzTargetAwscognitoidentityproviderserviceAdmingetuserModel)[k]
  >
}
