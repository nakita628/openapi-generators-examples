import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const WorkflowTypeVersionSchema = v.pipe(
  v.partial(
    v.object({
      workflow_type_version: v.pipe(
        v.array(v.string()),
        v.description('an array of one or more acceptable types for the `workflow_type`'),
      ),
    }),
  ),
  v.description('Available workflow types supported by a given instance of the service.'),
)

export type WorkflowTypeVersion = v.InferOutput<typeof WorkflowTypeVersionSchema>

export const WorkflowEngineVersionSchema = v.pipe(
  v.partial(
    v.object({
      workflow_engine_version: v.pipe(
        v.array(v.string()),
        v.description(
          'An array of one or more acceptable engines versions for the `workflow_engine`',
        ),
      ),
    }),
  ),
  v.description('Available workflow engine versions supported by a given instance of the service.'),
)

export type WorkflowEngineVersion = v.InferOutput<typeof WorkflowEngineVersionSchema>

export const DefaultWorkflowEngineParameterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the parameter')),
      type: v.pipe(v.string(), v.description('Describes the type of the parameter, e.g. float.')),
      default_value: v.pipe(
        v.string(),
        v.description('The stringified version of the default parameter. e.g. "2.45".'),
      ),
    }),
  ),
  v.description('A message that allows one to describe default parameters for a workflow engine.'),
)

export type DefaultWorkflowEngineParameter = v.InferOutput<
  typeof DefaultWorkflowEngineParameterSchema
>

export const ServiceInfoSchema = v.intersect([
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
        ),
        v.metadata({ examples: ['org.ga4gh.myservice'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of this service. Should be human readable.'),
        v.metadata({ examples: ['My project'] }),
      ),
      type: v.pipe(
        v.object({
          group: v.pipe(
            v.string(),
            v.description(
              "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
            ),
            v.metadata({ examples: ['org.ga4gh'] }),
          ),
          artifact: v.pipe(
            v.string(),
            v.description(
              'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
            ),
            v.metadata({ examples: ['beacon'] }),
          ),
          version: v.pipe(
            v.string(),
            v.description(
              'Version of the API or specification. GA4GH specifications use semantic versioning.',
            ),
            v.metadata({ examples: ['1.0.0'] }),
          ),
        }),
        v.description('Type of a GA4GH service'),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Description of the service. Should be human readable and provide information about the service.',
          ),
          v.metadata({ examples: ['This service provides...'] }),
        ),
      ),
      organization: v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the organization responsible for the service'),
            v.metadata({ examples: ['My organization'] }),
          ),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of the website of the organization (RFC 3986 format)'),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        }),
        v.description('Organization providing the service'),
      ),
      contactUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
          ),
          v.metadata({ examples: ['mailto:support@example.com'] }),
        ),
      ),
      documentationUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
          ),
          v.metadata({ examples: ['https://docs.myservice.example.com'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
          ),
          v.metadata({ examples: ['2019-06-04T12:58:19Z'] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp describing when the service was last updated (RFC 3339 format)'),
          v.metadata({ examples: ['2019-06-04T12:58:19Z'] }),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
          ),
          v.metadata({ examples: ['test'] }),
        ),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
        ),
        v.metadata({ examples: ['1.0.0'] }),
      ),
    }),
    v.description('GA4GH service'),
  ),
  v.object({
    workflow_type_versions: v.record(v.string(), WorkflowTypeVersionSchema),
    supported_wes_versions: v.pipe(
      v.array(v.string()),
      v.description('The version(s) of the WES schema supported by this service'),
    ),
    supported_filesystem_protocols: v.pipe(
      v.array(v.string()),
      v.description(
        "The filesystem protocols supported by this service, currently these may include common protocols using the terms 'http', 'https', 'sftp', 's3', 'gs', 'file', or 'synapse', but others  are possible and the terms beyond these core protocols are currently not fixed.   This section reports those protocols (either common or not) supported by this WES service.",
      ),
    ),
    workflow_engine_versions: v.record(v.string(), WorkflowEngineVersionSchema),
    default_workflow_engine_parameters: v.pipe(
      v.array(DefaultWorkflowEngineParameterSchema),
      v.description(
        'Each workflow engine can present additional parameters that can be sent to the workflow engine. This message will list the default values, and their types for each workflow engine.',
      ),
    ),
    system_state_counts: v.record(
      v.string(),
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    auth_instructions_url: v.pipe(
      v.string(),
      v.description(
        'A web page URL with human-readable instructions on how to get an authorization token for use with a specific WES endpoint.',
      ),
    ),
    tags: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Tags containing useful information about the WES service.'),
    ),
  }),
])

export type ServiceInfo = v.InferOutput<typeof ServiceInfoSchema>

export const RunIdSchema = v.partial(
  v.object({ run_id: v.pipe(v.string(), v.description('workflow run ID')) }),
)

export type RunId = v.InferOutput<typeof RunIdSchema>

export const StateSchema = v.pipe(
  v.picklist([
    'UNKNOWN',
    'QUEUED',
    'INITIALIZING',
    'RUNNING',
    'PAUSED',
    'COMPLETE',
    'EXECUTOR_ERROR',
    'SYSTEM_ERROR',
    'CANCELED',
    'CANCELING',
    'PREEMPTED',
  ]),
  v.description(
    "State can take any of the following values:\n\n  + UNKNOWN: The state of the task is unknown. This provides a safe default for messages where this field is missing, for example, so that a missing field does not accidentally imply that the state is QUEUED.\n\n  + QUEUED: The task is queued.\n\n  + INITIALIZING: The task has been assigned to a worker and is currently preparing to run. For example, the worker may be turning on, downloading input files, etc.\n\n  + RUNNING: The task is running. Input files are downloaded and the first Executor has been started.\n\n  + PAUSED: The task is paused. An implementation may have the ability to pause a task, but this is not required.\n\n  + COMPLETE: The task has completed running. Executors have exited without error\n  and output files have been successfully uploaded.\n\n  + EXECUTOR_ERROR: The task encountered an error in one of the Executor processes. Generally,\nthis means that an Executor exited with a non-zero exit code.\n\n  + SYSTEM_ERROR: The task was stopped due to a system error, but not from an Executor,\nfor example an upload failed due to network issues, the worker's ran out of disk space, etc.\n\n  + CANCELED: The task was canceled by the user.\n\n  + CANCELING: The task was canceled by the user, and is in the process of stopping.\n\n  + PREEMPTED: The task is stopped (preempted) by the system. The reasons for this would be tied to\nthe specific system running the job. Generally, this means that the system reclaimed the compute\ncapacity for reallocation.\n",
  ),
)

export type State = v.InferOutput<typeof StateSchema>

export const RunStatusSchema = v.pipe(
  v.object({ run_id: v.string(), state: v.optional(StateSchema) }),
  v.description('State information of a workflow run'),
)

export type RunStatus = v.InferOutput<typeof RunStatusSchema>

export const RunSummarySchema = v.pipe(
  v.intersect([
    RunStatusSchema,
    v.object({
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.description('When the run started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"'),
        ),
      ),
      end_time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'When the run stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
          ),
        ),
      ),
      tags: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Arbitrary key/value tags added by the client during run creation'),
      ),
    }),
  ]),
  v.description('Small description of a workflow run'),
)

export type RunSummary = v.InferOutput<typeof RunSummarySchema>

export const RunRequestSchema = v.pipe(
  v.object({
    workflow_params: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'OPTIONAL\nThe workflow run parameterizations (JSON encoded), including input and output file locations',
        ),
      ),
    ),
    workflow_type: v.pipe(
      v.string(),
      v.description(
        'REQUIRED\nThe workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
      ),
    ),
    workflow_type_version: v.pipe(
      v.string(),
      v.description(
        'REQUIRED\nThe workflow descriptor type version, must be one supported by this WES instance',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'OPTIONAL\nArbitrary key-value tags to associate with the workflow run for organization, tracking, or metadata purposes. Examples include experiment names, user identifiers, sample IDs, or project codes.',
        ),
      ),
    ),
    workflow_engine_parameters: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'OPTIONAL\nAdditional engine-specific parameters to pass to the workflow engine.',
        ),
      ),
    ),
    workflow_engine: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OPTIONAL\nThe workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
        ),
      ),
    ),
    workflow_engine_version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OPTIONAL\nThe workflow engine version, must be one supported by this WES instance. If workflow_engine is provided, but workflow_engine_version is not, servers can make no assumptions with regard to the engine version the WES instance uses to process the request if  that WES instance supports multiple versions of the requested engine.',
        ),
      ),
    ),
    workflow_url: v.pipe(
      v.string(),
      v.description(
        'REQUIRED\nThe primary workflow document. When `workflow_attachments` is used to attach files, the `workflow_url` may be a relative path to one of the attachments.',
      ),
    ),
  }),
  v.description(
    'To execute a workflow, send a run request including all the details needed to begin downloading\nand executing a given workflow.\nIf workflow_engine and workflow_engine_version are not provided, servers can use the most recent workflow_engine_version of workflow_engine that WES instance uses to process the request if \nsupports for the requested workflow_type.',
  ),
)

export type RunRequest = v.InferOutput<typeof RunRequestSchema>

export const LogSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The task or workflow name')),
      cmd: v.pipe(v.array(v.string()), v.description('The command line that was executed')),
      start_time: v.pipe(
        v.string(),
        v.description(
          'When the command started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
        ),
      ),
      end_time: v.pipe(
        v.string(),
        v.description(
          'When the command stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
        ),
      ),
      stdout: v.pipe(
        v.string(),
        v.description(
          'A URL to retrieve standard output logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
        ),
      ),
      stderr: v.pipe(
        v.string(),
        v.description(
          'A URL to retrieve standard error logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
        ),
      ),
      exit_code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Exit code of the program'),
      ),
      system_logs: v.pipe(
        v.array(v.string()),
        v.description(
          'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a workflow.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
        ),
      ),
    }),
  ),
  v.description('Log and other info'),
)

export type Log = v.InferOutput<typeof LogSchema>

export const TaskLogSchema = v.pipe(
  v.intersect([
    LogSchema,
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('A unique identifier which may be used to reference the task'),
        ),
        system_logs: v.pipe(
          v.array(v.string()),
          v.description(
            'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a task.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include the name of the host\nwhere the task is executing, an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
          ),
        ),
        tes_uri: v.pipe(
          v.string(),
          v.description(
            'An optional URL pointing to an extended task definition defined by a [TES api](https://github.com/ga4gh/task-execution-schemas)',
          ),
        ),
      }),
    ),
  ]),
  v.description('Runtime information for a given task'),
)

export type TaskLog = v.InferOutput<typeof TaskLogSchema>

export const RunLogSchema = v.partial(
  v.object({
    run_id: v.pipe(v.string(), v.description('workflow run ID')),
    request: RunRequestSchema,
    state: StateSchema,
    run_log: LogSchema,
    task_logs_url: v.pipe(
      v.string(),
      v.description(
        'A reference to the complete url which may be used to obtain a paginated list of task logs for this workflow',
      ),
    ),
    task_logs: v.pipe(
      v.nullable(v.array(v.union([LogSchema, TaskLogSchema]))),
      v.description(
        'The logs, and other key info like timing and exit code, for each step in the workflow run. This field is deprecated and the `task_logs_url` should be used to retrieve a paginated list of steps from the workflow run. This field will be removed in the next major version of the  specification (2.0.0)',
      ),
      v.metadata({ deprecated: true }),
    ),
    outputs: v.pipe(v.object({}), v.description('The outputs from the workflow run.')),
  }),
)

export type RunLog = v.InferOutput<typeof RunLogSchema>

export const TaskListResponseSchema = v.pipe(
  v.partial(
    v.object({
      task_logs: v.pipe(
        v.array(TaskLogSchema),
        v.description(
          'The logs, and other key info like timing and exit code, for each step in the workflow run.',
        ),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'A token which may be supplied as `page_token` in workflow run task list request to get the next page of results.  An empty string indicates there are no more items to return.',
        ),
      ),
    }),
  ),
  v.description(
    'The service will return a TaskListResponse when receiving a successful TaskListRequest.',
  ),
)

export type TaskListResponse = v.InferOutput<typeof TaskListResponseSchema>

export const RunListResponseSchema = v.pipe(
  v.partial(
    v.object({
      runs: v.pipe(
        v.array(v.union([RunStatusSchema, RunSummarySchema])),
        v.description(
          'A list of workflow runs that the service has executed or is executing. The list is filtered to only include runs that the caller has permission to see.',
        ),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'A token which may be supplied as `page_token` in workflow run list request to get the next page of results.  An empty string indicates there are no more items to return.',
        ),
      ),
      total_runs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total count of workflow runs that the service has executed or is executing and the caller has permission to see.',
        ),
      ),
    }),
  ),
  v.description(
    'The service will return a RunListResponse when receiving a successful RunListRequest. DEPRECIATION WARNING: The use of `RunStatus` as the schema for `runs` array items will not be permitted from the next major version of the specification (2.0.0) onwards. We encourage implementers to use `RunSummary` instead.\n',
  ),
)

export type RunListResponse = v.InferOutput<typeof RunListResponseSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      msg: v.pipe(v.string(), v.description('A detailed error message.')),
      status_code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The integer representing the HTTP status code (e.g. 200, 404).'),
      ),
    }),
  ),
  v.description('An object that can optionally include information about the error.'),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const getServiceInfoHandler = defineHandler({ response: ServiceInfoSchema })

export const getRunsHandler = defineHandler({
  query: v.partial(
    v.object({
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page_token: v.string(),
    }),
  ),
  response: RunListResponseSchema,
})

export const postRunsHandler = defineHandler({
  form: v.object({
    workflow_params: v.optional(
      v.pipe(
        v.string(),
        v.description('JSON-encoded workflow parameters (see RunRequest for details)'),
      ),
    ),
    workflow_type: v.pipe(
      v.string(),
      v.description(
        'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
      ),
    ),
    workflow_type_version: v.pipe(
      v.string(),
      v.description(
        'The workflow descriptor type version, must be one supported by this WES instance',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.string(),
        v.description('JSON-encoded object containing key-value tags for the workflow run'),
      ),
    ),
    workflow_engine: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
        ),
      ),
    ),
    workflow_engine_version: v.optional(
      v.pipe(
        v.string(),
        v.description('The workflow engine version, must be one supported by this WES instance.'),
      ),
    ),
    workflow_engine_parameters: v.optional(
      v.pipe(v.string(), v.description('JSON-encoded engine-specific parameters')),
    ),
    workflow_url: v.pipe(
      v.string(),
      v.description(
        'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
      ),
    ),
    workflow_attachment: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
        ),
      ),
    ),
  }),
  response: RunIdSchema,
})

export const getRunsRunIdHandler = defineHandler({
  param: v.object({ run_id: v.string() }),
  response: RunLogSchema,
})

export const getRunsRunIdStatusHandler = defineHandler({
  param: v.object({ run_id: v.string() }),
  response: RunStatusSchema,
})

export const getRunsRunIdTasksHandler = defineHandler({
  param: v.object({ run_id: v.string() }),
  query: v.partial(
    v.object({
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page_token: v.string(),
    }),
  ),
  response: TaskListResponseSchema,
})

export const getRunsRunIdTasksTaskIdHandler = defineHandler({
  param: v.object({ run_id: v.string(), task_id: v.string() }),
  response: TaskLogSchema,
})

export const postRunsRunIdCancelHandler = defineHandler({
  param: v.object({ run_id: v.string() }),
  response: RunIdSchema,
})
