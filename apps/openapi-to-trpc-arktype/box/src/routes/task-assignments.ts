import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TaskAssignmentSchema } from '../components'

const t = initTRPC.create()

export const taskAssignmentsRouter = t.router({
  postTaskAssignments: t.procedure
    .input(
      type({
        task: type({
          id: type('string').describe('The ID of the task.'),
          type: type("'task'").describe('The type of the item to assign.'),
        }).describe('The task to assign to a user.'),
        assign_to: type({
          'id?': type('string').describe(
            'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
          ),
          'login?': type('string').describe(
            'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
          ),
        }).describe('The user to assign the task to.'),
      }),
    )
    .output(TaskAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskAssignmentsTaskAssignmentId: t.procedure
    .input(type({ task_assignment_id: 'string' }))
    .output(TaskAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaskAssignmentsTaskAssignmentId: t.procedure
    .input(
      type({
        task_assignment_id: 'string',
        'message?': type('string').describe(
          'An optional message by the assignee that can be added to the task.',
        ),
        'resolution_state?': type("'completed' | 'incomplete' | 'approved' | 'rejected'").describe(
          'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
        ),
      }),
    )
    .output(TaskAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaskAssignmentsTaskAssignmentId: t.procedure
    .input(type({ task_assignment_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
