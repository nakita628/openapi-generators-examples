import { t, type UnwrapSchema } from 'elysia'
import { AwsArnSchema, LogLevelSchema } from '../../components/schemas'

export const LoggingoptionsModel = {
  GetLoggingOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetLoggingOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetLoggingOptionsBody: t.Object({
    loggingOptionsPayload: t.Object(
      {
        roleArn: t.Optional(t.Intersect([AwsArnSchema, t.Unknown()])),
        logLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
      },
      { description: 'Describes the logging options payload.' },
    ),
  }),
} as const

export type LoggingoptionsModel = {
  [k in keyof typeof LoggingoptionsModel]: UnwrapSchema<(typeof LoggingoptionsModel)[k]>
}
