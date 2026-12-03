import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, TaskAssignmentSchema } from '../components'

export const taskAssignmentsHandler = new Hono()
  .post(
    '/task_assignments',
    describeRoute({
      description:
        'Assigns a task to a user.\n\nA task can be assigned to more than one user by creating multiple\nassignments.',
      operationId: 'post_task_assignments',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TaskAssignmentSchema) } },
          description: 'Returns a new task assignment object.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if a change is attempted for a completed task or the user\ndoes not have access to the item linked to the task for the given task\nassignment.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error when the task cannot be found.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if any of the IDs for this request were not valid, or if\nthe targeted user does not have access to the file.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Assign task',
      tags: ['Task assignments'],
    }),
    validator(
      'json',
      v.object({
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
        task: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the task'),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_assignments/:task_assignment_id',
    describeRoute({
      description: 'Retrieves information about a task assignment.',
      operationId: 'get_task_assignments_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskAssignmentSchema) } },
          description:
            'Returns a task assignment, specifying who the task has been assigned to\nand by whom.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error when the task assignment could not be found or the user\ndoes not have access to the file the task is assigned to.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get task assignment',
      tags: ['Task assignments'],
    }),
    validator('param', v.object({ task_assignment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/task_assignments/:task_assignment_id',
    describeRoute({
      description:
        'Updates a task assignment. This endpoint can be\nused to update the state of a task assigned to a user.',
      operationId: 'put_task_assignments_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskAssignmentSchema) } },
          description: 'Returns the updated task assignment object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if a resolution state is incompatible with the action\ntype of the task.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error when the task assignment could not be found or the user\ndoes not have access to the file the task is assigned to.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update task assignment',
      tags: ['Task assignments'],
    }),
    validator('param', v.object({ task_assignment_id: v.string() })),
    validator(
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
    describeRoute({
      description: 'Deletes a specific task assignment.',
      operationId: 'delete_task_assignments_id',
      responses: {
        '204': {
          description:
            'Returns an empty response when the task\nassignment was successfully deleted.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if the task assignment for the given ID does not exist\nor is inaccessible to your account.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Unassign task',
      tags: ['Task assignments'],
    }),
    validator('param', v.object({ task_assignment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
