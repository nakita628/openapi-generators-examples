import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStarlingdoveserviceDeleteresourceconfigModel = {
  DeleteResourceConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StarlingDoveService.DeleteResourceConfig'),
  }),
} as const

export type XAmzTargetStarlingdoveserviceDeleteresourceconfigModel = {
  [k in keyof typeof XAmzTargetStarlingdoveserviceDeleteresourceconfigModel]: UnwrapSchema<
    (typeof XAmzTargetStarlingdoveserviceDeleteresourceconfigModel)[k]
  >
}
