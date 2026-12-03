import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  .get(
    '/tasks',
    describeRoute({
      operationId: 'GetTasks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TasksSchema)) } },
          description: 'A list of tasks',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all tasks',
      tags: ['Tasks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          orgID: Type.Optional(Type.String()),
          status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    describeRoute({
      operationId: 'PostTasks',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskSchema)) } },
          description: 'Task created',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a new task',
      tags: ['Tasks'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TaskCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID',
    describeRoute({
      operationId: 'GetTasksID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskSchema)) } },
          description: 'Task details',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a task',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a task',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskSchema)) } },
          description: 'Task updated',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a task',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TaskUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/labels',
    describeRoute({
      operationId: 'GetTasksIDLabels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelsResponseSchema)) },
          },
          description: 'A list of all labels for a task',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a task',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LabelResponseSchema)) },
          },
          description: 'A list of all labels for a task',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a task',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteTasksIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Task not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a task',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taskID: Type.String(), labelID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/logs',
    describeRoute({
      operationId: 'GetTasksIDLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LogsSchema)) } },
          description: 'All logs for a task',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve all logs for a task',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMembersSchema)) },
          },
          description: 'A list of users who have member privileges for a task',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all task members',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMemberSchema)) },
          },
          description: 'Added to task members',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to a task',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/members/:userID',
    describeRoute({
      operationId: 'DeleteTasksIDMembersID',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from a task',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userID: Type.String(), taskID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnersSchema)) },
          },
          description: 'A list of users who have owner privileges for a task',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all owners of a task',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnerSchema)) },
          },
          description: 'Added to task owners',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to a task',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/owners/:userID',
    describeRoute({
      operationId: 'DeleteTasksIDOwnersID',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from a task',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userID: Type.String(), taskID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs',
    describeRoute({
      operationId: 'GetTasksIDRuns',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RunsSchema)) } },
          description: 'A list of task runs',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List runs for a task',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          afterTime: Type.Optional(Type.String({ format: 'date-time' })),
          beforeTime: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/runs',
    describeRoute({
      operationId: 'PostTasksIDRuns',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RunSchema)) } },
          description: 'Run scheduled to start',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Manually start a task run, overriding the current schedule',
      tags: ['Tasks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(RunManuallySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs/:runID',
    describeRoute({
      operationId: 'GetTasksIDRunsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RunSchema)) } },
          description: 'The run record',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a single run for a task',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taskID: Type.String(), runID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Cancel a running task',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taskID: Type.String(), runID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs/:runID/logs',
    describeRoute({
      operationId: 'GetTasksIDRunsIDLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LogsSchema)) } },
          description: 'All logs for a run',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve all logs for a run',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taskID: Type.String(), runID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/runs/:runID/retry',
    describeRoute({
      operationId: 'PostTasksIDRunsIDRetry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RunSchema)) } },
          description: 'Run that has been queued',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retry a task run',
      tags: ['Tasks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taskID: Type.String(), runID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
