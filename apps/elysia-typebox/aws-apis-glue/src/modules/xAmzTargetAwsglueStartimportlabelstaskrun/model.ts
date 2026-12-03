import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueStartimportlabelstaskrunModel = {
  StartImportLabelsTaskRunHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.StartImportLabelsTaskRun'),
  }),
} as const

export type XAmzTargetAwsglueStartimportlabelstaskrunModel = {
  [k in keyof typeof XAmzTargetAwsglueStartimportlabelstaskrunModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueStartimportlabelstaskrunModel)[k]
  >
}
