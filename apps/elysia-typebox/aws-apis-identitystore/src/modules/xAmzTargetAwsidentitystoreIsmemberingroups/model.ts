import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsidentitystoreIsmemberingroupsModel = {
  IsMemberInGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSIdentityStore.IsMemberInGroups'),
  }),
} as const

export type XAmzTargetAwsidentitystoreIsmemberingroupsModel = {
  [k in keyof typeof XAmzTargetAwsidentitystoreIsmemberingroupsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsidentitystoreIsmemberingroupsModel)[k]
  >
}
