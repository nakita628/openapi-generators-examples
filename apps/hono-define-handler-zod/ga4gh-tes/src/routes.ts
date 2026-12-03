import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TesCancelTaskResponseSchema = z
  .object({})
  .meta({ description: 'CancelTaskResponse describes a response from the CancelTask endpoint.' })

export type TesCancelTaskResponse = z.infer<typeof TesCancelTaskResponseSchema>

export const TesCreateTaskResponseSchema = z
  .object({ id: z.string().meta({ description: 'Task identifier assigned by the server.' }) })
  .meta({
    description:
      'CreateTaskResponse describes a response from the CreateTask endpoint. It\nwill include the task ID that can be used to look up the status of the job.',
  })

export type TesCreateTaskResponse = z.infer<typeof TesCreateTaskResponseSchema>

export const TesExecutorSchema = z
  .object({
    image: z
      .string()
      .meta({
        description:
          'Name of the container image. The string will be passed as the image\nargument to the containerization run command. Examples:\n   - `ubuntu`\n   - `quay.io/aptible/ubuntu`\n   - `gcr.io/my-org/my-image`\n   - `myregistryhost:5000/fedora/httpd:version1.0`',
        examples: ['ubuntu:20.04'],
      }),
    command: z
      .array(z.string())
      .meta({
        description:
          'A sequence of program arguments to execute, where the first argument\nis the program to execute (i.e. argv). Example:\n```\n{\n  "command" : ["/bin/md5", "/data/file1"]\n}\n```',
        examples: [['/bin/md5', '/data/file1']],
      }),
    workdir: z
      .string()
      .meta({
        description:
          'The working directory that the command will be executed in.\nIf not defined, the system will default to the directory set by\nthe container image.',
        examples: ['/data/'],
      })
      .exactOptional(),
    stdin: z
      .string()
      .meta({
        description:
          'Path inside the container to a file which will be piped\nto the executor\'s stdin. This must be an absolute path. This mechanism\ncould be used in conjunction with the input declaration to process\na data file using a tool that expects STDIN.\n\nFor example, to get the MD5 sum of a file by reading it into the STDIN\n```\n{\n  "command" : ["/bin/md5"],\n  "stdin" : "/data/file1"\n}\n```',
        examples: ['/data/file1'],
      })
      .exactOptional(),
    stdout: z
      .string()
      .meta({
        description:
          'Path inside the container to a file where the executor\'s\nstdout will be written to. Must be an absolute path. Example:\n```\n{\n  "stdout" : "/tmp/stdout.log"\n}\n```',
        examples: ['/tmp/stdout.log'],
      })
      .exactOptional(),
    stderr: z
      .string()
      .meta({
        description:
          'Path inside the container to a file where the executor\'s\nstderr will be written to. Must be an absolute path. Example:\n```\n{\n  "stderr" : "/tmp/stderr.log"\n}\n```',
        examples: ['/tmp/stderr.log'],
      })
      .exactOptional(),
    env: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Enviromental variables to set within the container. Example:\n```\n{\n  "env" : {\n    "ENV_CONFIG_PATH" : "/data/config.file",\n    "BLASTDB" : "/data/GRC38",\n    "HMMERDB" : "/data/hmmer"\n  }\n}\n```',
        examples: [{ BLASTDB: '/data/GRC38', HMMERDB: '/data/hmmer' }],
      })
      .exactOptional(),
    ignore_error: z
      .boolean()
      .meta({
        description:
          'Default behavior of running an array of executors is that execution\nstops on the first error. If `ignore_error` is `True`, then the\nrunner will record error exit codes, but will continue on to the next\ntesExecutor.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Executor describes a command to be executed, and its environment.' })

export type TesExecutor = z.infer<typeof TesExecutorSchema>

export const TesExecutorLogSchema = z
  .object({
    start_time: z
      .string()
      .meta({
        description: 'Time the executor started, in RFC 3339 format.',
        examples: ['2020-10-02T10:00:00-05:00'],
      })
      .exactOptional(),
    end_time: z
      .string()
      .meta({
        description: 'Time the executor ended, in RFC 3339 format.',
        examples: ['2020-10-02T11:00:00-05:00'],
      })
      .exactOptional(),
    stdout: z
      .string()
      .meta({
        description:
          'Stdout content.\n\nThis is meant for convenience. No guarantees are made about the content.\nImplementations may chose different approaches: only the head, only the tail,\na URL reference only, etc.\n\nIn order to capture the full stdout client should set Executor.stdout\nto a container file path, and use Task.outputs to upload that file\nto permanent storage.',
      })
      .exactOptional(),
    stderr: z
      .string()
      .meta({
        description:
          'Stderr content.\n\nThis is meant for convenience. No guarantees are made about the content.\nImplementations may chose different approaches: only the head, only the tail,\na URL reference only, etc.\n\nIn order to capture the full stderr client should set Executor.stderr\nto a container file path, and use Task.outputs to upload that file\nto permanent storage.',
      })
      .exactOptional(),
    exit_code: z.int32().meta({ description: 'Exit code.' }),
  })
  .meta({ description: 'ExecutorLog describes logging information related to an Executor.' })

export type TesExecutorLog = z.infer<typeof TesExecutorLogSchema>

export const TesFileTypeSchema = z
  .enum(['FILE', 'DIRECTORY'])
  .default('FILE')
  .meta({
    description:
      'Define if input/output element is a file or a directory. It is not required\nthat the user provide this value, but it is required that the server fill in the\nvalue once the information is avalible at run time.',
  })

export type TesFileType = z.infer<typeof TesFileTypeSchema>

export const TesInputSchema = z
  .object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'REQUIRED, unless "content" is set.\n\nURL in long term storage, for example:\n - s3://my-object-store/file1\n - gs://my-bucket/file2\n - file:///path/to/my/file\n - /path/to/my/file',
        examples: ['s3://my-object-store/file1'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'Path of the file inside the container.\nMust be an absolute path.',
        examples: ['/data/file1'],
      }),
    type: TesFileTypeSchema.exactOptional(),
    content: z
      .string()
      .meta({
        description:
          'File content literal.\n\nImplementations should support a minimum of 128 KiB in this field\nand may define their own maximum.\n\nUTF-8 encoded\n\nIf content is not empty, "url" must be ignored.',
      })
      .exactOptional(),
    streamable: z
      .boolean()
      .meta({
        description:
          'Indicate that a file resource could be accessed using a streaming\ninterface, ie a FUSE mounted s3 object. This flag indicates that\nusing a streaming mount, as opposed to downloading the whole file to\nthe local scratch space, may be faster despite the latency and\noverhead. This does not mean that the backend will use a streaming\ninterface, as it may not be provided by the vendor, but if the\ncapacity is avalible it can be used without degrading the\nperformance of the underlying program.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Input describes Task input files.' })

export type TesInput = z.infer<typeof TesInputSchema>

export const TesStateSchema = z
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
    'PREEMPTED',
    'CANCELING',
  ])
  .default('UNKNOWN')
  .meta({
    description:
      "Task state as defined by the server.\n\n - `UNKNOWN`: The state of the task is unknown. The cause for this status\n  message may be dependent on the underlying system. The `UNKNOWN` states\n  provides a safe default for messages where this field is missing so\n  that a missing field does not accidentally imply that\n  the state is QUEUED.\n - `QUEUED`: The task is queued and awaiting resources to begin computing.\n - `INITIALIZING`: The task has been assigned to a worker and is currently preparing to run.\nFor example, the worker may be turning on, downloading input files, etc.\n - `RUNNING`: The task is running. Input files are downloaded and the first Executor\nhas been started.\n - `PAUSED`: The task is paused. The reasons for this would be tied to\n  the specific system running the job. An implementation may have the ability\n  to pause a task, but this is not required.\n - `COMPLETE`: The task has completed running. Executors have exited without error\nand output files have been successfully uploaded.\n - `EXECUTOR_ERROR`: The task encountered an error in one of the Executor processes. Generally,\nthis means that an Executor exited with a non-zero exit code.\n - `SYSTEM_ERROR`: The task was stopped due to a system error, but not from an Executor,\nfor example an upload failed due to network issues, the worker's ran out\nof disk space, etc.\n - `CANCELED`: The task was canceled by the user, and downstream resources have been deleted.\n - `CANCELING`: The task was canceled by the user,\nbut the downstream resources are still awaiting deletion.\n - `PREEMPTED`: The task is stopped (preempted) by the system. The reasons for this would be tied to\nthe specific system running the job. Generally, this means that the system reclaimed the compute\ncapacity for reallocation.",
    examples: ['COMPLETE'],
    readOnly: true,
  })

export type TesState = z.infer<typeof TesStateSchema>

export const TesOutputSchema = z
  .object({
    name: z.string().meta({ description: 'User-provided name of output file' }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional users provided description field, can be used for documentation.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'URL at which the TES server makes the output accessible after the task is complete.\nWhen tesOutput.path contains wildcards, it must be a directory; see\n`tesOutput.path_prefix` for details on how output URLs are constructed in this case.\nFor Example:\n - `s3://my-object-store/file1`\n - `gs://my-bucket/file2`\n - `file:///path/to/my/file`',
      }),
    path: z
      .string()
      .meta({
        description:
          'Absolute path of the file inside the container.\nMay contain pattern matching wildcards to select multiple outputs at once, but mind\nimplications for `tesOutput.url` and `tesOutput.path_prefix`.\nOnly wildcards defined in IEEE Std 1003.1-2017 (POSIX), 12.3 are supported; see\nhttps://pubs.opengroup.org/onlinepubs/9699919799/utilities/V3_chap02.html#tag_18_13',
      }),
    path_prefix: z
      .string()
      .meta({
        description:
          'Prefix to be removed from matching outputs if `tesOutput.path` contains wildcards;\noutput URLs are constructed by appending pruned paths to the directory specfied\nin `tesOutput.url`.\nRequired if `tesOutput.path` contains wildcards, ignored otherwise.',
      })
      .exactOptional(),
    type: TesFileTypeSchema.exactOptional(),
  })
  .meta({ description: 'Output describes Task output files.' })

export type TesOutput = z.infer<typeof TesOutputSchema>

export const TesResourcesSchema = z
  .object({
    cpu_cores: z
      .int32()
      .meta({ description: 'Requested number of CPUs', examples: [4] })
      .exactOptional(),
    preemptible: z
      .boolean()
      .meta({
        description:
          "Define if the task is allowed to run on preemptible compute instances,\nfor example, AWS Spot. This option may have no effect when utilized\non some backends that don't have the concept of preemptible jobs.",
        examples: [false],
      })
      .exactOptional(),
    ram_gb: z
      .number()
      .meta({ description: 'Requested RAM required in gigabytes (GB)', examples: [8] })
      .exactOptional(),
    disk_gb: z
      .number()
      .meta({ description: 'Requested disk size in gigabytes (GB)', examples: [40] })
      .exactOptional(),
    zones: z
      .array(z.string())
      .meta({
        description:
          'Request that the task be run in these compute zones. How this string\nis utilized will be dependent on the backend system. For example, a\nsystem based on a cluster queueing system may use this string to define\npriorty queue to which the job is assigned.',
        examples: [['us-west-1']],
      })
      .exactOptional(),
    backend_parameters: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Key/value pairs for backend configuration.\nServiceInfo shall return a list of keys that a backend supports.\nKeys are case insensitive.\nIt is expected that clients pass all runtime or hardware requirement key/values\nthat are not mapped to existing tesResources properties to backend_parameters.\nBackends shall log system warnings if a key is passed that is unsupported.\nBackends shall not store or return unsupported keys if included in a task.\nIf backend_parameters_strict equals true,\nbackends should fail the task if any key/values are unsupported, otherwise,\nbackends should attempt to run the task\nIntended uses include VM size selection, coprocessor configuration, etc.\nExample:\n```\n{\n  "backend_parameters" : {\n    "VmSize" : "Standard_D64_v3"\n  }\n}\n```',
        examples: [{ VmSize: 'Standard_D64_v3' }],
      })
      .exactOptional(),
    backend_parameters_strict: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to true, backends should fail the task if any backend_parameters\nkey/values are unsupported, otherwise, backends should attempt to run the task',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'Resources describes the resources requested by a task.' })

export type TesResources = z.infer<typeof TesResourcesSchema>

export const TesOutputFileLogSchema = z
  .object({
    url: z.string().meta({ description: 'URL of the file in storage, e.g. s3://bucket/file.txt' }),
    path: z
      .string()
      .meta({ description: 'Path of the file inside the container. Must be an absolute path.' }),
    size_bytes: z
      .string()
      .meta({
        description:
          "Size of the file in bytes. Note, this is currently coded as a string\nbecause official JSON doesn't support int64 numbers.",
        examples: ['1024'],
      }),
  })
  .meta({
    description:
      'OutputFileLog describes a single output file. This describes\nfile details after the task has completed successfully,\nfor logging purposes.',
  })

export type TesOutputFileLog = z.infer<typeof TesOutputFileLogSchema>

export const TesTaskLogSchema = z
  .object({
    logs: z.array(TesExecutorLogSchema).meta({ description: 'Logs for each executor' }),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description: 'Arbitrary logging metadata included by the implementation.',
        examples: [{ host: 'worker-001', slurmm_id: '123456' }],
      })
      .exactOptional(),
    start_time: z
      .string()
      .meta({
        description: 'When the task started, in RFC 3339 format.',
        examples: ['2020-10-02T10:00:00-05:00'],
      })
      .exactOptional(),
    end_time: z
      .string()
      .meta({
        description: 'When the task ended, in RFC 3339 format.',
        examples: ['2020-10-02T11:00:00-05:00'],
      })
      .exactOptional(),
    outputs: z
      .array(TesOutputFileLogSchema)
      .meta({
        description:
          'Information about all output files. Directory outputs are\nflattened into separate items.',
      }),
    system_logs: z
      .array(z.string())
      .meta({
        description:
          'System logs are any logs the system decides are relevant,\nwhich are not tied directly to an Executor process.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include the name of the host\nwhere the task is executing, an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.\n\nSystem logs are only included in the FULL task view.',
      })
      .exactOptional(),
  })
  .meta({ description: 'TaskLog describes logging information related to a Task.' })

export type TesTaskLog = z.infer<typeof TesTaskLogSchema>

export const TesTaskSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Task identifier assigned by the server.',
        examples: ['job-0012345'],
        readOnly: true,
      })
      .exactOptional(),
    state: TesStateSchema.exactOptional(),
    name: z.string().meta({ description: 'User-provided task name.' }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional user-provided description of task for documentation purposes.',
      })
      .exactOptional(),
    inputs: z
      .array(TesInputSchema)
      .meta({
        description:
          'Input files that will be used by the task. Inputs will be downloaded\nand mounted into the executor container as defined by the task request\ndocument.',
        examples: [[{ url: 's3://my-object-store/file1', path: '/data/file1' }]],
      })
      .exactOptional(),
    outputs: z
      .array(TesOutputSchema)
      .meta({
        description:
          'Output files.\nOutputs will be uploaded from the executor container to long-term storage.',
        examples: [
          [{ path: '/data/outfile', url: 's3://my-object-store/outfile-1', type: 'FILE' }],
        ],
      })
      .exactOptional(),
    resources: TesResourcesSchema.exactOptional(),
    executors: z
      .array(TesExecutorSchema)
      .meta({
        description:
          'An array of executors to be run. Each of the executors will run one\nat a time sequentially. Each executor is a different command that\nwill be run, and each can utilize a different docker image. But each of\nthe executors will see the same mapped inputs and volumes that are declared\nin the parent CreateTask message.\n\nExecution stops on the first error.',
      }),
    volumes: z
      .array(z.string())
      .meta({
        description:
          'Volumes are directories which may be used to share data between\nExecutors. Volumes are initialized as empty directories by the\nsystem when the task starts and are mounted at the same path\nin each Executor.\n\nFor example, given a volume defined at `/vol/A`,\nexecutor 1 may write a file to `/vol/A/exec1.out.txt`, then\nexecutor 2 may read from that file.\n\n(Essentially, this translates to a `docker run -v` flag where\nthe container path is the same for each executor).',
        examples: [['/vol/A/']],
      })
      .exactOptional(),
    tags: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A key-value map of arbitrary tags. These can be used to store meta-data\nand annotations about a task. Example:\n```\n{\n  "tags" : {\n      "WORKFLOW_ID" : "cwl-01234",\n      "PROJECT_GROUP" : "alice-lab"\n  }\n}\n```',
        examples: [{ WORKFLOW_ID: 'cwl-01234', PROJECT_GROUP: 'alice-lab' }],
      })
      .exactOptional(),
    logs: z
      .array(TesTaskLogSchema)
      .meta({
        description:
          'Task logging information.\nNormally, this will contain only one entry, but in the case where\na task fails and is retried, an entry will be appended to this list.',
        readOnly: true,
      })
      .exactOptional(),
    creation_time: z
      .string()
      .meta({
        description:
          'Date + time the task was created, in RFC 3339 format.\nThis is set by the system, not the client.',
        examples: ['2020-10-02T10:00:00-05:00'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Task describes an instance of a task.' })

export type TesTask = z.infer<typeof TesTaskSchema>

export const TesListTasksResponseSchema = z
  .object({
    tasks: z
      .array(TesTaskSchema)
      .meta({
        description:
          'List of tasks. These tasks will be based on the original submitted\ntask document, but with other fields, such as the job state and\nlogging info, added/changed as the job progresses.',
      }),
    next_page_token: z
      .string()
      .meta({
        description:
          'Token used to return the next page of results. This value can be used\nin the `page_token` field of the next ListTasks request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ListTasksResponse describes a response from the ListTasks endpoint.' })

export type TesListTasksResponse = z.infer<typeof TesListTasksResponseSchema>

export const TesServiceTypeSchema = z.intersection(
  z.unknown(),
  z.object({ artifact: z.literal('tes').meta({ examples: ['tes'] }) }),
)

export type TesServiceType = z.infer<typeof TesServiceTypeSchema>

export const TesServiceInfoSchema = z.intersection(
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
    storage: z
      .array(z.string())
      .meta({
        description:
          'Lists some, but not necessarily all, storage locations supported\nby the service.',
        examples: [['file:///path/to/local/funnel-storage', 's3://ohsu-compbio-funnel/storage']],
      })
      .exactOptional(),
    tesResources_backend_parameters: z
      .array(z.string())
      .meta({
        description: 'Lists all tesResources.backend_parameters keys supported\nby the service',
        examples: [['VmSize']],
      })
      .exactOptional(),
    type: TesServiceTypeSchema.exactOptional(),
  }),
)

export type TesServiceInfo = z.infer<typeof TesServiceInfoSchema>

export const ViewParamsSchema = z.enum(['MINIMAL', 'BASIC', 'FULL']).default('MINIMAL')

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getServiceInfoHandler = defineHandler({ response: TesServiceInfoSchema })

export const getTasksHandler = defineHandler({
  query: z.object({
    name_prefix: z.string().exactOptional(),
    state: TesStateSchema.exactOptional(),
    tag_key: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tag_value: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
    view: z.enum(['MINIMAL', 'BASIC', 'FULL']).default('MINIMAL').exactOptional(),
  }),
  response: TesListTasksResponseSchema,
})

export const postTasksHandler = defineHandler({
  json: TesTaskSchema,
  response: TesCreateTaskResponseSchema,
})

export const getTasksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    view: z.enum(['MINIMAL', 'BASIC', 'FULL']).default('MINIMAL').exactOptional(),
  }),
  response: TesTaskSchema,
})

export const postTasksIdCancelHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TesCancelTaskResponseSchema,
})
