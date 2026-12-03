import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const WorkflowTypeVersionSchema = Schema.Struct({
  workflow_type_version: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'an array of one or more acceptable types for the `workflow_type`',
    }),
  ),
}).annotate({
  description: 'Available workflow types supported by a given instance of the service.',
})

export type WorkflowTypeVersion = Schema.Schema.Type<typeof WorkflowTypeVersionSchema>

export const WorkflowEngineVersionSchema = Schema.Struct({
  workflow_engine_version: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of one or more acceptable engines versions for the `workflow_engine`',
    }),
  ),
}).annotate({
  description: 'Available workflow engine versions supported by a given instance of the service.',
})

export type WorkflowEngineVersion = Schema.Schema.Type<typeof WorkflowEngineVersionSchema>

export const DefaultWorkflowEngineParameterSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the parameter' })),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Describes the type of the parameter, e.g. float.' }),
  ),
  default_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The stringified version of the default parameter. e.g. "2.45".',
    }),
  ),
}).annotate({
  description: 'A message that allows one to describe default parameters for a workflow engine.',
})

export type DefaultWorkflowEngineParameter = Schema.Schema.Type<
  typeof DefaultWorkflowEngineParameterSchema
>

export const ServiceInfoSchema = Schema.Struct({
  ...Schema.Struct({
    id: Schema.String.annotate({
      description:
        'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
      jsonSchemaExamples: ['org.ga4gh.myservice'],
    }),
    name: Schema.String.annotate({
      description: 'Name of this service. Should be human readable.',
      jsonSchemaExamples: ['My project'],
    }),
    type: Schema.Struct({
      group: Schema.String.annotate({
        description:
          "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
        jsonSchemaExamples: ['org.ga4gh'],
      }),
      artifact: Schema.String.annotate({
        description:
          'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
        jsonSchemaExamples: ['beacon'],
      }),
      version: Schema.String.annotate({
        description:
          'Version of the API or specification. GA4GH specifications use semantic versioning.',
        jsonSchemaExamples: ['1.0.0'],
      }),
    }).annotate({ description: 'Type of a GA4GH service' }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Description of the service. Should be human readable and provide information about the service.',
        jsonSchemaExamples: ['This service provides...'],
      }),
    ),
    organization: Schema.Struct({
      name: Schema.String.annotate({
        description: 'Name of the organization responsible for the service',
        jsonSchemaExamples: ['My organization'],
      }),
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'URL of the website of the organization (RFC 3986 format)',
        jsonSchemaExamples: ['https://example.com'],
      }),
    }).annotate({ description: 'Organization providing the service' }),
    contactUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
        jsonSchemaExamples: ['mailto:support@example.com'],
      }),
    ),
    documentationUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
        jsonSchemaExamples: ['https://docs.myservice.example.com'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
        jsonSchemaExamples: ['2019-06-04T12:58:19Z'],
      }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
        jsonSchemaExamples: ['2019-06-04T12:58:19Z'],
      }),
    ),
    environment: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
        jsonSchemaExamples: ['test'],
      }),
    ),
    version: Schema.String.annotate({
      description:
        'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
      jsonSchemaExamples: ['1.0.0'],
    }),
  }).annotate({ description: 'GA4GH service' }).fields,
  ...Schema.Struct({
    workflow_type_versions: Schema.Record(Schema.String, WorkflowTypeVersionSchema),
    supported_wes_versions: Schema.Array(Schema.String).annotate({
      description: 'The version(s) of the WES schema supported by this service',
    }),
    supported_filesystem_protocols: Schema.Array(Schema.String).annotate({
      description:
        "The filesystem protocols supported by this service, currently these may include common protocols using the terms 'http', 'https', 'sftp', 's3', 'gs', 'file', or 'synapse', but others  are possible and the terms beyond these core protocols are currently not fixed.   This section reports those protocols (either common or not) supported by this WES service.",
    }),
    workflow_engine_versions: Schema.Record(Schema.String, WorkflowEngineVersionSchema),
    default_workflow_engine_parameters: Schema.Array(DefaultWorkflowEngineParameterSchema).annotate(
      {
        description:
          'Each workflow engine can present additional parameters that can be sent to the workflow engine. This message will list the default values, and their types for each workflow engine.',
      },
    ),
    system_state_counts: Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    auth_instructions_url: Schema.String.annotate({
      description:
        'A web page URL with human-readable instructions on how to get an authorization token for use with a specific WES endpoint.',
    }),
    tags: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Tags containing useful information about the WES service.',
    }),
  }).fields,
})

export type ServiceInfo = Schema.Schema.Type<typeof ServiceInfoSchema>

export const RunIdSchema = Schema.Struct({
  run_id: Schema.optionalKey(Schema.String.annotate({ description: 'workflow run ID' })),
})

export type RunId = Schema.Schema.Type<typeof RunIdSchema>

export const StateSchema = Schema.Literals([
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
]).annotate({
  description:
    "State can take any of the following values:\n\n  + UNKNOWN: The state of the task is unknown. This provides a safe default for messages where this field is missing, for example, so that a missing field does not accidentally imply that the state is QUEUED.\n\n  + QUEUED: The task is queued.\n\n  + INITIALIZING: The task has been assigned to a worker and is currently preparing to run. For example, the worker may be turning on, downloading input files, etc.\n\n  + RUNNING: The task is running. Input files are downloaded and the first Executor has been started.\n\n  + PAUSED: The task is paused. An implementation may have the ability to pause a task, but this is not required.\n\n  + COMPLETE: The task has completed running. Executors have exited without error\n  and output files have been successfully uploaded.\n\n  + EXECUTOR_ERROR: The task encountered an error in one of the Executor processes. Generally,\nthis means that an Executor exited with a non-zero exit code.\n\n  + SYSTEM_ERROR: The task was stopped due to a system error, but not from an Executor,\nfor example an upload failed due to network issues, the worker's ran out of disk space, etc.\n\n  + CANCELED: The task was canceled by the user.\n\n  + CANCELING: The task was canceled by the user, and is in the process of stopping.\n\n  + PREEMPTED: The task is stopped (preempted) by the system. The reasons for this would be tied to\nthe specific system running the job. Generally, this means that the system reclaimed the compute\ncapacity for reallocation.\n",
})

export type State = Schema.Schema.Type<typeof StateSchema>

export const RunStatusSchema = Schema.Struct({
  run_id: Schema.String,
  state: Schema.optionalKey(StateSchema),
}).annotate({ description: 'State information of a workflow run' })

export type RunStatus = Schema.Schema.Type<typeof RunStatusSchema>

export const RunSummarySchema = (() => {
  const M0 = RunStatusSchema
  const M1 = Schema.Struct({
    start_time: Schema.optionalKey(
      Schema.String.annotate({
        description: 'When the run started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
      }),
    ),
    end_time: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'When the run stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
      }),
    ),
    tags: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Arbitrary key/value tags added by the client during run creation',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Small description of a workflow run' })

export type RunSummary = Schema.Schema.Type<typeof RunSummarySchema>

export const RunRequestSchema = Schema.Struct({
  workflow_params: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'OPTIONAL\nThe workflow run parameterizations (JSON encoded), including input and output file locations',
    }),
  ),
  workflow_type: Schema.String.annotate({
    description:
      'REQUIRED\nThe workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
  }),
  workflow_type_version: Schema.String.annotate({
    description:
      'REQUIRED\nThe workflow descriptor type version, must be one supported by this WES instance',
  }),
  tags: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'OPTIONAL\nArbitrary key-value tags to associate with the workflow run for organization, tracking, or metadata purposes. Examples include experiment names, user identifiers, sample IDs, or project codes.',
    }),
  ),
  workflow_engine_parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'OPTIONAL\nAdditional engine-specific parameters to pass to the workflow engine.',
    }),
  ),
  workflow_engine: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL\nThe workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
    }),
  ),
  workflow_engine_version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL\nThe workflow engine version, must be one supported by this WES instance. If workflow_engine is provided, but workflow_engine_version is not, servers can make no assumptions with regard to the engine version the WES instance uses to process the request if  that WES instance supports multiple versions of the requested engine.',
    }),
  ),
  workflow_url: Schema.String.annotate({
    description:
      'REQUIRED\nThe primary workflow document. When `workflow_attachments` is used to attach files, the `workflow_url` may be a relative path to one of the attachments.',
  }),
}).annotate({
  description:
    'To execute a workflow, send a run request including all the details needed to begin downloading\nand executing a given workflow.\nIf workflow_engine and workflow_engine_version are not provided, servers can use the most recent workflow_engine_version of workflow_engine that WES instance uses to process the request if \nsupports for the requested workflow_type.',
})

export type RunRequest = Schema.Schema.Type<typeof RunRequestSchema>

export const LogSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The task or workflow name' })),
  cmd: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The command line that was executed' }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the command started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
    }),
  ),
  end_time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When the command stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
    }),
  ),
  stdout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL to retrieve standard output logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
    }),
  ),
  stderr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL to retrieve standard error logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
    }),
  ),
  exit_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Exit code of the program' }),
  ),
  system_logs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a workflow.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
    }),
  ),
}).annotate({ description: 'Log and other info' })

export type Log = Schema.Schema.Type<typeof LogSchema>

export const TaskLogSchema = (() => {
  const M0 = LogSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique identifier which may be used to reference the task',
      }),
    ),
    system_logs: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a task.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include the name of the host\nwhere the task is executing, an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
      }),
    ),
    tes_uri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An optional URL pointing to an extended task definition defined by a [TES api](https://github.com/ga4gh/task-execution-schemas)',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Runtime information for a given task' })

export type TaskLog = Schema.Schema.Type<typeof TaskLogSchema>

export const RunLogSchema = Schema.Struct({
  run_id: Schema.optionalKey(Schema.String.annotate({ description: 'workflow run ID' })),
  request: Schema.optionalKey(RunRequestSchema),
  state: Schema.optionalKey(StateSchema),
  run_log: Schema.optionalKey(LogSchema),
  task_logs_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A reference to the complete url which may be used to obtain a paginated list of task logs for this workflow',
    }),
  ),
  task_logs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Union([LogSchema, TaskLogSchema]))).annotate({
      description:
        'The logs, and other key info like timing and exit code, for each step in the workflow run. This field is deprecated and the `task_logs_url` should be used to retrieve a paginated list of steps from the workflow run. This field will be removed in the next major version of the  specification (2.0.0)',
      jsonSchemaDeprecated: true,
    }),
  ),
  outputs: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The outputs from the workflow run.' }),
  ),
})

export type RunLog = Schema.Schema.Type<typeof RunLogSchema>

export const TaskListResponseSchema = Schema.Struct({
  task_logs: Schema.optionalKey(
    Schema.Array(TaskLogSchema).annotate({
      description:
        'The logs, and other key info like timing and exit code, for each step in the workflow run.',
    }),
  ),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token which may be supplied as `page_token` in workflow run task list request to get the next page of results.  An empty string indicates there are no more items to return.',
    }),
  ),
}).annotate({
  description:
    'The service will return a TaskListResponse when receiving a successful TaskListRequest.',
})

export type TaskListResponse = Schema.Schema.Type<typeof TaskListResponseSchema>

export const RunListResponseSchema = Schema.Struct({
  runs: Schema.optionalKey(
    Schema.Array(Schema.Union([RunStatusSchema, RunSummarySchema])).annotate({
      description:
        'A list of workflow runs that the service has executed or is executing. The list is filtered to only include runs that the caller has permission to see.',
    }),
  ),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token which may be supplied as `page_token` in workflow run list request to get the next page of results.  An empty string indicates there are no more items to return.',
    }),
  ),
  total_runs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total count of workflow runs that the service has executed or is executing and the caller has permission to see.',
    }),
  ),
}).annotate({
  description:
    'The service will return a RunListResponse when receiving a successful RunListRequest. DEPRECIATION WARNING: The use of `RunStatus` as the schema for `runs` array items will not be permitted from the next major version of the specification (2.0.0) onwards. We encourage implementers to use `RunSummary` instead.\n',
})

export type RunListResponse = Schema.Schema.Type<typeof RunListResponseSchema>

export const ErrorResponseSchema = Schema.Struct({
  msg: Schema.optionalKey(Schema.String.annotate({ description: 'A detailed error message.' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The integer representing the HTTP status code (e.g. 200, 404).',
    }),
  ),
}).annotate({ description: 'An object that can optionally include information about the error.' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const getServiceInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServiceInfoSchema),
})

export const getRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RunListResponseSchema),
})

export const postRunsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflow_params: Schema.optionalKey(
        Schema.String.annotate({
          description: 'JSON-encoded workflow parameters (see RunRequest for details)',
        }),
      ),
      workflow_type: Schema.String.annotate({
        description:
          'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
      }),
      workflow_type_version: Schema.String.annotate({
        description:
          'The workflow descriptor type version, must be one supported by this WES instance',
      }),
      tags: Schema.optionalKey(
        Schema.String.annotate({
          description: 'JSON-encoded object containing key-value tags for the workflow run',
        }),
      ),
      workflow_engine: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
        }),
      ),
      workflow_engine_version: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The workflow engine version, must be one supported by this WES instance.',
        }),
      ),
      workflow_engine_parameters: Schema.optionalKey(
        Schema.String.annotate({ description: 'JSON-encoded engine-specific parameters' }),
      ),
      workflow_url: Schema.String.annotate({
        description:
          'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
      }),
      workflow_attachment: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
        ).annotate({
          description:
            'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RunIdSchema),
})

export const getRunsRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String })),
  response: Schema.toStandardSchemaV1(RunLogSchema),
})

export const getRunsRunIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String })),
  response: Schema.toStandardSchemaV1(RunStatusSchema),
})

export const getRunsRunIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskListResponseSchema),
})

export const getRunsRunIdTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ run_id: Schema.String, task_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TaskLogSchema),
})

export const postRunsRunIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String })),
  response: Schema.toStandardSchemaV1(RunIdSchema),
})
