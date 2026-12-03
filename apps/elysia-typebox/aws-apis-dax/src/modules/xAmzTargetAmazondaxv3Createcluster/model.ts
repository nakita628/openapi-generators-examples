import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondaxv3CreateclusterModel = {
  CreateClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDAXV3.CreateCluster'),
  }),
} as const

export type XAmzTargetAmazondaxv3CreateclusterModel = {
  [k in keyof typeof XAmzTargetAmazondaxv3CreateclusterModel]: UnwrapSchema<
    (typeof XAmzTargetAmazondaxv3CreateclusterModel)[k]
  >
}
