import { Elysia, t } from 'elysia'
import {
  AddResourceMemberRequestBodySchema,
  ErrorSchema,
  LabelSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LinkSchema,
  LinksSchema,
  LogEventSchema,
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
  TaskStatusTypeSchema,
  TaskUpdateRequestSchema,
  TasksSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    AddResourceMemberRequestBody: AddResourceMemberRequestBodySchema,
    Error: ErrorSchema,
    Label: LabelSchema,
    LabelMapping: LabelMappingSchema,
    LabelResponse: LabelResponseSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    LogEvent: LogEventSchema,
    Logs: LogsSchema,
    ResourceMember: ResourceMemberSchema,
    ResourceMembers: ResourceMembersSchema,
    ResourceOwner: ResourceOwnerSchema,
    ResourceOwners: ResourceOwnersSchema,
    Run: RunSchema,
    RunManually: RunManuallySchema,
    Runs: RunsSchema,
    Task: TaskSchema,
    TaskCreateRequest: TaskCreateRequestSchema,
    TaskStatusType: TaskStatusTypeSchema,
    TaskUpdateRequest: TaskUpdateRequestSchema,
    Tasks: TasksSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/tasks/:taskID/runs', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDRunsParams,
    query: TasksModel.GetTasksIDRunsQuery,
    headers: TasksModel.GetTasksIDRunsHeaders,
    response: {
      200: 'Runs',
      401: TasksModel.GetTasksIDRunsResponse401,
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'List runs for a task',
      description:
        'Retrieves a list of runs for a [task](https://docs.influxdata.com/influxdb/cloud/process-data/).\n\nTo limit which task runs are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all task runs up to the default `limit`.\n',
      operationId: 'GetTasksIDRuns',
    },
  })
  .post('/tasks/:taskID/runs', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PostTasksIDRunsParams,
    headers: TasksModel.PostTasksIDRunsHeaders,
    body: 'RunManually',
    response: {
      201: 'Run',
      401: TasksModel.PostTasksIDRunsResponse401,
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'Start a task run, overriding the schedule',
      description:
        'Schedules a task run to start immediately, ignoring scheduled runs.\n\nUse this endpoint to manually start a task run.\nScheduled runs will continue to run as scheduled.\nThis may result in concurrently running tasks.\n\nTo _retry_ a previous run (and avoid creating a new run),\nuse the [`POST /api/v2/tasks/{taskID}/runs/{runID}/retry` endpoint](#operation/PostTasksIDRunsIDRetry).\n',
      operationId: 'PostTasksIDRuns',
    },
  })
  .get('/tasks/:taskID/runs/:runID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDRunsIDParams,
    headers: TasksModel.GetTasksIDRunsIDHeaders,
    response: {
      200: 'Run',
      400: 'Error',
      401: TasksModel.GetTasksIDRunsIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Retrieve a run for a task.',
      description:
        'Retrieves a specific run for a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nUse this endpoint to retrieve detail and logs for a specific task run.\n',
      operationId: 'GetTasksIDRunsID',
    },
  })
  .delete('/tasks/:taskID/runs/:runID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.DeleteTasksIDRunsIDParams,
    headers: TasksModel.DeleteTasksIDRunsIDHeaders,
    response: {
      204: t.Void(),
      400: 'Error',
      401: TasksModel.DeleteTasksIDRunsIDResponse401,
      404: 'Error',
      405: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Cancel a running task',
      description:
        "Cancels a running [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nUse this endpoint with InfluxDB OSS to cancel a running task.\n\n#### InfluxDB Cloud\n\n- Doesn't support this operation.\n",
      operationId: 'DeleteTasksIDRunsID',
    },
  })
  .post('/tasks/:taskID/runs/:runID/retry', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PostTasksIDRunsIDRetryParams,
    headers: TasksModel.PostTasksIDRunsIDRetryHeaders,
    response: {
      200: 'Run',
      400: 'Error',
      401: TasksModel.PostTasksIDRunsIDRetryResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Retry a task run',
      description:
        'Queues a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task)  run to\nretry and returns the scheduled run.\n\nTo manually start a _new_ task run, use the\n[`POST /api/v2/tasks/{taskID}/runs` endpoint](#operation/PostTasksIDRuns).\n\n#### Limitations\n\n- The task must be _active_ (`status: "active"`).\n',
      operationId: 'PostTasksIDRunsIDRetry',
    },
  })
  .get('/tasks/:taskID/logs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDLogsParams,
    headers: TasksModel.GetTasksIDLogsHeaders,
    response: {
      200: 'Logs',
      400: 'Error',
      401: TasksModel.GetTasksIDLogsResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a task',
      description:
        'Retrieves a list of all logs for a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nWhen an InfluxDB task runs, a “run” record is created in the task’s history.\nLogs associated with each run provide relevant log messages, timestamps, and the exit status of the run attempt.\n\nUse this endpoint to retrieve only the log events for a task,\nwithout additional task metadata.\n',
      operationId: 'GetTasksIDLogs',
    },
  })
  .get('/tasks/:taskID/runs/:runID/logs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDRunsIDLogsParams,
    headers: TasksModel.GetTasksIDRunsIDLogsHeaders,
    response: {
      200: 'Logs',
      400: 'Error',
      401: TasksModel.GetTasksIDRunsIDLogsResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a run',
      description:
        'Retrieves all logs for a task run.\nA log is a list of run events with `runID`, `time`, and `message` properties.\n\nUse this endpoint to help analyze task performance and troubleshoot failed task runs.\n',
      operationId: 'GetTasksIDRunsIDLogs',
    },
  })
  .get('/tasks/:taskID/labels', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDLabelsParams,
    headers: TasksModel.GetTasksIDLabelsHeaders,
    response: {
      200: 'LabelsResponse',
      400: 'Error',
      401: TasksModel.GetTasksIDLabelsResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'List labels for a task',
      description:
        'Retrieves a list of all labels for a task.\n\nLabels may be used for grouping and filtering tasks.\n',
      operationId: 'GetTasksIDLabels',
    },
  })
  .post('/tasks/:taskID/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PostTasksIDLabelsParams,
    headers: TasksModel.PostTasksIDLabelsHeaders,
    body: 'LabelMapping',
    response: {
      201: 'LabelResponse',
      400: 'Error',
      401: TasksModel.PostTasksIDLabelsResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Add a label to a task',
      description:
        'Adds a label to a task.\n\nUse this endpoint to add a label that you can use to filter tasks in the InfluxDB UI.\n',
      operationId: 'PostTasksIDLabels',
    },
  })
  .delete('/tasks/:taskID/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.DeleteTasksIDLabelsIDParams,
    headers: TasksModel.DeleteTasksIDLabelsIDHeaders,
    response: {
      204: t.Void(),
      400: 'Error',
      401: TasksModel.DeleteTasksIDLabelsIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Delete a label from a task',
      description: 'Deletes a label from a task.\n',
      operationId: 'DeleteTasksIDLabelsID',
    },
  })
  .get('/tasks/:taskID/members', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDMembersParams,
    headers: TasksModel.GetTasksIDMembersHeaders,
    response: { 200: 'ResourceMembers', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'List all task members',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nLists all users that have the `member` role for the specified [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n",
      operationId: 'GetTasksIDMembers',
    },
  })
  .post('/tasks/:taskID/members', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PostTasksIDMembersParams,
    headers: TasksModel.PostTasksIDMembersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: { 201: 'ResourceMember', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Add a member to a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nAdds a user to members of a task and returns the member.\n",
      operationId: 'PostTasksIDMembers',
    },
  })
  .delete('/tasks/:taskID/members/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.DeleteTasksIDMembersIDParams,
    headers: TasksModel.DeleteTasksIDMembersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Remove a member from a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nRemoves a member from a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n",
      operationId: 'DeleteTasksIDMembersID',
    },
  })
  .get('/tasks/:taskID/owners', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDOwnersParams,
    headers: TasksModel.GetTasksIDOwnersHeaders,
    response: {
      200: 'ResourceOwners',
      401: TasksModel.GetTasksIDOwnersResponse401,
      422: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'List all owners of a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nRetrieves all users that have owner permission for a task.\n",
      operationId: 'GetTasksIDOwners',
    },
  })
  .post('/tasks/:taskID/owners', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PostTasksIDOwnersParams,
    headers: TasksModel.PostTasksIDOwnersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: {
      201: 'ResourceOwner',
      401: TasksModel.PostTasksIDOwnersResponse401,
      422: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Add an owner for a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nAssigns a task `owner` role to a user.\n\nUse this endpoint to create a _resource owner_ for the task.\nA _resource owner_ is a user with `role: owner` for a specific resource.\n",
      operationId: 'PostTasksIDOwners',
    },
  })
  .delete('/tasks/:taskID/owners/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.DeleteTasksIDOwnersIDParams,
    headers: TasksModel.DeleteTasksIDOwnersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Remove an owner from a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n",
      operationId: 'DeleteTasksIDOwnersID',
    },
  })
  .get('/tasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TasksModel.GetTasksQuery,
    headers: TasksModel.GetTasksHeaders,
    response: { 200: 'Tasks', 401: TasksModel.GetTasksResponse401, 500: 'Error', default: 'Error' },
    detail: {
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'List all tasks',
      description:
        'Retrieves a list of [tasks](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nTo limit which tasks are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all tasks up to the default `limit`.\n',
      operationId: 'GetTasks',
    },
  })
  .post('/tasks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TasksModel.PostTasksHeaders,
    body: 'TaskCreateRequest',
    response: {
      201: 'Task',
      400: 'Error',
      401: TasksModel.PostTasksResponse401,
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'Create a task',
      description:
        'Creates a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task) and returns the task.\n\nUse this endpoint to create a scheduled task that runs a Flux script.\n\n#### InfluxDB Cloud\n\n- You can use either `flux` or `scriptID` to provide the task script.\n\n  - `flux`: a string of "raw" Flux that contains task options and the script--for example:\n\n    ```json\n    {\n      "flux": "option task = {name: \\"CPU Total 1 Hour New\\", every: 1h}\\\n      from(bucket: \\"telegraf\\")\n        |> range(start: -1h)\n        |> filter(fn: (r) => (r._measurement == \\"cpu\\"))\n        |> filter(fn: (r) =>\\n\\t\\t(r._field == \\"usage_system\\"))\n        |> filter(fn: (r) => (r.cpu == \\"cpu-total\\"))\n        |> aggregateWindow(every: 1h, fn: max)\n        |> to(bucket: \\"cpu_usage_user_total_1h\\", org: \\"INFLUX_ORG\\")",\n      "status": "active",\n      "description": "This task downsamples CPU data every hour"\n    }\n    ```\n\n  - `scriptID`: the ID of an [invokable script](#tag/Invokable-Scripts)\n    for the task to run.\n    To pass task options when using `scriptID`, pass the options as\n    properties in the request body--for example:\n\n    ```json\n    {\n      "name": "CPU Total 1 Hour New",\n      "description": "This task downsamples CPU data every hour",\n      "every": "1h",\n      "scriptID": "SCRIPT_ID",\n      "scriptParameters":\n        {\n          "rangeStart": "-1h",\n          "bucket": "telegraf",\n          "filterField": "cpu-total"\n        }\n      }\n    ```\n\n#### Limitations:\n\n- You can\'t use `flux` and `scriptID` for the same task.\n\n#### Related guides\n\n- [Get started with tasks](https://docs.influxdata.com/influxdb/cloud/process-data/get-started/)\n- [Create a task](https://docs.influxdata.com/influxdb/cloud/process-data/manage-tasks/create-task/)\n- [Common tasks](https://docs.influxdata.com/influxdb/cloud/process-data/common-tasks/)\n- [Task configuration options](https://docs.influxdata.com/influxdb/cloud/process-data/task-options/)\n',
      operationId: 'PostTasks',
    },
  })
  .get('/tasks/:taskID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDParams,
    headers: TasksModel.GetTasksIDHeaders,
    response: {
      200: 'Task',
      400: 'Error',
      401: TasksModel.GetTasksIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'Retrieve a task',
      description:
        'Retrieves a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n',
      operationId: 'GetTasksID',
    },
  })
  .delete('/tasks/:taskID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.DeleteTasksIDParams,
    headers: TasksModel.DeleteTasksIDHeaders,
    response: {
      204: t.Void(),
      400: 'Error',
      401: TasksModel.DeleteTasksIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Delete a task',
      description:
        'Deletes a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task) and associated records.\n\nUse this endpoint to delete a task and all associated records (task runs, logs, and labels).\nOnce the task is deleted, InfluxDB cancels all scheduled runs of the task.\n\nIf you want to disable a task instead of delete it, [update the task status to `inactive`](#operation/PatchTasksID).\n',
      operationId: 'DeleteTasksID',
    },
  })
  .patch('/tasks/:taskID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PatchTasksIDParams,
    headers: TasksModel.PatchTasksIDHeaders,
    body: 'TaskUpdateRequest',
    response: {
      200: 'Task',
      400: 'Error',
      401: TasksModel.PatchTasksIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Update a task',
      description:
        'Updates a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task),\nand then cancels all scheduled runs of the task.\n\nUse this endpoint to set, modify, or clear task properties--for example: `cron`, `name`, `flux`, `status`.\nOnce InfluxDB applies the update, it cancels all previously scheduled runs of the task.\n\nTo update a task, pass an object that contains the updated key-value pairs.\nTo activate or inactivate a task, set the `status` property.\n_`"status": "inactive"`_ cancels scheduled runs and prevents manual runs of the task.\n\n#### InfluxDB Cloud\n\n- Use either `flux` or `scriptID` to provide the task script.\n\n  - `flux`: a string of "raw" Flux that contains task options and the script--for example:\n\n    ```json\n    {\n      "flux": "option task = {name: \\"CPU Total 1 Hour New\\", every: 1h}\\\n      from(bucket: \\"telegraf\\")\n        |> range(start: -1h)\n        |> filter(fn: (r) => (r._measurement == \\"cpu\\"))\n        |> filter(fn: (r) =>\\n\\t\\t(r._field == \\"usage_system\\"))\n        |> filter(fn: (r) => (r.cpu == \\"cpu-total\\"))\n        |> aggregateWindow(every: 1h, fn: max)\n        |> to(bucket: \\"cpu_usage_user_total_1h\\", org: \\"INFLUX_ORG\\")",\n      "status": "active",\n      "description": "This task downsamples CPU data every hour"\n    }\n    ```\n\n  - `scriptID`: the ID of an [invokable script](#tag/Invokable-Scripts)\n    for the task to run.\n    To pass task options when using `scriptID`, pass the options as\n    properties in the request body--for example:\n\n    ```json\n    {\n      "name": "CPU Total 1 Hour New",\n      "description": "This task downsamples CPU data every hour",\n      "every": "1h",\n      "scriptID": "SCRIPT_ID",\n      "scriptParameters":\n        {\n          "rangeStart": "-1h",\n          "bucket": "telegraf",\n          "filterField": "cpu-total"\n        }\n      }\n    ```\n\n#### Limitations:\n\n- You can\'t use `flux` and `scriptID` for the same task.\n',
      operationId: 'PatchTasksID',
    },
  })
