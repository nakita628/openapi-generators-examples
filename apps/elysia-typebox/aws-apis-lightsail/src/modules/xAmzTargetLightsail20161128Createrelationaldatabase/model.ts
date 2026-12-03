import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetLightsail20161128CreaterelationaldatabaseModel = {
  CreateRelationalDatabaseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Lightsail_20161128.CreateRelationalDatabase'),
  }),
} as const

export type XAmzTargetLightsail20161128CreaterelationaldatabaseModel = {
  [k in keyof typeof XAmzTargetLightsail20161128CreaterelationaldatabaseModel]: UnwrapSchema<
    (typeof XAmzTargetLightsail20161128CreaterelationaldatabaseModel)[k]
  >
}
