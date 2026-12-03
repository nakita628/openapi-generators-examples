import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondaxv3UpdatesubnetgroupModel = {
  UpdateSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDAXV3.UpdateSubnetGroup'),
  }),
} as const

export type XAmzTargetAmazondaxv3UpdatesubnetgroupModel = {
  [k in keyof typeof XAmzTargetAmazondaxv3UpdatesubnetgroupModel]: UnwrapSchema<
    (typeof XAmzTargetAmazondaxv3UpdatesubnetgroupModel)[k]
  >
}
