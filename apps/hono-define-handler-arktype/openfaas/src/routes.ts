import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const VersionInfoSchema = type({
  'commit_message?': 'string',
  sha: 'string',
  release: 'string',
})

export type VersionInfo = typeof VersionInfoSchema.infer

export const ProviderInfoSchema = type({
  provider: type('string').describe('The orchestration provider / implementation'),
  orchestration: 'string',
  version: type(VersionInfoSchema).or('null').describe('The version of the provider'),
})

export type ProviderInfo = typeof ProviderInfoSchema.infer

export const GatewayInfoSchema = type({
  provider: type(ProviderInfoSchema).or('null'),
  version: type(VersionInfoSchema).or('null').describe('version of the gateway'),
  arch: type('string').describe('Platform architecture'),
})

export type GatewayInfo = typeof GatewayInfoSchema.infer

export const PrometheusInnerAlertLabelSchema = type({
  alertname: type('string').describe('The name of the alert'),
  function_name: type('string').describe('The name of the function'),
}).describe('A single label of a Prometheus alert')

export type PrometheusInnerAlertLabel = typeof PrometheusInnerAlertLabelSchema.infer

export const PrometheusInnerAlertSchema = type({
  status: type('string').describe('The status of the alert'),
  labels: PrometheusInnerAlertLabelSchema,
}).describe('A single alert produced by Prometheus')

export type PrometheusInnerAlert = typeof PrometheusInnerAlertSchema.infer

export const PrometheusAlertSchema = type({
  status: type('string').describe('The status of the alert'),
  receiver: type('string').describe('The name of the receiver'),
  alerts: type(PrometheusInnerAlertSchema).array().describe('The list of alerts'),
}).describe(
  'Prometheus alert produced by AlertManager. This is only a subset of the full alert payload.',
)

export type PrometheusAlert = typeof PrometheusAlertSchema.infer

export const FunctionResourcesSchema = type({
  'memory?': type('string').describe('The amount of memory that is allocated for the function'),
  'cpu?': type('string').describe('The amount of cpu that is allocated for the function'),
})

export type FunctionResources = typeof FunctionResourcesSchema.infer

export const FunctionDeploymentSchema = type({
  service: type('string').describe('Name of deployed function'),
  image: type('string').describe('Docker image in accessible registry'),
  'namespace?': type('string').describe(
    'Namespace to deploy function to. When omitted, the default namespace is used, typically this is `openfaas-fn` but is configured by the provider.',
  ),
  'envProcess?': type('string').describe(
    'Process for watchdog to fork, i.e. the command to start the function process.\n\nThis value configures the `fprocess` env variable.\n',
  ),
  'constraints?': type(
    type('string').describe('Constraints are specific to OpenFaaS Provider'),
  ).array(),
  'envVars?': type({ '[string]': 'string' }).describe('Overrides to environmental variables'),
  'secrets?': type(
    type('string').describe(
      'An array of names of secrets that are required to be loaded from the Docker Swarm.',
    ),
  ).array(),
  'labels?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('A map of labels for making scheduling or routing decisions'),
  'annotations?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('A map of annotations for management, orchestration, events and build tasks'),
  'limits?': type(FunctionResourcesSchema).or('null'),
  'requests?': type(FunctionResourcesSchema).or('null'),
  'readOnlyRootFilesystem?': type('boolean').describe(
    'Make the root filesystem of the function read-only',
  ),
  'registryAuth?': type('string').describe(
    'Deprecated: Private registry base64-encoded basic auth (as present in ~/.docker/config.json)\n\nUse a Kubernetes Secret with registry-auth secret type to provide this value instead.\n\nThis value is completely ignored.\n',
  ),
  'network?': type('string').describe(
    'Deprecated: Network, usually func_functions for Swarm.\n\nThis value is completely ignored.\n',
  ),
})

export type FunctionDeployment = typeof FunctionDeploymentSchema.infer

export const FunctionUsageSchema = type({
  'cpu?': type('number').describe(
    "is the increase in CPU usage since the last measurement\nequivalent to Kubernetes' concept of millicores.\n",
  ),
  'totalMemoryBytes?': type('number').describe('is the total memory usage in bytes.'),
})

export type FunctionUsage = typeof FunctionUsageSchema.infer

export const FunctionStatusSchema = type({
  name: type('string').describe('The name of the function'),
  image: type('string').describe('The fully qualified docker image name of the function'),
  'namespace?': type('string').describe('The namespace of the function'),
  'envProcess?': type('string').describe('Process for watchdog to fork'),
  'envVars?': type({ '[string]': 'string' }).describe(
    'environment variables for the function runtime',
  ),
  'constraints?': type(
    type('string').describe('Constraints are specific to OpenFaaS Provider'),
  ).array(),
  'secrets?': type(
    type('string').describe('An array of names of secrets that are made available to the function'),
  ).array(),
  'labels?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('A map of labels for making scheduling or routing decisions'),
  'annotations?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('A map of annotations for management, orchestration, events and build tasks'),
  'limits?': type(FunctionResourcesSchema).or('null'),
  'requests?': type(FunctionResourcesSchema).or('null'),
  'readOnlyRootFilesystem?': type('boolean').describe(
    'removes write-access from the root filesystem mount-point.',
  ),
  'invocationCount?': type('number').describe(
    'The amount of invocations for the specified function',
  ),
  'replicas?': type('number').describe('Desired amount of replicas'),
  'availableReplicas?': type('number').describe('The current available amount of replicas'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "is the time read back from the faas backend's\ndata store for when the function or its container was created.\n",
  ),
  'usage?': type(FunctionUsageSchema).or('null'),
})

export type FunctionStatus = typeof FunctionStatusSchema.infer

export const DeleteFunctionRequestSchema = type({
  functionName: type('string').describe('Name of deployed function'),
})

export type DeleteFunctionRequest = typeof DeleteFunctionRequestSchema.infer

export const ScaleServiceRequestSchema = type({
  serviceName: type('string').describe('Name of deployed function'),
  namespace: type('string').describe('Namespace the function is deployed to.'),
  replicas: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of replicas to scale to'),
})

export type ScaleServiceRequest = typeof ScaleServiceRequestSchema.infer

export const SecretDescriptionSchema = type({
  name: type('string').describe('Name of secret'),
  'namespace?': type('string').describe('Namespace of secret'),
})

export type SecretDescription = typeof SecretDescriptionSchema.infer

export const SecretValuesSchema = type({
  'value?': type('string').describe('Value of secret in plain-text'),
  'rawValue?': type('string').describe(
    'Value of secret in base64.\n\nThis can be used to provide raw binary data when the `value` field is omitted.\n',
  ),
})

export type SecretValues = typeof SecretValuesSchema.infer

export const SecretSchema = type(SecretDescriptionSchema).and(SecretValuesSchema)

export type Secret = typeof SecretSchema.infer

export const LogEntrySchema = type({
  name: type('string').describe('the function name'),
  namespace: type('string').describe('the namespace of the function'),
  instance: type('string').describe('the name/id of the specific function instance'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('the timestamp of when the log message was recorded'),
  text: type('string').describe('raw log message content'),
})

export type LogEntry = typeof LogEntrySchema.infer

export const ListNamespaceResponseSchema = type(type('string').describe('Namespace name')).array()

export type ListNamespaceResponse = typeof ListNamespaceResponseSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getHealthzHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})

export const getSystemInfoHandler = defineHandler({
  response: { '~standard': GatewayInfoSchema['~standard'] },
})

export const postSystemAlertHandler = defineHandler({
  json: { '~standard': PrometheusAlertSchema['~standard'] },
})

export const getSystemFunctionsHandler = defineHandler({
  response: { '~standard': type(FunctionStatusSchema).array()['~standard'] },
})

export const putSystemFunctionsHandler = defineHandler({
  json: { '~standard': FunctionDeploymentSchema['~standard'] },
})

export const postSystemFunctionsHandler = defineHandler({
  json: { '~standard': FunctionDeploymentSchema['~standard'] },
})

export const deleteSystemFunctionsHandler = defineHandler({
  json: { '~standard': DeleteFunctionRequestSchema['~standard'] },
})

export const postSystemScaleFunctionFunctionNameHandler = defineHandler({
  param: { '~standard': type({ functionName: 'string' })['~standard'] },
  json: { '~standard': ScaleServiceRequestSchema['~standard'] },
})

export const getSystemFunctionFunctionNameHandler = defineHandler({
  param: { '~standard': type({ functionName: 'string' })['~standard'] },
  query: { '~standard': type({ 'namespace?': 'string' })['~standard'] },
})

export const getSystemSecretsHandler = defineHandler({
  response: { '~standard': SecretDescriptionSchema['~standard'] },
})

export const putSystemSecretsHandler = defineHandler({
  json: { '~standard': SecretSchema['~standard'] },
})

export const postSystemSecretsHandler = defineHandler({
  json: { '~standard': SecretSchema['~standard'] },
})

export const deleteSystemSecretsHandler = defineHandler({
  json: { '~standard': SecretDescriptionSchema['~standard'] },
})

export const getSystemLogsHandler = defineHandler({
  query: {
    '~standard': type({
      name: 'string',
      'namespace?': 'string',
      'instance?': 'string',
      'tail?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getSystemNamespacesHandler = defineHandler({
  response: { '~standard': ListNamespaceResponseSchema['~standard'] },
})

export const postAsyncFunctionFunctionNameHandler = defineHandler({
  param: { '~standard': type({ functionName: 'string' })['~standard'] },
})

export const postAsyncFunctionFunctionNameNamespaceHandler = defineHandler({
  param: { '~standard': type({ functionName: 'string', namespace: 'string' })['~standard'] },
})

export const postFunctionFunctionNameHandler = defineHandler({
  param: { '~standard': type({ functionName: 'string' })['~standard'] },
})

export const postFunctionFunctionNameNamespaceHandler = defineHandler({
  param: { '~standard': type({ functionName: 'string', namespace: 'string' })['~standard'] },
})
