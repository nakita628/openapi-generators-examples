import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscognitoidentityproviderserviceGetuserattributeverificationcodeModel = {
  GetUserAttributeVerificationCodeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode'),
  }),
} as const

export type XAmzTargetAwscognitoidentityproviderserviceGetuserattributeverificationcodeModel = {
  [
    k in keyof typeof XAmzTargetAwscognitoidentityproviderserviceGetuserattributeverificationcodeModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwscognitoidentityproviderserviceGetuserattributeverificationcodeModel)[k]
  >
}
