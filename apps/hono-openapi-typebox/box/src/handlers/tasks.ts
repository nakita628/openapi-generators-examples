import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, TaskSchema, TaskAssignmentsSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskSchema)) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. This may\nbe because the `action` or `completion_rule` are not one of the allowed\nvalues.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error when the user does not have the permission to create a\ntask on the file.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the file could not be found or the user does not\nhave access to the file.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Tasks'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          item: Type.Object(
            {
              id: Type.Optional(
                Type.String({ description: 'The ID of the file.', examples: ['11446498'] }),
              ),
              type: Type.Optional(
                Type.Literal('file', {
                  description: 'The value will always be `file`.',
                  examples: ['file'],
                }),
              ),
            },
            { description: 'The file to attach the task to.' },
          ),
          action: Type.Optional(
            Type.Union([Type.Literal('review'), Type.Literal('complete')], {
              description:
                'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or,\nrejected\n* `complete` defines a general task which can be completed.',
              examples: ['review'],
              default: 'review',
            }),
          ),
          message: Type.Optional(
            Type.String({
              description: 'An optional message to include with the task.',
              examples: ['Please review'],
              default: '',
            }),
          ),
          due_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Defines when the task is due. Defaults to `null` if not\nprovided.',
              examples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          completion_rule: Type.Optional(
            Type.Union([Type.Literal('all_assignees'), Type.Literal('any_assignee')], {
              description:
                'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
              examples: ['all_assignees'],
              default: 'all_assignees',
            }),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskSchema)) } },
        },
        '404': {
          description:
            'Returns an error when the task could not be found or the user does not\nhave access to the file the task is assigned to.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskSchema)) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. This may\nbe because the `action` or `completion_rule` are not one of the allowed\nvalues.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error when the user does not have the permission to update a\ntask on the file.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the file could not be found or the user does not\nhave access to the file.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union([Type.Literal('review'), Type.Literal('complete')], {
              description:
                'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected,\n* `complete` defines a general task which can be completed.',
              examples: ['review'],
            }),
          ),
          message: Type.Optional(
            Type.String({
              description: 'The message included with the task.',
              examples: ['Please review'],
            }),
          ),
          due_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'When the task is due at.',
              examples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          completion_rule: Type.Optional(
            Type.Union([Type.Literal('all_assignees'), Type.Literal('any_assignee')], {
              description:
                'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
              examples: ['all_assignees'],
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskAssignmentsSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the task could not be found or the user does not\nhave access to the file the task is assigned to.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'Returns an error if the task assignment ID was omitted in\nthe request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Task assignments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
