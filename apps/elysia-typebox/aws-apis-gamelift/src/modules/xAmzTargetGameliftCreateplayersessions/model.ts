import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGameliftCreateplayersessionsModel = {
  CreatePlayerSessionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GameLift.CreatePlayerSessions'),
  }),
} as const

export type XAmzTargetGameliftCreateplayersessionsModel = {
  [k in keyof typeof XAmzTargetGameliftCreateplayersessionsModel]: UnwrapSchema<
    (typeof XAmzTargetGameliftCreateplayersessionsModel)[k]
  >
}
