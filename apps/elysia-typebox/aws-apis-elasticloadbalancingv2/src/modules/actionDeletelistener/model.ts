import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletelistenerModel = {
  GET_DeleteListenerQuery: t.Object({
    ListenerArn: t.String(),
    Action: t.Literal('DeleteListener'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_DeleteListenerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteListenerQuery: t.Object({
    Action: t.Literal('DeleteListener'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_DeleteListenerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletelistenerModel = {
  [k in keyof typeof ActionDeletelistenerModel]: UnwrapSchema<(typeof ActionDeletelistenerModel)[k]>
}
