import { t, type UnwrapSchema } from 'elysia'

export const ActionStartexporttaskModel = {
  GET_StartExportTaskQuery: t.Object({
    ExportTaskIdentifier: t.String(),
    SourceArn: t.String(),
    S3BucketName: t.String(),
    IamRoleArn: t.String(),
    KmsKeyId: t.String(),
    S3Prefix: t.Optional(t.String()),
    ExportOnly: t.Optional(t.Array(t.String())),
    Action: t.Literal('StartExportTask'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_StartExportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartExportTaskQuery: t.Object({
    Action: t.Literal('StartExportTask'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_StartExportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartexporttaskModel = {
  [k in keyof typeof ActionStartexporttaskModel]: UnwrapSchema<
    (typeof ActionStartexporttaskModel)[k]
  >
}
