import { t, type UnwrapSchema } from 'elysia'
import { LoggingEnabledSchema, LoggingLevelSchema, RoleArnSchema } from '../../components/schemas'

export const LoggingModel = {
  DescribeLoggingOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutLoggingOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutLoggingOptionsBody: t.Object({
    loggingOptions: t.Object(
      {
        roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
        level: t.Optional(t.Intersect([LoggingLevelSchema, t.Unknown()])),
        enabled: t.Optional(t.Intersect([LoggingEnabledSchema, t.Unknown()])),
      },
      { description: 'Information about logging options.' },
    ),
  }),
} as const

export type LoggingModel = {
  [k in keyof typeof LoggingModel]: UnwrapSchema<(typeof LoggingModel)[k]>
}
