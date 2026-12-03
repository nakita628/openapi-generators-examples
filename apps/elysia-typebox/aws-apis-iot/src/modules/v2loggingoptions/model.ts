import { t, type UnwrapSchema } from 'elysia'

export const V2loggingoptionsModel = {
  GetV2LoggingOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetV2LoggingOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetV2LoggingOptionsBody: t.Object({
    roleArn: t.Optional(
      t.String({ description: 'The ARN of the role that allows IoT to write to Cloudwatch logs.' }),
    ),
    defaultLogLevel: t.Optional(
      t.UnionEnum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'], {
        description: 'The default logging level.',
        default: undefined,
      }),
    ),
    disableAllLogs: t.Optional(
      t.Boolean({ description: 'If true all logs are disabled. The default is false.' }),
    ),
  }),
} as const

export type V2loggingoptionsModel = {
  [k in keyof typeof V2loggingoptionsModel]: UnwrapSchema<(typeof V2loggingoptionsModel)[k]>
}
