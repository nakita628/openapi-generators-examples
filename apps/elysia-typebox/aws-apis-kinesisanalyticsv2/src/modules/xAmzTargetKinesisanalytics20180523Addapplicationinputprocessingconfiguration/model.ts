import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetKinesisanalytics20180523AddapplicationinputprocessingconfigurationModel = {
  AddApplicationInputProcessingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal(
      'KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration',
    ),
  }),
} as const

export type XAmzTargetKinesisanalytics20180523AddapplicationinputprocessingconfigurationModel = {
  [
    k in keyof typeof XAmzTargetKinesisanalytics20180523AddapplicationinputprocessingconfigurationModel
  ]: UnwrapSchema<
    (typeof XAmzTargetKinesisanalytics20180523AddapplicationinputprocessingconfigurationModel)[k]
  >
}
