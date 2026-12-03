import { t } from 'elysia'

export const TesCancelTaskResponseSchema = t.Object(
  {},
  { description: 'CancelTaskResponse describes a response from the CancelTask endpoint.' },
)

export const TesCreateTaskResponseSchema = t.Object(
  { id: t.String({ description: 'Task identifier assigned by the server.' }) },
  {
    description:
      'CreateTaskResponse describes a response from the CreateTask endpoint. It\nwill include the task ID that can be used to look up the status of the job.',
  },
)

export const TesExecutorSchema = t.Object(
  {
    image: t.String({
      example: 'ubuntu:20.04',
      description:
        'Name of the container image. The string will be passed as the image\nargument to the containerization run command. Examples:\n   - `ubuntu`\n   - `quay.io/aptible/ubuntu`\n   - `gcr.io/my-org/my-image`\n   - `myregistryhost:5000/fedora/httpd:version1.0`',
    }),
    command: t.Array(t.String(), {
      example: ['/bin/md5', '/data/file1'],
      description:
        'A sequence of program arguments to execute, where the first argument\nis the program to execute (i.e. argv). Example:\n```\n{\n  "command" : ["/bin/md5", "/data/file1"]\n}\n```',
    }),
    workdir: t.Optional(
      t.String({
        example: '/data/',
        description:
          'The working directory that the command will be executed in.\nIf not defined, the system will default to the directory set by\nthe container image.',
      }),
    ),
    stdin: t.Optional(
      t.String({
        example: '/data/file1',
        description:
          'Path inside the container to a file which will be piped\nto the executor\'s stdin. This must be an absolute path. This mechanism\ncould be used in conjunction with the input declaration to process\na data file using a tool that expects STDIN.\n\nFor example, to get the MD5 sum of a file by reading it into the STDIN\n```\n{\n  "command" : ["/bin/md5"],\n  "stdin" : "/data/file1"\n}\n```',
      }),
    ),
    stdout: t.Optional(
      t.String({
        example: '/tmp/stdout.log',
        description:
          'Path inside the container to a file where the executor\'s\nstdout will be written to. Must be an absolute path. Example:\n```\n{\n  "stdout" : "/tmp/stdout.log"\n}\n```',
      }),
    ),
    stderr: t.Optional(
      t.String({
        example: '/tmp/stderr.log',
        description:
          'Path inside the container to a file where the executor\'s\nstderr will be written to. Must be an absolute path. Example:\n```\n{\n  "stderr" : "/tmp/stderr.log"\n}\n```',
      }),
    ),
    env: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { BLASTDB: '/data/GRC38', HMMERDB: '/data/hmmer' },
        description:
          'Enviromental variables to set within the container. Example:\n```\n{\n  "env" : {\n    "ENV_CONFIG_PATH" : "/data/config.file",\n    "BLASTDB" : "/data/GRC38",\n    "HMMERDB" : "/data/hmmer"\n  }\n}\n```',
      }),
    ),
    ignore_error: t.Optional(
      t.Boolean({
        description:
          'Default behavior of running an array of executors is that execution\nstops on the first error. If `ignore_error` is `True`, then the\nrunner will record error exit codes, but will continue on to the next\ntesExecutor.',
      }),
    ),
  },
  { description: 'Executor describes a command to be executed, and its environment.' },
)

export const TesExecutorLogSchema = t.Object(
  {
    start_time: t.Optional(
      t.String({
        example: '2020-10-02T10:00:00-05:00',
        description: 'Time the executor started, in RFC 3339 format.',
      }),
    ),
    end_time: t.Optional(
      t.String({
        example: '2020-10-02T11:00:00-05:00',
        description: 'Time the executor ended, in RFC 3339 format.',
      }),
    ),
    stdout: t.Optional(
      t.String({
        description:
          'Stdout content.\n\nThis is meant for convenience. No guarantees are made about the content.\nImplementations may chose different approaches: only the head, only the tail,\na URL reference only, etc.\n\nIn order to capture the full stdout client should set Executor.stdout\nto a container file path, and use Task.outputs to upload that file\nto permanent storage.',
      }),
    ),
    stderr: t.Optional(
      t.String({
        description:
          'Stderr content.\n\nThis is meant for convenience. No guarantees are made about the content.\nImplementations may chose different approaches: only the head, only the tail,\na URL reference only, etc.\n\nIn order to capture the full stderr client should set Executor.stderr\nto a container file path, and use Task.outputs to upload that file\nto permanent storage.',
      }),
    ),
    exit_code: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Exit code.',
    }),
  },
  { description: 'ExecutorLog describes logging information related to an Executor.' },
)

export const TesFileTypeSchema = t.UnionEnum(['FILE', 'DIRECTORY'], {
  description:
    'Define if input/output element is a file or a directory. It is not required\nthat the user provide this value, but it is required that the server fill in the\nvalue once the information is avalible at run time.',
  default: 'FILE',
})

export const TesInputSchema = t.Object(
  {
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    url: t.Optional(
      t.String({
        example: 's3://my-object-store/file1',
        description:
          'REQUIRED, unless "content" is set.\n\nURL in long term storage, for example:\n - s3://my-object-store/file1\n - gs://my-bucket/file2\n - file:///path/to/my/file\n - /path/to/my/file',
      }),
    ),
    path: t.String({
      example: '/data/file1',
      description: 'Path of the file inside the container.\nMust be an absolute path.',
    }),
    type: t.Optional(TesFileTypeSchema),
    content: t.Optional(
      t.String({
        description:
          'File content literal.\n\nImplementations should support a minimum of 128 KiB in this field\nand may define their own maximum.\n\nUTF-8 encoded\n\nIf content is not empty, "url" must be ignored.',
      }),
    ),
    streamable: t.Optional(
      t.Boolean({
        description:
          'Indicate that a file resource could be accessed using a streaming\ninterface, ie a FUSE mounted s3 object. This flag indicates that\nusing a streaming mount, as opposed to downloading the whole file to\nthe local scratch space, may be faster despite the latency and\noverhead. This does not mean that the backend will use a streaming\ninterface, as it may not be provided by the vendor, but if the\ncapacity is avalible it can be used without degrading the\nperformance of the underlying program.',
      }),
    ),
  },
  { description: 'Input describes Task input files.' },
)

export const TesStateSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'COMPLETE',
    description:
      "Task state as defined by the server.\n\n - `UNKNOWN`: The state of the task is unknown. The cause for this status\n  message may be dependent on the underlying system. The `UNKNOWN` states\n  provides a safe default for messages where this field is missing so\n  that a missing field does not accidentally imply that\n  the state is QUEUED.\n - `QUEUED`: The task is queued and awaiting resources to begin computing.\n - `INITIALIZING`: The task has been assigned to a worker and is currently preparing to run.\nFor example, the worker may be turning on, downloading input files, etc.\n - `RUNNING`: The task is running. Input files are downloaded and the first Executor\nhas been started.\n - `PAUSED`: The task is paused. The reasons for this would be tied to\n  the specific system running the job. An implementation may have the ability\n  to pause a task, but this is not required.\n - `COMPLETE`: The task has completed running. Executors have exited without error\nand output files have been successfully uploaded.\n - `EXECUTOR_ERROR`: The task encountered an error in one of the Executor processes. Generally,\nthis means that an Executor exited with a non-zero exit code.\n - `SYSTEM_ERROR`: The task was stopped due to a system error, but not from an Executor,\nfor example an upload failed due to network issues, the worker's ran out\nof disk space, etc.\n - `CANCELED`: The task was canceled by the user, and downstream resources have been deleted.\n - `CANCELING`: The task was canceled by the user,\nbut the downstream resources are still awaiting deletion.\n - `PREEMPTED`: The task is stopped (preempted) by the system. The reasons for this would be tied to\nthe specific system running the job. Generally, this means that the system reclaimed the compute\ncapacity for reallocation.",
    default: 'UNKNOWN',
    readOnly: true,
  },
)

export const TesOutputSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'User-provided name of output file' })),
    description: t.Optional(
      t.String({
        description: 'Optional users provided description field, can be used for documentation.',
      }),
    ),
    url: t.String({
      description:
        'URL at which the TES server makes the output accessible after the task is complete.\nWhen tesOutput.path contains wildcards, it must be a directory; see\n`tesOutput.path_prefix` for details on how output URLs are constructed in this case.\nFor Example:\n - `s3://my-object-store/file1`\n - `gs://my-bucket/file2`\n - `file:///path/to/my/file`',
    }),
    path: t.String({
      description:
        'Absolute path of the file inside the container.\nMay contain pattern matching wildcards to select multiple outputs at once, but mind\nimplications for `tesOutput.url` and `tesOutput.path_prefix`.\nOnly wildcards defined in IEEE Std 1003.1-2017 (POSIX), 12.3 are supported; see\nhttps://pubs.opengroup.org/onlinepubs/9699919799/utilities/V3_chap02.html#tag_18_13',
    }),
    path_prefix: t.Optional(
      t.String({
        description:
          'Prefix to be removed from matching outputs if `tesOutput.path` contains wildcards;\noutput URLs are constructed by appending pruned paths to the directory specfied\nin `tesOutput.url`.\nRequired if `tesOutput.path` contains wildcards, ignored otherwise.',
      }),
    ),
    type: t.Optional(TesFileTypeSchema),
  },
  { description: 'Output describes Task output files.' },
)

export const TesResourcesSchema = t.Object(
  {
    cpu_cores: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 4,
        description: 'Requested number of CPUs',
      }),
    ),
    preemptible: t.Optional(
      t.Boolean({
        format: 'boolean',
        example: false,
        description:
          "Define if the task is allowed to run on preemptible compute instances,\nfor example, AWS Spot. This option may have no effect when utilized\non some backends that don't have the concept of preemptible jobs.",
      }),
    ),
    ram_gb: t.Optional(
      t.Number({
        format: 'double',
        example: 8,
        description: 'Requested RAM required in gigabytes (GB)',
      }),
    ),
    disk_gb: t.Optional(
      t.Number({
        format: 'double',
        example: 40,
        description: 'Requested disk size in gigabytes (GB)',
      }),
    ),
    zones: t.Optional(
      t.Array(t.String(), {
        example: ['us-west-1'],
        description:
          'Request that the task be run in these compute zones. How this string\nis utilized will be dependent on the backend system. For example, a\nsystem based on a cluster queueing system may use this string to define\npriorty queue to which the job is assigned.',
      }),
    ),
    backend_parameters: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { VmSize: 'Standard_D64_v3' },
        description:
          'Key/value pairs for backend configuration.\nServiceInfo shall return a list of keys that a backend supports.\nKeys are case insensitive.\nIt is expected that clients pass all runtime or hardware requirement key/values\nthat are not mapped to existing tesResources properties to backend_parameters.\nBackends shall log system warnings if a key is passed that is unsupported.\nBackends shall not store or return unsupported keys if included in a task.\nIf backend_parameters_strict equals true,\nbackends should fail the task if any key/values are unsupported, otherwise,\nbackends should attempt to run the task\nIntended uses include VM size selection, coprocessor configuration, etc.\nExample:\n```\n{\n  "backend_parameters" : {\n    "VmSize" : "Standard_D64_v3"\n  }\n}\n```',
      }),
    ),
    backend_parameters_strict: t.Optional(
      t.Boolean({
        format: 'boolean',
        example: false,
        description:
          'If set to true, backends should fail the task if any backend_parameters\nkey/values are unsupported, otherwise, backends should attempt to run the task',
        default: false,
      }),
    ),
  },
  { description: 'Resources describes the resources requested by a task.' },
)

export const TesOutputFileLogSchema = t.Object(
  {
    url: t.String({ description: 'URL of the file in storage, e.g. s3://bucket/file.txt' }),
    path: t.String({
      description: 'Path of the file inside the container. Must be an absolute path.',
    }),
    size_bytes: t.String({
      example: '1024',
      description:
        "Size of the file in bytes. Note, this is currently coded as a string\nbecause official JSON doesn't support int64 numbers.",
    }),
  },
  {
    description:
      'OutputFileLog describes a single output file. This describes\nfile details after the task has completed successfully,\nfor logging purposes.',
  },
)

export const TesTaskLogSchema = t.Object(
  {
    logs: t.Array(TesExecutorLogSchema, { description: 'Logs for each executor' }),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { host: 'worker-001', slurmm_id: '123456' },
        description: 'Arbitrary logging metadata included by the implementation.',
      }),
    ),
    start_time: t.Optional(
      t.String({
        example: '2020-10-02T10:00:00-05:00',
        description: 'When the task started, in RFC 3339 format.',
      }),
    ),
    end_time: t.Optional(
      t.String({
        example: '2020-10-02T11:00:00-05:00',
        description: 'When the task ended, in RFC 3339 format.',
      }),
    ),
    outputs: t.Array(TesOutputFileLogSchema, {
      description:
        'Information about all output files. Directory outputs are\nflattened into separate items.',
    }),
    system_logs: t.Optional(
      t.Array(t.String(), {
        description:
          'System logs are any logs the system decides are relevant,\nwhich are not tied directly to an Executor process.\nContent is implementation specific: format, size, etc.\n\nSystem logs may be collected here to provide convenient access.\n\nFor example, the system may include the name of the host\nwhere the task is executing, an error message that caused\na SYSTEM_ERROR state (e.g. disk is full), etc.\n\nSystem logs are only included in the FULL task view.',
      }),
    ),
  },
  { description: 'TaskLog describes logging information related to a Task.' },
)

export const TesTaskSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        example: 'job-0012345',
        description: 'Task identifier assigned by the server.',
        readOnly: true,
      }),
    ),
    state: t.Optional(TesStateSchema),
    name: t.Optional(t.String({ description: 'User-provided task name.' })),
    description: t.Optional(
      t.String({
        description: 'Optional user-provided description of task for documentation purposes.',
      }),
    ),
    inputs: t.Optional(
      t.Array(TesInputSchema, {
        example: [{ url: 's3://my-object-store/file1', path: '/data/file1' }],
        description:
          'Input files that will be used by the task. Inputs will be downloaded\nand mounted into the executor container as defined by the task request\ndocument.',
      }),
    ),
    outputs: t.Optional(
      t.Array(TesOutputSchema, {
        example: [{ path: '/data/outfile', url: 's3://my-object-store/outfile-1', type: 'FILE' }],
        description:
          'Output files.\nOutputs will be uploaded from the executor container to long-term storage.',
      }),
    ),
    resources: t.Optional(TesResourcesSchema),
    executors: t.Array(TesExecutorSchema, {
      description:
        'An array of executors to be run. Each of the executors will run one\nat a time sequentially. Each executor is a different command that\nwill be run, and each can utilize a different docker image. But each of\nthe executors will see the same mapped inputs and volumes that are declared\nin the parent CreateTask message.\n\nExecution stops on the first error.',
    }),
    volumes: t.Optional(
      t.Array(t.String(), {
        example: ['/vol/A/'],
        description:
          'Volumes are directories which may be used to share data between\nExecutors. Volumes are initialized as empty directories by the\nsystem when the task starts and are mounted at the same path\nin each Executor.\n\nFor example, given a volume defined at `/vol/A`,\nexecutor 1 may write a file to `/vol/A/exec1.out.txt`, then\nexecutor 2 may read from that file.\n\n(Essentially, this translates to a `docker run -v` flag where\nthe container path is the same for each executor).',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { WORKFLOW_ID: 'cwl-01234', PROJECT_GROUP: 'alice-lab' },
        description:
          'A key-value map of arbitrary tags. These can be used to store meta-data\nand annotations about a task. Example:\n```\n{\n  "tags" : {\n      "WORKFLOW_ID" : "cwl-01234",\n      "PROJECT_GROUP" : "alice-lab"\n  }\n}\n```',
      }),
    ),
    logs: t.ReadonlyOptional(
      t.Array(TesTaskLogSchema, {
        description:
          'Task logging information.\nNormally, this will contain only one entry, but in the case where\na task fails and is retried, an entry will be appended to this list.',
        readOnly: true,
      }),
    ),
    creation_time: t.ReadonlyOptional(
      t.String({
        example: '2020-10-02T10:00:00-05:00',
        description:
          'Date + time the task was created, in RFC 3339 format.\nThis is set by the system, not the client.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Task describes an instance of a task.' },
)

export const TesListTasksResponseSchema = t.Object(
  {
    tasks: t.Array(TesTaskSchema, {
      description:
        'List of tasks. These tasks will be based on the original submitted\ntask document, but with other fields, such as the job state and\nlogging info, added/changed as the job progresses.',
    }),
    next_page_token: t.Optional(
      t.String({
        description:
          'Token used to return the next page of results. This value can be used\nin the `page_token` field of the next ListTasks request.',
      }),
    ),
  },
  { description: 'ListTasksResponse describes a response from the ListTasks endpoint.' },
)

export const TesServiceTypeSchema = t.Intersect([
  t.Unknown(),
  t.Object({ artifact: t.Literal('tes', { example: 'tes' }) }),
])

export const TesServiceInfoSchema = t.Intersect([
  t.Object(
    {
      id: t.String({
        example: 'org.ga4gh.myservice',
        description:
          'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
      }),
      name: t.String({
        example: 'My project',
        description: 'Name of this service. Should be human readable.',
      }),
      type: t.Object(
        {
          group: t.String({
            example: 'org.ga4gh',
            description:
              "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
          }),
          artifact: t.String({
            example: 'beacon',
            description:
              'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
          }),
          version: t.String({
            example: '1.0.0',
            description:
              'Version of the API or specification. GA4GH specifications use semantic versioning.',
          }),
        },
        { description: 'Type of a GA4GH service' },
      ),
      description: t.Optional(
        t.String({
          example: 'This service provides...',
          description:
            'Description of the service. Should be human readable and provide information about the service.',
        }),
      ),
      organization: t.Object(
        {
          name: t.String({
            example: 'My organization',
            description: 'Name of the organization responsible for the service',
          }),
          url: t.String({
            format: 'uri',
            example: 'https://example.com',
            description: 'URL of the website of the organization (RFC 3986 format)',
          }),
        },
        { description: 'Organization providing the service' },
      ),
      contactUrl: t.Optional(
        t.String({
          format: 'uri',
          example: 'mailto:support@example.com',
          description:
            'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
        }),
      ),
      documentationUrl: t.Optional(
        t.String({
          format: 'uri',
          example: 'https://docs.myservice.example.com',
          description:
            'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
        }),
      ),
      createdAt: t.Optional(
        t.Date({
          example: '2019-06-04T12:58:19Z',
          description:
            'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
        }),
      ),
      updatedAt: t.Optional(
        t.Date({
          example: '2019-06-04T12:58:19Z',
          description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
        }),
      ),
      environment: t.Optional(
        t.String({
          example: 'test',
          description:
            'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
        }),
      ),
      version: t.String({
        example: '1.0.0',
        description:
          'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
      }),
    },
    { description: 'GA4GH service' },
  ),
  t.Object({
    storage: t.Optional(
      t.Array(t.String(), {
        example: ['file:///path/to/local/funnel-storage', 's3://ohsu-compbio-funnel/storage'],
        description:
          'Lists some, but not necessarily all, storage locations supported\nby the service.',
      }),
    ),
    tesResources_backend_parameters: t.Optional(
      t.Array(t.String(), {
        example: ['VmSize'],
        description: 'Lists all tesResources.backend_parameters keys supported\nby the service',
      }),
    ),
    type: t.Optional(TesServiceTypeSchema),
  }),
])
