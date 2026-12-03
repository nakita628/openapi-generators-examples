import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const VersionInfoSchema = Schema.Struct({
  commit_message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Sample Message'] }),
  ),
  sha: Schema.String.annotate({ jsonSchemaExamples: ['7108418d9dd6b329ddff40e7393b3166f8160a88'] }),
  release: Schema.String.annotate({ jsonSchemaExamples: ['0.8.9'] }),
})

export type VersionInfo = Schema.Schema.Type<typeof VersionInfoSchema>

export const ProviderInfoSchema = Schema.Struct({
  provider: Schema.String.annotate({
    description: 'The orchestration provider / implementation',
    jsonSchemaExamples: ['faas-netes'],
  }),
  orchestration: Schema.String.annotate({ jsonSchemaExamples: ['kubernetes'] }),
  version: Schema.NullOr(VersionInfoSchema).annotate({
    description: 'The version of the provider',
  }),
})

export type ProviderInfo = Schema.Schema.Type<typeof ProviderInfoSchema>

export const GatewayInfoSchema = Schema.Struct({
  provider: Schema.NullOr(ProviderInfoSchema),
  version: Schema.NullOr(VersionInfoSchema).annotate({ description: 'version of the gateway' }),
  arch: Schema.String.annotate({
    description: 'Platform architecture',
    jsonSchemaExamples: ['x86_64'],
  }),
})

export type GatewayInfo = Schema.Schema.Type<typeof GatewayInfoSchema>

export const PrometheusInnerAlertLabelSchema = Schema.Struct({
  alertname: Schema.String.annotate({ description: 'The name of the alert' }),
  function_name: Schema.String.annotate({
    description: 'The name of the function',
    jsonSchemaExamples: ['nodeinfo'],
  }),
}).annotate({ description: 'A single label of a Prometheus alert' })

export type PrometheusInnerAlertLabel = Schema.Schema.Type<typeof PrometheusInnerAlertLabelSchema>

export const PrometheusInnerAlertSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'The status of the alert',
    jsonSchemaExamples: ['resolved'],
  }),
  labels: PrometheusInnerAlertLabelSchema,
}).annotate({ description: 'A single alert produced by Prometheus' })

export type PrometheusInnerAlert = Schema.Schema.Type<typeof PrometheusInnerAlertSchema>

export const PrometheusAlertSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'The status of the alert',
    jsonSchemaExamples: ['resolved'],
  }),
  receiver: Schema.String.annotate({
    description: 'The name of the receiver',
    jsonSchemaExamples: ['webhook'],
  }),
  alerts: Schema.Array(PrometheusInnerAlertSchema).annotate({ description: 'The list of alerts' }),
}).annotate({
  description:
    'Prometheus alert produced by AlertManager. This is only a subset of the full alert payload.',
  jsonSchemaExamples: [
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

export type PrometheusAlert = Schema.Schema.Type<typeof PrometheusAlertSchema>

export const FunctionResourcesSchema = Schema.Struct({
  memory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount of memory that is allocated for the function',
      jsonSchemaExamples: ['128M'],
    }),
  ),
  cpu: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount of cpu that is allocated for the function',
      jsonSchemaExamples: ['0.01'],
    }),
  ),
})

export type FunctionResources = Schema.Schema.Type<typeof FunctionResourcesSchema>

export const FunctionDeploymentSchema = Schema.Struct({
  service: Schema.String.annotate({
    description: 'Name of deployed function',
    jsonSchemaExamples: ['nodeinfo'],
  }),
  image: Schema.String.annotate({
    description: 'Docker image in accessible registry',
    jsonSchemaExamples: ['functions/nodeinfo:latest'],
  }),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace to deploy function to. When omitted, the default namespace is used, typically this is `openfaas-fn` but is configured by the provider.',
      jsonSchemaExamples: ['openfaas-fn'],
    }),
  ),
  envProcess: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Process for watchdog to fork, i.e. the command to start the function process.\n\nThis value configures the `fprocess` env variable.\n',
      jsonSchemaExamples: ['node main.js'],
    }),
  ),
  constraints: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Constraints are specific to OpenFaaS Provider',
        jsonSchemaExamples: ['node.platform.os == linux'],
      }),
    ),
  ),
  envVars: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Overrides to environmental variables',
    }),
  ),
  secrets: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'An array of names of secrets that are required to be loaded from the Docker Swarm.',
        jsonSchemaExamples: ['secret-name-1'],
      }),
    ),
  ),
  labels: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description: 'A map of labels for making scheduling or routing decisions',
      jsonSchemaExamples: [{ foo: 'bar' }],
    }),
  ),
  annotations: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description: 'A map of annotations for management, orchestration, events and build tasks',
      jsonSchemaExamples: [{ topics: 'awesome-kafka-topic', foo: 'bar' }],
    }),
  ),
  limits: Schema.optionalKey(Schema.NullOr(FunctionResourcesSchema)),
  requests: Schema.optionalKey(Schema.NullOr(FunctionResourcesSchema)),
  readOnlyRootFilesystem: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Make the root filesystem of the function read-only' }),
  ),
  registryAuth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: Private registry base64-encoded basic auth (as present in ~/.docker/config.json)\n\nUse a Kubernetes Secret with registry-auth secret type to provide this value instead.\n\nThis value is completely ignored.\n',
      jsonSchemaExamples: ['dXNlcjpwYXNzd29yZA=='],
      jsonSchemaDeprecated: true,
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: Network, usually func_functions for Swarm.\n\nThis value is completely ignored.\n',
      jsonSchemaExamples: ['func_functions'],
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type FunctionDeployment = Schema.Schema.Type<typeof FunctionDeploymentSchema>

export const FunctionUsageSchema = Schema.Struct({
  cpu: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "is the increase in CPU usage since the last measurement\nequivalent to Kubernetes' concept of millicores.\n",
      jsonSchemaExamples: [0.01],
    }),
  ),
  totalMemoryBytes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'is the total memory usage in bytes.',
      jsonSchemaExamples: [1337],
    }),
  ),
})

export type FunctionUsage = Schema.Schema.Type<typeof FunctionUsageSchema>

export const FunctionStatusSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the function',
    jsonSchemaExamples: ['nodeinfo'],
  }),
  image: Schema.String.annotate({
    description: 'The fully qualified docker image name of the function',
    jsonSchemaExamples: ['functions/nodeinfo:latest'],
  }),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The namespace of the function',
      jsonSchemaExamples: ['openfaas-fn'],
    }),
  ),
  envProcess: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Process for watchdog to fork',
      jsonSchemaExamples: ['node main.js'],
    }),
  ),
  envVars: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'environment variables for the function runtime',
    }),
  ),
  constraints: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Constraints are specific to OpenFaaS Provider',
        jsonSchemaExamples: ['node.platform.os == linux'],
      }),
    ),
  ),
  secrets: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'An array of names of secrets that are made available to the function',
      }),
    ),
  ),
  labels: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description: 'A map of labels for making scheduling or routing decisions',
      jsonSchemaExamples: [{ foo: 'bar' }],
    }),
  ),
  annotations: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description: 'A map of annotations for management, orchestration, events and build tasks',
      jsonSchemaExamples: [{ topics: 'awesome-kafka-topic', foo: 'bar' }],
    }),
  ),
  limits: Schema.optionalKey(Schema.NullOr(FunctionResourcesSchema)),
  requests: Schema.optionalKey(Schema.NullOr(FunctionResourcesSchema)),
  readOnlyRootFilesystem: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'removes write-access from the root filesystem mount-point.',
    }),
  ),
  invocationCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of invocations for the specified function',
      jsonSchemaExamples: [1337],
    }),
  ),
  replicas: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Desired amount of replicas', jsonSchemaExamples: [2] }),
  ),
  availableReplicas: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The current available amount of replicas',
      jsonSchemaExamples: [2],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "is the time read back from the faas backend's\ndata store for when the function or its container was created.\n",
    }),
  ),
  usage: Schema.optionalKey(Schema.NullOr(FunctionUsageSchema)),
})

export type FunctionStatus = Schema.Schema.Type<typeof FunctionStatusSchema>

export const DeleteFunctionRequestSchema = Schema.Struct({
  functionName: Schema.String.annotate({
    description: 'Name of deployed function',
    jsonSchemaExamples: ['nodeinfo'],
  }),
})

export type DeleteFunctionRequest = Schema.Schema.Type<typeof DeleteFunctionRequestSchema>

export const ScaleServiceRequestSchema = Schema.Struct({
  serviceName: Schema.String.annotate({
    description: 'Name of deployed function',
    jsonSchemaExamples: ['nodeinfo'],
  }),
  namespace: Schema.String.annotate({
    description: 'Namespace the function is deployed to.',
    jsonSchemaExamples: ['openfaas-fn'],
  }),
  replicas: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Number of replicas to scale to', jsonSchemaExamples: [2] }),
})

export type ScaleServiceRequest = Schema.Schema.Type<typeof ScaleServiceRequestSchema>

export const SecretDescriptionSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of secret', jsonSchemaExamples: ['aws-key'] }),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of secret',
      jsonSchemaExamples: ['openfaas-fn'],
    }),
  ),
})

export type SecretDescription = Schema.Schema.Type<typeof SecretDescriptionSchema>

export const SecretValuesSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of secret in plain-text',
      jsonSchemaExamples: ['changeme'],
    }),
  ),
  rawValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value of secret in base64.\n\nThis can be used to provide raw binary data when the `value` field is omitted.\n',
      jsonSchemaExamples: ['Y2hhbmdlbWU='],
    }),
  ),
})

export type SecretValues = Schema.Schema.Type<typeof SecretValuesSchema>

export const SecretSchema = (() => {
  const M0 = SecretDescriptionSchema
  const M1 = SecretValuesSchema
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
})()

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const LogEntrySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'the function name' }),
  namespace: Schema.String.annotate({ description: 'the namespace of the function' }),
  instance: Schema.String.annotate({
    description: 'the name/id of the specific function instance',
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'the timestamp of when the log message was recorded' }),
  text: Schema.String.annotate({ description: 'raw log message content' }),
})

export type LogEntry = Schema.Schema.Type<typeof LogEntrySchema>

export const ListNamespaceResponseSchema = Schema.Array(
  Schema.String.annotate({ description: 'Namespace name', jsonSchemaExamples: ['openfaas-fn'] }),
)

export type ListNamespaceResponse = Schema.Schema.Type<typeof ListNamespaceResponseSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getHealthzHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})

export const getSystemInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GatewayInfoSchema),
})

export const postSystemAlertHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PrometheusAlertSchema),
})

export const getSystemFunctionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FunctionStatusSchema)),
})

export const putSystemFunctionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FunctionDeploymentSchema),
})

export const postSystemFunctionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FunctionDeploymentSchema),
})

export const deleteSystemFunctionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteFunctionRequestSchema),
})

export const postSystemScaleFunctionFunctionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String })),
  json: Schema.toStandardSchemaV1(ScaleServiceRequestSchema),
})

export const getSystemFunctionFunctionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
})

export const getSystemSecretsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SecretDescriptionSchema),
})

export const putSystemSecretsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SecretSchema),
})

export const postSystemSecretsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SecretSchema),
})

export const deleteSystemSecretsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SecretDescriptionSchema),
})

export const getSystemLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      namespace: Schema.optionalKey(Schema.String),
      instance: Schema.optionalKey(Schema.String),
      tail: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      follow: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
})

export const getSystemNamespacesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListNamespaceResponseSchema),
})

export const postAsyncFunctionFunctionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String })),
})

export const postAsyncFunctionFunctionNameNamespaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionName: Schema.String, namespace: Schema.String }),
  ),
})

export const postFunctionFunctionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String })),
})

export const postFunctionFunctionNameNamespaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionName: Schema.String, namespace: Schema.String }),
  ),
})
