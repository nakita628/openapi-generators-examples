import { t, type UnwrapSchema } from 'elysia'

export const ListworkflowstepexecutionsModel = {
  ListWorkflowStepExecutionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListWorkflowStepExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListWorkflowStepExecutionsBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 25,
        description: 'The maximum items to return in a request.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 65535,
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      }),
    ),
    workflowExecutionId: t.String({
      pattern: '^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
      description:
        'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
    }),
  }),
} as const

export type ListworkflowstepexecutionsModel = {
  [k in keyof typeof ListworkflowstepexecutionsModel]: UnwrapSchema<
    (typeof ListworkflowstepexecutionsModel)[k]
  >
}
