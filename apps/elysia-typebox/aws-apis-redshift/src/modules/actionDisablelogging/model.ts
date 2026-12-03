import { t, type UnwrapSchema } from 'elysia'

export const ActionDisableloggingModel = {
  GET_DisableLoggingQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DisableLogging'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DisableLoggingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableLoggingQuery: t.Object({
    Action: t.Literal('DisableLogging'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DisableLoggingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisableloggingModel = {
  [k in keyof typeof ActionDisableloggingModel]: UnwrapSchema<(typeof ActionDisableloggingModel)[k]>
}
