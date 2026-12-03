import { t, type UnwrapSchema } from 'elysia'
import { LogTargetNameSchema, LogTargetTypeSchema } from '../../components/schemas'

export const V2logginglevelModel = {
  ListV2LoggingLevelsQuery: t.Object({
    targetType: t.Optional(
      t.UnionEnum(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID'], {
        default: undefined,
      }),
    ),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListV2LoggingLevelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetV2LoggingLevelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SetV2LoggingLevelBody: t.Object({
    logTarget: t.Object(
      {
        targetType: t.Optional(t.Intersect([LogTargetTypeSchema, t.Unknown()])),
        targetName: t.Optional(t.Intersect([LogTargetNameSchema, t.Unknown()])),
      },
      { description: 'A log target.' },
    ),
    logLevel: t.UnionEnum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'], {
      description: 'The log level.',
      default: undefined,
    }),
  }),
} as const

export type V2logginglevelModel = {
  [k in keyof typeof V2logginglevelModel]: UnwrapSchema<(typeof V2logginglevelModel)[k]>
}
