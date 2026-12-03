import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetKinesis20131202DisableenhancedmonitoringModel = {
  DisableEnhancedMonitoringHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Kinesis_20131202.DisableEnhancedMonitoring'),
  }),
} as const

export type XAmzTargetKinesis20131202DisableenhancedmonitoringModel = {
  [k in keyof typeof XAmzTargetKinesis20131202DisableenhancedmonitoringModel]: UnwrapSchema<
    (typeof XAmzTargetKinesis20131202DisableenhancedmonitoringModel)[k]
  >
}
