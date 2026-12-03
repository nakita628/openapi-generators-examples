import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const WorkflowTypeVersionSchema = z
  .object({
    workflow_type_version: z
      .array(z.string())
      .meta({ description: 'an array of one or more acceptable types for the `workflow_type`' })
      .exactOptional(),
  })
  .meta({ description: 'Available workflow types supported by a given instance of the service.' })

export type WorkflowTypeVersion = z.infer<typeof WorkflowTypeVersionSchema>

export const WorkflowEngineVersionSchema = z
  .object({
    workflow_engine_version: z
      .array(z.string())
      .meta({
        description:
          'An array of one or more acceptable engines versions for the `workflow_engine`',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Available workflow engine versions supported by a given instance of the service.',
  })

export type WorkflowEngineVersion = z.infer<typeof WorkflowEngineVersionSchema>

export const DefaultWorkflowEngineParameterSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the parameter' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'Describes the type of the parameter, e.g. float.' })
      .exactOptional(),
    default_value: z
      .string()
      .meta({ description: 'The stringified version of the default parameter. e.g. "2.45".' })
      .exactOptional(),
  })
  .meta({
    description: 'A message that allows one to describe default parameters for a workflow engine.',
  })

export type DefaultWorkflowEngineParameter = z.infer<typeof DefaultWorkflowEngineParameterSchema>

export const ServiceInfoSchema = z.intersection(
  z
    .object({
      id: z
        .string()
        .meta({
          description:
            'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
          examples: ['org.ga4gh.myservice'],
        }),
      name: z
        .string()
        .meta({
          description: 'Name of this service. Should be human readable.',
          examples: ['My project'],
        }),
      type: z
        .object({
          group: z
            .string()
            .meta({
              description:
                "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
              examples: ['org.ga4gh'],
            }),
          artifact: z
            .string()
            .meta({
              description:
                'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
              examples: ['beacon'],
            }),
          version: z
            .string()
            .meta({
              description:
                'Version of the API or specification. GA4GH specifications use semantic versioning.',
              examples: ['1.0.0'],
            }),
        })
        .meta({ description: 'Type of a GA4GH service' }),
      description: z
        .string()
        .meta({
          description:
            'Description of the service. Should be human readable and provide information about the service.',
          examples: ['This service provides...'],
        })
        .exactOptional(),
      organization: z
        .object({
          name: z
            .string()
            .meta({
              description: 'Name of the organization responsible for the service',
              examples: ['My organization'],
            }),
          url: z
            .url()
            .meta({
              description: 'URL of the website of the organization (RFC 3986 format)',
              examples: ['https://example.com'],
            }),
        })
        .meta({ description: 'Organization providing the service' }),
      contactUrl: z
        .url()
        .meta({
          description:
            'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
          examples: ['mailto:support@example.com'],
        })
        .exactOptional(),
      documentationUrl: z
        .url()
        .meta({
          description:
            'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
          examples: ['https://docs.myservice.example.com'],
        })
        .exactOptional(),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
          examples: ['2019-06-04T12:58:19Z'],
        })
        .exactOptional(),
      updatedAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
          examples: ['2019-06-04T12:58:19Z'],
        })
        .exactOptional(),
      environment: z
        .string()
        .meta({
          description:
            'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
          examples: ['test'],
        })
        .exactOptional(),
      version: z
        .string()
        .meta({
          description:
            'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
          examples: ['1.0.0'],
        }),
    })
    .meta({ description: 'GA4GH service' }),
  z.object({
    workflow_type_versions: z.record(z.string(), WorkflowTypeVersionSchema),
    supported_wes_versions: z
      .array(z.string())
      .meta({ description: 'The version(s) of the WES schema supported by this service' }),
    supported_filesystem_protocols: z
      .array(z.string())
      .meta({
        description:
          "The filesystem protocols supported by this service, currently these may include common protocols using the terms 'http', 'https', 'sftp', 's3', 'gs', 'file', or 'synapse', but others  are possible and the terms beyond these core protocols are currently not fixed.   This section reports those protocols (either common or not) supported by this WES service.",
      }),
    workflow_engine_versions: z.record(z.string(), WorkflowEngineVersionSchema),
    default_workflow_engine_parameters: z
      .array(DefaultWorkflowEngineParameterSchema)
      .meta({
        description:
          'Each workflow engine can present additional parameters that can be sent to the workflow engine. This message will list the default values, and their types for each workflow engine.',
      }),
    system_state_counts: z.record(
      z.string(),
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    ),
    auth_instructions_url: z
      .string()
      .meta({
        description:
          'A web page URL with human-readable instructions on how to get an authorization token for use with a specific WES endpoint.',
      }),
    tags: z
      .record(z.string(), z.string())
      .meta({ description: 'Tags containing useful information about the WES service.' }),
  }),
)

export type ServiceInfo = z.infer<typeof ServiceInfoSchema>

export const RunIdSchema = z.object({
  run_id: z.string().meta({ description: 'workflow run ID' }).exactOptional(),
})

export type RunId = z.infer<typeof RunIdSchema>

export const StateSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "State can take any of the following values:\n\n  + UNKNOWN: The state of the task is unknown. This provides a safe default for messages where this field is missing, for example, so that a missing field does not accidentally imply that the state is QUEUED.\n\n  + QUEUED: The task is queued.\n\n  + INITIALIZING: The task has been assigned to a worker and is currently preparing to run. For example, the worker may be turning on, downloading input files, etc.\n\n  + RUNNING: The task is running. Input files are downloaded and the first Executor has been started.\n\n  + PAUSED: The task is paused. An implementation may have the ability to pause a task, but this is not required.\n\n  + COMPLETE: The task has completed running. Executors have exited without error\n  and output files have been successfully uploaded.\n\n  + EXECUTOR_ERROR: The task encountered an error in one of the Executor processes. Generally,\nthis means that an Executor exited with a non-zero exit code.\n\n  + SYSTEM_ERROR: The task was stopped due to a system error, but not from an Executor,\nfor example an upload failed due to network issues, the worker's ran out of disk space, etc.\n\n  + CANCELED: The task was canceled by the user.\n\n  + CANCELING: The task was canceled by the user, and is in the process of stopping.\n\n  + PREEMPTED: The task is stopped (preempted) by the system. The reasons for this would be tied to\nthe specific system running the job. Generally, this means that the system reclaimed the compute\ncapacity for reallocation.\n",
  })

export type State = z.infer<typeof StateSchema>

export const RunStatusSchema = z
  .object({ run_id: z.string(), state: StateSchema.exactOptional() })
  .meta({ description: 'State information of a workflow run' })

export type RunStatus = z.infer<typeof RunStatusSchema>

export const RunSummarySchema = z
  .intersection(
    RunStatusSchema,
    z.object({
      start_time: z
        .string()
        .meta({
          description: 'When the run started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
        })
        .exactOptional(),
      end_time: z
        .string()
        .meta({
          description:
            'When the run stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), z.string())
        .meta({ description: 'Arbitrary key/value tags added by the client during run creation' }),
    }),
  )
  .meta({ description: 'Small description of a workflow run' })

export type RunSummary = z.infer<typeof RunSummarySchema>

export const RunRequestSchema = z
  .object({
    workflow_params: z
      .object({})
      .meta({
        description:
          'OPTIONAL\nThe workflow run parameterizations (JSON encoded), including input and output file locations',
      })
      .exactOptional(),
    workflow_type: z
      .string()
      .meta({
        description:
          'REQUIRED\nThe workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
      }),
    workflow_type_version: z
      .string()
      .meta({
        description:
          'REQUIRED\nThe workflow descriptor type version, must be one supported by this WES instance',
      }),
    tags: z
      .record(z.string(), z.string())
      .meta({
        description:
          'OPTIONAL\nArbitrary key-value tags to associate with the workflow run for organization, tracking, or metadata purposes. Examples include experiment names, user identifiers, sample IDs, or project codes.',
      })
      .exactOptional(),
    workflow_engine_parameters: z
      .record(z.string(), z.string())
      .meta({
        description:
          'OPTIONAL\nAdditional engine-specific parameters to pass to the workflow engine.',
      })
      .exactOptional(),
    workflow_engine: z
      .string()
      .meta({
        description:
          'OPTIONAL\nThe workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
      })
      .exactOptional(),
    workflow_engine_version: z
      .string()
      .meta({
        description:
          'OPTIONAL\nThe workflow engine version, must be one supported by this WES instance. If workflow_engine is provided, but workflow_engine_version is not, servers can make no assumptions with regard to the engine version the WES instance uses to process the request if  that WES instance supports multiple versions of the requested engine.',
      })
      .exactOptional(),
    workflow_url: z
      .string()
      .meta({
        description:
          'REQUIRED\nThe primary workflow document. When `workflow_attachments` is used to attach files, the `workflow_url` may be a relative path to one of the attachments.',
      }),
  })
  .meta({
    description:
      'To execute a workflow, send a run request including all the details needed to begin downloading\nand executing a given workflow.\nIf workflow_engine and workflow_engine_version are not provided, servers can use the most recent workflow_engine_version of workflow_engine that WES instance uses to process the request if \nsupports for the requested workflow_type.',
  })

export type RunRequest = z.infer<typeof RunRequestSchema>

export const LogSchema = z
  .object({
    name: z.string().meta({ description: 'The task or workflow name' }).exactOptional(),
    cmd: z
      .array(z.string())
      .meta({ description: 'The command line that was executed' })
      .exactOptional(),
    start_time: z
      .string()
      .meta({
        description: 'When the command started executing, in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
      })
      .exactOptional(),
    end_time: z
      .string()
      .meta({
        description:
          'When the command stopped executing (completed, failed, or cancelled), in ISO 8601 format "%Y-%m-%dT%H:%M:%SZ"',
      })
      .exactOptional(),
    stdout: z
      .string()
      .meta({
        description:
          'A URL to retrieve standard output logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
      })
      .exactOptional(),
    stderr: z
      .string()
      .meta({
        description:
          'A URL to retrieve standard error logs of the workflow run or task.  This URL may change between status requests, or may not be available until the task or workflow has finished execution.  Should be available using the same credentials used to access the WES endpoint.',
      })
      .exactOptional(),
    exit_code: z.int32().meta({ description: 'Exit code of the program' }).exactOptional(),
    system_logs: z
      .array(z.string())
      .meta({
        description:
          'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a workflow.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Log and other info' })

export type Log = z.infer<typeof LogSchema>

export const TaskLogSchema = z
  .intersection(
    LogSchema,
    z.object({
      id: z
        .string()
        .meta({ description: 'A unique identifier which may be used to reference the task' })
        .exactOptional(),
      system_logs: z
        .array(z.string())
        .meta({
          description:
            'System logs are any logs the system decides are relevant,\nwhich are not tied directly to a task.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include the name of the host\nwhere the task is executing, an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.',
        })
        .exactOptional(),
      tes_uri: z
        .string()
        .meta({
          description:
            'An optional URL pointing to an extended task definition defined by a [TES api](https://github.com/ga4gh/task-execution-schemas)',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Runtime information for a given task' })

export type TaskLog = z.infer<typeof TaskLogSchema>

export const RunLogSchema = z.object({
  run_id: z.string().meta({ description: 'workflow run ID' }).exactOptional(),
  request: RunRequestSchema.exactOptional(),
  state: StateSchema.exactOptional(),
  run_log: LogSchema.exactOptional(),
  task_logs_url: z
    .string()
    .meta({
      description:
        'A reference to the complete url which may be used to obtain a paginated list of task logs for this workflow',
    })
    .exactOptional(),
  task_logs: z
    .array(z.union([LogSchema, TaskLogSchema]))
    .nullable()
    .meta({
      description:
        'The logs, and other key info like timing and exit code, for each step in the workflow run. This field is deprecated and the `task_logs_url` should be used to retrieve a paginated list of steps from the workflow run. This field will be removed in the next major version of the  specification (2.0.0)',
      deprecated: true,
    })
    .exactOptional(),
  outputs: z.object({}).meta({ description: 'The outputs from the workflow run.' }).exactOptional(),
})

export type RunLog = z.infer<typeof RunLogSchema>

export const TaskListResponseSchema = z
  .object({
    task_logs: z
      .array(TaskLogSchema)
      .meta({
        description:
          'The logs, and other key info like timing and exit code, for each step in the workflow run.',
      })
      .exactOptional(),
    next_page_token: z
      .string()
      .meta({
        description:
          'A token which may be supplied as `page_token` in workflow run task list request to get the next page of results.  An empty string indicates there are no more items to return.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The service will return a TaskListResponse when receiving a successful TaskListRequest.',
  })

export type TaskListResponse = z.infer<typeof TaskListResponseSchema>

export const RunListResponseSchema = z
  .object({
    runs: z
      .array(z.union([RunStatusSchema, RunSummarySchema]))
      .meta({
        description:
          'A list of workflow runs that the service has executed or is executing. The list is filtered to only include runs that the caller has permission to see.',
      })
      .exactOptional(),
    next_page_token: z
      .string()
      .meta({
        description:
          'A token which may be supplied as `page_token` in workflow run list request to get the next page of results.  An empty string indicates there are no more items to return.',
      })
      .exactOptional(),
    total_runs: z
      .int()
      .meta({
        description:
          'Total count of workflow runs that the service has executed or is executing and the caller has permission to see.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The service will return a RunListResponse when receiving a successful RunListRequest. DEPRECIATION WARNING: The use of `RunStatus` as the schema for `runs` array items will not be permitted from the next major version of the specification (2.0.0) onwards. We encourage implementers to use `RunSummary` instead.\n',
  })

export type RunListResponse = z.infer<typeof RunListResponseSchema>

export const ErrorResponseSchema = z
  .object({
    msg: z.string().meta({ description: 'A detailed error message.' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: 'The integer representing the HTTP status code (e.g. 200, 404).' })
      .exactOptional(),
  })
  .meta({ description: 'An object that can optionally include information about the error.' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const getServiceInfoHandler = defineHandler({ response: ServiceInfoSchema })

export const getRunsHandler = defineHandler({
  query: z.object({
    page_size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: RunListResponseSchema,
})

export const postRunsHandler = defineHandler({
  form: z.object({
    workflow_params: z
      .string()
      .meta({ description: 'JSON-encoded workflow parameters (see RunRequest for details)' })
      .exactOptional(),
    workflow_type: z
      .string()
      .meta({
        description:
          'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
      }),
    workflow_type_version: z
      .string()
      .meta({
        description:
          'The workflow descriptor type version, must be one supported by this WES instance',
      }),
    tags: z
      .string()
      .meta({ description: 'JSON-encoded object containing key-value tags for the workflow run' })
      .exactOptional(),
    workflow_engine: z
      .string()
      .meta({
        description:
          'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
      })
      .exactOptional(),
    workflow_engine_version: z
      .string()
      .meta({
        description: 'The workflow engine version, must be one supported by this WES instance.',
      })
      .exactOptional(),
    workflow_engine_parameters: z
      .string()
      .meta({ description: 'JSON-encoded engine-specific parameters' })
      .exactOptional(),
    workflow_url: z
      .string()
      .meta({
        description:
          'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
      }),
    workflow_attachment: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
      })
      .exactOptional(),
  }),
  response: RunIdSchema,
})

export const getRunsRunIdHandler = defineHandler({
  param: z.object({ run_id: z.string() }),
  response: RunLogSchema,
})

export const getRunsRunIdStatusHandler = defineHandler({
  param: z.object({ run_id: z.string() }),
  response: RunStatusSchema,
})

export const getRunsRunIdTasksHandler = defineHandler({
  param: z.object({ run_id: z.string() }),
  query: z.object({
    page_size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: TaskListResponseSchema,
})

export const getRunsRunIdTasksTaskIdHandler = defineHandler({
  param: z.object({ run_id: z.string(), task_id: z.string() }),
  response: TaskLogSchema,
})

export const postRunsRunIdCancelHandler = defineHandler({
  param: z.object({ run_id: z.string() }),
  response: RunIdSchema,
})
