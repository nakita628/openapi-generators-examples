import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const taskAssignmentsHandler = new Hono()
  .post(
    '/task_assignments',
    sValidator(
      'json',
      v.object({
        task: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the task.'),
              v.metadata({ examples: ['11446498'] }),
            ),
            type: v.pipe(
              v.literal('task'),
              v.description('The type of the item to assign.'),
              v.metadata({ examples: ['task'] }),
            ),
          }),
          v.description('The task to assign to a user.'),
        ),
        assign_to: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
                ),
                v.metadata({ examples: ['3242343'] }),
              ),
              login: v.pipe(
                v.string(),
                v.description(
                  'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
                ),
                v.metadata({ examples: ['john@example.com'] }),
              ),
            }),
          ),
          v.description('The user to assign the task to.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_assignments/:task_assignment_id',
    sValidator('param', v.object({ task_assignment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/task_assignments/:task_assignment_id',
    sValidator('param', v.object({ task_assignment_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.description('An optional message by the assignee that can be added to the task.'),
            v.metadata({ examples: ['Looks good to me'] }),
          ),
          resolution_state: v.pipe(
            v.picklist(['completed', 'incomplete', 'approved', 'rejected']),
            v.description(
              'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
            ),
            v.metadata({ examples: ['completed'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/task_assignments/:task_assignment_id',
    sValidator('param', v.object({ task_assignment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
