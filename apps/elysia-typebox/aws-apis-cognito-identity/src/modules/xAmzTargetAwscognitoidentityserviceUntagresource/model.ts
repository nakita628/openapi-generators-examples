import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscognitoidentityserviceUntagresourceModel = {
  UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCognitoIdentityService.UntagResource'),
  }),
} as const

export type XAmzTargetAwscognitoidentityserviceUntagresourceModel = {
  [k in keyof typeof XAmzTargetAwscognitoidentityserviceUntagresourceModel]: UnwrapSchema<
    (typeof XAmzTargetAwscognitoidentityserviceUntagresourceModel)[k]
  >
}
