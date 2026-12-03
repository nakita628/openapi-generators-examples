import { t, type UnwrapSchema } from 'elysia'

export const ActionEnableloggingModel = {
  GET_EnableLoggingQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    BucketName: t.Optional(t.String({ maxLength: 2147483647 })),
    S3KeyPrefix: t.Optional(t.String({ maxLength: 2147483647 })),
    LogDestinationType: t.Optional(t.UnionEnum(['s3', 'cloudwatch'], { default: undefined })),
    LogExports: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    Action: t.Literal('EnableLogging'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_EnableLoggingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableLoggingQuery: t.Object({
    Action: t.Literal('EnableLogging'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_EnableLoggingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnableloggingModel = {
  [k in keyof typeof ActionEnableloggingModel]: UnwrapSchema<(typeof ActionEnableloggingModel)[k]>
}
