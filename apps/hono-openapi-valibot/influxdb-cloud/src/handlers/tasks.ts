import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LogsSchema,
  RunsSchema,
  RunSchema,
  RunManuallySchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ErrorSchema,
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
  TasksSchema,
  TaskSchema,
  TaskCreateRequestSchema,
  TaskUpdateRequestSchema,
  AuthorizationErrorResponse,
  BadRequestErrorResponse,
  GeneralServerErrorResponse,
  InternalServerErrorResponse,
  ResourceNotFoundErrorResponse,
} from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks/:taskID/runs',
    describeRoute({
      operationId: 'GetTasksIDRuns',
      tags: ['Tasks'],
      summary: 'List runs for a task',
      description:
        'Retrieves a list of runs for a [task](https://docs.influxdata.com/influxdb/cloud/process-data/).\n\nTo limit which task runs are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all task runs up to the default `limit`.\n',
      responses: {
        '200': {
          description: 'Success. The response body contains the list of task runs.',
          content: { 'application/json': { schema: resolver(RunsSchema) } },
        },
        '401': AuthorizationErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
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
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'Start a task run, overriding the schedule',
      description:
        'Schedules a task run to start immediately, ignoring scheduled runs.\n\nUse this endpoint to manually start a task run.\nScheduled runs will continue to run as scheduled.\nThis may result in concurrently running tasks.\n\nTo _retry_ a previous run (and avoid creating a new run),\nuse the [`POST /api/v2/tasks/{taskID}/runs/{runID}/retry` endpoint](#operation/PostTasksIDRunsIDRetry).\n',
      responses: {
        '201': {
          description: 'Success. The run is scheduled to start.',
          content: { 'application/json': { schema: resolver(RunSchema) } },
        },
        '401': AuthorizationErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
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
      tags: ['Tasks'],
      summary: 'Retrieve a run for a task.',
      description:
        'Retrieves a specific run for a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nUse this endpoint to retrieve detail and logs for a specific task run.\n',
      responses: {
        '200': {
          description: 'Success. The response body contains the task run.',
          content: {
            'application/json': {
              schema: resolver(RunSchema),
              examples: {
                runSuccess: {
                  summary: 'A successful task run.',
                  value: {
                    links: {
                      logs: '/api/v2/tasks/0996e56b2f378000/runs/09b070dadaa7d000/logs',
                      retry: '/api/v2/tasks/0996e56b2f378000/runs/09b070dadaa7d000/retry',
                      self: '/api/v2/tasks/0996e56b2f378000/runs/09b070dadaa7d000',
                      task: '/api/v2/tasks/0996e56b2f378000',
                    },
                    id: '09b070dadaa7d000',
                    taskID: '0996e56b2f378000',
                    status: 'success',
                    scheduledFor: '2022-07-18T14:46:06Z',
                    startedAt: '2022-07-18T14:46:07.16222Z',
                    finishedAt: '2022-07-18T14:46:07.308254Z',
                    requestedAt: '2022-07-18T14:46:06Z',
                    log: [
                      {
                        runID: '09b070dadaa7d000',
                        time: '2022-07-18T14:46:07.101231Z',
                        message:
                          'Started task from script: "option task = {name: \\"task1\\", every: 30m} from(bucket: \\"iot_center\\") |> range(start: -90d) |> filter(fn: (r) => r._measurement == \\"environment\\")               |> aggregateWindow(every: 1h, fn: mean)"',
                      },
                      {
                        runID: '09b070dadaa7d000',
                        time: '2022-07-18T14:46:07.242859Z',
                        message: 'Completed(success)',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ taskID: v.string(), runID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID/runs/:runID',
    describeRoute({
      operationId: 'DeleteTasksIDRunsID',
      tags: ['Tasks'],
      summary: 'Cancel a running task',
      description:
        "Cancels a running [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nUse this endpoint with InfluxDB OSS to cancel a running task.\n\n#### InfluxDB Cloud\n\n- Doesn't support this operation.\n",
      responses: {
        '204': {
          description:
            "Success. The `DELETE` is accepted and the run will be cancelled.\n\n#### InfluxDB Cloud\n\n- Doesn't support this operation.\n- Doesn't return this status.\n",
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '405': {
          description:
            "Method not allowed.\n\n#### InfluxDB Cloud\n\n  - Always returns this error; doesn't support cancelling tasks.\n\n#### InfluxDB OSS\n\n  - Doesn't return this error.\n",
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ taskID: v.string(), runID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/runs/:runID/retry',
    describeRoute({
      operationId: 'PostTasksIDRunsIDRetry',
      tags: ['Tasks'],
      summary: 'Retry a task run',
      description:
        'Queues a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task)  run to\nretry and returns the scheduled run.\n\nTo manually start a _new_ task run, use the\n[`POST /api/v2/tasks/{taskID}/runs` endpoint](#operation/PostTasksIDRuns).\n\n#### Limitations\n\n- The task must be _active_ (`status: "active"`).\n',
      responses: {
        '200': {
          description: 'Success. The response body contains the queued run.',
          content: {
            'application/json': {
              schema: resolver(RunSchema),
              examples: {
                retryTaskRun: {
                  summary: 'A task run scheduled to retry',
                  value: {
                    links: {
                      logs: '/api/v2/tasks/09a776832f381000/runs/09d60ffe08738000/logs',
                      retry: '/api/v2/tasks/09a776832f381000/runs/09d60ffe08738000/retry',
                      self: '/api/v2/tasks/09a776832f381000/runs/09d60ffe08738000',
                      task: '/api/v2/tasks/09a776832f381000',
                    },
                    id: '09d60ffe08738000',
                    taskID: '09a776832f381000',
                    status: 'scheduled',
                    scheduledFor: '2022-08-15T00:00:00Z',
                    requestedAt: '2022-08-16T20:05:11.84145Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request.\nThe response body contains detail about the error.\n\nInfluxDB may return this error for the following reasons:\n\n- The task has `status: inactive`.\n',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                inactiveTask: {
                  summary: "Can't retry an inactive task",
                  value: { code: 'invalid', message: 'failed to retry run: inactive task' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ taskID: v.string(), runID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/logs',
    describeRoute({
      operationId: 'GetTasksIDLogs',
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a task',
      description:
        'Retrieves a list of all logs for a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nWhen an InfluxDB task runs, a “run” record is created in the task’s history.\nLogs associated with each run provide relevant log messages, timestamps, and the exit status of the run attempt.\n\nUse this endpoint to retrieve only the log events for a task,\nwithout additional task metadata.\n',
      responses: {
        '200': {
          description:
            'Success. The response body contains an `events` list with logs for the task.\nEach log event `message` contains detail about the event.\nIf a task run fails, InfluxDB logs an event with the reason for the failure.\n',
          content: {
            'application/json': {
              schema: resolver(LogsSchema),
              examples: {
                taskSuccess: {
                  summary: 'Events for a successful task run.',
                  value: {
                    events: [
                      {
                        runID: '09b070dadaa7d000',
                        time: '2022-07-18T14:46:07.101231Z',
                        message:
                          'Started task from script: "option task = {name: \\"task1\\", every: 30m} from(bucket: \\"iot_center\\") |> range(start: -90d) |> filter(fn: (r) => r._measurement == \\"environment\\") |> aggregateWindow(every: 1h, fn: mean)"',
                      },
                      {
                        runID: '09b070dadaa7d000',
                        time: '2022-07-18T14:46:07.242859Z',
                        message: 'Completed(success)',
                      },
                    ],
                  },
                },
                taskFailure: {
                  summary: 'Events for a failed task run.',
                  value: {
                    events: [
                      {
                        runID: '09a946fc3167d000',
                        time: '2022-07-13T07:06:54.198167Z',
                        message:
                          'Started task from script: "option task = {name: \\"test task\\", every: 3d, offset: 0s}"',
                      },
                      {
                        runID: '09a946fc3167d000',
                        time: '2022-07-13T07:07:13.104037Z',
                        message: 'Completed(failed)',
                      },
                      {
                        runID: '09a946fc3167d000',
                        time: '2022-07-13T08:24:37.115323Z',
                        message:
                          'error exhausting result iterator: error in query specification while starting program: this Flux script returns no streaming data. Consider adding a "yield" or invoking streaming functions directly, without performing an assignment',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/runs/:runID/logs',
    describeRoute({
      operationId: 'GetTasksIDRunsIDLogs',
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a run',
      description:
        'Retrieves all logs for a task run.\nA log is a list of run events with `runID`, `time`, and `message` properties.\n\nUse this endpoint to help analyze task performance and troubleshoot failed task runs.\n',
      responses: {
        '200': {
          description:
            'Success. The response body contains an `events` list with logs for the task run.\nEach log event `message` contains detail about the event.\nIf a run fails, InfluxDB logs an event with the reason for the failure.\n',
          content: {
            'application/json': {
              schema: resolver(LogsSchema),
              examples: {
                taskSuccess: {
                  summary: 'Events for a successful task run.',
                  value: {
                    events: [
                      {
                        runID: '09b070dadaa7d000',
                        time: '2022-07-18T14:46:07.101231Z',
                        message:
                          'Started task from script: "option task = {name: \\"task1\\", every: 30m} from(bucket: \\"iot_center\\") |> range(start: -90d) |> filter(fn: (r) => r._measurement == \\"environment\\") |> aggregateWindow(every: 1h, fn: mean)"',
                      },
                      {
                        runID: '09b070dadaa7d000',
                        time: '2022-07-18T14:46:07.242859Z',
                        message: 'Completed(success)',
                      },
                    ],
                  },
                },
                taskFailure: {
                  summary: 'Events for a failed task.',
                  value: {
                    events: [
                      {
                        runID: '09a946fc3167d000',
                        time: '2022-07-13T07:06:54.198167Z',
                        message:
                          'Started task from script: "option task = {name: \\"test task\\", every: 3d, offset: 0s}"',
                      },
                      {
                        runID: '09a946fc3167d000',
                        time: '2022-07-13T07:07:13.104037Z',
                        message: 'Completed(failed)',
                      },
                      {
                        runID: '09a946fc3167d000',
                        time: '2022-07-13T08:24:37.115323Z',
                        message:
                          'error exhausting result iterator: error in query specification while starting program: this Flux script returns no streaming data. Consider adding a "yield" or invoking streaming functions directly, without performing an assignment',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ taskID: v.string(), runID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/labels',
    describeRoute({
      operationId: 'GetTasksIDLabels',
      tags: ['Tasks'],
      summary: 'List labels for a task',
      description:
        'Retrieves a list of all labels for a task.\n\nLabels may be used for grouping and filtering tasks.\n',
      responses: {
        '200': {
          description: 'Success. The response body contains a list of all labels for the task.',
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/labels',
    describeRoute({
      operationId: 'PostTasksIDLabels',
      tags: ['Tasks'],
      summary: 'Add a label to a task',
      description:
        'Adds a label to a task.\n\nUse this endpoint to add a label that you can use to filter tasks in the InfluxDB UI.\n',
      responses: {
        '201': {
          description: 'Success. The response body contains a list of all labels for the task.',
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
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
      tags: ['Tasks'],
      summary: 'Delete a label from a task',
      description: 'Deletes a label from a task.\n',
      responses: {
        '204': { description: 'Success. The label is deleted.' },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ taskID: v.string(), labelID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/members',
    describeRoute({
      operationId: 'GetTasksIDMembers',
      deprecated: true,
      tags: ['Tasks'],
      summary: 'List all task members',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nLists all users that have the `member` role for the specified [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n",
      responses: {
        '200': {
          description:
            'Success. The response body contains a list of `users` that have\nthe `member` role for a task.\n',
          content: { 'application/json': { schema: resolver(ResourceMembersSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/members',
    describeRoute({
      operationId: 'PostTasksIDMembers',
      deprecated: true,
      tags: ['Tasks'],
      summary: 'Add a member to a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nAdds a user to members of a task and returns the member.\n",
      responses: {
        '201': {
          description: 'Created. The user is added to task members.',
          content: { 'application/json': { schema: resolver(ResourceMemberSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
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
      deprecated: true,
      tags: ['Tasks'],
      summary: 'Remove a member from a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nRemoves a member from a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n",
      responses: {
        '204': { description: 'Member removed' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ userID: v.string(), taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID/owners',
    describeRoute({
      operationId: 'GetTasksIDOwners',
      deprecated: true,
      tags: ['Tasks'],
      summary: 'List all owners of a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nRetrieves all users that have owner permission for a task.\n",
      responses: {
        '200': {
          description:
            'Success.\nThe response contains a list of `users` that have the `owner` role for the task.\n\nIf the task has no owners, the response contains an empty `users` array.\n',
          content: { 'application/json': { schema: resolver(ResourceOwnersSchema) } },
        },
        '401': AuthorizationErrorResponse,
        '422': {
          description:
            "Unprocessable entity.\n\nThe error may indicate one of the following problems:\n\n- The request body isn't valid--the request is well-formed, but InfluxDB can't process it due to semantic errors.\n- You passed a parameter combination that InfluxDB doesn't support.\n",
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskID/owners',
    describeRoute({
      operationId: 'PostTasksIDOwners',
      deprecated: true,
      tags: ['Tasks'],
      summary: 'Add an owner for a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nAssigns a task `owner` role to a user.\n\nUse this endpoint to create a _resource owner_ for the task.\nA _resource owner_ is a user with `role: owner` for a specific resource.\n",
      responses: {
        '201': {
          description:
            'Created. The task `owner` role is assigned to the user.\nThe response body contains the resource owner with\nrole and user detail.\n',
          content: {
            'application/json': {
              schema: resolver(ResourceOwnerSchema),
              examples: {
                createdOwner: {
                  summary: 'User has the owner role for the resource',
                  value: {
                    role: 'owner',
                    links: {
                      logs: '/api/v2/users/0772396d1f411000/logs',
                      self: '/api/v2/users/0772396d1f411000',
                    },
                    id: '0772396d1f411000',
                    name: 'USER_NAME',
                    status: 'active',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '422': {
          description:
            "Unprocessable entity.\n\nThe error may indicate one of the following problems:\n\n- The request body isn't valid--the request is well-formed, but InfluxDB can't process it due to semantic errors.\n- You passed a parameter combination that InfluxDB doesn't support.\n",
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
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
      deprecated: true,
      tags: ['Tasks'],
      summary: 'Remove an owner from a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n",
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ userID: v.string(), taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks',
    describeRoute({
      operationId: 'GetTasks',
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'List all tasks',
      description:
        'Retrieves a list of [tasks](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nTo limit which tasks are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all tasks up to the default `limit`.\n',
      responses: {
        '200': {
          description: 'Success.\nThe response body contains the list of tasks.\n',
          content: {
            'application/json': {
              schema: resolver(TasksSchema),
              examples: {
                basicTypeTaskOutput: {
                  summary: 'Basic output',
                  description:
                    'A sample response body for the `?type=basic` parameter.\n`type=basic` omits some task fields (`createdAt` and `updatedAt`)\nand field values (`org`, `flux`) in the response.\n',
                  value: {
                    links: { self: '/api/v2/tasks?limit=100' },
                    tasks: [
                      {
                        links: {
                          labels: '/api/v2/tasks/09956cbb6d378000/labels',
                          logs: '/api/v2/tasks/09956cbb6d378000/logs',
                          members: '/api/v2/tasks/09956cbb6d378000/members',
                          owners: '/api/v2/tasks/09956cbb6d378000/owners',
                          runs: '/api/v2/tasks/09956cbb6d378000/runs',
                          self: '/api/v2/tasks/09956cbb6d378000',
                        },
                        labels: [],
                        id: '09956cbb6d378000',
                        orgID: '48c88459ee424a04',
                        org: '',
                        ownerID: '0772396d1f411000',
                        name: 'task1',
                        status: 'active',
                        flux: '',
                        every: '30m',
                        latestCompleted: '2022-06-30T15:00:00Z',
                        lastRunStatus: 'success',
                      },
                    ],
                  },
                },
                systemTypeTaskOutput: {
                  summary: 'System output',
                  description:
                    'A sample response body for the `?type=system` parameter.\n`type=system` returns all task fields.\n',
                  value: {
                    links: { self: '/api/v2/tasks?limit=100' },
                    tasks: [
                      {
                        links: {
                          labels: '/api/v2/tasks/09956cbb6d378000/labels',
                          logs: '/api/v2/tasks/09956cbb6d378000/logs',
                          members: '/api/v2/tasks/09956cbb6d378000/members',
                          owners: '/api/v2/tasks/09956cbb6d378000/owners',
                          runs: '/api/v2/tasks/09956cbb6d378000/runs',
                          self: '/api/v2/tasks/09956cbb6d378000',
                        },
                        labels: [],
                        id: '09956cbb6d378000',
                        orgID: '48c88459ee424a04',
                        org: 'my-iot-center',
                        ownerID: '0772396d1f411000',
                        name: 'task1',
                        description: 'IoT Center 90-day environment average.',
                        status: 'active',
                        flux: 'option task = {name: "task1", every: 30m}\n\nfrom(bucket: "iot_center")\n    |> range(start: -90d)\n    |> filter(fn: (r) => r._measurement == "environment")\n    |> aggregateWindow(every: 1h, fn: mean)',
                        every: '30m',
                        latestCompleted: '2022-06-30T15:00:00Z',
                        lastRunStatus: 'success',
                        createdAt: '2022-06-27T15:09:06Z',
                        updatedAt: '2022-06-28T18:10:15Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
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
              v.metadata({ type: 'integer', minimum: -1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sortBy: v.optional(v.literal('name')),
        type: v.optional(v.picklist(['basic', 'system'])),
        scriptID: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    describeRoute({
      operationId: 'PostTasks',
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'Create a task',
      description:
        'Creates a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task) and returns the task.\n\nUse this endpoint to create a scheduled task that runs a Flux script.\n\n#### InfluxDB Cloud\n\n- You can use either `flux` or `scriptID` to provide the task script.\n\n  - `flux`: a string of "raw" Flux that contains task options and the script--for example:\n\n    ```json\n    {\n      "flux": "option task = {name: \\"CPU Total 1 Hour New\\", every: 1h}\\\n      from(bucket: \\"telegraf\\")\n        |> range(start: -1h)\n        |> filter(fn: (r) => (r._measurement == \\"cpu\\"))\n        |> filter(fn: (r) =>\\n\\t\\t(r._field == \\"usage_system\\"))\n        |> filter(fn: (r) => (r.cpu == \\"cpu-total\\"))\n        |> aggregateWindow(every: 1h, fn: max)\n        |> to(bucket: \\"cpu_usage_user_total_1h\\", org: \\"INFLUX_ORG\\")",\n      "status": "active",\n      "description": "This task downsamples CPU data every hour"\n    }\n    ```\n\n  - `scriptID`: the ID of an [invokable script](#tag/Invokable-Scripts)\n    for the task to run.\n    To pass task options when using `scriptID`, pass the options as\n    properties in the request body--for example:\n\n    ```json\n    {\n      "name": "CPU Total 1 Hour New",\n      "description": "This task downsamples CPU data every hour",\n      "every": "1h",\n      "scriptID": "SCRIPT_ID",\n      "scriptParameters":\n        {\n          "rangeStart": "-1h",\n          "bucket": "telegraf",\n          "filterField": "cpu-total"\n        }\n      }\n    ```\n\n#### Limitations:\n\n- You can\'t use `flux` and `scriptID` for the same task.\n\n#### Related guides\n\n- [Get started with tasks](https://docs.influxdata.com/influxdb/cloud/process-data/get-started/)\n- [Create a task](https://docs.influxdata.com/influxdb/cloud/process-data/manage-tasks/create-task/)\n- [Common tasks](https://docs.influxdata.com/influxdb/cloud/process-data/common-tasks/)\n- [Task configuration options](https://docs.influxdata.com/influxdb/cloud/process-data/task-options/)\n',
      responses: {
        '201': {
          description: 'Success. The response body contains a `tasks` list with the new task.',
          content: { 'application/json': { schema: resolver(TaskSchema) } },
        },
        '400': {
          description:
            "Bad request.\nThe response body contains detail about the error.\n\n#### InfluxDB Cloud\n\n- Returns this error if the task doesn't contain one of _`flux`_ or _`scriptID`_.\n- Returns this error if the task contains _`flux`_ _and_ _`scriptID`_.\n",
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                fluxAndScriptError: {
                  summary: "The request body can't contain both flux and scriptID",
                  value: {
                    code: 'invalid',
                    message: 'failed to decode request: can not provide both scriptID and flux',
                  },
                },
                missingFluxError: {
                  summary:
                    'The request body requires either a flux parameter or scriptID parameter',
                  value: { code: 'invalid', message: 'failed to decode request: flux required' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', TaskCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskID',
    describeRoute({
      operationId: 'GetTasksID',
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'Retrieve a task',
      description:
        'Retrieves a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n',
      responses: {
        '200': {
          description: 'Success. The response body contains the task.',
          content: { 'application/json': { schema: resolver(TaskSchema) } },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:taskID',
    describeRoute({
      operationId: 'DeleteTasksID',
      tags: ['Tasks'],
      summary: 'Delete a task',
      description:
        'Deletes a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task) and associated records.\n\nUse this endpoint to delete a task and all associated records (task runs, logs, and labels).\nOnce the task is deleted, InfluxDB cancels all scheduled runs of the task.\n\nIf you want to disable a task instead of delete it, [update the task status to `inactive`](#operation/PatchTasksID).\n',
      responses: {
        '204': {
          description: 'Success. The task and task runs are deleted. Scheduled runs are canceled.',
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tasks/:taskID',
    describeRoute({
      operationId: 'PatchTasksID',
      tags: ['Tasks'],
      summary: 'Update a task',
      description:
        'Updates a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task),\nand then cancels all scheduled runs of the task.\n\nUse this endpoint to set, modify, or clear task properties--for example: `cron`, `name`, `flux`, `status`.\nOnce InfluxDB applies the update, it cancels all previously scheduled runs of the task.\n\nTo update a task, pass an object that contains the updated key-value pairs.\nTo activate or inactivate a task, set the `status` property.\n_`"status": "inactive"`_ cancels scheduled runs and prevents manual runs of the task.\n\n#### InfluxDB Cloud\n\n- Use either `flux` or `scriptID` to provide the task script.\n\n  - `flux`: a string of "raw" Flux that contains task options and the script--for example:\n\n    ```json\n    {\n      "flux": "option task = {name: \\"CPU Total 1 Hour New\\", every: 1h}\\\n      from(bucket: \\"telegraf\\")\n        |> range(start: -1h)\n        |> filter(fn: (r) => (r._measurement == \\"cpu\\"))\n        |> filter(fn: (r) =>\\n\\t\\t(r._field == \\"usage_system\\"))\n        |> filter(fn: (r) => (r.cpu == \\"cpu-total\\"))\n        |> aggregateWindow(every: 1h, fn: max)\n        |> to(bucket: \\"cpu_usage_user_total_1h\\", org: \\"INFLUX_ORG\\")",\n      "status": "active",\n      "description": "This task downsamples CPU data every hour"\n    }\n    ```\n\n  - `scriptID`: the ID of an [invokable script](#tag/Invokable-Scripts)\n    for the task to run.\n    To pass task options when using `scriptID`, pass the options as\n    properties in the request body--for example:\n\n    ```json\n    {\n      "name": "CPU Total 1 Hour New",\n      "description": "This task downsamples CPU data every hour",\n      "every": "1h",\n      "scriptID": "SCRIPT_ID",\n      "scriptParameters":\n        {\n          "rangeStart": "-1h",\n          "bucket": "telegraf",\n          "filterField": "cpu-total"\n        }\n      }\n    ```\n\n#### Limitations:\n\n- You can\'t use `flux` and `scriptID` for the same task.\n',
      responses: {
        '200': {
          description: 'Success. The response body contains the updated task.',
          content: { 'application/json': { schema: resolver(TaskSchema) } },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ taskID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', TaskUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
