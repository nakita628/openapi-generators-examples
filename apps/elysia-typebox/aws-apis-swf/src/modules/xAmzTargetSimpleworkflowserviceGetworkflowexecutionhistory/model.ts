import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSimpleworkflowserviceGetworkflowexecutionhistoryModel = {
  GetWorkflowExecutionHistoryQuery: t.Object({
    maximumPageSize: t.Optional(t.String()),
    nextPageToken: t.Optional(t.String()),
  }),
  GetWorkflowExecutionHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SimpleWorkflowService.GetWorkflowExecutionHistory'),
  }),
} as const

export type XAmzTargetSimpleworkflowserviceGetworkflowexecutionhistoryModel = {
  [k in keyof typeof XAmzTargetSimpleworkflowserviceGetworkflowexecutionhistoryModel]: UnwrapSchema<
    (typeof XAmzTargetSimpleworkflowserviceGetworkflowexecutionhistoryModel)[k]
  >
}
