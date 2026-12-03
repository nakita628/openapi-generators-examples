import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const VersionInfoSchema = z.object({
  commit_message: z
    .string()
    .meta({ examples: ['Sample Message'] })
    .exactOptional(),
  sha: z.string().meta({ examples: ['7108418d9dd6b329ddff40e7393b3166f8160a88'] }),
  release: z.string().meta({ examples: ['0.8.9'] }),
})

export type VersionInfo = z.infer<typeof VersionInfoSchema>

export const ProviderInfoSchema = z.object({
  provider: z
    .string()
    .meta({ description: 'The orchestration provider / implementation', examples: ['faas-netes'] }),
  orchestration: z.string().meta({ examples: ['kubernetes'] }),
  version: VersionInfoSchema.nullable().meta({ description: 'The version of the provider' }),
})

export type ProviderInfo = z.infer<typeof ProviderInfoSchema>

export const GatewayInfoSchema = z.object({
  provider: ProviderInfoSchema.nullable(),
  version: VersionInfoSchema.nullable().meta({ description: 'version of the gateway' }),
  arch: z.string().meta({ description: 'Platform architecture', examples: ['x86_64'] }),
})

export type GatewayInfo = z.infer<typeof GatewayInfoSchema>

export const PrometheusInnerAlertLabelSchema = z
  .object({
    alertname: z.string().meta({ description: 'The name of the alert' }),
    function_name: z
      .string()
      .meta({ description: 'The name of the function', examples: ['nodeinfo'] }),
  })
  .meta({ description: 'A single label of a Prometheus alert' })

export type PrometheusInnerAlertLabel = z.infer<typeof PrometheusInnerAlertLabelSchema>

export const PrometheusInnerAlertSchema = z
  .object({
    status: z.string().meta({ description: 'The status of the alert', examples: ['resolved'] }),
    labels: PrometheusInnerAlertLabelSchema,
  })
  .meta({ description: 'A single alert produced by Prometheus' })

export type PrometheusInnerAlert = z.infer<typeof PrometheusInnerAlertSchema>

export const PrometheusAlertSchema = z
  .object({
    status: z.string().meta({ description: 'The status of the alert', examples: ['resolved'] }),
    receiver: z.string().meta({ description: 'The name of the receiver', examples: ['webhook'] }),
    alerts: z.array(PrometheusInnerAlertSchema).meta({ description: 'The list of alerts' }),
  })
  .meta({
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
  })

export type PrometheusAlert = z.infer<typeof PrometheusAlertSchema>

export const FunctionResourcesSchema = z.object({
  memory: z
    .string()
    .meta({
      description: 'The amount of memory that is allocated for the function',
      examples: ['128M'],
    })
    .exactOptional(),
  cpu: z
    .string()
    .meta({
      description: 'The amount of cpu that is allocated for the function',
      examples: ['0.01'],
    })
    .exactOptional(),
})

export type FunctionResources = z.infer<typeof FunctionResourcesSchema>

export const FunctionDeploymentSchema = z.object({
  service: z.string().meta({ description: 'Name of deployed function', examples: ['nodeinfo'] }),
  image: z
    .string()
    .meta({
      description: 'Docker image in accessible registry',
      examples: ['functions/nodeinfo:latest'],
    }),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace to deploy function to. When omitted, the default namespace is used, typically this is `openfaas-fn` but is configured by the provider.',
      examples: ['openfaas-fn'],
    })
    .exactOptional(),
  envProcess: z
    .string()
    .meta({
      description:
        'Process for watchdog to fork, i.e. the command to start the function process.\n\nThis value configures the `fprocess` env variable.\n',
      examples: ['node main.js'],
    })
    .exactOptional(),
  constraints: z
    .array(
      z
        .string()
        .meta({
          description: 'Constraints are specific to OpenFaaS Provider',
          examples: ['node.platform.os == linux'],
        }),
    )
    .exactOptional(),
  envVars: z
    .record(z.string(), z.string())
    .meta({ description: 'Overrides to environmental variables' })
    .exactOptional(),
  secrets: z
    .array(
      z
        .string()
        .meta({
          description:
            'An array of names of secrets that are required to be loaded from the Docker Swarm.',
          examples: ['secret-name-1'],
        }),
    )
    .exactOptional(),
  labels: z
    .record(z.string(), z.string())
    .nullable()
    .meta({
      description: 'A map of labels for making scheduling or routing decisions',
      examples: [{ foo: 'bar' }],
    })
    .exactOptional(),
  annotations: z
    .record(z.string(), z.string())
    .nullable()
    .meta({
      description: 'A map of annotations for management, orchestration, events and build tasks',
      examples: [{ topics: 'awesome-kafka-topic', foo: 'bar' }],
    })
    .exactOptional(),
  limits: FunctionResourcesSchema.nullable().exactOptional(),
  requests: FunctionResourcesSchema.nullable().exactOptional(),
  readOnlyRootFilesystem: z
    .boolean()
    .meta({ description: 'Make the root filesystem of the function read-only' })
    .exactOptional(),
  registryAuth: z
    .string()
    .meta({
      description:
        'Deprecated: Private registry base64-encoded basic auth (as present in ~/.docker/config.json)\n\nUse a Kubernetes Secret with registry-auth secret type to provide this value instead.\n\nThis value is completely ignored.\n',
      examples: ['dXNlcjpwYXNzd29yZA=='],
      deprecated: true,
    })
    .exactOptional(),
  network: z
    .string()
    .meta({
      description:
        'Deprecated: Network, usually func_functions for Swarm.\n\nThis value is completely ignored.\n',
      examples: ['func_functions'],
      deprecated: true,
    })
    .exactOptional(),
})

export type FunctionDeployment = z.infer<typeof FunctionDeploymentSchema>

export const FunctionUsageSchema = z.object({
  cpu: z
    .number()
    .meta({
      description:
        "is the increase in CPU usage since the last measurement\nequivalent to Kubernetes' concept of millicores.\n",
      examples: [0.01],
    })
    .exactOptional(),
  totalMemoryBytes: z
    .number()
    .meta({ description: 'is the total memory usage in bytes.', examples: [1337] })
    .exactOptional(),
})

export type FunctionUsage = z.infer<typeof FunctionUsageSchema>

export const FunctionStatusSchema = z.object({
  name: z.string().meta({ description: 'The name of the function', examples: ['nodeinfo'] }),
  image: z
    .string()
    .meta({
      description: 'The fully qualified docker image name of the function',
      examples: ['functions/nodeinfo:latest'],
    }),
  namespace: z
    .string()
    .meta({ description: 'The namespace of the function', examples: ['openfaas-fn'] })
    .exactOptional(),
  envProcess: z
    .string()
    .meta({ description: 'Process for watchdog to fork', examples: ['node main.js'] })
    .exactOptional(),
  envVars: z
    .record(z.string(), z.string())
    .meta({ description: 'environment variables for the function runtime' })
    .exactOptional(),
  constraints: z
    .array(
      z
        .string()
        .meta({
          description: 'Constraints are specific to OpenFaaS Provider',
          examples: ['node.platform.os == linux'],
        }),
    )
    .exactOptional(),
  secrets: z
    .array(
      z
        .string()
        .meta({
          description: 'An array of names of secrets that are made available to the function',
        }),
    )
    .exactOptional(),
  labels: z
    .record(z.string(), z.string())
    .nullable()
    .meta({
      description: 'A map of labels for making scheduling or routing decisions',
      examples: [{ foo: 'bar' }],
    })
    .exactOptional(),
  annotations: z
    .record(z.string(), z.string())
    .nullable()
    .meta({
      description: 'A map of annotations for management, orchestration, events and build tasks',
      examples: [{ topics: 'awesome-kafka-topic', foo: 'bar' }],
    })
    .exactOptional(),
  limits: FunctionResourcesSchema.nullable().exactOptional(),
  requests: FunctionResourcesSchema.nullable().exactOptional(),
  readOnlyRootFilesystem: z
    .boolean()
    .meta({ description: 'removes write-access from the root filesystem mount-point.' })
    .exactOptional(),
  invocationCount: z
    .number()
    .meta({ description: 'The amount of invocations for the specified function', examples: [1337] })
    .exactOptional(),
  replicas: z
    .number()
    .meta({ description: 'Desired amount of replicas', examples: [2] })
    .exactOptional(),
  availableReplicas: z
    .number()
    .meta({ description: 'The current available amount of replicas', examples: [2] })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "is the time read back from the faas backend's\ndata store for when the function or its container was created.\n",
    })
    .exactOptional(),
  usage: FunctionUsageSchema.nullable().exactOptional(),
})

export type FunctionStatus = z.infer<typeof FunctionStatusSchema>

export const DeleteFunctionRequestSchema = z.object({
  functionName: z
    .string()
    .meta({ description: 'Name of deployed function', examples: ['nodeinfo'] }),
})

export type DeleteFunctionRequest = z.infer<typeof DeleteFunctionRequestSchema>

export const ScaleServiceRequestSchema = z.object({
  serviceName: z
    .string()
    .meta({ description: 'Name of deployed function', examples: ['nodeinfo'] }),
  namespace: z
    .string()
    .meta({ description: 'Namespace the function is deployed to.', examples: ['openfaas-fn'] }),
  replicas: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .meta({ description: 'Number of replicas to scale to', examples: [2] }),
})

export type ScaleServiceRequest = z.infer<typeof ScaleServiceRequestSchema>

export const SecretDescriptionSchema = z.object({
  name: z.string().meta({ description: 'Name of secret', examples: ['aws-key'] }),
  namespace: z
    .string()
    .meta({ description: 'Namespace of secret', examples: ['openfaas-fn'] })
    .exactOptional(),
})

export type SecretDescription = z.infer<typeof SecretDescriptionSchema>

export const SecretValuesSchema = z.object({
  value: z
    .string()
    .meta({ description: 'Value of secret in plain-text', examples: ['changeme'] })
    .exactOptional(),
  rawValue: z
    .string()
    .meta({
      description:
        'Value of secret in base64.\n\nThis can be used to provide raw binary data when the `value` field is omitted.\n',
      examples: ['Y2hhbmdlbWU='],
    })
    .exactOptional(),
})

export type SecretValues = z.infer<typeof SecretValuesSchema>

export const SecretSchema = z.intersection(SecretDescriptionSchema, SecretValuesSchema)

export type Secret = z.infer<typeof SecretSchema>

export const LogEntrySchema = z.object({
  name: z.string().meta({ description: 'the function name' }),
  namespace: z.string().meta({ description: 'the namespace of the function' }),
  instance: z.string().meta({ description: 'the name/id of the specific function instance' }),
  timestamp: z.iso
    .datetime({ offset: true })
    .meta({ description: 'the timestamp of when the log message was recorded' }),
  text: z.string().meta({ description: 'raw log message content' }),
})

export type LogEntry = z.infer<typeof LogEntrySchema>

export const ListNamespaceResponseSchema = z.array(
  z.string().meta({ description: 'Namespace name', examples: ['openfaas-fn'] }),
)

export type ListNamespaceResponse = z.infer<typeof ListNamespaceResponseSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getHealthzHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})

export const getSystemInfoHandler = defineHandler({ response: GatewayInfoSchema })

export const postSystemAlertHandler = defineHandler({ json: PrometheusAlertSchema })

export const getSystemFunctionsHandler = defineHandler({ response: z.array(FunctionStatusSchema) })

export const putSystemFunctionsHandler = defineHandler({ json: FunctionDeploymentSchema })

export const postSystemFunctionsHandler = defineHandler({ json: FunctionDeploymentSchema })

export const deleteSystemFunctionsHandler = defineHandler({ json: DeleteFunctionRequestSchema })

export const postSystemScaleFunctionFunctionNameHandler = defineHandler({
  param: z.object({ functionName: z.string() }),
  json: ScaleServiceRequestSchema,
})

export const getSystemFunctionFunctionNameHandler = defineHandler({
  param: z.object({ functionName: z.string() }),
  query: z.object({ namespace: z.string().exactOptional() }),
})

export const getSystemSecretsHandler = defineHandler({ response: SecretDescriptionSchema })

export const putSystemSecretsHandler = defineHandler({ json: SecretSchema })

export const postSystemSecretsHandler = defineHandler({ json: SecretSchema })

export const deleteSystemSecretsHandler = defineHandler({ json: SecretDescriptionSchema })

export const getSystemLogsHandler = defineHandler({
  query: z.object({
    name: z.string(),
    namespace: z.string().exactOptional(),
    instance: z.string().exactOptional(),
    tail: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    follow: z.stringbool().exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const getSystemNamespacesHandler = defineHandler({ response: ListNamespaceResponseSchema })

export const postAsyncFunctionFunctionNameHandler = defineHandler({
  param: z.object({ functionName: z.string() }),
})

export const postAsyncFunctionFunctionNameNamespaceHandler = defineHandler({
  param: z.object({ functionName: z.string(), namespace: z.string() }),
})

export const postFunctionFunctionNameHandler = defineHandler({
  param: z.object({ functionName: z.string() }),
})

export const postFunctionFunctionNameNamespaceHandler = defineHandler({
  param: z.object({ functionName: z.string(), namespace: z.string() }),
})
