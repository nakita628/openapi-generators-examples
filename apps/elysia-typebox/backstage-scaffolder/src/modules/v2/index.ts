import { Elysia, t } from 'elysia'
import {
  ActionSchema,
  ActionExampleSchema,
  DryRunResultSchema,
  JsonObjectSchema,
  ListActionsResponseSchema,
  ListTasksResponseSchema,
  ListTemplatingExtensionsResponseSchema,
  ScaffolderScaffoldOptionsSchema,
  ScaffolderUsageExampleSchema,
  SerializedFileSchema,
  SerializedTaskSchema,
  SerializedTaskEventSchema,
  TaskEventTypeSchema,
  TaskStatusSchema,
  TemplateFilterSchema,
  TemplateGlobalFunctionSchema,
  TemplateGlobalValueSchema,
  TemplateParameterSchemaSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    Action: ActionSchema,
    ActionExample: ActionExampleSchema,
    DryRunResult: DryRunResultSchema,
    JsonObject: JsonObjectSchema,
    ListActionsResponse: ListActionsResponseSchema,
    ListTasksResponse: ListTasksResponseSchema,
    ListTemplatingExtensionsResponse: ListTemplatingExtensionsResponseSchema,
    ScaffolderScaffoldOptions: ScaffolderScaffoldOptionsSchema,
    ScaffolderUsageExample: ScaffolderUsageExampleSchema,
    SerializedFile: SerializedFileSchema,
    SerializedTask: SerializedTaskSchema,
    SerializedTaskEvent: SerializedTaskEventSchema,
    TaskEventType: TaskEventTypeSchema,
    TaskStatus: TaskStatusSchema,
    TemplateFilter: TemplateFilterSchema,
    TemplateGlobalFunction: TemplateGlobalFunctionSchema,
    TemplateGlobalValue: TemplateGlobalValueSchema,
    TemplateParameterSchema: TemplateParameterSchemaSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/v2/templates/:namespace/:kind/:name/parameter-schema', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetTemplateParameterSchemaParams,
    response: { 200: 'TemplateParameterSchema', 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['Templates'],
      description: 'Get template parameter schema.',
      operationId: 'GetTemplateParameterSchema',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/v2/actions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListActionsResponse' },
    detail: {
      tags: ['Actions'],
      description: 'Returns a list of all installed actions.',
      operationId: 'ListActions',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/v2/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListTasksQuery,
    response: { 200: 'ListTasksResponse', 400: t.Void() },
    detail: {
      tags: ['Tasks'],
      description: 'Returns a list of tasks, filtering by ownership and/or status if given.',
      operationId: 'ListTasks',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/v2/tasks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScaffolderScaffoldOptions',
    response: { 201: V2Model.ScaffoldResponse201, 400: V2Model.ScaffoldResponse400 },
    detail: {
      tags: ['Tasks'],
      description:
        'Executes the scaffolding of a component, given a template and its\nparameter values.',
      operationId: 'Scaffold',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/v2/tasks/:taskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetTaskParams,
    response: { 200: 'SerializedTask', 403: t.Void() },
    detail: {
      tags: ['Tasks'],
      description: 'Get a task by ID.',
      operationId: 'GetTask',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/v2/tasks/:taskId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.CancelTaskParams,
    response: { 200: V2Model.CancelTaskResponse200 },
    detail: {
      tags: ['Tasks'],
      description: 'Sends a signal to a task broker to cancel the running task by taskId.',
      operationId: 'CancelTask',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/v2/tasks/:taskId/retry', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.RetryParams,
    body: V2Model.RetryBody,
    response: { 201: V2Model.RetryResponse201, 400: V2Model.RetryResponse400, 409: t.Void() },
    detail: {
      tags: ['Tasks'],
      description: 'Starts the task again from the point where it failed.',
      operationId: 'Retry',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/v2/tasks/:taskId/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.StreamLogsPollingParams,
    query: V2Model.StreamLogsPollingQuery,
    response: { 200: V2Model.StreamLogsPollingResponse200, 403: t.Void() },
    detail: {
      tags: ['Tasks'],
      description: 'Get events for a task by ID.',
      operationId: 'StreamLogsPolling',
    },
  })
  .post('/v2/dry-run', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.DryRunBody,
    response: { 200: V2Model.DryRunResponse200, 400: V2Model.DryRunResponse400 },
    detail: {
      tags: ['Templates'],
      description: 'Perform a dry-run of a template',
      operationId: 'DryRun',
    },
  })
  .post('/v2/autocomplete/:provider/:resource', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.AutocompleteParams,
    body: V2Model.AutocompleteBody,
    response: { 200: V2Model.AutocompleteResponse200, 400: V2Model.AutocompleteResponse400 },
    detail: {
      tags: ['Autocomplete providers'],
      description: 'Perform an autocomplete for the given provider and resource.',
      operationId: 'Autocomplete',
    },
  })
  .get('/v2/templating-extensions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListTemplatingExtensionsResponse' },
    detail: {
      tags: ['Templating extensions'],
      description: 'Returns a structure describing the available templating extensions.',
      operationId: 'ListTemplatingExtensions',
      security: [{}, { JWT: [] }],
    },
  })
