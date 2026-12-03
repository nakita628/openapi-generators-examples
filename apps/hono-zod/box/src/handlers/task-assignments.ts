import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const taskAssignmentsHandler = new Hono()
  .post(
    '/task_assignments',
    sValidator(
      'json',
      z.object({
        task: z
          .object({
            id: z.string().meta({ description: 'The ID of the task.', examples: ['11446498'] }),
            type: z
              .literal('task')
              .meta({ description: 'The type of the item to assign.', examples: ['task'] }),
          })
          .meta({ description: 'The task to assign to a user.' }),
        assign_to: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
                examples: ['3242343'],
              })
              .exactOptional(),
            login: z
              .string()
              .meta({
                description:
                  'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
                examples: ['john@example.com'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The user to assign the task to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_assignments/:task_assignment_id',
    sValidator('param', z.object({ task_assignment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/task_assignments/:task_assignment_id',
    sValidator('param', z.object({ task_assignment_id: z.string() })),
    sValidator(
      'json',
      z.object({
        message: z
          .string()
          .meta({
            description: 'An optional message by the assignee that can be added to the task.',
            examples: ['Looks good to me'],
          })
          .exactOptional(),
        resolution_state: z
          .enum(['completed', 'incomplete', 'approved', 'rejected'])
          .meta({
            description:
              'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
            examples: ['completed'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/task_assignments/:task_assignment_id',
    sValidator('param', z.object({ task_assignment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
