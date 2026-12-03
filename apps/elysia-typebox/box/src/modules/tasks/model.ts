import { t, type UnwrapSchema } from 'elysia'

export const TasksModel = {
  post_tasksBody: t.Object({
    item: t.Object(
      {
        id: t.Optional(t.String({ example: '11446498', description: 'The ID of the file.' })),
        type: t.Optional(
          t.Literal('file', { example: 'file', description: 'The value will always be `file`.' }),
        ),
      },
      { description: 'The file to attach the task to.' },
    ),
    action: t.Optional(
      t.UnionEnum(['review', 'complete'], {
        example: 'review',
        description:
          'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or,\nrejected\n* `complete` defines a general task which can be completed.',
        default: 'review',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Please review',
        description: 'An optional message to include with the task.',
        default: '',
      }),
    ),
    due_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'Defines when the task is due. Defaults to `null` if not\nprovided.',
      }),
    ),
    completion_rule: t.Optional(
      t.UnionEnum(['all_assignees', 'any_assignee'], {
        example: 'all_assignees',
        description:
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
        default: 'all_assignees',
      }),
    ),
  }),
  get_tasks_idParams: t.Object({ task_id: t.String() }),
  put_tasks_idParams: t.Object({ task_id: t.String() }),
  put_tasks_idBody: t.Object({
    action: t.Optional(
      t.UnionEnum(['review', 'complete'], {
        example: 'review',
        description:
          'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected,\n* `complete` defines a general task which can be completed.',
        default: undefined,
      }),
    ),
    message: t.Optional(
      t.String({ example: 'Please review', description: 'The message included with the task.' }),
    ),
    due_at: t.Optional(
      t.Date({ example: '2012-12-12T10:53:43-08:00', description: 'When the task is due at.' }),
    ),
    completion_rule: t.Optional(
      t.UnionEnum(['all_assignees', 'any_assignee'], {
        example: 'all_assignees',
        description:
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
        default: undefined,
      }),
    ),
  }),
  delete_tasks_idParams: t.Object({ task_id: t.String() }),
  get_tasks_id_assignmentsParams: t.Object({ task_id: t.String() }),
} as const

export type TasksModel = { [k in keyof typeof TasksModel]: UnwrapSchema<(typeof TasksModel)[k]> }
