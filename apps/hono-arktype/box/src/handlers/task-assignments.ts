import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const taskAssignmentsHandler = new Hono()
  .post(
    '/task_assignments',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_assignments/:task_assignment_id',
    sValidator('param', type({ task_assignment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/task_assignments/:task_assignment_id',
    sValidator('param', type({ task_assignment_id: 'string' })),
    sValidator(
      'json',
      type({
        'message?': type('string').describe(
          'An optional message by the assignee that can be added to the task.',
        ),
        'resolution_state?': type("'completed' | 'incomplete' | 'approved' | 'rejected'").describe(
          'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/task_assignments/:task_assignment_id',
    sValidator('param', type({ task_assignment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
