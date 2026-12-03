import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGameliftCreateplayersessionModel = {
  CreatePlayerSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GameLift.CreatePlayerSession'),
  }),
} as const

export type XAmzTargetGameliftCreateplayersessionModel = {
  [k in keyof typeof XAmzTargetGameliftCreateplayersessionModel]: UnwrapSchema<
    (typeof XAmzTargetGameliftCreateplayersessionModel)[k]
  >
}
