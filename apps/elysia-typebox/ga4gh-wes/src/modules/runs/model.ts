import { t, type UnwrapSchema } from 'elysia'

export const RunsModel = {
  ListRunsQuery: t.Object({
    page_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page_token: t.Optional(t.String()),
  }),
  RunWorkflowBody: t.Form({
    workflow_params: t.Optional(
      t.String({ description: 'JSON-encoded workflow parameters (see RunRequest for details)' }),
    ),
    workflow_type: t.String({
      description:
        'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
    }),
    workflow_type_version: t.String({
      description:
        'The workflow descriptor type version, must be one supported by this WES instance',
    }),
    tags: t.Optional(
      t.String({
        description: 'JSON-encoded object containing key-value tags for the workflow run',
      }),
    ),
    workflow_engine: t.Optional(
      t.String({
        description:
          'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
      }),
    ),
    workflow_engine_version: t.Optional(
      t.String({
        description: 'The workflow engine version, must be one supported by this WES instance.',
      }),
    ),
    workflow_engine_parameters: t.Optional(
      t.String({ description: 'JSON-encoded engine-specific parameters' }),
    ),
    workflow_url: t.String({
      description:
        'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
    }),
    workflow_attachment: t.Optional(
      t.Files({
        description:
          'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
      }),
    ),
  }),
  GetRunLogParams: t.Object({ run_id: t.String() }),
  GetRunStatusParams: t.Object({ run_id: t.String() }),
  ListTasksParams: t.Object({ run_id: t.String() }),
  ListTasksQuery: t.Object({
    page_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page_token: t.Optional(t.String()),
  }),
  GetTaskParams: t.Object({ run_id: t.String(), task_id: t.String() }),
  CancelRunParams: t.Object({ run_id: t.String() }),
} as const

export type RunsModel = { [k in keyof typeof RunsModel]: UnwrapSchema<(typeof RunsModel)[k]> }
