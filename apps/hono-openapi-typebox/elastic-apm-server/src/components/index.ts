import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ErrorSchema = Type.Union(
  [Type.Object({ exception: Type.Object({}) }), Type.Object({ log: Type.Object({}) })],
  {
    ref: 'error',
    description:
      'errorEvent represents an error or a logged error message, captured by an APM agent in a monitored service.',
  },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorEventSchema = Type.Object(
  { error: ErrorSchema },
  {
    ref: 'ErrorEvent',
    description:
      'Errors are events that occur in a monitored service and correspond to an error or a logged message captured by an agent.\n',
  },
)

export type ErrorEvent = Static<typeof ErrorEventSchema>

export const MetadataSchema = Type.Object(
  {
    cloud: Type.Optional(
      Type.Union([
        Type.Object(
          {
            account: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.Union([
                        Type.String({ maxLength: 1024, description: 'ID of the cloud account.' }),
                        Type.Null(),
                      ]),
                    ),
                    name: Type.Optional(
                      Type.Union([
                        Type.String({ maxLength: 1024, description: 'Name of the cloud account.' }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: 'Account where the monitored service is running.' },
                ),
                Type.Null(),
              ]),
            ),
            availability_zone: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    'AvailabilityZone where the monitored service is running, e.g. us-east-1a',
                }),
                Type.Null(),
              ]),
            ),
            instance: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.Union([
                        Type.String({ maxLength: 1024, description: 'ID of the cloud instance.' }),
                        Type.Null(),
                      ]),
                    ),
                    name: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description: 'Name of the cloud instance.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: 'Instance on which the monitored service is running.' },
                ),
                Type.Null(),
              ]),
            ),
            machine: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    type: Type.Optional(
                      Type.Union([
                        Type.String({ maxLength: 1024, description: 'ID of the cloud machine.' }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: 'Machine on which the monitored service is running.' },
                ),
                Type.Null(),
              ]),
            ),
            project: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.Union([
                        Type.String({ maxLength: 1024, description: 'ID of the cloud project.' }),
                        Type.Null(),
                      ]),
                    ),
                    name: Type.Optional(
                      Type.Union([
                        Type.String({ maxLength: 1024, description: 'Name of the cloud project.' }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: 'Project in which the monitored service is running.' },
                ),
                Type.Null(),
              ]),
            ),
            provider: Type.String({
              maxLength: 1024,
              description: 'Provider that is used, e.g. aws, azure, gcp, digitalocean.',
            }),
            region: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description: 'Region where the monitored service is running, e.g. us-east-1',
                }),
                Type.Null(),
              ]),
            ),
            service: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    name: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description:
                            'Name of the cloud service, intended to distinguish services running on different platforms within a provider, eg AWS EC2 vs Lambda, GCP GCE vs App Engine, Azure VM vs App Server.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: 'Service that is monitored on cloud' },
                ),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Cloud metadata about where the monitored service is running.' },
        ),
        Type.Null(),
      ]),
    ),
    labels: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String({ maxLength: 1024 }), Type.Null()]), {
          description:
            'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
        }),
        Type.Null(),
      ]),
    ),
    network: Type.Optional(
      Type.Union([
        Type.Object(
          {
            connection: Type.Optional(
              Type.Union([
                Type.Object({
                  type: Type.Optional(Type.Union([Type.String({ maxLength: 1024 }), Type.Null()])),
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Network holds information about the network over which the monitored service is communicating.',
          },
        ),
        Type.Null(),
      ]),
    ),
    process: Type.Optional(
      Type.Union([
        Type.Object(
          {
            argv: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  minItems: 0,
                  description: 'Argv holds the command line arguments used to start this process.',
                }),
                Type.Null(),
              ]),
            ),
            pid: Type.Integer({ description: 'PID holds the process ID of the service.' }),
            ppid: Type.Optional(
              Type.Union([
                Type.Integer({ description: 'Ppid holds the parent process ID of the service.' }),
                Type.Null(),
              ]),
            ),
            title: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description: 'Title is the process title. It can be the same as process name.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Process metadata about the monitored service.' },
        ),
        Type.Null(),
      ]),
    ),
    service: Type.Object(
      {
        agent: Type.Object(
          {
            activation_method: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description: 'ActivationMethod of the APM agent capturing information.',
                }),
                Type.Null(),
              ]),
            ),
            ephemeral_id: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    'EphemeralID is a free format ID used for metrics correlation by agents',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.String({
              minLength: 1,
              maxLength: 1024,
              description: 'Name of the APM agent capturing information.',
            }),
            version: Type.String({
              maxLength: 1024,
              description: 'Version of the APM agent capturing information.',
            }),
          },
          { description: 'Agent holds information about the APM agent capturing the event.' },
        ),
        environment: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 1024,
              description:
                'Environment in which the monitored service is running, e.g. `production` or `staging`.',
            }),
            Type.Null(),
          ]),
        ),
        framework: Type.Optional(
          Type.Union([
            Type.Object(
              {
                name: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 1024, description: 'Name of the used framework' }),
                    Type.Null(),
                  ]),
                ),
                version: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 1024, description: 'Version of the used framework' }),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Framework holds information about the framework used in the monitored service.',
              },
            ),
            Type.Null(),
          ]),
        ),
        id: Type.Optional(
          Type.Union([
            Type.String({ description: 'ID holds a unique identifier for the running service.' }),
            Type.Null(),
          ]),
        ),
        language: Type.Optional(
          Type.Union([
            Type.Object(
              {
                name: Type.String({
                  maxLength: 1024,
                  description: 'Name of the used programming language',
                }),
                version: Type.Optional(
                  Type.Union([
                    Type.String({
                      maxLength: 1024,
                      description: 'Version of the used programming language',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Language holds information about the programming language of the monitored service.',
              },
            ),
            Type.Null(),
          ]),
        ),
        name: Type.String({
          pattern: '^[a-zA-Z0-9 _-]+$',
          minLength: 1,
          maxLength: 1024,
          description: 'Name of the monitored service.',
        }),
        node: Type.Optional(
          Type.Union([
            Type.Object(
              {
                configured_name: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 1024, description: 'Name of the service node' }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Node must be a unique meaningful name of the service node.' },
            ),
            Type.Null(),
          ]),
        ),
        runtime: Type.Optional(
          Type.Union([
            Type.Object(
              {
                name: Type.String({ maxLength: 1024, description: 'Name of the language runtime' }),
                version: Type.String({
                  maxLength: 1024,
                  description: 'Name of the language runtime',
                }),
              },
              {
                description:
                  'Runtime holds information about the language runtime running the monitored service',
              },
            ),
            Type.Null(),
          ]),
        ),
        version: Type.Optional(
          Type.Union([
            Type.String({ maxLength: 1024, description: 'Version of the monitored service.' }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'Service metadata about the monitored service.' },
    ),
    system: Type.Optional(
      Type.Union([
        Type.Object(
          {
            architecture: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description: 'Architecture of the system the monitored service is running on.',
                }),
                Type.Null(),
              ]),
            ),
            configured_hostname: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    "ConfiguredHostname is the configured name of the host the monitored service is running on. It should only be sent when configured by the user. If given, it is used as the event's hostname.",
                }),
                Type.Null(),
              ]),
            ),
            container: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description: 'ID of the container the monitored service is running in.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: "Container holds the system's container ID if available." },
                ),
                Type.Null(),
              ]),
            ),
            detected_hostname: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    "DetectedHostname is the hostname detected by the APM agent. It usually contains what the hostname command returns on the host machine. It will be used as the event's hostname if ConfiguredHostname is not present.",
                }),
                Type.Null(),
              ]),
            ),
            host_id: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    'The OpenTelemetry semantic conventions compliant "host.id" attribute, if available.',
                }),
                Type.Null(),
              ]),
            ),
            hostname: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    'Deprecated: Use ConfiguredHostname and DetectedHostname instead. DeprecatedHostname is the host name of the system the service is running on. It does not distinguish between configured and detected hostname and therefore is deprecated and only used if no other hostname information is available.',
                }),
                Type.Null(),
              ]),
            ),
            kubernetes: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    namespace: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description:
                            'Namespace of the Kubernetes resource the monitored service is run on.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    node: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            name: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the Kubernetes Node',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          { description: 'Node related information' },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    pod: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            name: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the Kubernetes Pod',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            uid: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    'UID is the system-generated string uniquely identifying the Pod.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          { description: 'Pod related information' },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Kubernetes system information if the monitored service runs on Kubernetes.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            platform: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    'Platform name of the system platform the monitored service is running on.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'System metadata' },
        ),
        Type.Null(),
      ]),
    ),
    user: Type.Optional(
      Type.Union([
        Type.Object(
          {
            domain: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 1024, description: 'Domain of the logged in user' }),
                Type.Null(),
              ]),
            ),
            email: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 1024, description: 'Email of the user.' }),
                Type.Null(),
              ]),
            ),
            id: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    'ID identifies the logged in user, e.g. can be the primary key of the user',
                }),
                Type.Null(),
              ]),
            ),
            username: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 1024, description: 'Name of the user.' }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'User metadata, which can be overwritten on a per event basis.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'metadata' },
)

export type Metadata = Static<typeof MetadataSchema>

export const MetadataEventSchema = Type.Object(
  { metadata: MetadataSchema },
  {
    ref: 'MetadataEvent',
    description:
      'Every new connection to the APM Server starts with a metadata stanza. This provides general metadata concerning the other objects in the stream. Rather than send this metadata information from the agent multiple times, the APM Server hangs on to this information and applies it to other objects in the stream as necessary. TIP: Metadata is stored under context when viewing documents in Elasticsearch. APM agents automatically read Kubernetes data and send it to the APM Server. In most instances, agents are able to read this data from inside the container. If this is not the case, or if you wish to override this data, you can set environment variables for the agents to read. These environment variable are set via the Kubernetes Downward API. \n',
  },
)

export type MetadataEvent = Static<typeof MetadataEventSchema>

export const MetricsetSchema = Type.Object(
  {
    faas: Type.Optional(
      Type.Union([
        Type.Object(
          {
            coldstart: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Indicates whether a function invocation was a cold start or not.',
                }),
                Type.Null(),
              ]),
            ),
            execution: Type.Optional(
              Type.Union([
                Type.String({ description: 'The request id of the function invocation.' }),
                Type.Null(),
              ]),
            ),
            id: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'A unique identifier of the invoked serverless function.',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(
              Type.Union([Type.String({ description: 'The lambda function name.' }), Type.Null()]),
            ),
            trigger: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    request_id: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'The id of the origin trigger request.' }),
                        Type.Null(),
                      ]),
                    ),
                    type: Type.Optional(
                      Type.Union([Type.String({ description: 'The trigger type.' }), Type.Null()]),
                    ),
                  },
                  { description: 'Trigger attributes.' },
                ),
                Type.Null(),
              ]),
            ),
            version: Type.Optional(
              Type.Union([
                Type.String({ description: 'The lambda function version.' }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'FAAS holds fields related to Function as a Service events.' },
        ),
        Type.Null(),
      ]),
    ),
    samples: Type.Object(
      {},
      {
        additionalProperties: false,
        patternProperties: {
          '^[^*"]*$': Type.Union([
            Type.Union([
              Type.Object({ value: Type.Number() }),
              Type.Object({ values: Type.Array(Type.Any()) }),
            ]),
            Type.Null(),
          ]),
        },
        description: 'Samples hold application metrics collected from the agent.',
      },
    ),
    service: Type.Optional(
      Type.Union([
        Type.Object(
          {
            name: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 1024, description: 'Name of the correlated service.' }),
                Type.Null(),
              ]),
            ),
            version: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 1024, description: 'Version of the correlated service.' }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Service holds selected information about the correlated service.' },
        ),
        Type.Null(),
      ]),
    ),
    span: Type.Optional(
      Type.Union([
        Type.Object(
          {
            subtype: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
                }),
                Type.Null(),
              ]),
            ),
            type: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Span holds selected information about the correlated transaction.' },
        ),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String({ maxLength: 1024 }), Type.Null()]), {
          description:
            'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
        }),
        Type.Null(),
      ]),
    ),
    timestamp: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
        }),
        Type.Null(),
      ]),
    ),
    transaction: Type.Optional(
      Type.Union([
        Type.Object(
          {
            name: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description: 'Name of the correlated transaction.',
                }),
                Type.Null(),
              ]),
            ),
            type: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    "Type expresses the correlated transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description: 'Transaction holds selected information about the correlated transaction.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'metricset' },
)

export type Metricset = Static<typeof MetricsetSchema>

export const MetricSetEventSchema = Type.Object(
  { metricset: MetricsetSchema },
  {
    ref: 'MetricSetEvent',
    description:
      'Metric sets are events that contain application metric data captured by an APM agent. \n',
  },
)

export type MetricSetEvent = Static<typeof MetricSetEventSchema>

export const SpanSchema = Type.Union(
  [Type.Object({ start: Type.Number() }), Type.Object({ timestamp: Type.Integer() })],
  { ref: 'span' },
)

export type Span = Static<typeof SpanSchema>

export const SpanEventSchema = Type.Object(
  { span: SpanSchema },
  {
    ref: 'SpanEvent',
    description: 'Spans are events captured by an agent occurring in a monitored service.\n',
  },
)

export type SpanEvent = Static<typeof SpanEventSchema>

export const TransactionSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cloud: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    origin: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            account: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    id: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                  },
                                  {
                                    description:
                                      'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            provider: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'Name of the cloud provider.' }),
                                Type.Null(),
                              ]),
                            ),
                            region: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    'Region in which this host, resource, or service is located.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            service: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    name: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                  },
                                  {
                                    description:
                                      'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description: 'Origin contains the self-nested field groups for cloud.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Cloud holds fields related to the cloud or infrastructure the events are coming from.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            custom: Type.Optional(
              Type.Union([
                Type.Object(
                  {},
                  {
                    description:
                      'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            message: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    age: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            ms: Type.Optional(
                              Type.Union([
                                Type.Integer({
                                  description: 'Age of the message in milliseconds.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              "Age of the message. If the monitored messaging framework provides a timestamp for the message, agents may use it. Otherwise, the sending agent can add a timestamp in milliseconds since the Unix epoch to the message's metadata to be retrieved by the receiving agent. If a timestamp is not available, agents should omit this field.",
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    body: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Body of the received message, similar to an HTTP request body',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    headers: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            additionalProperties: false,
                            patternProperties: {
                              '[.*]*$': Type.Union([Type.String(), Type.Null()]),
                            },
                            description:
                              'Headers received with the message, similar to HTTP request headers.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    queue: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            name: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    'Name holds the name of the message queue where the message is received.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Queue holds information about the message queue where the message is received.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    routing_key: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'RoutingKey holds the optional routing key of the received message as set on the queuing system, such as in RabbitMQ.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Message holds details related to message receiving and publishing if the captured event integrates with a messaging system',
                  },
                ),
                Type.Null(),
              ]),
            ),
            page: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    referer: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "Referer holds the URL of the page that 'linked' to the current page.",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    url: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'URL of the current page' }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            request: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    body: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Body only contais the request bod, not the query string information. It can either be a dictionary (for standard HTTP requests) or a raw request body.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    cookies: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              'Cookies used by the request, parsed as key-value objects.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    env: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              'Env holds environment variable information passed to the monitored service.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    headers: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            additionalProperties: false,
                            patternProperties: {
                              '[.*]*$': Type.Union([Type.String(), Type.Null()]),
                            },
                            description:
                              'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    http_version: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description: 'HTTPVersion holds information about the used HTTP version.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    method: Type.String({
                      maxLength: 1024,
                      description: 'Method holds information about the method of the HTTP request.',
                    }),
                    socket: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            encrypted: Type.Optional(
                              Type.Union([
                                Type.Boolean({
                                  description:
                                    'Encrypted indicates whether a request was sent as TLS/HTTPS request. DEPRECATED: this field will be removed in a future release.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            remote_address: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    "RemoteAddress holds the network address sending the request. It should be obtained through standard APIs and not be parsed from any headers like 'Forwarded'.",
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Socket holds information related to the recorded request, such as whether or not data were encrypted and the remote address.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    url: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            full: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    'Full, possibly agent-assembled URL of the request, e.g. https://example.com:443/search?q=elasticsearch#top.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            hash: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: "Hash of the request URL, e.g. 'top'",
                                }),
                                Type.Null(),
                              ]),
                            ),
                            hostname: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    "Hostname information of the request, e.g. 'example.com'.\"",
                                }),
                                Type.Null(),
                              ]),
                            ),
                            pathname: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: "Path of the request, e.g. '/search'",
                                }),
                                Type.Null(),
                              ]),
                            ),
                            port: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    "Port of the request, e.g. '443'. Can be sent as string or int.",
                                }),
                                Type.Null(),
                              ]),
                            ),
                            protocol: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    "Protocol information for the recorded request, e.g. 'https:'.",
                                }),
                                Type.Null(),
                              ]),
                            ),
                            raw: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    'Raw unparsed URL of the HTTP request line, e.g https://example.com:443/search?q=elasticsearch. This URL may be absolute or relative. For more details, see https://www.w3.org/Protocols/rfc2616/rfc2616-sec5.html#sec5.1.2.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            search: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    'Search contains the query string information of the request. It is expected to have values delimited by ampersands.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'URL holds information sucha as the raw URL, scheme, host and path.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            response: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    decoded_body_size: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description: 'DecodedBodySize holds the size of the decoded payload.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    encoded_body_size: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description: 'EncodedBodySize holds the size of the encoded payload.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    finished: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description:
                            'Finished indicates whether the response was finished or not.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    headers: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            additionalProperties: false,
                            patternProperties: {
                              '[.*]*$': Type.Union([Type.String(), Type.Null()]),
                            },
                            description:
                              'Headers holds the http headers sent in the http response.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    headers_sent: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description: 'HeadersSent indicates whether http headers were sent.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    status_code: Type.Optional(
                      Type.Union([
                        Type.Integer({ description: 'StatusCode sent in the http response.' }),
                        Type.Null(),
                      ]),
                    ),
                    transfer_size: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description: 'TransferSize holds the total size of the payload.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            service: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    agent: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            ephemeral_id: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    'EphemeralID is a free format ID used for metrics correlation by agents',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            name: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the APM agent capturing information.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            version: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Version of the APM agent capturing information.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Agent holds information about the APM agent capturing the event.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    environment: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description:
                            'Environment in which the monitored service is running, e.g. `production` or `staging`.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    framework: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            name: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the used framework',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            version: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Version of the used framework',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Framework holds information about the framework used in the monitored service.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    id: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'ID holds a unique identifier for the service.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    language: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            name: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the used programming language',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            version: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Version of the used programming language',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Language holds information about the programming language of the monitored service.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    name: Type.Optional(
                      Type.Union([
                        Type.String({
                          pattern: '^[a-zA-Z0-9 _-]+$',
                          maxLength: 1024,
                          description: 'Name of the monitored service.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    node: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            configured_name: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the service node',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Node must be a unique meaningful name of the service node.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    origin: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            id: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: 'Immutable id of the service emitting this event.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            name: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: 'Immutable name of the service emitting this event.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            version: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    'The version of the service the data was collected from.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Origin contains the self-nested field groups for service.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    runtime: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            name: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the language runtime',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            version: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Version of the language runtime',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Runtime holds information about the language runtime running the monitored service',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    target: Type.Optional(
                      Type.Union([
                        Type.Union(
                          [
                            Type.Object({ type: Type.String() }),
                            Type.Object({ name: Type.String() }),
                          ],
                          {
                            description:
                              'Target holds information about the outgoing service in case of an outgoing event',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    version: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description: 'Version of the monitored service.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            tags: Type.Optional(
              Type.Union([
                Type.Record(
                  Type.String(),
                  Type.Union([Type.String({ maxLength: 1024 }), Type.Null()]),
                  {
                    description:
                      'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            user: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    domain: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description: 'Domain of the logged in user',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    email: Type.Optional(
                      Type.Union([
                        Type.String({ maxLength: 1024, description: 'Email of the user.' }),
                        Type.Null(),
                      ]),
                    ),
                    id: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description:
                            'ID identifies the logged in user, e.g. can be the primary key of the user',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    username: Type.Optional(
                      Type.Union([
                        Type.String({ maxLength: 1024, description: 'Name of the user.' }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Context holds arbitrary contextual information for the event.' },
        ),
        Type.Null(),
      ]),
    ),
    dropped_spans_stats: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            destination_service_resource: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    "DestinationServiceResource identifies the destination service resource being operated on. e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name'.",
                }),
                Type.Null(),
              ]),
            ),
            duration: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    count: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          minimum: 1,
                          description: 'Count holds the number of times the dropped span happened.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    sum: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            us: Type.Optional(
                              Type.Union([
                                Type.Integer({
                                  minimum: 0,
                                  description: 'Us represents the summation of the span duration.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description: "Sum holds dimensions about the dropped span's duration.",
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: 'Duration holds duration aggregations about the dropped span.' },
                ),
                Type.Null(),
              ]),
            ),
            outcome: Type.Optional(
              Type.Union([
                Type.Union(
                  [Type.Literal('success'), Type.Literal('failure'), Type.Literal('unknown')],
                  {
                    description:
                      'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            service_target_name: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 512,
                  description:
                    'ServiceTargetName identifies the instance name of the target service being operated on',
                }),
                Type.Null(),
              ]),
            ),
            service_target_type: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 512,
                  description:
                    "ServiceTargetType identifies the type of the target service being operated on e.g. 'oracle', 'rabbitmq'",
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            minItems: 0,
            description:
              'DroppedSpanStats holds information about spans that were dropped (for example due to transaction_max_spans or exit_span_min_duration).',
          },
        ),
        Type.Null(),
      ]),
    ),
    duration: Type.Number({
      minimum: 0,
      description:
        'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
    }),
    experience: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cls: Type.Optional(
              Type.Union([
                Type.Number({
                  minimum: 0,
                  description:
                    'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
                }),
                Type.Null(),
              ]),
            ),
            fid: Type.Optional(
              Type.Union([
                Type.Number({
                  minimum: 0,
                  description:
                    'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
                }),
                Type.Null(),
              ]),
            ),
            longtask: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    count: Type.Integer({
                      minimum: 0,
                      description: 'Count is the total number of of longtasks.',
                    }),
                    max: Type.Number({ minimum: 0, description: 'Max longtask duration' }),
                    sum: Type.Number({ minimum: 0, description: 'Sum of longtask durations' }),
                  },
                  { description: 'Longtask holds longtask duration/count metrics.' },
                ),
                Type.Null(),
              ]),
            ),
            tbt: Type.Optional(
              Type.Union([
                Type.Number({
                  minimum: 0,
                  description:
                    'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
          },
        ),
        Type.Null(),
      ]),
    ),
    faas: Type.Optional(
      Type.Union([
        Type.Object(
          {
            coldstart: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Indicates whether a function invocation was a cold start or not.',
                }),
                Type.Null(),
              ]),
            ),
            execution: Type.Optional(
              Type.Union([
                Type.String({ description: 'The request id of the function invocation.' }),
                Type.Null(),
              ]),
            ),
            id: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'A unique identifier of the invoked serverless function.',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(
              Type.Union([Type.String({ description: 'The lambda function name.' }), Type.Null()]),
            ),
            trigger: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    request_id: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'The id of the origin trigger request.' }),
                        Type.Null(),
                      ]),
                    ),
                    type: Type.Optional(
                      Type.Union([Type.String({ description: 'The trigger type.' }), Type.Null()]),
                    ),
                  },
                  { description: 'Trigger attributes.' },
                ),
                Type.Null(),
              ]),
            ),
            version: Type.Optional(
              Type.Union([
                Type.String({ description: 'The lambda function version.' }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'FAAS holds fields related to Function as a Service events.' },
        ),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      maxLength: 1024,
      description: 'ID holds the hex encoded 64 random bits ID of the event.',
    }),
    links: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            span_id: Type.String({
              maxLength: 1024,
              description: 'SpanID holds the ID of the linked span.',
            }),
            trace_id: Type.String({
              maxLength: 1024,
              description: "TraceID holds the ID of the linked span's trace.",
            }),
          }),
          {
            minItems: 0,
            description: 'Links holds links to other spans, potentially in other traces.',
          },
        ),
        Type.Null(),
      ]),
    ),
    marks: Type.Optional(
      Type.Union([
        Type.Record(
          Type.String(),
          Type.Union([
            Type.Record(Type.String(), Type.Union([Type.Number(), Type.Null()])),
            Type.Null(),
          ]),
          {
            description:
              'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
          },
        ),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1024,
          description:
            "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
        }),
        Type.Null(),
      ]),
    ),
    otel: Type.Optional(
      Type.Union([
        Type.Object(
          {
            attributes: Type.Optional(
              Type.Union([
                Type.Object(
                  {},
                  { description: 'Attributes hold the unmapped OpenTelemetry attributes.' },
                ),
                Type.Null(),
              ]),
            ),
            span_kind: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'SpanKind holds the incoming OpenTelemetry span kind.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'OTel contains unmapped OpenTelemetry attributes.' },
        ),
        Type.Null(),
      ]),
    ),
    outcome: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('success'), Type.Literal('failure'), Type.Literal('unknown')], {
          description:
            "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
        }),
        Type.Null(),
      ]),
    ),
    parent_id: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1024,
          description:
            'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
        }),
        Type.Null(),
      ]),
    ),
    result: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1024,
          description:
            "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
        }),
        Type.Null(),
      ]),
    ),
    sample_rate: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
        }),
        Type.Null(),
      ]),
    ),
    sampled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
        }),
        Type.Null(),
      ]),
    ),
    session: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.String({
              maxLength: 1024,
              description: 'ID holds a session ID for grouping a set of related transactions.',
            }),
            sequence: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description:
                    'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Session holds optional transaction session information for RUM.' },
        ),
        Type.Null(),
      ]),
    ),
    span_count: Type.Object(
      {
        dropped: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
            }),
            Type.Null(),
          ]),
        ),
        started: Type.Integer({
          description: 'Started is the number of correlated spans that are recorded.',
        }),
      },
      { description: 'SpanCount counts correlated spans.' },
    ),
    timestamp: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
        }),
        Type.Null(),
      ]),
    ),
    trace_id: Type.String({
      maxLength: 1024,
      description: 'TraceID holds the hex encoded 128 random bits ID of the correlated trace.',
    }),
    type: Type.String({
      maxLength: 1024,
      description:
        "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
    }),
  },
  { ref: 'transaction' },
)

export type Transaction = Static<typeof TransactionSchema>

export const TransactionEventSchema = Type.Object(
  { transaction: TransactionSchema },
  {
    ref: 'TransactionEvent',
    description:
      'Transactions are events corresponding to an incoming request or similar task occurring in a monitored service.\n',
  },
)

export type TransactionEvent = Static<typeof TransactionEventSchema>

export const Error2Schema = Type.Union(
  [Type.Object({ ex: Type.Object({}) }), Type.Object({ log: Type.Object({}) })],
  { ref: 'error-2' },
)

export type Error2 = Static<typeof Error2Schema>

export const ErrorEventv3Schema = Type.Object({ error: Error2Schema }, { ref: 'ErrorEventv3' })

export type ErrorEventv3 = Static<typeof ErrorEventv3Schema>

export const Metadata2Schema = Type.Object(
  {
    l: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String({ maxLength: 1024 }), Type.Null()]), {
          description:
            'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
        }),
        Type.Null(),
      ]),
    ),
    n: Type.Optional(
      Type.Union([
        Type.Object(
          {
            c: Type.Optional(
              Type.Union([
                Type.Object({
                  t: Type.Optional(Type.Union([Type.String({ maxLength: 1024 }), Type.Null()])),
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Network holds information about the network over which the monitored service is communicating.',
          },
        ),
        Type.Null(),
      ]),
    ),
    se: Type.Object(
      {
        a: Type.Object(
          {
            n: Type.String({
              minLength: 1,
              maxLength: 1024,
              description: 'Name of the APM agent capturing information.',
            }),
            ve: Type.String({
              maxLength: 1024,
              description: 'Version of the APM agent capturing information.',
            }),
          },
          { description: 'Agent holds information about the APM agent capturing the event.' },
        ),
        en: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 1024,
              description:
                'Environment in which the monitored service is running, e.g. `production` or `staging`.',
            }),
            Type.Null(),
          ]),
        ),
        fw: Type.Optional(
          Type.Union([
            Type.Object(
              {
                n: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 1024, description: 'Name of the used framework' }),
                    Type.Null(),
                  ]),
                ),
                ve: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 1024, description: 'Version of the used framework' }),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Framework holds information about the framework used in the monitored service.',
              },
            ),
            Type.Null(),
          ]),
        ),
        la: Type.Optional(
          Type.Union([
            Type.Object(
              {
                n: Type.String({
                  maxLength: 1024,
                  description: 'Name of the used programming language',
                }),
                ve: Type.Optional(
                  Type.Union([
                    Type.String({
                      maxLength: 1024,
                      description: 'Version of the used programming language',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Language holds information about the programming language of the monitored service.',
              },
            ),
            Type.Null(),
          ]),
        ),
        n: Type.String({
          pattern: '^[a-zA-Z0-9 _-]+$',
          minLength: 1,
          maxLength: 1024,
          description: 'Name of the monitored service.',
        }),
        ru: Type.Optional(
          Type.Union([
            Type.Object(
              {
                n: Type.String({ maxLength: 1024, description: 'Name of the language runtime' }),
                ve: Type.String({ maxLength: 1024, description: 'Name of the language runtime' }),
              },
              {
                description:
                  'Runtime holds information about the language runtime running the monitored service',
              },
            ),
            Type.Null(),
          ]),
        ),
        ve: Type.Optional(
          Type.Union([
            Type.String({ maxLength: 1024, description: 'Version of the monitored service.' }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'Service metadata about the monitored service.' },
    ),
    u: Type.Optional(
      Type.Union([
        Type.Object(
          {
            em: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 1024, description: 'Email of the user.' }),
                Type.Null(),
              ]),
            ),
            id: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    'ID identifies the logged in user, e.g. can be the primary key of the user',
                }),
                Type.Null(),
              ]),
            ),
            ud: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 1024, description: 'Domain of the user' }),
                Type.Null(),
              ]),
            ),
            un: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 1024, description: 'Name of the user.' }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'User metadata, which can be overwritten on a per event basis.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'metadata-2' },
)

export type Metadata2 = Static<typeof Metadata2Schema>

export const MetadataEventv3Schema = Type.Object(
  { metadata: Metadata2Schema },
  { ref: 'MetadataEventv3' },
)

export type MetadataEventv3 = Static<typeof MetadataEventv3Schema>

export const Span2Schema = Type.Object(
  {
    ac: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1024,
          description:
            'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
        }),
        Type.Null(),
      ]),
    ),
    c: Type.Optional(
      Type.Union([
        Type.Object(
          {
            dt: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    ad: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description:
                            "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    po: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description: 'Port is the destination network port (e.g. 443)',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    se: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            n: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                                }),
                                Type.Null(),
                              ]),
                            ),
                            rc: Type.String({
                              maxLength: 1024,
                              description:
                                "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                            }),
                            t: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          { description: 'Service describes the destination service' },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Destination contains contextual data about the destination of spans',
                  },
                ),
                Type.Null(),
              ]),
            ),
            g: Type.Optional(
              Type.Union([
                Type.Record(
                  Type.String(),
                  Type.Union([Type.String({ maxLength: 1024 }), Type.Null()]),
                  {
                    description:
                      'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            h: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    mt: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description:
                            'Method holds information about the method of the HTTP request.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    r: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            dbs: Type.Optional(
                              Type.Union([
                                Type.Integer({
                                  description:
                                    'DecodedBodySize holds the size of the decoded payload.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            ebs: Type.Optional(
                              Type.Union([
                                Type.Integer({
                                  description:
                                    'EncodedBodySize holds the size of the encoded payload.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            ts: Type.Optional(
                              Type.Union([
                                Type.Integer({
                                  description: 'TransferSize holds the total size of the payload.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    sc: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description:
                            'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    url: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'URL is the raw url of the correlating HTTP request.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'HTTP contains contextual information when the span concerns an HTTP request.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            se: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    a: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            n: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the APM agent capturing information.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            ve: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Version of the APM agent capturing information.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Agent holds information about the APM agent capturing the event.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    n: Type.Optional(
                      Type.Union([
                        Type.String({
                          pattern: '^[a-zA-Z0-9 _-]+$',
                          maxLength: 1024,
                          description: 'Name of the monitored service.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Context holds arbitrary contextual information for the event.' },
        ),
        Type.Null(),
      ]),
    ),
    d: Type.Number({ minimum: 0, description: 'Duration of the span in milliseconds' }),
    id: Type.String({
      maxLength: 1024,
      description: 'ID holds the hex encoded 64 random bits ID of the event.',
    }),
    n: Type.String({
      maxLength: 1024,
      description: 'Name is the generic designation of a span in the scope of a transaction.',
    }),
    o: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('success'), Type.Literal('failure'), Type.Literal('unknown')], {
          description:
            'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
        }),
        Type.Null(),
      ]),
    ),
    pi: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
        }),
        Type.Null(),
      ]),
    ),
    s: Type.Number({
      description:
        "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
    }),
    sr: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'SampleRate applied to the monitored service at the time where this span was recorded.',
        }),
        Type.Null(),
      ]),
    ),
    st: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            ap: Type.Optional(
              Type.Union([
                Type.String({ description: "AbsPath is the absolute path of the frame's file." }),
                Type.Null(),
              ]),
            ),
            cli: Type.Optional(
              Type.Union([
                Type.String({ description: "ContextLine is the line from the frame's file." }),
                Type.Null(),
              ]),
            ),
            cn: Type.Optional(
              Type.Union([Type.String({ description: 'Classname of the frame.' }), Type.Null()]),
            ),
            co: Type.Optional(
              Type.Union([
                Type.Integer({ description: 'ColumnNumber of the frame.' }),
                Type.Null(),
              ]),
            ),
            f: Type.String({ description: "Filename is the relative name of the frame's file." }),
            fn: Type.Optional(
              Type.Union([
                Type.String({ description: 'Function represented by the frame.' }),
                Type.Null(),
              ]),
            ),
            li: Type.Optional(
              Type.Union([Type.Integer({ description: 'LineNumber of the frame.' }), Type.Null()]),
            ),
            mo: Type.Optional(
              Type.Union([
                Type.String({ description: 'Module to which the frame belongs to.' }),
                Type.Null(),
              ]),
            ),
            poc: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  minItems: 0,
                  description:
                    "PostContext is a slice of code lines immediately before the line from the frame's file.",
                }),
                Type.Null(),
              ]),
            ),
            prc: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  minItems: 0,
                  description:
                    "PreContext is a slice of code lines immediately after the line from the frame's file.",
                }),
                Type.Null(),
              ]),
            ),
          }),
          { minItems: 0, description: 'Stacktrace connected to this span event.' },
        ),
        Type.Null(),
      ]),
    ),
    su: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1024,
          description:
            'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
        }),
        Type.Null(),
      ]),
    ),
    sy: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Sync indicates whether the span was executed synchronously or asynchronously.',
        }),
        Type.Null(),
      ]),
    ),
    t: Type.String({
      maxLength: 1024,
      description:
        "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
    }),
  },
  { ref: 'span-2' },
)

export type Span2 = Static<typeof Span2Schema>

export const SpanEventv3Schema = Type.Object({ span: Span2Schema }, { ref: 'SpanEventv3' })

export type SpanEventv3 = Static<typeof SpanEventv3Schema>

export const Transaction2Schema = Type.Object(
  {
    c: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cu: Type.Optional(
              Type.Union([
                Type.Object(
                  {},
                  {
                    description:
                      'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            g: Type.Optional(
              Type.Union([
                Type.Record(
                  Type.String(),
                  Type.Union([Type.String({ maxLength: 1024 }), Type.Null()]),
                  {
                    description:
                      'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            p: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    rf: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "Referer holds the URL of the page that 'linked' to the current page.",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    url: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'URL of the current page' }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            q: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    en: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              'Env holds environment variable information passed to the monitored service.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    he: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            additionalProperties: false,
                            patternProperties: {
                              '[.*]*$': Type.Union([Type.String(), Type.Null()]),
                            },
                            description:
                              'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    hve: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description: 'HTTPVersion holds information about the used HTTP version.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    mt: Type.String({
                      maxLength: 1024,
                      description: 'Method holds information about the method of the HTTP request.',
                    }),
                  },
                  {
                    description:
                      'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            r: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    dbs: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description: 'DecodedBodySize holds the size of the decoded payload.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    ebs: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description: 'EncodedBodySize holds the size of the encoded payload.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    he: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            additionalProperties: false,
                            patternProperties: {
                              '[.*]*$': Type.Union([Type.String(), Type.Null()]),
                            },
                            description:
                              'Headers holds the http headers sent in the http response.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    sc: Type.Optional(
                      Type.Union([
                        Type.Integer({ description: 'StatusCode sent in the http response.' }),
                        Type.Null(),
                      ]),
                    ),
                    ts: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description: 'TransferSize holds the total size of the payload.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            se: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    a: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            n: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the APM agent capturing information.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            ve: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Version of the APM agent capturing information.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Agent holds information about the APM agent capturing the event.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    en: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description:
                            'Environment in which the monitored service is running, e.g. `production` or `staging`.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    fw: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            n: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the used framework',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            ve: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Version of the used framework',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Framework holds information about the framework used in the monitored service.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    la: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            n: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the used programming language',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            ve: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Version of the used programming language',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Language holds information about the programming language of the monitored service.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    n: Type.Optional(
                      Type.Union([
                        Type.String({
                          pattern: '^[a-zA-Z0-9 _-]+$',
                          maxLength: 1024,
                          description: 'Name of the monitored service.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    ru: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            n: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Name of the language runtime',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            ve: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description: 'Version of the language runtime',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Runtime holds information about the language runtime running the monitored service',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    ve: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description: 'Version of the monitored service.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            u: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    em: Type.Optional(
                      Type.Union([
                        Type.String({ maxLength: 1024, description: 'Email of the user.' }),
                        Type.Null(),
                      ]),
                    ),
                    id: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description:
                            'ID identifies the logged in user, e.g. can be the primary key of the user',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    ud: Type.Optional(
                      Type.Union([
                        Type.String({ maxLength: 1024, description: 'Domain of the user' }),
                        Type.Null(),
                      ]),
                    ),
                    un: Type.Optional(
                      Type.Union([
                        Type.String({ maxLength: 1024, description: 'Name of the user.' }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Context holds arbitrary contextual information for the event.' },
        ),
        Type.Null(),
      ]),
    ),
    d: Type.Number({
      minimum: 0,
      description:
        'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
    }),
    exp: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cls: Type.Optional(
              Type.Union([
                Type.Number({
                  minimum: 0,
                  description:
                    'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
                }),
                Type.Null(),
              ]),
            ),
            fid: Type.Optional(
              Type.Union([
                Type.Number({
                  minimum: 0,
                  description:
                    'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
                }),
                Type.Null(),
              ]),
            ),
            lt: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    count: Type.Integer({
                      minimum: 0,
                      description: 'Count is the total number of of longtasks.',
                    }),
                    max: Type.Number({ minimum: 0, description: 'Max longtask duration' }),
                    sum: Type.Number({ minimum: 0, description: 'Sum of longtask durations' }),
                  },
                  { description: 'Longtask holds longtask duration/count metrics.' },
                ),
                Type.Null(),
              ]),
            ),
            tbt: Type.Optional(
              Type.Union([
                Type.Number({
                  minimum: 0,
                  description:
                    'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
          },
        ),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      maxLength: 1024,
      description: 'ID holds the hex encoded 64 random bits ID of the event.',
    }),
    k: Type.Optional(
      Type.Union([
        Type.Record(
          Type.String(),
          Type.Union([
            Type.Record(Type.String(), Type.Union([Type.Number(), Type.Null()])),
            Type.Null(),
          ]),
          {
            description:
              'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
          },
        ),
        Type.Null(),
      ]),
    ),
    me: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            sa: Type.Object(
              {
                ysc: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        v: Type.Number({
                          description: 'Value holds the value of a single metric sample.',
                        }),
                      },
                      {
                        description:
                          "SpanSelfTimeCount holds the count of the related spans' self_time.",
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                yss: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        v: Type.Number({
                          description: 'Value holds the value of a single metric sample.',
                        }),
                      },
                      {
                        description:
                          "SpanSelfTimeSum holds the sum of the related spans' self_time.",
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Samples hold application metrics collected from the agent.' },
            ),
            y: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    su: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description:
                            'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    t: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 1024,
                          description:
                            "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Span holds selected information about the correlated transaction.',
                  },
                ),
                Type.Null(),
              ]),
            ),
          }),
          {
            minItems: 0,
            description: 'Metricsets is a collection metrics related to this transaction.',
          },
        ),
        Type.Null(),
      ]),
    ),
    n: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1024,
          description:
            "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
        }),
        Type.Null(),
      ]),
    ),
    o: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('success'), Type.Literal('failure'), Type.Literal('unknown')], {
          description:
            "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
        }),
        Type.Null(),
      ]),
    ),
    pid: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1024,
          description:
            'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
        }),
        Type.Null(),
      ]),
    ),
    rt: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1024,
          description:
            "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
        }),
        Type.Null(),
      ]),
    ),
    ses: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.String({
              description: 'ID holds a session ID for grouping a set of related transactions.',
            }),
            seq: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description:
                    'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Session holds optional transaction session information for RUM.' },
        ),
        Type.Null(),
      ]),
    ),
    sm: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
        }),
        Type.Null(),
      ]),
    ),
    sr: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
        }),
        Type.Null(),
      ]),
    ),
    t: Type.String({
      maxLength: 1024,
      description:
        "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
    }),
    tid: Type.String({
      maxLength: 1024,
      description: 'TraceID holds the hex encoded 128 random bits ID of the correlated trace.',
    }),
    y: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            ac: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
                }),
                Type.Null(),
              ]),
            ),
            c: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    dt: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            ad: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
                                }),
                                Type.Null(),
                              ]),
                            ),
                            po: Type.Optional(
                              Type.Union([
                                Type.Integer({
                                  description: 'Port is the destination network port (e.g. 443)',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            se: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    n: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          maxLength: 1024,
                                          description:
                                            "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    rc: Type.String({
                                      maxLength: 1024,
                                      description:
                                        "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                                    }),
                                    t: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          maxLength: 1024,
                                          description:
                                            'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                  },
                                  { description: 'Service describes the destination service' },
                                ),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Destination contains contextual data about the destination of spans',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    g: Type.Optional(
                      Type.Union([
                        Type.Record(
                          Type.String(),
                          Type.Union([Type.String({ maxLength: 1024 }), Type.Null()]),
                          {
                            description:
                              'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    h: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            mt: Type.Optional(
                              Type.Union([
                                Type.String({
                                  maxLength: 1024,
                                  description:
                                    'Method holds information about the method of the HTTP request.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            r: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    dbs: Type.Optional(
                                      Type.Union([
                                        Type.Integer({
                                          description:
                                            'DecodedBodySize holds the size of the decoded payload.',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    ebs: Type.Optional(
                                      Type.Union([
                                        Type.Integer({
                                          description:
                                            'EncodedBodySize holds the size of the encoded payload.',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    ts: Type.Optional(
                                      Type.Union([
                                        Type.Integer({
                                          description:
                                            'TransferSize holds the total size of the payload.',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                  },
                                  {
                                    description:
                                      'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            sc: Type.Optional(
                              Type.Union([
                                Type.Integer({
                                  description:
                                    'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            url: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    'URL is the raw url of the correlating HTTP request.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'HTTP contains contextual information when the span concerns an HTTP request.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    se: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            a: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    n: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          maxLength: 1024,
                                          description:
                                            'Name of the APM agent capturing information.',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    ve: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          maxLength: 1024,
                                          description:
                                            'Version of the APM agent capturing information.',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                  },
                                  {
                                    description:
                                      'Agent holds information about the APM agent capturing the event.',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            n: Type.Optional(
                              Type.Union([
                                Type.String({
                                  pattern: '^[a-zA-Z0-9 _-]+$',
                                  maxLength: 1024,
                                  description: 'Name of the monitored service.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: 'Context holds arbitrary contextual information for the event.' },
                ),
                Type.Null(),
              ]),
            ),
            d: Type.Number({ minimum: 0, description: 'Duration of the span in milliseconds' }),
            id: Type.String({
              maxLength: 1024,
              description: 'ID holds the hex encoded 64 random bits ID of the event.',
            }),
            n: Type.String({
              maxLength: 1024,
              description:
                'Name is the generic designation of a span in the scope of a transaction.',
            }),
            o: Type.Optional(
              Type.Union([
                Type.Union(
                  [Type.Literal('success'), Type.Literal('failure'), Type.Literal('unknown')],
                  {
                    description:
                      'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            pi: Type.Optional(
              Type.Union([
                Type.Integer({
                  description:
                    'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
                }),
                Type.Null(),
              ]),
            ),
            s: Type.Number({
              description:
                "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
            }),
            sr: Type.Optional(
              Type.Union([
                Type.Number({
                  description:
                    'SampleRate applied to the monitored service at the time where this span was recorded.',
                }),
                Type.Null(),
              ]),
            ),
            st: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object({
                    ap: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: "AbsPath is the absolute path of the frame's file.",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    cli: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: "ContextLine is the line from the frame's file.",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    cn: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Classname of the frame.' }),
                        Type.Null(),
                      ]),
                    ),
                    co: Type.Optional(
                      Type.Union([
                        Type.Integer({ description: 'ColumnNumber of the frame.' }),
                        Type.Null(),
                      ]),
                    ),
                    f: Type.String({
                      description: "Filename is the relative name of the frame's file.",
                    }),
                    fn: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Function represented by the frame.' }),
                        Type.Null(),
                      ]),
                    ),
                    li: Type.Optional(
                      Type.Union([
                        Type.Integer({ description: 'LineNumber of the frame.' }),
                        Type.Null(),
                      ]),
                    ),
                    mo: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Module to which the frame belongs to.' }),
                        Type.Null(),
                      ]),
                    ),
                    poc: Type.Optional(
                      Type.Union([
                        Type.Array(Type.String(), {
                          minItems: 0,
                          description:
                            "PostContext is a slice of code lines immediately before the line from the frame's file.",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    prc: Type.Optional(
                      Type.Union([
                        Type.Array(Type.String(), {
                          minItems: 0,
                          description:
                            "PreContext is a slice of code lines immediately after the line from the frame's file.",
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                  { minItems: 0, description: 'Stacktrace connected to this span event.' },
                ),
                Type.Null(),
              ]),
            ),
            su: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 1024,
                  description:
                    'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
                }),
                Type.Null(),
              ]),
            ),
            sy: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Sync indicates whether the span was executed synchronously or asynchronously.',
                }),
                Type.Null(),
              ]),
            ),
            t: Type.String({
              maxLength: 1024,
              description:
                "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
            }),
          }),
          {
            minItems: 0,
            description: 'Spans is a collection of spans related to this transaction.',
          },
        ),
        Type.Null(),
      ]),
    ),
    yc: Type.Object(
      {
        dd: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
            }),
            Type.Null(),
          ]),
        ),
        sd: Type.Integer({
          description: 'Started is the number of correlated spans that are recorded.',
        }),
      },
      { description: 'SpanCount counts correlated spans.' },
    ),
  },
  { ref: 'transaction-2' },
)

export type Transaction2 = Static<typeof Transaction2Schema>

export const TransactionEventv3Schema = Type.Object(
  { transaction: Transaction2Schema },
  { ref: 'TransactionEventv3' },
)

export type TransactionEventv3 = Static<typeof TransactionEventv3Schema>

export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'e.g. Authorization: ApiKey base64AccessApiKey',
}
export const SecretTokenSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Secret token',
}

export const _200ServerInfoResponse = {
  description: 'A successful response indicates that the server is up.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              build_date: Type.Optional(Type.String()),
              build_sha: Type.Optional(Type.String()),
              publish_ready: Type.Optional(Type.Boolean()),
              version: Type.Optional(Type.String()),
            },
            {
              description:
                'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
            },
          ),
        ),
      ),
      examples: {
        getServerHealthAuthResponse: {
          summary: 'Example APM Server information request with a secret token',
          value: {
            build_date: '2021-12-18T19:59:06Z',
            build_sha: '24fe620eeff5a19e2133c940c7e5ce1ceddb1445',
            publish_ready: true,
            version: '8.12.2',
          },
        },
      },
    },
  },
}

export const MetadataEventIntakeRequestExampleExample = {
  summary: 'A request body example for the metadata event type.',
  value: {
    metadata: {
      process: {
        pid: 1234,
        title: '/usr/lib/jvm/java-10-openjdk-amd64/bin/java',
        ppid: 1,
        argv: ['-v'],
      },
      system: {
        architecture: 'amd64',
        detected_hostname: '8ec7ceb99074',
        configured_hostname: 'host1',
        platform: 'Linux',
        container: { id: '8ec7ceb990749e79b37f6dc6cd3628633618d6ce412553a552a0fa6b69419ad4' },
        kubernetes: {
          namespace: 'default',
          pod: {
            uid: 'b17f231da0ad128dc6c6c0b2e82f6f303d3893e3',
            name: 'instrumented-java-service',
          },
          node: { name: 'node-name' },
        },
      },
      service: {
        name: '1234_service-12a3',
        version: '4.3.0',
        node: {
          configured_name: '8ec7ceb990749e79b37f6dc6cd3628633618d6ce412553a552a0fa6b69419ad4',
        },
        environment: 'production',
        language: { name: 'Java', version: '10.0.2' },
        agent: {
          version: '1.10.0',
          name: 'java',
          ephemeral_id: 'e71be9ac-93b0-44b9-a997-5638f6ccfc36',
        },
        framework: { name: 'spring', version: '5.0.0' },
        runtime: { name: 'Java', version: '10.0.2' },
      },
      labels: { group: 'experimental', ab_testing: true, segment: 5 },
    },
  },
}
export const MetricSetEventIntakeRequestExampleExample = {
  summary: 'A request body example for the metricset event type.',
  value: {
    metricset: {
      samples: {
        'transaction.breakdown.count': { value: 12 },
        'transaction.duration.sum.us': { value: 12 },
        'transaction.duration.count': { value: 2 },
        'transaction.self_time.sum.us': { value: 10 },
        'transaction.self_time.count': { value: 2 },
        'span.self_time.count': { value: 1 },
        'span.self_time.sum.us': { value: 633.288 },
        byte_counter: { value: 1 },
        short_counter: { value: 227 },
        integer_gauge: { value: 42767 },
        long_gauge: { value: 3147483648 },
        float_gauge: { value: 9.16 },
        double_gauge: { value: 3.141592653589793 },
        'dotted.float.gauge': { value: 6.12 },
        'negative.d.o.t.t.e.d': { value: -1022 },
      },
      tags: { code: 200, success: true },
      transaction: { type: 'request', name: 'GET/' },
      span: { type: 'db', subtype: 'mysql' },
      timestamp: 1571657444929001,
    },
  },
}
