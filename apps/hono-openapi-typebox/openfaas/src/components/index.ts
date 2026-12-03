import { Type, type Static } from 'typebox'

export const VersionInfoSchema = Type.Object(
  {
    commit_message: Type.Optional(Type.String({ examples: ['Sample Message'] })),
    sha: Type.String({ examples: ['7108418d9dd6b329ddff40e7393b3166f8160a88'] }),
    release: Type.String({ examples: ['0.8.9'] }),
  },
  { ref: 'VersionInfo' },
)

export type VersionInfo = Static<typeof VersionInfoSchema>

export const ProviderInfoSchema = Type.Object(
  {
    provider: Type.String({
      description: 'The orchestration provider / implementation',
      examples: ['faas-netes'],
    }),
    orchestration: Type.String({ examples: ['kubernetes'] }),
    version: Type.Union([VersionInfoSchema, Type.Null()]),
  },
  { ref: 'ProviderInfo' },
)

export type ProviderInfo = Static<typeof ProviderInfoSchema>

export const GatewayInfoSchema = Type.Object(
  {
    provider: Type.Union([ProviderInfoSchema, Type.Null()]),
    version: Type.Union([VersionInfoSchema, Type.Null()]),
    arch: Type.String({ description: 'Platform architecture', examples: ['x86_64'] }),
  },
  { ref: 'GatewayInfo' },
)

export type GatewayInfo = Static<typeof GatewayInfoSchema>

export const PrometheusInnerAlertLabelSchema = Type.Object(
  {
    alertname: Type.String({ description: 'The name of the alert' }),
    function_name: Type.String({ description: 'The name of the function', examples: ['nodeinfo'] }),
  },
  { ref: 'PrometheusInnerAlertLabel', description: 'A single label of a Prometheus alert' },
)

export type PrometheusInnerAlertLabel = Static<typeof PrometheusInnerAlertLabelSchema>

export const PrometheusInnerAlertSchema = Type.Object(
  {
    status: Type.String({ description: 'The status of the alert', examples: ['resolved'] }),
    labels: PrometheusInnerAlertLabelSchema,
  },
  { ref: 'PrometheusInnerAlert', description: 'A single alert produced by Prometheus' },
)

export type PrometheusInnerAlert = Static<typeof PrometheusInnerAlertSchema>

export const PrometheusAlertSchema = Type.Object(
  {
    status: Type.String({ description: 'The status of the alert', examples: ['resolved'] }),
    receiver: Type.String({ description: 'The name of the receiver', examples: ['webhook'] }),
    alerts: Type.Array(PrometheusInnerAlertSchema, { description: 'The list of alerts' }),
  },
  {
    ref: 'PrometheusAlert',
    description:
      'Prometheus alert produced by AlertManager. This is only a subset of the full alert payload.',
    examples: [
      {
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
    ],
  },
)

export type PrometheusAlert = Static<typeof PrometheusAlertSchema>

export const FunctionResourcesSchema = Type.Object(
  {
    memory: Type.Optional(
      Type.String({
        description: 'The amount of memory that is allocated for the function',
        examples: ['128M'],
      }),
    ),
    cpu: Type.Optional(
      Type.String({
        description: 'The amount of cpu that is allocated for the function',
        examples: ['0.01'],
      }),
    ),
  },
  { ref: 'FunctionResources' },
)

export type FunctionResources = Static<typeof FunctionResourcesSchema>

export const FunctionDeploymentSchema = Type.Object(
  {
    service: Type.String({ description: 'Name of deployed function', examples: ['nodeinfo'] }),
    image: Type.String({
      description: 'Docker image in accessible registry',
      examples: ['functions/nodeinfo:latest'],
    }),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace to deploy function to. When omitted, the default namespace is used, typically this is `openfaas-fn` but is configured by the provider.',
        examples: ['openfaas-fn'],
      }),
    ),
    envProcess: Type.Optional(
      Type.String({
        description:
          'Process for watchdog to fork, i.e. the command to start the function process.\n\nThis value configures the `fprocess` env variable.\n',
        examples: ['node main.js'],
      }),
    ),
    constraints: Type.Optional(
      Type.Array(
        Type.String({
          description: 'Constraints are specific to OpenFaaS Provider',
          examples: ['node.platform.os == linux'],
        }),
      ),
    ),
    envVars: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Overrides to environmental variables',
      }),
    ),
    secrets: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'An array of names of secrets that are required to be loaded from the Docker Swarm.',
          examples: ['secret-name-1'],
        }),
      ),
    ),
    labels: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'A map of labels for making scheduling or routing decisions',
          examples: [{ foo: 'bar' }],
        }),
        Type.Null(),
      ]),
    ),
    annotations: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'A map of annotations for management, orchestration, events and build tasks',
          examples: [{ topics: 'awesome-kafka-topic', foo: 'bar' }],
        }),
        Type.Null(),
      ]),
    ),
    limits: Type.Optional(Type.Union([FunctionResourcesSchema, Type.Null()])),
    requests: Type.Optional(Type.Union([FunctionResourcesSchema, Type.Null()])),
    readOnlyRootFilesystem: Type.Optional(
      Type.Boolean({ description: 'Make the root filesystem of the function read-only' }),
    ),
    registryAuth: Type.Optional(
      Type.String({
        description:
          'Deprecated: Private registry base64-encoded basic auth (as present in ~/.docker/config.json)\n\nUse a Kubernetes Secret with registry-auth secret type to provide this value instead.\n\nThis value is completely ignored.\n',
        examples: ['dXNlcjpwYXNzd29yZA=='],
        deprecated: true,
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'Deprecated: Network, usually func_functions for Swarm.\n\nThis value is completely ignored.\n',
        examples: ['func_functions'],
        deprecated: true,
      }),
    ),
  },
  { ref: 'FunctionDeployment' },
)

export type FunctionDeployment = Static<typeof FunctionDeploymentSchema>

export const FunctionUsageSchema = Type.Object(
  {
    cpu: Type.Optional(
      Type.Number({
        description:
          "is the increase in CPU usage since the last measurement\nequivalent to Kubernetes' concept of millicores.\n",
        examples: [0.01],
      }),
    ),
    totalMemoryBytes: Type.Optional(
      Type.Number({ description: 'is the total memory usage in bytes.', examples: [1337] }),
    ),
  },
  { ref: 'FunctionUsage' },
)

export type FunctionUsage = Static<typeof FunctionUsageSchema>

export const FunctionStatusSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the function', examples: ['nodeinfo'] }),
    image: Type.String({
      description: 'The fully qualified docker image name of the function',
      examples: ['functions/nodeinfo:latest'],
    }),
    namespace: Type.Optional(
      Type.String({ description: 'The namespace of the function', examples: ['openfaas-fn'] }),
    ),
    envProcess: Type.Optional(
      Type.String({ description: 'Process for watchdog to fork', examples: ['node main.js'] }),
    ),
    envVars: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'environment variables for the function runtime',
      }),
    ),
    constraints: Type.Optional(
      Type.Array(
        Type.String({
          description: 'Constraints are specific to OpenFaaS Provider',
          examples: ['node.platform.os == linux'],
        }),
      ),
    ),
    secrets: Type.Optional(
      Type.Array(
        Type.String({
          description: 'An array of names of secrets that are made available to the function',
        }),
      ),
    ),
    labels: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'A map of labels for making scheduling or routing decisions',
          examples: [{ foo: 'bar' }],
        }),
        Type.Null(),
      ]),
    ),
    annotations: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'A map of annotations for management, orchestration, events and build tasks',
          examples: [{ topics: 'awesome-kafka-topic', foo: 'bar' }],
        }),
        Type.Null(),
      ]),
    ),
    limits: Type.Optional(Type.Union([FunctionResourcesSchema, Type.Null()])),
    requests: Type.Optional(Type.Union([FunctionResourcesSchema, Type.Null()])),
    readOnlyRootFilesystem: Type.Optional(
      Type.Boolean({ description: 'removes write-access from the root filesystem mount-point.' }),
    ),
    invocationCount: Type.Optional(
      Type.Number({
        description: 'The amount of invocations for the specified function',
        examples: [1337],
      }),
    ),
    replicas: Type.Optional(
      Type.Number({ description: 'Desired amount of replicas', examples: [2] }),
    ),
    availableReplicas: Type.Optional(
      Type.Number({ description: 'The current available amount of replicas', examples: [2] }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "is the time read back from the faas backend's\ndata store for when the function or its container was created.\n",
      }),
    ),
    usage: Type.Optional(Type.Union([FunctionUsageSchema, Type.Null()])),
  },
  { ref: 'FunctionStatus' },
)

export type FunctionStatus = Static<typeof FunctionStatusSchema>

export const DeleteFunctionRequestSchema = Type.Object(
  {
    functionName: Type.String({ description: 'Name of deployed function', examples: ['nodeinfo'] }),
  },
  { ref: 'DeleteFunctionRequest' },
)

export type DeleteFunctionRequest = Static<typeof DeleteFunctionRequestSchema>

export const ScaleServiceRequestSchema = Type.Object(
  {
    serviceName: Type.String({ description: 'Name of deployed function', examples: ['nodeinfo'] }),
    namespace: Type.String({
      description: 'Namespace the function is deployed to.',
      examples: ['openfaas-fn'],
    }),
    replicas: Type.Integer({
      minimum: 0,
      description: 'Number of replicas to scale to',
      examples: [2],
    }),
  },
  { ref: 'ScaleServiceRequest' },
)

export type ScaleServiceRequest = Static<typeof ScaleServiceRequestSchema>

export const SecretDescriptionSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of secret', examples: ['aws-key'] }),
    namespace: Type.Optional(
      Type.String({ description: 'Namespace of secret', examples: ['openfaas-fn'] }),
    ),
  },
  { ref: 'SecretDescription' },
)

export type SecretDescription = Static<typeof SecretDescriptionSchema>

export const SecretValuesSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'Value of secret in plain-text', examples: ['changeme'] }),
    ),
    rawValue: Type.Optional(
      Type.String({
        description:
          'Value of secret in base64.\n\nThis can be used to provide raw binary data when the `value` field is omitted.\n',
        examples: ['Y2hhbmdlbWU='],
      }),
    ),
  },
  { ref: 'SecretValues' },
)

export type SecretValues = Static<typeof SecretValuesSchema>

export const SecretSchema = Type.Intersect([SecretDescriptionSchema, SecretValuesSchema], {
  ref: 'Secret',
})

export type Secret = Static<typeof SecretSchema>

export const LogEntrySchema = Type.Object(
  {
    name: Type.String({ description: 'the function name' }),
    namespace: Type.String({ description: 'the namespace of the function' }),
    instance: Type.String({ description: 'the name/id of the specific function instance' }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'the timestamp of when the log message was recorded',
    }),
    text: Type.String({ description: 'raw log message content' }),
  },
  { ref: 'LogEntry' },
)

export type LogEntry = Static<typeof LogEntrySchema>

export const ListNamespaceResponseSchema = Type.Array(
  Type.String({ description: 'Namespace name', examples: ['openfaas-fn'] }),
  { ref: 'ListNamespaceResponse' },
)

export type ListNamespaceResponse = Static<typeof ListNamespaceResponseSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
