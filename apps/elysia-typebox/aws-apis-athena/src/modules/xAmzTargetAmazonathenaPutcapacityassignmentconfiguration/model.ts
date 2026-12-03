import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonathenaPutcapacityassignmentconfigurationModel = {
  PutCapacityAssignmentConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonAthena.PutCapacityAssignmentConfiguration'),
  }),
} as const

export type XAmzTargetAmazonathenaPutcapacityassignmentconfigurationModel = {
  [k in keyof typeof XAmzTargetAmazonathenaPutcapacityassignmentconfigurationModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonathenaPutcapacityassignmentconfigurationModel)[k]
  >
}
