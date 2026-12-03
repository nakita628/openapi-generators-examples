import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonpersonalizeCreatesolutionModel = {
  CreateSolutionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonPersonalize.CreateSolution'),
  }),
} as const

export type XAmzTargetAmazonpersonalizeCreatesolutionModel = {
  [k in keyof typeof XAmzTargetAmazonpersonalizeCreatesolutionModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonpersonalizeCreatesolutionModel)[k]
  >
}
