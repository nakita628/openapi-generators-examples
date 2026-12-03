import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsshield20160616ListprotectionsModel = {
  ListProtectionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListProtectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSShield_20160616.ListProtections'),
  }),
} as const

export type XAmzTargetAwsshield20160616ListprotectionsModel = {
  [k in keyof typeof XAmzTargetAwsshield20160616ListprotectionsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsshield20160616ListprotectionsModel)[k]
  >
}
