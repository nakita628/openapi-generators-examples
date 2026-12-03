import { Type, type Static } from 'typebox'

export const WorkflowTypeVersionSchema = Type.Object(
  {
    workflow_type_version: Type.Optional(
      Type.Array(Type.String(), {
        description: 'an array of one or more acceptable types for the `workflow_type`',
      }),
    ),
  },
  {
    ref: 'WorkflowTypeVersion',
    description: 'Available workflow types supported by a given instance of the service.',
  },
)

export type WorkflowTypeVersion = Static<typeof WorkflowTypeVersionSchema>

export const WorkflowEngineVersionSchema = Type.Object(
  {
    workflow_engine_version: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of one or more acceptable engines versions for the `workflow_engine`',
      }),
    ),
  },
  {
    ref: 'WorkflowEngineVersion',
    description: 'Available workflow engine versions supported by a given instance of the service.',
  },
)

export type WorkflowEngineVersion = Static<typeof WorkflowEngineVersionSchema>

export const DefaultWorkflowEngineParameterSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the parameter' })),
    type: Type.Optional(
      Type.String({ description: 'Describes the type of the parameter, e.g. float.' }),
    ),
    default_value: Type.Optional(
      Type.String({
        description: 'The stringified version of the default parameter. e.g. "2.45".',
      }),
    ),
  },
  {
    ref: 'DefaultWorkflowEngineParameter',
    description: 'A message that allows one to describe default parameters for a workflow engine.',
  },
)

export type DefaultWorkflowEngineParameter = Static<typeof DefaultWorkflowEngineParameterSchema>

export const ServiceInfoSchema = Type.Intersect(
  [
    Type.Object(
      {
        id: Type.String({
          description:
            'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
          examples: ['org.ga4gh.myservice'],
        }),
        name: Type.String({
          description: 'Name of this service. Should be human readable.',
          examples: ['My project'],
        }),
        type: Type.Object(
          {
            group: Type.String({
              description:
                "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
              examples: ['org.ga4gh'],
            }),
            artifact: Type.String({
              description:
                'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
              examples: ['beacon'],
            }),
            version: Type.String({
              description:
                'Version of the API or specification. GA4GH specifications use semantic versioning.',
              examples: ['1.0.0'],
            }),
          },
          { description: 'Type of a GA4GH service' },
        ),
        description: Type.Optional(
          Type.String({
            description:
              'Description of the service. Should be human readable and provide information about the service.',
            examples: ['This service provides...'],
          }),
        ),
        organization: Type.Object(
          {
            name: Type.String({
              description: 'Name of the organization responsible for the service',
              examples: ['My organization'],
            }),
            url: Type.String({
              format: 'uri',
              description: 'URL of the website of the organization (RFC 3986 format)',
              examples: ['https://example.com'],
            }),
          },
          { description: 'Organization providing the service' },
        ),
        contactUrl: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
            examples: ['mailto:support@example.com'],
          }),
        ),
        documentationUrl: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
            examples: ['https://docs.myservice.example.com'],
          }),
        ),
        createdAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
            examples: ['2019-06-04T12:58:19Z'],
          }),
        ),
        updatedAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
            examples: ['2019-06-04T12:58:19Z'],
          }),
        ),
        environment: Type.Optional(
          Type.String({
            description:
              'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
            examples: ['test'],
          }),
        ),
        version: Type.String({
          description:
            'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
          examples: ['1.0.0'],
        }),
      },
      { description: 'GA4GH service' },
    ),
    Type.Object({
      workflow_type_versions: Type.Record(Type.String(), WorkflowTypeVersionSchema),
      supported_wes_versions: Type.Array(Type.String(), {
        description: 'The version(s) of the WES schema supported by this service',
      }),
      supported_filesystem_protocols: Type.Array(Type.String(), {
        description:
          "The filesystem protocols supported by this service, currently these may include common protocols using the terms 'http', 'https', 'sftp', 's3', 'gs', 'file', or 'synapse', but others  are possible and the terms beyond these core protocols are currently not fixed.   This section reports those protocols (either common or not) supported by this WES service.",
      }),
      workflow_engine_versions: Type.Record(Type.String(), WorkflowEngineVersionSchema),
      default_workflow_engine_parameters: Type.Array(DefaultWorkflowEngineParameterSchema, {
        description:
          'Each workflow engine can present additional parameters that can be sent to the workflow engine. This message will list the default values, and their types for each workflow engine.',
      }),
      system_state_counts: Type.Record(Type.String(), Type.Integer()),
      auth_instructions_url: Type.String({
        description:
          'A web page URL with human-readable instructions on how to get an authorization token for use with a specific WES endpoint.',
      }),
      tags: Type.Record(Type.String(), Type.String(), {
        description: 'Tags containing useful information about the WES service.',
      }),
    }),
  ],
  { ref: 'ServiceInfo' },
)

export type ServiceInfo = Static<typeof ServiceInfoSchema>

export const RunIdSchema = Type.Object(
  { run_id: Type.Optional(Type.String({ description: 'workflow run ID' })) },
  { ref: 'RunId' },
)

export type RunId = Static<typeof RunIdSchema>

export const StateSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('QUEUED'),
    Type.Literal('INITIALIZING'),
    Type.Literal('RUNNING'),
    Type.Literal('PAUSED'),
    Type.Literal('COMPLETE'),
    Type.Literal('EXECUTOR_ERROR'),
    Type.Literal('SYSTEM_ERROR'),
    Type.Literal('CANCELED'),
    Type.Literal('CANCELING'),
    Type.Literal('PREEMPTED'),
  ],
  {
    ref: 'State',
    description:
      "State can take any of the following values:\n\n  + UNKNOWN: The state of the task is unknown. This provides a safe default for messages where this field is missing, for example, so that a missing field does not accidentally imply that the state is QUEUED.\n\n  + QUEUED: The task is queued.\n\n  + INITIALIZING: The task has been assigned to a worker and is currently preparing to run. For example, the worker may be turning on, downloading input files, etc.\n\n  + RUNNING: The task is running. Input files are downloaded and the first Executor has been started.\n\n  + PAUSED: The task is paused. An implementation may have the ability to pause a task, but this is not required.\n\n  + COMPLETE: The task has completed running. Executors have exited without error\n  and output files have been successfully uploaded.\n\n  + EXECUTOR_ERROR: The task encountered an error in one of the Executor processes. Generally,\nthis means that an Executor exited with a non-zero exit code.\n\n  + SYSTEM_ERROR: The task was stopped due to a system error, but not from an Executor,\nfor example an upload failed due to network issues, the worker's ran out of disk space, etc.\n\n  + CANCELED: The task was canceled by the user.\n\n  + CANCELING: The task was canceled by the user, and is in the process of stopping.\n\n  + PREEMPTED: The task is stopped (preempted) by the system. The reasons for this would be tied to\nthe specific system running the job. Generally, this means that the system reclaimed the compute\ncapacity for reallocation.\n",
  },
)

export type State = Static<typeof StateSchema>

export const RunStatusSchema = Type.Object(
  { run_id: Type.String(), state: Type.Optional(StateSchema) },
  { ref: 'RunStatus', description: 'State information of a workflow run' },
)

export type RunStatus = Static<typeof RunStatusSchema>

export const RunSummarySchema = Type.Intersect(
  [
    RunStatusSchema,
    Type.Object({
      start_time: Type.Optional(
        Type.String({
          description: 'When the run started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
        }),
      ),
      end_time: Type.Optional(
        Type.String({
          description:
            'When the run stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
        }),
      ),
      tags: Type.Record(Type.String(), Type.String(), {
        description: 'Arbitrary key/value tags added by the client during run creation',
      }),
    }),
  ],
  { ref: 'RunSummary', description: 'Small description of a workflow run' },
)

export type RunSummary = Static<typeof RunSummarySchema>

export const RunRequestSchema = Type.Object(
  {
    workflow_params: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'OPTIONAL\nThe workflow run parameterizations (JSON encoded), including input and output file locations',
        },
      ),
    ),
    workflow_type: Type.String({
      description:
        'REQUIRED\nThe workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
    }),
    workflow_type_version: Type.String({
      description:
        'REQUIRED\nThe workflow descriptor type version, must be one supported by this WES instance',
    }),
    tags: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'OPTIONAL\nArbitrary key-value tags to associate with the workflow run for organization, tracking, or metadata purposes. Examples include experiment names, user identifiers, sample IDs, or project codes.',
      }),
    ),
    workflow_engine_parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'OPTIONAL\nAdditional engine-specific parameters to pass to the workflow engine.',
      }),
    ),
    workflow_engine: Type.Optional(
      Type.String({
        description:
          'OPTIONAL\nThe workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
      }),
    ),
    workflow_engine_version: Type.Optional(
      Type.String({
        description:
          'OPTIONAL\nThe workflow engine version, must be one supported by this WES instance. If workflow_engine is provided, but workflow_engine_version is not, servers can make no assumptions with regard to the engine version the WES instance uses to process the request if  that WES instance supports multiple versions of the requested engine.',
      }),
    ),
    workflow_url: Type.String({
      description:
        'REQUIRED\nThe primary workflow document. When `workflow_attachments` is used to attach files, the `workflow_url` may be a relative path to one of the attachments.',
    }),
  },
  {
    ref: 'RunRequest',
    description:
      'To execute a workflow, send a run request including all the details needed to begin downloading\nand executing a given workflow.\nIf workflow_engine and workflow_engine_version are not provided, servers can use the most recent workflow_engine_version of workflow_engine that WES instance uses to process the request if \nsupports for the requested workflow_type.',
  },
)

export type RunRequest = Static<typeof RunRequestSchema>

export const LogSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The task or workflow name' })),
    cmd: Type.Optional(
      Type.Array(Type.String(), { description: 'The command line that was executed' }),
    ),
    start_time: Type.Optional(
      Type.String({
        description: 'When the command started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
      }),
    ),
    end_time: Type.Optional(
      Type.String({
        description:
          'When the command stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
      }),
    ),
    stdout: Type.Optional(
      Type.String({
        description:
          'A URL to retrieve standard output logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
      }),
    ),
    stderr: Type.Optional(
      Type.String({
        description:
          'A URL to retrieve standard error logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
      }),
    ),
    exit_code: Type.Optional(Type.Integer({ description: 'Exit code of the program' })),
    system_logs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a workflow.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
      }),
    ),
  },
  { ref: 'Log', description: 'Log and other info' },
)

export type Log = Static<typeof LogSchema>

export const TaskLogSchema = Type.Intersect(
  [
    LogSchema,
    Type.Object({
      id: Type.Optional(
        Type.String({ description: 'A unique identifier which may be used to reference the task' }),
      ),
      system_logs: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a task.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include the name of the host\nwhere the task is executing, an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
        }),
      ),
      tes_uri: Type.Optional(
        Type.String({
          description:
            'An optional URL pointing to an extended task definition defined by a [TES api](https://github.com/ga4gh/task-execution-schemas)',
        }),
      ),
    }),
  ],
  { ref: 'TaskLog', description: 'Runtime information for a given task' },
)

export type TaskLog = Static<typeof TaskLogSchema>

export const RunLogSchema = Type.Object(
  {
    run_id: Type.Optional(Type.String({ description: 'workflow run ID' })),
    request: Type.Optional(RunRequestSchema),
    state: Type.Optional(StateSchema),
    run_log: Type.Optional(LogSchema),
    task_logs_url: Type.Optional(
      Type.String({
        description:
          'A reference to the complete url which may be used to obtain a paginated list of task logs for this workflow',
      }),
    ),
    task_logs: Type.Optional(
      Type.Union([
        Type.Array(Type.Union([LogSchema, TaskLogSchema]), {
          description:
            'The logs, and other key info like timing and exit code, for each step in the workflow run. This field is deprecated and the `task_logs_url` should be used to retrieve a paginated list of steps from the workflow run. This field will be removed in the next major version of the  specification (2.0.0)',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    outputs: Type.Optional(Type.Object({}, { description: 'The outputs from the workflow run.' })),
  },
  { ref: 'RunLog' },
)

export type RunLog = Static<typeof RunLogSchema>

export const TaskListResponseSchema = Type.Object(
  {
    task_logs: Type.Optional(
      Type.Array(TaskLogSchema, {
        description:
          'The logs, and other key info like timing and exit code, for each step in the workflow run.',
      }),
    ),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'A token which may be supplied as `page_token` in workflow run task list request to get the next page of results.  An empty string indicates there are no more items to return.',
      }),
    ),
  },
  {
    ref: 'TaskListResponse',
    description:
      'The service will return a TaskListResponse when receiving a successful TaskListRequest.',
  },
)

export type TaskListResponse = Static<typeof TaskListResponseSchema>

export const RunListResponseSchema = Type.Object(
  {
    runs: Type.Optional(
      Type.Array(Type.Union([RunStatusSchema, RunSummarySchema]), {
        description:
          'A list of workflow runs that the service has executed or is executing. The list is filtered to only include runs that the caller has permission to see.',
      }),
    ),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'A token which may be supplied as `page_token` in workflow run list request to get the next page of results.  An empty string indicates there are no more items to return.',
      }),
    ),
    total_runs: Type.Optional(
      Type.Integer({
        description:
          'Total count of workflow runs that the service has executed or is executing and the caller has permission to see.',
      }),
    ),
  },
  {
    ref: 'RunListResponse',
    description:
      'The service will return a RunListResponse when receiving a successful RunListRequest. DEPRECIATION WARNING: The use of `RunStatus` as the schema for `runs` array items will not be permitted from the next major version of the specification (2.0.0) onwards. We encourage implementers to use `RunSummary` instead.\n',
  },
)

export type RunListResponse = Static<typeof RunListResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    msg: Type.Optional(Type.String({ description: 'A detailed error message.' })),
    status_code: Type.Optional(
      Type.Integer({
        description: 'The integer representing the HTTP status code (e.g. 200, 404).',
      }),
    ),
  },
  {
    ref: 'ErrorResponse',
    description: 'An object that can optionally include information about the error.',
  },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>
