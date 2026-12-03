import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddResourceMemberRequestBodySchema,
  ErrorSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  LogsSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  RunSchema,
  RunManuallySchema,
  RunsSchema,
  TaskSchema,
  TaskCreateRequestSchema,
  TaskUpdateRequestSchema,
  TasksSchema,
} from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    describeRoute({
      operationId: 'GetTasks',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TasksSchema)) },
          },
          description: 'A list of tasks',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all tasks',
      tags: ['Tasks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    describeRoute({
      operationId: 'PostTasks',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
          description: 'Task created',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a new task',
      tags: ['Tasks'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID',
    describeRoute({
      operationId: 'GetTasksID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
          description: 'Task details',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID',
    describeRoute({
      description: 'Deletes a task and all associated records',
      operationId: 'DeleteTasksID',
      responses: {
        '204': { description: 'Task deleted' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tasks/:taskID',
    describeRoute({
      description: 'Update a task. This will cancel all queued runs.',
      operationId: 'PatchTasksID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
          description: 'Task updated',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/labels',
    describeRoute({
      operationId: 'GetTasksIDLabels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelsResponseSchema)),
            },
          },
          description: 'A list of all labels for a task',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/labels',
    describeRoute({
      operationId: 'PostTasksIDLabels',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelResponseSchema)),
            },
          },
          description: 'A list of all labels for a task',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteTasksIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Task not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a task',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, labelID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/logs',
    describeRoute({
      operationId: 'GetTasksIDLogs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogsSchema)) },
          },
          description: 'All logs for a task',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve all logs for a task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/members',
    describeRoute({
      operationId: 'GetTasksIDMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceMembersSchema)),
            },
          },
          description: 'A list of users who have member privileges for a task',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all task members',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/members',
    describeRoute({
      operationId: 'PostTasksIDMembers',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceMemberSchema)),
            },
          },
          description: 'Added to task members',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to a task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/members/:userID',
    describeRoute({
      operationId: 'DeleteTasksIDMembersID',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from a task',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, taskID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/owners',
    describeRoute({
      operationId: 'GetTasksIDOwners',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceOwnersSchema)),
            },
          },
          description: 'A list of users who have owner privileges for a task',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all owners of a task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/owners',
    describeRoute({
      operationId: 'PostTasksIDOwners',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceOwnerSchema)),
            },
          },
          description: 'Added to task owners',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to a task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/owners/:userID',
    describeRoute({
      operationId: 'DeleteTasksIDOwnersID',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from a task',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, taskID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs',
    describeRoute({
      operationId: 'GetTasksIDRuns',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RunsSchema)) },
          },
          description: 'A list of task runs',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List runs for a task',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          afterTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          beforeTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/runs',
    describeRoute({
      operationId: 'PostTasksIDRuns',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RunSchema)) },
          },
          description: 'Run scheduled to start',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Manually start a task run, overriding the current schedule',
      tags: ['Tasks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RunManuallySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs/:runID',
    describeRoute({
      operationId: 'GetTasksIDRunsID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RunSchema)) },
          },
          description: 'The run record',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a single run for a task',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, runID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/runs/:runID',
    describeRoute({
      operationId: 'DeleteTasksIDRunsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Cancel a running task',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, runID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs/:runID/logs',
    describeRoute({
      operationId: 'GetTasksIDRunsIDLogs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogsSchema)) },
          },
          description: 'All logs for a run',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve all logs for a run',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, runID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/runs/:runID/retry',
    describeRoute({
      operationId: 'PostTasksIDRunsIDRetry',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RunSchema)) },
          },
          description: 'Run that has been queued',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Retry a task run',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, runID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
