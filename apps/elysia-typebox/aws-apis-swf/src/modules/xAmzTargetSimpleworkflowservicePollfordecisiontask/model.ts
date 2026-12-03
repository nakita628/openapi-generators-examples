import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSimpleworkflowservicePollfordecisiontaskModel = {
  PollForDecisionTaskQuery: t.Object({
    maximumPageSize: t.Optional(t.String()),
    nextPageToken: t.Optional(t.String()),
  }),
  PollForDecisionTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SimpleWorkflowService.PollForDecisionTask'),
  }),
} as const

export type XAmzTargetSimpleworkflowservicePollfordecisiontaskModel = {
  [k in keyof typeof XAmzTargetSimpleworkflowservicePollfordecisiontaskModel]: UnwrapSchema<
    (typeof XAmzTargetSimpleworkflowservicePollfordecisiontaskModel)[k]
  >
}
