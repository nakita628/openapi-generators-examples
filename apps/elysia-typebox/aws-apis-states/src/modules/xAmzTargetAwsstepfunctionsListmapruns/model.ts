import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsstepfunctionsListmaprunsModel = {
  ListMapRunsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListMapRunsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSStepFunctions.ListMapRuns'),
  }),
} as const

export type XAmzTargetAwsstepfunctionsListmaprunsModel = {
  [k in keyof typeof XAmzTargetAwsstepfunctionsListmaprunsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsstepfunctionsListmaprunsModel)[k]
  >
}
