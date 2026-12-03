import { t, type UnwrapSchema } from 'elysia'

export const WorkflowsModel = {
  get_workflowsQuery: t.Object({
    folder_id: t.String(),
    trigger_type: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    marker: t.Optional(t.String()),
  }),
  post_workflows_id_startParams: t.Object({ workflow_id: t.String() }),
  post_workflows_id_startBody: t.Object({
    files: t.Array(
      t.Object(
        {
          id: t.Optional(t.String({ example: '12345678', description: 'The id of the file' })),
          type: t.Optional(
            t.Literal('file', { example: 'file', description: 'The type of the file object' }),
          ),
        },
        { description: 'A file the workflow should start for' },
      ),
      {
        description:
          "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
      },
    ),
    flow: t.Object(
      {
        id: t.Optional(t.String({ example: '123456789', description: 'The id of the flow' })),
        type: t.Optional(t.String({ example: 'flow', description: 'The type of the flow object' })),
      },
      { description: 'The flow that will be triggered' },
    ),
    folder: t.Object(
      {
        id: t.Optional(t.String({ example: '87654321', description: 'The id of the folder' })),
        type: t.Optional(
          t.Literal('folder', { example: 'folder', description: 'The type of the folder object' }),
        ),
      },
      { description: 'The folder object for which the workflow is configured.' },
    ),
    outcomes: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(
              t.String({ example: '890375782', description: 'The id of the outcome' }),
            ),
            parameter: t.Optional(
              t.String({
                example: 'placeholder',
                description:
                  'This is a placeholder example for various objects that\ncan be passed in - refer to the guides section to find\nout more information.',
              }),
            ),
            type: t.Optional(
              t.Literal('outcome', {
                example: 'outcome',
                description: 'The type of the outcome object',
              }),
            ),
          },
          {
            description:
              'A configurable outcome the workflow should complete. If you\nhave a `task_completion_rule`, you may input `all_assignees` or\n`any_assignee` in the `variable_value` field. Similarly, if you\nhave a `collaborator_role`, you may input `editor`, `viewer`,\n`previewer`, `uploader`, `previewer uploader`, `viewer uploader`\n, `co-owner` in the `variable_value` field.',
          },
        ),
        { description: 'A list of outcomes required to be configured at start time.' },
      ),
    ),
    type: t.Optional(
      t.Literal('workflow_parameters', {
        example: 'workflow_parameters',
        description: 'The type of the parameters object',
      }),
    ),
  }),
} as const

export type WorkflowsModel = {
  [k in keyof typeof WorkflowsModel]: UnwrapSchema<(typeof WorkflowsModel)[k]>
}
