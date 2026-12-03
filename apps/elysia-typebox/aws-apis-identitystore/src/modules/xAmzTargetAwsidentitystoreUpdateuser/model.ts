import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsidentitystoreUpdateuserModel = {
  UpdateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSIdentityStore.UpdateUser'),
  }),
} as const

export type XAmzTargetAwsidentitystoreUpdateuserModel = {
  [k in keyof typeof XAmzTargetAwsidentitystoreUpdateuserModel]: UnwrapSchema<
    (typeof XAmzTargetAwsidentitystoreUpdateuserModel)[k]
  >
}
