import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetKinesisanalytics20180523DeleteapplicationreferencedatasourceModel = {
  DeleteApplicationReferenceDataSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource'),
  }),
} as const

export type XAmzTargetKinesisanalytics20180523DeleteapplicationreferencedatasourceModel = {
  [
    k in keyof typeof XAmzTargetKinesisanalytics20180523DeleteapplicationreferencedatasourceModel
  ]: UnwrapSchema<
    (typeof XAmzTargetKinesisanalytics20180523DeleteapplicationreferencedatasourceModel)[k]
  >
}
