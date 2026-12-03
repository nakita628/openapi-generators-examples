import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSimpleworkflowserviceListclosedworkflowexecutionsModel = {
  ListClosedWorkflowExecutionsQuery: t.Object({
    maximumPageSize: t.Optional(t.String()),
    nextPageToken: t.Optional(t.String()),
  }),
  ListClosedWorkflowExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SimpleWorkflowService.ListClosedWorkflowExecutions'),
  }),
} as const

export type XAmzTargetSimpleworkflowserviceListclosedworkflowexecutionsModel = {
  [
    k in keyof typeof XAmzTargetSimpleworkflowserviceListclosedworkflowexecutionsModel
  ]: UnwrapSchema<(typeof XAmzTargetSimpleworkflowserviceListclosedworkflowexecutionsModel)[k]>
}
