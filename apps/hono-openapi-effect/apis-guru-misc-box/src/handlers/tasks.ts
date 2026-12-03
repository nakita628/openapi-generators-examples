import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ClientErrorSchema, TaskSchema, TaskAssignmentsSchema } from '../components'

export const tasksHandler = new Hono()
  .post(
    '/tasks',
    describeRoute({
      description:
        'Creates a single task on a file. This task is not assigned to any user and\nwill need to be assigned separately.',
      operationId: 'post_tasks',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
          description: 'Returns the newly created task.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. This may\nbe because the `action` or `completion_rule` are not one of the allowed\nvalues.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the user does not have the permission to create a\ntask on the file.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the file could not be found or the user does not\nhave access to the file.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create task',
      tags: ['Tasks'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['review', 'complete'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('review')))
            .annotate({
              description:
                'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
              jsonSchemaExamples: ['review'],
            }),
          completion_rule: Schema.Literals(['all_assignees', 'any_assignee'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all_assignees')))
            .annotate({
              description:
                'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
              jsonSchemaExamples: ['all_assignees'],
            }),
          due_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Defines when the task is due. Defaults to `null` if not\nprovided.',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          item: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the file',
              jsonSchemaExamples: ['11446498'],
            }),
            type: Schema.Literal('file').annotate({
              description: '`file`',
              jsonSchemaExamples: ['file'],
            }),
          }).annotate({ description: 'The file to attach the task to.' }),
          message: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'An optional message to include with the task.',
            jsonSchemaExamples: ['Please review'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_id',
    describeRoute({
      description: 'Retrieves information about a specific task.',
      operationId: 'get_tasks_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
          description: 'Returns a task object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the task could not be found or the user does not\nhave access to the file the task is assigned to.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:task_id',
    describeRoute({
      description:
        "Updates a task. This can be used to update a task's configuration, or to\nupdate its completion state.",
      operationId: 'put_tasks_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
          description: 'Returns the updated task object',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. This may\nbe because the `action` or `completion_rule` are not one of the allowed\nvalues.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the user does not have the permission to update a\ntask on the file.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the file could not be found or the user does not\nhave access to the file.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literals(['review', 'complete']).annotate({
              description:
                'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected\n* `complete` defines a general task which can be completed',
              jsonSchemaExamples: ['review'],
            }),
          ),
          completion_rule: Schema.optionalKey(
            Schema.Literals(['all_assignees', 'any_assignee']).annotate({
              description:
                'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the the task in order for it to be considered completed.',
              jsonSchemaExamples: ['all_assignees'],
            }),
          ),
          due_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'When the task is due at.',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The message included with the task.',
              jsonSchemaExamples: ['Please review'],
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
      description: 'Removes a task from a file.',
      operationId: 'delete_tasks_id',
      responses: {
        '204': { description: 'Returns an empty response when the task was successfully deleted.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the task could not be found or the user does not\nhave access to the file the task is assigned to.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_id/assignments',
    describeRoute({
      description: 'Lists all of the assignments for a given task.',
      operationId: 'get_tasks_id_assignments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskAssignmentsSchema)),
            },
          },
          description:
            'Returns a collection of task assignment defining what task on\na file has been assigned to which users and by who.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the task could not be found or the user does not\nhave access to the file the task is assigned to.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the task assignment ID was omitted in\nthe request.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List task assignments',
      tags: ['Task assignments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
