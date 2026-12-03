import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const taskAssignmentsHandler = new Hono()
  .post(
    '/task_assignments',
    tbValidator(
      'json',
      Type.Object({
        task: Type.Object(
          {
            id: Type.String({ description: 'The ID of the task.', examples: ['11446498'] }),
            type: Type.Literal('task', {
              description: 'The type of the item to assign.',
              examples: ['task'],
            }),
          },
          { description: 'The task to assign to a user.' },
        ),
        assign_to: Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description:
                  'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
                examples: ['3242343'],
              }),
            ),
            login: Type.Optional(
              Type.String({
                description:
                  'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
                examples: ['john@example.com'],
              }),
            ),
          },
          { description: 'The user to assign the task to.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_assignments/:task_assignment_id',
    tbValidator('param', Type.Object({ task_assignment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/task_assignments/:task_assignment_id',
    tbValidator('param', Type.Object({ task_assignment_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        message: Type.Optional(
          Type.String({
            description: 'An optional message by the assignee that can be added to the task.',
            examples: ['Looks good to me'],
          }),
        ),
        resolution_state: Type.Optional(
          Type.Union(
            [
              Type.Literal('completed'),
              Type.Literal('incomplete'),
              Type.Literal('approved'),
              Type.Literal('rejected'),
            ],
            {
              description:
                'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
              examples: ['completed'],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/task_assignments/:task_assignment_id',
    tbValidator('param', Type.Object({ task_assignment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
