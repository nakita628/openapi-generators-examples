import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondaxv3DeletesubnetgroupModel = {
  DeleteSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDAXV3.DeleteSubnetGroup'),
  }),
} as const

export type XAmzTargetAmazondaxv3DeletesubnetgroupModel = {
  [k in keyof typeof XAmzTargetAmazondaxv3DeletesubnetgroupModel]: UnwrapSchema<
    (typeof XAmzTargetAmazondaxv3DeletesubnetgroupModel)[k]
  >
}
