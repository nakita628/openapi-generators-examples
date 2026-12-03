import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(TasksSchema) } },
          description: 'A list of tasks',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all tasks',
      tags: ['Tasks'],
    }),
    validator(
      'query',
      v.object({
        name: v.optional(v.string()),
        after: v.optional(v.string()),
        user: v.optional(v.string()),
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        status: v.optional(v.picklist(['active', 'inactive'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    describeRoute({
      operationId: 'PostTasks',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Task created',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a new task',
      tags: ['Tasks'],
    }),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', TaskCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID',
    describeRoute({
      operationId: 'GetTasksID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Task details',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tasks/:taskID',
    describeRoute({
      description: 'Update a task. This will cancel all queued runs.',
      operationId: 'PatchTasksID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Task updated',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', TaskUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/labels',
    describeRoute({
      operationId: 'GetTasksIDLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
          description: 'A list of all labels for a task',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/labels',
    describeRoute({
      operationId: 'PostTasksIDLabels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
          description: 'A list of all labels for a task',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteTasksIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Task not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string(), labelID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/logs',
    describeRoute({
      operationId: 'GetTasksIDLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogsSchema) } },
          description: 'All logs for a task',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve all logs for a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/members',
    describeRoute({
      operationId: 'GetTasksIDMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceMembersSchema) } },
          description: 'A list of users who have member privileges for a task',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all task members',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/members',
    describeRoute({
      operationId: 'PostTasksIDMembers',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceMemberSchema) } },
          description: 'Added to task members',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/members/:userID',
    describeRoute({
      operationId: 'DeleteTasksIDMembersID',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ userID: v.string(), taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/owners',
    describeRoute({
      operationId: 'GetTasksIDOwners',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceOwnersSchema) } },
          description: 'A list of users who have owner privileges for a task',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all owners of a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/owners',
    describeRoute({
      operationId: 'PostTasksIDOwners',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceOwnerSchema) } },
          description: 'Added to task owners',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/owners/:userID',
    describeRoute({
      operationId: 'DeleteTasksIDOwnersID',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ userID: v.string(), taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs',
    describeRoute({
      operationId: 'GetTasksIDRuns',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RunsSchema) } },
          description: 'A list of task runs',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List runs for a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator(
      'query',
      v.object({
        after: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        afterTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        beforeTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/runs',
    describeRoute({
      operationId: 'PostTasksIDRuns',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RunSchema) } },
          description: 'Run scheduled to start',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Manually start a task run, overriding the current schedule',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', RunManuallySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs/:runID',
    describeRoute({
      operationId: 'GetTasksIDRunsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RunSchema) } },
          description: 'The run record',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a single run for a task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string(), runID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/runs/:runID',
    describeRoute({
      operationId: 'DeleteTasksIDRunsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Cancel a running task',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string(), runID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs/:runID/logs',
    describeRoute({
      operationId: 'GetTasksIDRunsIDLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogsSchema) } },
          description: 'All logs for a run',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve all logs for a run',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string(), runID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/runs/:runID/retry',
    describeRoute({
      operationId: 'PostTasksIDRunsIDRetry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RunSchema) } },
          description: 'Run that has been queued',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retry a task run',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ taskID: v.string(), runID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
