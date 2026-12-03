import { t } from 'elysia'

export const VersionInfoSchema = t.Object({
  commit_message: t.Optional(t.String({ example: 'Sample Message' })),
  sha: t.String({ example: '7108418d9dd6b329ddff40e7393b3166f8160a88' }),
  release: t.String({ example: '0.8.9' }),
})

export const ProviderInfoSchema = t.Object({
  provider: t.String({
    example: 'faas-netes',
    description: 'The orchestration provider / implementation',
  }),
  orchestration: t.String({ example: 'kubernetes' }),
  version: t.Union([VersionInfoSchema, t.Null()]),
})

export const GatewayInfoSchema = t.Object({
  provider: t.Union([ProviderInfoSchema, t.Null()]),
  version: t.Union([VersionInfoSchema, t.Null()]),
  arch: t.String({ example: 'x86_64', description: 'Platform architecture' }),
})

export const PrometheusInnerAlertLabelSchema = t.Object(
  {
    alertname: t.String({ description: 'The name of the alert' }),
    function_name: t.String({ example: 'nodeinfo', description: 'The name of the function' }),
  },
  { description: 'A single label of a Prometheus alert' },
)

export const PrometheusInnerAlertSchema = t.Object(
  {
    status: t.String({ example: 'resolved', description: 'The status of the alert' }),
    labels: PrometheusInnerAlertLabelSchema,
  },
  { description: 'A single alert produced by Prometheus' },
)

export const PrometheusAlertSchema = t.Object(
  {
    status: t.String({ example: 'resolved', description: 'The status of the alert' }),
    receiver: t.String({ example: 'webhook', description: 'The name of the receiver' }),
    alerts: t.Array(PrometheusInnerAlertSchema, { description: 'The list of alerts' }),
  },
  {
    example: {
      receiver: 'scale-up',
      status: 'firing',
      alerts: [
        {
          status: 'firing',
          labels: {
            alertname: 'APIHighInvocationRate',
            code: '200',
            function_name: 'func_nodeinfo',
            instance: 'gateway:8080',
            job: 'gateway',
            monitor: 'faas-monitor',
            service: 'gateway',
            severity: 'major',
            value: '8.998200359928017',
          },
          annotations: {
            description: 'High invocation total on gateway:8080',
            summary: 'High invocation total on gateway:8080',
          },
          startsAt: '2017-03-15T15:52:57.805Z',
          endsAt: '0001-01-01T00:00:00Z',
          generatorURL:
            'http://4156cb797423:9090/graph?g0.expr=rate%28gateway_function_invocation_total%5B10s%5D%29+%3E+5&g0.tab=0',
        },
      ],
      groupLabels: { alertname: 'APIHighInvocationRate', service: 'gateway' },
      commonLabels: {
        alertname: 'APIHighInvocationRate',
        code: '200',
        function_name: 'func_nodeinfo',
        instance: 'gateway:8080',
        job: 'gateway',
        monitor: 'faas-monitor',
        service: 'gateway',
        severity: 'major',
        value: '8.998200359928017',
      },
      commonAnnotations: {
        description: 'High invocation total on gateway:8080',
        summary: 'High invocation total on gateway:8080',
      },
      externalURL: 'http://f054879d97db:9093',
      version: '3',
      groupKey: 18195285354214865000,
    },
    description:
      'Prometheus alert produced by AlertManager. This is only a subset of the full alert payload.',
  },
)

export const FunctionResourcesSchema = t.Object({
  memory: t.Optional(
    t.String({
      example: '128M',
      description: 'The amount of memory that is allocated for the function',
    }),
  ),
  cpu: t.Optional(
    t.String({
      example: '0.01',
      description: 'The amount of cpu that is allocated for the function',
    }),
  ),
})

export const FunctionDeploymentSchema = t.Object({
  service: t.String({ example: 'nodeinfo', description: 'Name of deployed function' }),
  image: t.String({
    example: 'functions/nodeinfo:latest',
    description: 'Docker image in accessible registry',
  }),
  namespace: t.Optional(
    t.String({
      example: 'openfaas-fn',
      description:
        'Namespace to deploy function to. When omitted, the default namespace is used, typically this is `openfaas-fn` but is configured by the provider.',
    }),
  ),
  envProcess: t.Optional(
    t.String({
      example: 'node main.js',
      description:
        'Process for watchdog to fork, i.e. the command to start the function process.\n\nThis value configures the `fprocess` env variable.\n',
    }),
  ),
  constraints: t.Optional(
    t.Array(
      t.String({
        example: 'node.platform.os == linux',
        description: 'Constraints are specific to OpenFaaS Provider',
      }),
    ),
  ),
  envVars: t.Optional(
    t.Record(t.String(), t.String(), { description: 'Overrides to environmental variables' }),
  ),
  secrets: t.Optional(
    t.Array(
      t.String({
        example: 'secret-name-1',
        description:
          'An array of names of secrets that are required to be loaded from the Docker Swarm.',
      }),
    ),
  ),
  labels: t.Optional(
    t.Union([
      t.Record(t.String(), t.String(), {
        example: { foo: 'bar' },
        description: 'A map of labels for making scheduling or routing decisions',
      }),
      t.Null(),
    ]),
  ),
  annotations: t.Optional(
    t.Union([
      t.Record(t.String(), t.String(), {
        example: { topics: 'awesome-kafka-topic', foo: 'bar' },
        description: 'A map of annotations for management, orchestration, events and build tasks',
      }),
      t.Null(),
    ]),
  ),
  limits: t.Optional(t.Union([FunctionResourcesSchema, t.Null()])),
  requests: t.Optional(t.Union([FunctionResourcesSchema, t.Null()])),
  readOnlyRootFilesystem: t.Optional(
    t.Boolean({ description: 'Make the root filesystem of the function read-only' }),
  ),
  registryAuth: t.Optional(
    t.String({
      example: 'dXNlcjpwYXNzd29yZA==',
      description:
        'Deprecated: Private registry base64-encoded basic auth (as present in ~/.docker/config.json)\n\nUse a Kubernetes Secret with registry-auth secret type to provide this value instead.\n\nThis value is completely ignored.\n',
      deprecated: true,
    }),
  ),
  network: t.Optional(
    t.String({
      example: 'func_functions',
      description:
        'Deprecated: Network, usually func_functions for Swarm.\n\nThis value is completely ignored.\n',
      deprecated: true,
    }),
  ),
})

export const FunctionUsageSchema = t.Object({
  cpu: t.Optional(
    t.Number({
      format: 'double',
      example: 0.01,
      description:
        "is the increase in CPU usage since the last measurement\nequivalent to Kubernetes' concept of millicores.\n",
    }),
  ),
  totalMemoryBytes: t.Optional(
    t.Number({
      format: 'double',
      example: 1337,
      description: 'is the total memory usage in bytes.',
    }),
  ),
})

export const FunctionStatusSchema = t.Object({
  name: t.String({ example: 'nodeinfo', description: 'The name of the function' }),
  image: t.String({
    example: 'functions/nodeinfo:latest',
    description: 'The fully qualified docker image name of the function',
  }),
  namespace: t.Optional(
    t.String({ example: 'openfaas-fn', description: 'The namespace of the function' }),
  ),
  envProcess: t.Optional(
    t.String({ example: 'node main.js', description: 'Process for watchdog to fork' }),
  ),
  envVars: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'environment variables for the function runtime',
    }),
  ),
  constraints: t.Optional(
    t.Array(
      t.String({
        example: 'node.platform.os == linux',
        description: 'Constraints are specific to OpenFaaS Provider',
      }),
    ),
  ),
  secrets: t.Optional(
    t.Array(
      t.String({
        description: 'An array of names of secrets that are made available to the function',
      }),
    ),
  ),
  labels: t.Optional(
    t.Union([
      t.Record(t.String(), t.String(), {
        example: { foo: 'bar' },
        description: 'A map of labels for making scheduling or routing decisions',
      }),
      t.Null(),
    ]),
  ),
  annotations: t.Optional(
    t.Union([
      t.Record(t.String(), t.String(), {
        example: { topics: 'awesome-kafka-topic', foo: 'bar' },
        description: 'A map of annotations for management, orchestration, events and build tasks',
      }),
      t.Null(),
    ]),
  ),
  limits: t.Optional(t.Union([FunctionResourcesSchema, t.Null()])),
  requests: t.Optional(t.Union([FunctionResourcesSchema, t.Null()])),
  readOnlyRootFilesystem: t.Optional(
    t.Boolean({ description: 'removes write-access from the root filesystem mount-point.' }),
  ),
  invocationCount: t.Optional(
    t.Number({
      format: 'integer',
      example: 1337,
      description: 'The amount of invocations for the specified function',
    }),
  ),
  replicas: t.Optional(
    t.Number({ format: 'integer', example: 2, description: 'Desired amount of replicas' }),
  ),
  availableReplicas: t.Optional(
    t.Number({
      format: 'integer',
      example: 2,
      description: 'The current available amount of replicas',
    }),
  ),
  createdAt: t.Optional(
    t.Date({
      description:
        "is the time read back from the faas backend's\ndata store for when the function or its container was created.\n",
    }),
  ),
  usage: t.Optional(t.Union([FunctionUsageSchema, t.Null()])),
})

export const DeleteFunctionRequestSchema = t.Object({
  functionName: t.String({ example: 'nodeinfo', description: 'Name of deployed function' }),
})

export const ScaleServiceRequestSchema = t.Object({
  serviceName: t.String({ example: 'nodeinfo', description: 'Name of deployed function' }),
  namespace: t.String({
    example: 'openfaas-fn',
    description: 'Namespace the function is deployed to.',
  }),
  replicas: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: 2,
    description: 'Number of replicas to scale to',
  }),
})

export const SecretDescriptionSchema = t.Object({
  name: t.String({ example: 'aws-key', description: 'Name of secret' }),
  namespace: t.Optional(t.String({ example: 'openfaas-fn', description: 'Namespace of secret' })),
})

export const SecretValuesSchema = t.Object({
  value: t.Optional(
    t.String({ example: 'changeme', description: 'Value of secret in plain-text' }),
  ),
  rawValue: t.Optional(
    t.String({
      format: 'byte',
      example: 'Y2hhbmdlbWU=',
      description:
        'Value of secret in base64.\n\nThis can be used to provide raw binary data when the `value` field is omitted.\n',
    }),
  ),
})

export const SecretSchema = t.Intersect([SecretDescriptionSchema, SecretValuesSchema])

export const LogEntrySchema = t.Object({
  name: t.String({ description: 'the function name' }),
  namespace: t.String({ description: 'the namespace of the function' }),
  instance: t.String({ description: 'the name/id of the specific function instance' }),
  timestamp: t.Date({ description: 'the timestamp of when the log message was recorded' }),
  text: t.String({ description: 'raw log message content' }),
})

export const ListNamespaceResponseSchema = t.Array(
  t.String({ example: 'openfaas-fn', description: 'Namespace name' }),
)
