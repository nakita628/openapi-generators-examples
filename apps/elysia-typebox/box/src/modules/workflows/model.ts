import { t, type UnwrapSchema } from 'elysia'
import { OutcomeSchema } from '../../components/schemas'

export const WorkflowsModel = {
  get_workflowsQuery: t.Object({
    folder_id: t.String(),
    trigger_type: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    marker: t.Optional(t.String()),
  }),
  post_workflows_id_startParams: t.Object({ workflow_id: t.String() }),
  post_workflows_id_startBody: t.Object({
    type: t.Optional(
      t.Literal('workflow_parameters', {
        example: 'workflow_parameters',
        description: 'The type of the parameters object.',
      }),
    ),
    flow: t.Object(
      {
        type: t.Optional(
          t.String({ example: 'flow', description: 'The type of the flow object.' }),
        ),
        id: t.Optional(t.String({ example: '123456789', description: 'The id of the flow.' })),
      },
      { description: 'The flow that will be triggered.' },
    ),
    files: t.Array(
      t.Object(
        {
          type: t.Optional(
            t.Literal('file', { example: 'file', description: 'The type of the file object.' }),
          ),
          id: t.Optional(t.String({ example: '12345678', description: 'The id of the file.' })),
        },
        { description: 'A file the workflow should start for.' },
      ),
      {
        description:
          "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
      },
    ),
    folder: t.Object(
      {
        type: t.Optional(
          t.Literal('folder', { example: 'folder', description: 'The type of the folder object.' }),
        ),
        id: t.Optional(t.String({ example: '87654321', description: 'The id of the folder.' })),
      },
      { description: 'The folder object for which the workflow is configured.' },
    ),
    outcomes: t.Optional(
      t.Array(OutcomeSchema, {
        description: 'A configurable outcome the workflow should complete.',
      }),
    ),
  }),
} as const

export type WorkflowsModel = {
  [k in keyof typeof WorkflowsModel]: UnwrapSchema<(typeof WorkflowsModel)[k]>
}
