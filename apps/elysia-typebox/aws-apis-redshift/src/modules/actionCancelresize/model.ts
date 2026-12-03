import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelresizeModel = {
  GET_CancelResizeQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('CancelResize'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CancelResizeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelResizeQuery: t.Object({
    Action: t.Literal('CancelResize'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CancelResizeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelresizeModel = {
  [k in keyof typeof ActionCancelresizeModel]: UnwrapSchema<(typeof ActionCancelresizeModel)[k]>
}
