import { t, type UnwrapSchema } from 'elysia'

export const TaskAssignmentsModel = {
  post_task_assignmentsBody: t.Object({
    task: t.Object(
      {
        id: t.String({ example: '11446498', description: 'The ID of the task.' }),
        type: t.Literal('task', {
          example: 'task',
          description: 'The type of the item to assign.',
        }),
      },
      { description: 'The task to assign to a user.' },
    ),
    assign_to: t.Object(
      {
        id: t.Optional(
          t.String({
            example: '3242343',
            description:
              'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
          }),
        ),
        login: t.Optional(
          t.String({
            example: 'john@example.com',
            description:
              'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
          }),
        ),
      },
      { description: 'The user to assign the task to.' },
    ),
  }),
  get_task_assignments_idParams: t.Object({ task_assignment_id: t.String() }),
  put_task_assignments_idParams: t.Object({ task_assignment_id: t.String() }),
  put_task_assignments_idBody: t.Object({
    message: t.Optional(
      t.String({
        example: 'Looks good to me',
        description: 'An optional message by the assignee that can be added to the task.',
      }),
    ),
    resolution_state: t.Optional(
      t.UnionEnum(['completed', 'incomplete', 'approved', 'rejected'], {
        example: 'completed',
        description:
          'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
        default: undefined,
      }),
    ),
  }),
  delete_task_assignments_idParams: t.Object({ task_assignment_id: t.String() }),
} as const

export type TaskAssignmentsModel = {
  [k in keyof typeof TaskAssignmentsModel]: UnwrapSchema<(typeof TaskAssignmentsModel)[k]>
}
