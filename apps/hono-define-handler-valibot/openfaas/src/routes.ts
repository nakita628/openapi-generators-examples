import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const VersionInfoSchema = v.object({
  commit_message: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Sample Message'] }))),
  sha: v.pipe(v.string(), v.metadata({ examples: ['7108418d9dd6b329ddff40e7393b3166f8160a88'] })),
  release: v.pipe(v.string(), v.metadata({ examples: ['0.8.9'] })),
})

export type VersionInfo = v.InferOutput<typeof VersionInfoSchema>

export const ProviderInfoSchema = v.object({
  provider: v.pipe(
    v.string(),
    v.description('The orchestration provider / implementation'),
    v.metadata({ examples: ['faas-netes'] }),
  ),
  orchestration: v.pipe(v.string(), v.metadata({ examples: ['kubernetes'] })),
  version: v.pipe(v.nullable(VersionInfoSchema), v.description('The version of the provider')),
})

export type ProviderInfo = v.InferOutput<typeof ProviderInfoSchema>

export const GatewayInfoSchema = v.object({
  provider: v.nullable(ProviderInfoSchema),
  version: v.pipe(v.nullable(VersionInfoSchema), v.description('version of the gateway')),
  arch: v.pipe(
    v.string(),
    v.description('Platform architecture'),
    v.metadata({ examples: ['x86_64'] }),
  ),
})

export type GatewayInfo = v.InferOutput<typeof GatewayInfoSchema>

export const PrometheusInnerAlertLabelSchema = v.pipe(
  v.object({
    alertname: v.pipe(v.string(), v.description('The name of the alert')),
    function_name: v.pipe(
      v.string(),
      v.description('The name of the function'),
      v.metadata({ examples: ['nodeinfo'] }),
    ),
  }),
  v.description('A single label of a Prometheus alert'),
)

export type PrometheusInnerAlertLabel = v.InferOutput<typeof PrometheusInnerAlertLabelSchema>

export const PrometheusInnerAlertSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of the alert'),
      v.metadata({ examples: ['resolved'] }),
    ),
    labels: PrometheusInnerAlertLabelSchema,
  }),
  v.description('A single alert produced by Prometheus'),
)

export type PrometheusInnerAlert = v.InferOutput<typeof PrometheusInnerAlertSchema>

export const PrometheusAlertSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of the alert'),
      v.metadata({ examples: ['resolved'] }),
    ),
    receiver: v.pipe(
      v.string(),
      v.description('The name of the receiver'),
      v.metadata({ examples: ['webhook'] }),
    ),
    alerts: v.pipe(v.array(PrometheusInnerAlertSchema), v.description('The list of alerts')),
  }),
  v.description(
    'Prometheus alert produced by AlertManager. This is only a subset of the full alert payload.',
  ),
  v.metadata({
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
  }),
)

export type PrometheusAlert = v.InferOutput<typeof PrometheusAlertSchema>

export const FunctionResourcesSchema = v.partial(
  v.object({
    memory: v.pipe(
      v.string(),
      v.description('The amount of memory that is allocated for the function'),
      v.metadata({ examples: ['128M'] }),
    ),
    cpu: v.pipe(
      v.string(),
      v.description('The amount of cpu that is allocated for the function'),
      v.metadata({ examples: ['0.01'] }),
    ),
  }),
)

export type FunctionResources = v.InferOutput<typeof FunctionResourcesSchema>

export const FunctionDeploymentSchema = v.object({
  service: v.pipe(
    v.string(),
    v.description('Name of deployed function'),
    v.metadata({ examples: ['nodeinfo'] }),
  ),
  image: v.pipe(
    v.string(),
    v.description('Docker image in accessible registry'),
    v.metadata({ examples: ['functions/nodeinfo:latest'] }),
  ),
  namespace: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Namespace to deploy function to. When omitted, the default namespace is used, typically this is `openfaas-fn` but is configured by the provider.',
      ),
      v.metadata({ examples: ['openfaas-fn'] }),
    ),
  ),
  envProcess: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Process for watchdog to fork, i.e. the command to start the function process.\n\nThis value configures the `fprocess` env variable.\n',
      ),
      v.metadata({ examples: ['node main.js'] }),
    ),
  ),
  constraints: v.optional(
    v.array(
      v.pipe(
        v.string(),
        v.description('Constraints are specific to OpenFaaS Provider'),
        v.metadata({ examples: ['node.platform.os == linux'] }),
      ),
    ),
  ),
  envVars: v.optional(
    v.pipe(v.record(v.string(), v.string()), v.description('Overrides to environmental variables')),
  ),
  secrets: v.optional(
    v.array(
      v.pipe(
        v.string(),
        v.description(
          'An array of names of secrets that are required to be loaded from the Docker Swarm.',
        ),
        v.metadata({ examples: ['secret-name-1'] }),
      ),
    ),
  ),
  labels: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description('A map of labels for making scheduling or routing decisions'),
      v.metadata({ examples: [{ foo: 'bar' }] }),
    ),
  ),
  annotations: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description('A map of annotations for management, orchestration, events and build tasks'),
      v.metadata({ examples: [{ topics: 'awesome-kafka-topic', foo: 'bar' }] }),
    ),
  ),
  limits: v.optional(v.nullable(FunctionResourcesSchema)),
  requests: v.optional(v.nullable(FunctionResourcesSchema)),
  readOnlyRootFilesystem: v.optional(
    v.pipe(v.boolean(), v.description('Make the root filesystem of the function read-only')),
  ),
  registryAuth: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated: Private registry base64-encoded basic auth (as present in ~/.docker/config.json)\n\nUse a Kubernetes Secret with registry-auth secret type to provide this value instead.\n\nThis value is completely ignored.\n',
      ),
      v.metadata({ examples: ['dXNlcjpwYXNzd29yZA=='], deprecated: true }),
    ),
  ),
  network: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated: Network, usually func_functions for Swarm.\n\nThis value is completely ignored.\n',
      ),
      v.metadata({ examples: ['func_functions'], deprecated: true }),
    ),
  ),
})

export type FunctionDeployment = v.InferOutput<typeof FunctionDeploymentSchema>

export const FunctionUsageSchema = v.partial(
  v.object({
    cpu: v.pipe(
      v.number(),
      v.description(
        "is the increase in CPU usage since the last measurement\nequivalent to Kubernetes' concept of millicores.\n",
      ),
      v.metadata({ examples: [0.01] }),
    ),
    totalMemoryBytes: v.pipe(
      v.number(),
      v.description('is the total memory usage in bytes.'),
      v.metadata({ examples: [1337] }),
    ),
  }),
)

export type FunctionUsage = v.InferOutput<typeof FunctionUsageSchema>

export const FunctionStatusSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The name of the function'),
    v.metadata({ examples: ['nodeinfo'] }),
  ),
  image: v.pipe(
    v.string(),
    v.description('The fully qualified docker image name of the function'),
    v.metadata({ examples: ['functions/nodeinfo:latest'] }),
  ),
  namespace: v.optional(
    v.pipe(
      v.string(),
      v.description('The namespace of the function'),
      v.metadata({ examples: ['openfaas-fn'] }),
    ),
  ),
  envProcess: v.optional(
    v.pipe(
      v.string(),
      v.description('Process for watchdog to fork'),
      v.metadata({ examples: ['node main.js'] }),
    ),
  ),
  envVars: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('environment variables for the function runtime'),
    ),
  ),
  constraints: v.optional(
    v.array(
      v.pipe(
        v.string(),
        v.description('Constraints are specific to OpenFaaS Provider'),
        v.metadata({ examples: ['node.platform.os == linux'] }),
      ),
    ),
  ),
  secrets: v.optional(
    v.array(
      v.pipe(
        v.string(),
        v.description('An array of names of secrets that are made available to the function'),
      ),
    ),
  ),
  labels: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description('A map of labels for making scheduling or routing decisions'),
      v.metadata({ examples: [{ foo: 'bar' }] }),
    ),
  ),
  annotations: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description('A map of annotations for management, orchestration, events and build tasks'),
      v.metadata({ examples: [{ topics: 'awesome-kafka-topic', foo: 'bar' }] }),
    ),
  ),
  limits: v.optional(v.nullable(FunctionResourcesSchema)),
  requests: v.optional(v.nullable(FunctionResourcesSchema)),
  readOnlyRootFilesystem: v.optional(
    v.pipe(
      v.boolean(),
      v.description('removes write-access from the root filesystem mount-point.'),
    ),
  ),
  invocationCount: v.optional(
    v.pipe(
      v.number(),
      v.description('The amount of invocations for the specified function'),
      v.metadata({ examples: [1337] }),
    ),
  ),
  replicas: v.optional(
    v.pipe(v.number(), v.description('Desired amount of replicas'), v.metadata({ examples: [2] })),
  ),
  availableReplicas: v.optional(
    v.pipe(
      v.number(),
      v.description('The current available amount of replicas'),
      v.metadata({ examples: [2] }),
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
        "is the time read back from the faas backend's\ndata store for when the function or its container was created.\n",
      ),
    ),
  ),
  usage: v.optional(v.nullable(FunctionUsageSchema)),
})

export type FunctionStatus = v.InferOutput<typeof FunctionStatusSchema>

export const DeleteFunctionRequestSchema = v.object({
  functionName: v.pipe(
    v.string(),
    v.description('Name of deployed function'),
    v.metadata({ examples: ['nodeinfo'] }),
  ),
})

export type DeleteFunctionRequest = v.InferOutput<typeof DeleteFunctionRequestSchema>

export const ScaleServiceRequestSchema = v.object({
  serviceName: v.pipe(
    v.string(),
    v.description('Name of deployed function'),
    v.metadata({ examples: ['nodeinfo'] }),
  ),
  namespace: v.pipe(
    v.string(),
    v.description('Namespace the function is deployed to.'),
    v.metadata({ examples: ['openfaas-fn'] }),
  ),
  replicas: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
    v.description('Number of replicas to scale to'),
    v.metadata({ examples: [2] }),
  ),
})

export type ScaleServiceRequest = v.InferOutput<typeof ScaleServiceRequestSchema>

export const SecretDescriptionSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of secret'), v.metadata({ examples: ['aws-key'] })),
  namespace: v.optional(
    v.pipe(
      v.string(),
      v.description('Namespace of secret'),
      v.metadata({ examples: ['openfaas-fn'] }),
    ),
  ),
})

export type SecretDescription = v.InferOutput<typeof SecretDescriptionSchema>

export const SecretValuesSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('Value of secret in plain-text'),
      v.metadata({ examples: ['changeme'] }),
    ),
    rawValue: v.pipe(
      v.string(),
      v.description(
        'Value of secret in base64.\n\nThis can be used to provide raw binary data when the `value` field is omitted.\n',
      ),
      v.metadata({ examples: ['Y2hhbmdlbWU='] }),
    ),
  }),
)

export type SecretValues = v.InferOutput<typeof SecretValuesSchema>

export const SecretSchema = v.intersect([SecretDescriptionSchema, SecretValuesSchema])

export type Secret = v.InferOutput<typeof SecretSchema>

export const LogEntrySchema = v.object({
  name: v.pipe(v.string(), v.description('the function name')),
  namespace: v.pipe(v.string(), v.description('the namespace of the function')),
  instance: v.pipe(v.string(), v.description('the name/id of the specific function instance')),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('the timestamp of when the log message was recorded'),
  ),
  text: v.pipe(v.string(), v.description('raw log message content')),
})

export type LogEntry = v.InferOutput<typeof LogEntrySchema>

export const ListNamespaceResponseSchema = v.array(
  v.pipe(v.string(), v.description('Namespace name'), v.metadata({ examples: ['openfaas-fn'] })),
)

export type ListNamespaceResponse = v.InferOutput<typeof ListNamespaceResponseSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getHealthzHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})

export const getSystemInfoHandler = defineHandler({ response: GatewayInfoSchema })

export const postSystemAlertHandler = defineHandler({ json: PrometheusAlertSchema })

export const getSystemFunctionsHandler = defineHandler({ response: v.array(FunctionStatusSchema) })

export const putSystemFunctionsHandler = defineHandler({ json: FunctionDeploymentSchema })

export const postSystemFunctionsHandler = defineHandler({ json: FunctionDeploymentSchema })

export const deleteSystemFunctionsHandler = defineHandler({ json: DeleteFunctionRequestSchema })

export const postSystemScaleFunctionFunctionNameHandler = defineHandler({
  param: v.object({ functionName: v.string() }),
  json: ScaleServiceRequestSchema,
})

export const getSystemFunctionFunctionNameHandler = defineHandler({
  param: v.object({ functionName: v.string() }),
  query: v.partial(v.object({ namespace: v.string() })),
})

export const getSystemSecretsHandler = defineHandler({ response: SecretDescriptionSchema })

export const putSystemSecretsHandler = defineHandler({ json: SecretSchema })

export const postSystemSecretsHandler = defineHandler({ json: SecretSchema })

export const deleteSystemSecretsHandler = defineHandler({ json: SecretDescriptionSchema })

export const getSystemLogsHandler = defineHandler({
  query: v.object({
    name: v.string(),
    namespace: v.optional(v.string()),
    instance: v.optional(v.string()),
    tail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    follow: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
})

export const getSystemNamespacesHandler = defineHandler({ response: ListNamespaceResponseSchema })

export const postAsyncFunctionFunctionNameHandler = defineHandler({
  param: v.object({ functionName: v.string() }),
})

export const postAsyncFunctionFunctionNameNamespaceHandler = defineHandler({
  param: v.object({ functionName: v.string(), namespace: v.string() }),
})

export const postFunctionFunctionNameHandler = defineHandler({
  param: v.object({ functionName: v.string() }),
})

export const postFunctionFunctionNameNamespaceHandler = defineHandler({
  param: v.object({ functionName: v.string(), namespace: v.string() }),
})
