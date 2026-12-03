import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGameliftListcomputeModel = {
  ListComputeQuery: t.Object({ Limit: t.Optional(t.String()), NextToken: t.Optional(t.String()) }),
  ListComputeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GameLift.ListCompute'),
  }),
} as const

export type XAmzTargetGameliftListcomputeModel = {
  [k in keyof typeof XAmzTargetGameliftListcomputeModel]: UnwrapSchema<
    (typeof XAmzTargetGameliftListcomputeModel)[k]
  >
}
