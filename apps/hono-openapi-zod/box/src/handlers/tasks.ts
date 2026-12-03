import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, TaskSchema, TaskAssignmentsSchema } from '../components'

export const tasksHandler = new Hono()
  .post(
    '/tasks',
    describeRoute({
      operationId: 'post_tasks',
      summary: 'Create task',
      description:
        'Creates a single task on a file. This task is not assigned to any user and\nwill need to be assigned separately.',
      responses: {
        '201': {
          description: 'Returns the newly created task.',
          content: { 'application/json': { schema: resolver(TaskSchema) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. This may\nbe because the `action` or `completion_rule` are not one of the allowed\nvalues.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returns an error when the user does not have the permission to create a\ntask on the file.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returns an error when the file could not be found or the user does not\nhave access to the file.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Tasks'],
    }),
    validator(
      'json',
      z.object({
        item: z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of the file.', examples: ['11446498'] })
              .exactOptional(),
            type: z
              .literal('file')
              .meta({ description: 'The value will always be `file`.', examples: ['file'] })
              .exactOptional(),
          })
          .meta({ description: 'The file to attach the task to.' }),
        action: z
          .enum(['review', 'complete'])
          .default('review')
          .meta({
            description:
              'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or,\nrejected\n* `complete` defines a general task which can be completed.',
            examples: ['review'],
          })
          .exactOptional(),
        message: z
          .string()
          .default('')
          .meta({
            description: 'An optional message to include with the task.',
            examples: ['Please review'],
          })
          .exactOptional(),
        due_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Defines when the task is due. Defaults to `null` if not\nprovided.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        completion_rule: z
          .enum(['all_assignees', 'any_assignee'])
          .default('all_assignees')
          .meta({
            description:
              'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
            examples: ['all_assignees'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_id',
    describeRoute({
      operationId: 'get_tasks_id',
      summary: 'Get task',
      description: 'Retrieves information about a specific task.',
      responses: {
        '200': {
          description: 'Returns a task object.',
          content: { 'application/json': { schema: resolver(TaskSchema) } },
        },
        '404': {
          description:
            'Returns an error when the task could not be found or the user does not\nhave access to the file the task is assigned to.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:task_id',
    describeRoute({
      operationId: 'put_tasks_id',
      summary: 'Update task',
      description:
        "Updates a task. This can be used to update a task's configuration, or to\nupdate its completion state.",
      responses: {
        '200': {
          description: 'Returns the updated task object.',
          content: { 'application/json': { schema: resolver(TaskSchema) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. This may\nbe because the `action` or `completion_rule` are not one of the allowed\nvalues.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returns an error when the user does not have the permission to update a\ntask on the file.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returns an error when the file could not be found or the user does not\nhave access to the file.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_id: z.string() })),
    validator(
      'json',
      z.object({
        action: z
          .enum(['review', 'complete'])
          .meta({
            description:
              'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected,\n* `complete` defines a general task which can be completed.',
            examples: ['review'],
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'The message included with the task.', examples: ['Please review'] })
          .exactOptional(),
        due_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When the task is due at.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        completion_rule: z
          .enum(['all_assignees', 'any_assignee'])
          .meta({
            description:
              'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
            examples: ['all_assignees'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:task_id',
    describeRoute({
      operationId: 'delete_tasks_id',
      summary: 'Remove task',
      description: 'Removes a task from a file.',
      responses: {
        '204': { description: 'Returns an empty response when the task was successfully deleted.' },
        '404': {
          description:
            'Returns an error when the task could not be found or the user does not\nhave access to the file the task is assigned to.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_id/assignments',
    describeRoute({
      operationId: 'get_tasks_id_assignments',
      summary: 'List task assignments',
      description: 'Lists all of the assignments for a given task.',
      responses: {
        '200': {
          description:
            'Returns a collection of task assignment defining what task on\na file has been assigned to which users and by who.',
          content: { 'application/json': { schema: resolver(TaskAssignmentsSchema) } },
        },
        '404': {
          description:
            'Returns an error when the task could not be found or the user does not\nhave access to the file the task is assigned to.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '500': {
          description: 'Returns an error if the task assignment ID was omitted in\nthe request.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Task assignments'],
    }),
    validator('param', z.object({ task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
