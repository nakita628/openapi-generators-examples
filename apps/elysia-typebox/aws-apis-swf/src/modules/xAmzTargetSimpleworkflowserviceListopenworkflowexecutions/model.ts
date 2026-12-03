import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSimpleworkflowserviceListopenworkflowexecutionsModel = {
  ListOpenWorkflowExecutionsQuery: t.Object({
    maximumPageSize: t.Optional(t.String()),
    nextPageToken: t.Optional(t.String()),
  }),
  ListOpenWorkflowExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SimpleWorkflowService.ListOpenWorkflowExecutions'),
  }),
} as const

export type XAmzTargetSimpleworkflowserviceListopenworkflowexecutionsModel = {
  [k in keyof typeof XAmzTargetSimpleworkflowserviceListopenworkflowexecutionsModel]: UnwrapSchema<
    (typeof XAmzTargetSimpleworkflowserviceListopenworkflowexecutionsModel)[k]
  >
}
