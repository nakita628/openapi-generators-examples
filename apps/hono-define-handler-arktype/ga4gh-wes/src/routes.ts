import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const WorkflowTypeVersionSchema = type({
  'workflow_type_version?': type('string[]').describe(
    'an array of one or more acceptable types for the `workflow_type`',
  ),
}).describe('Available workflow types supported by a given instance of the service.')

export type WorkflowTypeVersion = typeof WorkflowTypeVersionSchema.infer

export const WorkflowEngineVersionSchema = type({
  'workflow_engine_version?': type('string[]').describe(
    'An array of one or more acceptable engines versions for the `workflow_engine`',
  ),
}).describe('Available workflow engine versions supported by a given instance of the service.')

export type WorkflowEngineVersion = typeof WorkflowEngineVersionSchema.infer

export const DefaultWorkflowEngineParameterSchema = type({
  'name?': type('string').describe('The name of the parameter'),
  'type?': type('string').describe('Describes the type of the parameter, e.g. float.'),
  'default_value?': type('string').describe(
    'The stringified version of the default parameter. e.g. "2.45".',
  ),
}).describe('A message that allows one to describe default parameters for a workflow engine.')

export type DefaultWorkflowEngineParameter = typeof DefaultWorkflowEngineParameterSchema.infer

export const ServiceInfoSchema = type(
  type({
    id: type('string').describe(
      'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
    ),
    name: type('string').describe('Name of this service. Should be human readable.'),
    type: type({
      group: type('string').describe(
        "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
      ),
      artifact: type('string').describe(
        'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
      ),
      version: type('string').describe(
        'Version of the API or specification. GA4GH specifications use semantic versioning.',
      ),
    }).describe('Type of a GA4GH service'),
    'description?': type('string').describe(
      'Description of the service. Should be human readable and provide information about the service.',
    ),
    organization: type({
      name: type('string').describe('Name of the organization responsible for the service'),
      url: type('string.url').describe('URL of the website of the organization (RFC 3986 format)'),
    }).describe('Organization providing the service'),
    'contactUrl?': type('string.url').describe(
      'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
    ),
    'documentationUrl?': type('string.url').describe(
      'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
    ),
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
    ),
    'updatedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Timestamp describing when the service was last updated (RFC 3339 format)'),
    'environment?': type('string').describe(
      'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
    ),
    version: type('string').describe(
      'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
    ),
  }).describe('GA4GH service'),
).and(
  type({
    workflow_type_versions: type({ '[string]': WorkflowTypeVersionSchema }),
    supported_wes_versions: type('string[]').describe(
      'The version(s) of the WES schema supported by this service',
    ),
    supported_filesystem_protocols: type('string[]').describe(
      "The filesystem protocols supported by this service, currently these may include common protocols using the terms 'http', 'https', 'sftp', 's3', 'gs', 'file', or 'synapse', but others  are possible and the terms beyond these core protocols are currently not fixed.   This section reports those protocols (either common or not) supported by this WES service.",
    ),
    workflow_engine_versions: type({ '[string]': WorkflowEngineVersionSchema }),
    default_workflow_engine_parameters: type(DefaultWorkflowEngineParameterSchema)
      .array()
      .describe(
        'Each workflow engine can present additional parameters that can be sent to the workflow engine. This message will list the default values, and their types for each workflow engine.',
      ),
    system_state_counts: type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
    auth_instructions_url: type('string').describe(
      'A web page URL with human-readable instructions on how to get an authorization token for use with a specific WES endpoint.',
    ),
    tags: type({ '[string]': 'string' }).describe(
      'Tags containing useful information about the WES service.',
    ),
  }),
)

export type ServiceInfo = typeof ServiceInfoSchema.infer

export const RunIdSchema = type({ 'run_id?': type('string').describe('workflow run ID') })

export type RunId = typeof RunIdSchema.infer

export const StateSchema = type(
  "'UNKNOWN' | 'QUEUED' | 'INITIALIZING' | 'RUNNING' | 'PAUSED' | 'COMPLETE' | 'EXECUTOR_ERROR' | 'SYSTEM_ERROR' | 'CANCELED' | 'CANCELING' | 'PREEMPTED'",
).describe(
  "State can take any of the following values:\n\n  + UNKNOWN: The state of the task is unknown. This provides a safe default for messages where this field is missing, for example, so that a missing field does not accidentally imply that the state is QUEUED.\n\n  + QUEUED: The task is queued.\n\n  + INITIALIZING: The task has been assigned to a worker and is currently preparing to run. For example, the worker may be turning on, downloading input files, etc.\n\n  + RUNNING: The task is running. Input files are downloaded and the first Executor has been started.\n\n  + PAUSED: The task is paused. An implementation may have the ability to pause a task, but this is not required.\n\n  + COMPLETE: The task has completed running. Executors have exited without error\n  and output files have been successfully uploaded.\n\n  + EXECUTOR_ERROR: The task encountered an error in one of the Executor processes. Generally,\nthis means that an Executor exited with a non-zero exit code.\n\n  + SYSTEM_ERROR: The task was stopped due to a system error, but not from an Executor,\nfor example an upload failed due to network issues, the worker's ran out of disk space, etc.\n\n  + CANCELED: The task was canceled by the user.\n\n  + CANCELING: The task was canceled by the user, and is in the process of stopping.\n\n  + PREEMPTED: The task is stopped (preempted) by the system. The reasons for this would be tied to\nthe specific system running the job. Generally, this means that the system reclaimed the compute\ncapacity for reallocation.\n",
)

export type State = typeof StateSchema.infer

export const RunStatusSchema = type({ run_id: 'string', 'state?': StateSchema }).describe(
  'State information of a workflow run',
)

export type RunStatus = typeof RunStatusSchema.infer

export const RunSummarySchema = type(RunStatusSchema)
  .and(
    type({
      'start_time?': type('string').describe(
        'When the run started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
      ),
      'end_time?': type('string').describe(
        'When the run stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
      ),
      tags: type({ '[string]': 'string' }).describe(
        'Arbitrary key/value tags added by the client during run creation',
      ),
    }),
  )
  .describe('Small description of a workflow run')

export type RunSummary = typeof RunSummarySchema.infer

export const RunRequestSchema = type({
  'workflow_params?': type({}).describe(
    'OPTIONAL\nThe workflow run parameterizations (JSON encoded), including input and output file locations',
  ),
  workflow_type: type('string').describe(
    'REQUIRED\nThe workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
  ),
  workflow_type_version: type('string').describe(
    'REQUIRED\nThe workflow descriptor type version, must be one supported by this WES instance',
  ),
  'tags?': type({ '[string]': 'string' }).describe(
    'OPTIONAL\nArbitrary key-value tags to associate with the workflow run for organization, tracking, or metadata purposes. Examples include experiment names, user identifiers, sample IDs, or project codes.',
  ),
  'workflow_engine_parameters?': type({ '[string]': 'string' }).describe(
    'OPTIONAL\nAdditional engine-specific parameters to pass to the workflow engine.',
  ),
  'workflow_engine?': type('string').describe(
    'OPTIONAL\nThe workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
  ),
  'workflow_engine_version?': type('string').describe(
    'OPTIONAL\nThe workflow engine version, must be one supported by this WES instance. If workflow_engine is provided, but workflow_engine_version is not, servers can make no assumptions with regard to the engine version the WES instance uses to process the request if  that WES instance supports multiple versions of the requested engine.',
  ),
  workflow_url: type('string').describe(
    'REQUIRED\nThe primary workflow document. When `workflow_attachments` is used to attach files, the `workflow_url` may be a relative path to one of the attachments.',
  ),
}).describe(
  'To execute a workflow, send a run request including all the details needed to begin downloading\nand executing a given workflow.\nIf workflow_engine and workflow_engine_version are not provided, servers can use the most recent workflow_engine_version of workflow_engine that WES instance uses to process the request if \nsupports for the requested workflow_type.',
)

export type RunRequest = typeof RunRequestSchema.infer

export const LogSchema = type({
  'name?': type('string').describe('The task or workflow name'),
  'cmd?': type('string[]').describe('The command line that was executed'),
  'start_time?': type('string').describe(
    'When the command started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
  ),
  'end_time?': type('string').describe(
    'When the command stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
  ),
  'stdout?': type('string').describe(
    'A URL to retrieve standard output logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
  ),
  'stderr?': type('string').describe(
    'A URL to retrieve standard error logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
  ),
  'exit_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Exit code of the program',
  ),
  'system_logs?': type('string[]').describe(
    'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a workflow.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
  ),
}).describe('Log and other info')

export type Log = typeof LogSchema.infer

export const TaskLogSchema = type(LogSchema)
  .and(
    type({
      'id?': type('string').describe('A unique identifier which may be used to reference the task'),
      'system_logs?': type('string[]').describe(
        'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a task.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include the name of the host\nwhere the task is executing, an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
      ),
      'tes_uri?': type('string').describe(
        'An optional URL pointing to an extended task definition defined by a [TES api](https://github.com/ga4gh/task-execution-schemas)',
      ),
    }),
  )
  .describe('Runtime information for a given task')

export type TaskLog = typeof TaskLogSchema.infer

export const RunLogSchema = type({
  'run_id?': type('string').describe('workflow run ID'),
  'request?': RunRequestSchema,
  'state?': StateSchema,
  'run_log?': LogSchema,
  'task_logs_url?': type('string').describe(
    'A reference to the complete url which may be used to obtain a paginated list of task logs for this workflow',
  ),
  'task_logs?': type(type(type(LogSchema).or(TaskLogSchema)).array())
    .or('null')
    .describe(
      'The logs, and other key info like timing and exit code, for each step in the workflow run. This field is deprecated and the `task_logs_url` should be used to retrieve a paginated list of steps from the workflow run. This field will be removed in the next major version of the  specification (2.0.0)',
    ),
  'outputs?': type({}).describe('The outputs from the workflow run.'),
})

export type RunLog = typeof RunLogSchema.infer

export const TaskListResponseSchema = type({
  'task_logs?': type(TaskLogSchema)
    .array()
    .describe(
      'The logs, and other key info like timing and exit code, for each step in the workflow run.',
    ),
  'next_page_token?': type('string').describe(
    'A token which may be supplied as `page_token` in workflow run task list request to get the next page of results.  An empty string indicates there are no more items to return.',
  ),
}).describe(
  'The service will return a TaskListResponse when receiving a successful TaskListRequest.',
)

export type TaskListResponse = typeof TaskListResponseSchema.infer

export const RunListResponseSchema = type({
  'runs?': type(type(RunStatusSchema).or(RunSummarySchema))
    .array()
    .describe(
      'A list of workflow runs that the service has executed or is executing. The list is filtered to only include runs that the caller has permission to see.',
    ),
  'next_page_token?': type('string').describe(
    'A token which may be supplied as `page_token` in workflow run list request to get the next page of results.  An empty string indicates there are no more items to return.',
  ),
  'total_runs?': type('number.integer').describe(
    'Total count of workflow runs that the service has executed or is executing and the caller has permission to see.',
  ),
}).describe(
  'The service will return a RunListResponse when receiving a successful RunListRequest. DEPRECIATION WARNING: The use of `RunStatus` as the schema for `runs` array items will not be permitted from the next major version of the specification (2.0.0) onwards. We encourage implementers to use `RunSummary` instead.\n',
)

export type RunListResponse = typeof RunListResponseSchema.infer

export const ErrorResponseSchema = type({
  'msg?': type('string').describe('A detailed error message.'),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The integer representing the HTTP status code (e.g. 200, 404).',
  ),
}).describe('An object that can optionally include information about the error.')

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const getServiceInfoHandler = defineHandler({
  response: { '~standard': ServiceInfoSchema['~standard'] },
})

export const getRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': RunListResponseSchema['~standard'] },
})

export const postRunsHandler = defineHandler({
  form: {
    '~standard': type({
      'workflow_params?': type('string').describe(
        'JSON-encoded workflow parameters (see RunRequest for details)',
      ),
      workflow_type: type('string').describe(
        'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
      ),
      workflow_type_version: type('string').describe(
        'The workflow descriptor type version, must be one supported by this WES instance',
      ),
      'tags?': type('string').describe(
        'JSON-encoded object containing key-value tags for the workflow run',
      ),
      'workflow_engine?': type('string').describe(
        'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
      ),
      'workflow_engine_version?': type('string').describe(
        'The workflow engine version, must be one supported by this WES instance.',
      ),
      'workflow_engine_parameters?': type('string').describe(
        'JSON-encoded engine-specific parameters',
      ),
      workflow_url: type('string').describe(
        'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
      ),
      'workflow_attachment?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
        ),
    })['~standard'],
  },
  response: { '~standard': RunIdSchema['~standard'] },
})

export const getRunsRunIdHandler = defineHandler({
  param: { '~standard': type({ run_id: 'string' })['~standard'] },
  response: { '~standard': RunLogSchema['~standard'] },
})

export const getRunsRunIdStatusHandler = defineHandler({
  param: { '~standard': type({ run_id: 'string' })['~standard'] },
  response: { '~standard': RunStatusSchema['~standard'] },
})

export const getRunsRunIdTasksHandler = defineHandler({
  param: { '~standard': type({ run_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': TaskListResponseSchema['~standard'] },
})

export const getRunsRunIdTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ run_id: 'string', task_id: 'string' })['~standard'] },
  response: { '~standard': TaskLogSchema['~standard'] },
})

export const postRunsRunIdCancelHandler = defineHandler({
  param: { '~standard': type({ run_id: 'string' })['~standard'] },
  response: { '~standard': RunIdSchema['~standard'] },
})
