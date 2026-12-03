import { t } from 'elysia'

export const ErrorResponseSchema = t.Object(
  { error: t.String({ title: 'Error', description: 'Error message.' }) },
  { title: 'ErrorResponse' },
)

export const ExecuteRequestSchema = t.Object(
  {
    instructions: t.String({
      title: 'Instructions',
      description: 'Plain english instructions. Provide as much detail as possible.',
    }),
    preview_only: t.Optional(
      t.Boolean({
        title: 'Preview Only',
        description:
          'If true, we will not execute the action, but will return the params of the preview.',
        default: false,
      }),
    ),
  },
  {
    title: 'ExecuteRequest',
    description:
      'This extends from ExecuteRequestBase to add the preview_only option.\n\n(1) Providers who allow side effects or (2) actions that do not have a side effect should use this class.',
  },
)

export const ExecuteResponseSchema = t.Object(
  {
    action_used: t.String({
      title: 'Action Used',
      description: 'The name of the action that was executed.',
    }),
    error: t.Optional(
      t.String({ title: 'Error', description: 'The error message if the execution failed.' }),
    ),
    id: t.String({ title: 'Id', description: 'The id of the execution log.' }),
    input_params: t.Object(
      {},
      {
        title: 'Input Params',
        description: 'The params we used / will use to execute the action.',
      },
    ),
    result: t.Optional(
      t.Object(
        {},
        {
          title: 'Result',
          description:
            'A trimmed down result of the first item of the full results. Ideal for humans and language models!',
        },
      ),
    ),
    review_url: t.String({
      title: 'Review Url',
      description:
        'The URL to run the action or review the AI choices the AI made for input_params given instructions.',
    }),
    status: t.Optional(
      t.UnionEnum(['success', 'error', 'empty', 'preview'], {
        title: 'Status',
        description: 'The status of the execution.',
        default: 'success',
      }),
    ),
  },
  {
    title: 'ExecuteResponse',
    description: 'This is a summary of the results given the action that was executed.',
  },
)

export const ExposedActionSchemaSchema = t.Object(
  {
    description: t.String({ title: 'Description', description: 'Description of the action.' }),
    id: t.String({ title: 'Id', description: 'The unique ID of the exposed action.' }),
    operation_id: t.String({
      title: 'Operation Id',
      description: 'The operation ID of the exposed action.',
    }),
    params: t.Object({}, { title: 'Params', description: 'Available hint fields for the action.' }),
  },
  { title: 'ExposedActionSchema' },
)

export const ExposedActionResponseSchemaSchema = t.Object(
  {
    configuration_link: t.String({
      title: 'Configuration Link',
      description: 'URL to configure and expose more actions.',
    }),
    results: t.Array(ExposedActionSchemaSchema, { title: 'Results' }),
  },
  { title: 'ExposedActionResponseSchema' },
)
