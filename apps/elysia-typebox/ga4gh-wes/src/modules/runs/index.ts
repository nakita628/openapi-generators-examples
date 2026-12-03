import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  LogSchema,
  RunIdSchema,
  RunListResponseSchema,
  RunLogSchema,
  RunRequestSchema,
  RunStatusSchema,
  RunSummarySchema,
  StateSchema,
  TaskListResponseSchema,
  TaskLogSchema,
} from '../../components/schemas'
import { RunsModel } from './model'

export const runs = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    Log: LogSchema,
    RunId: RunIdSchema,
    RunListResponse: RunListResponseSchema,
    RunLog: RunLogSchema,
    RunRequest: RunRequestSchema,
    RunStatus: RunStatusSchema,
    RunSummary: RunSummarySchema,
    State: StateSchema,
    TaskListResponse: TaskListResponseSchema,
    TaskLog: TaskLogSchema,
  })
  .get('/runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: RunsModel.ListRunsQuery,
    response: {
      200: 'RunListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workflow Runs'],
      summary: 'ListRuns',
      description:
        'This list should be provided in a stable ordering. (The actual ordering is implementation dependent.) When paging through the list, the client should not make assumptions about live updates, but should assume the contents of the list reflect the workflow list at the moment that the first page is requested.  To monitor a specific workflow run, use GetRunStatus or GetRunLog.',
      operationId: 'ListRuns',
    },
  })
  .post('/runs', ({ body }) => { throw new Error('Not implemented') }, {
    body: RunsModel.RunWorkflowBody,
    response: {
      200: 'RunId',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workflow Runs'],
      summary: 'RunWorkflow',
      description:
        'This endpoint creates a new workflow run and returns a `RunId` to monitor its progress.\nThe `workflow_attachment` array may be used to upload files that are required to execute the workflow, including the primary workflow, tools imported by the workflow, other files referenced by the workflow, or files which are part of the input.  The implementation should stage these files to a temporary directory and execute the workflow from there. These parts must have a Content-Disposition header with a "filename" provided for each part.  Filenames may include subdirectories, but must not include references to parent directories with \'..\' -- implementations should guard against maliciously constructed filenames.\nThe `workflow_url` is either an absolute URL to a workflow file that is accessible by the WES endpoint, or a relative URL corresponding to one of the files attached using `workflow_attachment`.\nThe `workflow_params` JSON object specifies input parameters, such as input files.  The exact format of the JSON object depends on the conventions of the workflow language being used.  Input files should either be absolute URLs, or relative URLs corresponding to files uploaded using `workflow_attachment`.  The WES endpoint must understand and be able to access URLs supplied in the input.  This is implementation specific.\nThe `workflow_type` is the type of workflow language and must be "CWL" or "WDL" currently (or another alternative supported by this WES instance).\nThe `workflow_type_version` is the version of the workflow language submitted and must be one supported by this WES instance.\nThe `workflow_engine` is the engine that supports the workflow_type and must be supported by this WES instance.\nThe `workflow_engine_version` is the version of workflow engine and must be supported by this WES instance.\nSee the `RunRequest` schema documentation for complete field descriptions.',
      operationId: 'RunWorkflow',
    },
  })
  .get('/runs/:run_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RunsModel.GetRunLogParams,
    response: {
      200: 'RunLog',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workflow Runs'],
      summary: 'GetRunLog',
      description:
        'This endpoint provides detailed information about a given workflow run. The returned result has information about the outputs produced by this workflow (if available), a log object which allows the stderr and stdout to be retrieved, a log array so stderr/stdout for individual tasks can be retrieved, and the overall state of the workflow run (e.g. RUNNING, see the State section).',
      operationId: 'GetRunLog',
    },
  })
  .get('/runs/:run_id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: RunsModel.GetRunStatusParams,
    response: {
      200: 'RunStatus',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workflow Runs'],
      summary: 'GetRunStatus',
      description:
        'This provides an abbreviated (and likely fast depending on implementation) status of the running workflow, returning a simple result with the  overall state of the workflow run (e.g. RUNNING, see the State section).',
      operationId: 'GetRunStatus',
    },
  })
  .get('/runs/:run_id/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RunsModel.ListTasksParams,
    query: RunsModel.ListTasksQuery,
    response: {
      200: 'TaskListResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workflow Runs'],
      summary: 'ListTasks',
      description:
        'This endpoint provides a paginated list of tasks that were executed as part of a given workflow run. Task ordering should be the same as what would be returned in a `RunLog` response body.',
      operationId: 'ListTasks',
    },
  })
  .get('/runs/:run_id/tasks/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RunsModel.GetTaskParams,
    response: {
      200: 'TaskLog',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workflow Runs'],
      summary: 'GetTask',
      description:
        'This endpoint provides a mechanism to retrieve information on a specific task, if it exists',
      operationId: 'GetTask',
    },
  })
  .post('/runs/:run_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: RunsModel.CancelRunParams,
    response: {
      200: 'RunId',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workflow Runs'],
      summary: 'CancelRun',
      description: 'Cancel a running workflow.',
      operationId: 'CancelRun',
    },
  })
