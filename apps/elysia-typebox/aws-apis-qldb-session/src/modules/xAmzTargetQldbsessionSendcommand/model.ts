import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetQldbsessionSendcommandModel = {
  SendCommandHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('QLDBSession.SendCommand'),
  }),
} as const

export type XAmzTargetQldbsessionSendcommandModel = {
  [k in keyof typeof XAmzTargetQldbsessionSendcommandModel]: UnwrapSchema<
    (typeof XAmzTargetQldbsessionSendcommandModel)[k]
  >
}
