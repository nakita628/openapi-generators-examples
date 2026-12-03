import { t, type UnwrapSchema } from 'elysia'

export const GetworkflowexecutionWorkflowexecutionidModel = {
  GetWorkflowExecutionQuery: t.Object({
    workflowExecutionId: t.String({
      pattern: '^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    }),
  }),
  GetWorkflowExecutionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type GetworkflowexecutionWorkflowexecutionidModel = {
  [k in keyof typeof GetworkflowexecutionWorkflowexecutionidModel]: UnwrapSchema<
    (typeof GetworkflowexecutionWorkflowexecutionidModel)[k]
  >
}
