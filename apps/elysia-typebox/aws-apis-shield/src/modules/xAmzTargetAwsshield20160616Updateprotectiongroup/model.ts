import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsshield20160616UpdateprotectiongroupModel = {
  UpdateProtectionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSShield_20160616.UpdateProtectionGroup'),
  }),
} as const

export type XAmzTargetAwsshield20160616UpdateprotectiongroupModel = {
  [k in keyof typeof XAmzTargetAwsshield20160616UpdateprotectiongroupModel]: UnwrapSchema<
    (typeof XAmzTargetAwsshield20160616UpdateprotectiongroupModel)[k]
  >
}
