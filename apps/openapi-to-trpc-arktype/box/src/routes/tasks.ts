import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TaskAssignmentsSchema, TaskSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  postTasks: t.procedure
    .input(
      type({
        item: type({
          'id?': type('string').describe('The ID of the file.'),
          'type?': type("'file'").describe('The value will always be `file`.'),
        }).describe('The file to attach the task to.'),
        'action?': type("'review' | 'complete'").describe(
          'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or,\nrejected\n* `complete` defines a general task which can be completed.',
        ),
        'message?': type('string').describe('An optional message to include with the task.'),
        'due_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Defines when the task is due. Defaults to `null` if not\nprovided.'),
        'completion_rule?': type("'all_assignees' | 'any_assignee'").describe(
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
        ),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(type({ task_id: 'string' }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskId: t.procedure
    .input(
      type({
        task_id: 'string',
        'action?': type("'review' | 'complete'").describe(
          'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected,\n* `complete` defines a general task which can be completed.',
        ),
        'message?': type('string').describe('The message included with the task.'),
        'due_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the task is due at.'),
        'completion_rule?': type("'all_assignees' | 'any_assignee'").describe(
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
        ),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskId: t.procedure.input(type({ task_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTasksTaskIdAssignments: t.procedure
    .input(type({ task_id: 'string' }))
    .output(TaskAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
