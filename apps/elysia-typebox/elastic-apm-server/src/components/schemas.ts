import { t } from 'elysia'

export const ErrorSchema = t.Intersect([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()], {
  description:
    'errorEvent represents an error or a logged error message, captured by an APM agent in a monitored service.',
})

export const ErrorEventSchema = t.Object(
  { error: ErrorSchema },
  {
    description:
      'Errors are events that occur in a monitored service and correspond to an error or a logged message captured by an agent.\n',
  },
)

export const MetadataSchema = t.Object({
  cloud: t.Optional(
    t.Union([
      t.Object(
        {
          account: t.Optional(
            t.Union([
              t.Object(
                {
                  id: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'ID of the cloud account.' }),
                      t.Null(),
                    ]),
                  ),
                  name: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'Name of the cloud account.' }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Account where the monitored service is running.' },
              ),
              t.Null(),
            ]),
          ),
          availability_zone: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  'AvailabilityZone where the monitored service is running, e.g. us-east-1a',
              }),
              t.Null(),
            ]),
          ),
          instance: t.Optional(
            t.Union([
              t.Object(
                {
                  id: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'ID of the cloud instance.' }),
                      t.Null(),
                    ]),
                  ),
                  name: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'Name of the cloud instance.' }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Instance on which the monitored service is running.' },
              ),
              t.Null(),
            ]),
          ),
          machine: t.Optional(
            t.Union([
              t.Object(
                {
                  type: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'ID of the cloud machine.' }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Machine on which the monitored service is running.' },
              ),
              t.Null(),
            ]),
          ),
          project: t.Optional(
            t.Union([
              t.Object(
                {
                  id: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'ID of the cloud project.' }),
                      t.Null(),
                    ]),
                  ),
                  name: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'Name of the cloud project.' }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Project in which the monitored service is running.' },
              ),
              t.Null(),
            ]),
          ),
          provider: t.String({
            maxLength: 1024,
            description: 'Provider that is used, e.g. aws, azure, gcp, digitalocean.',
          }),
          region: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description: 'Region where the monitored service is running, e.g. us-east-1',
              }),
              t.Null(),
            ]),
          ),
          service: t.Optional(
            t.Union([
              t.Object(
                {
                  name: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description:
                          'Name of the cloud service, intended to distinguish services running on different platforms within a provider, eg AWS EC2 vs Lambda, GCP GCE vs App Engine, Azure VM vs App Server.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Service that is monitored on cloud' },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'Cloud metadata about where the monitored service is running.' },
      ),
      t.Null(),
    ]),
  ),
  labels: t.Optional(
    t.Union([
      t.Record(
        t.String(),
        t.Union([t.Union([t.String({ maxLength: 1024 }), t.Boolean(), t.Number()]), t.Null()]),
        {
          description:
            'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
        },
      ),
      t.Null(),
    ]),
  ),
  network: t.Optional(
    t.Union([
      t.Object(
        {
          connection: t.Optional(
            t.Union([
              t.Object({ type: t.Optional(t.Union([t.String({ maxLength: 1024 }), t.Null()])) }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'Network holds information about the network over which the monitored service is communicating.',
        },
      ),
      t.Null(),
    ]),
  ),
  process: t.Optional(
    t.Union([
      t.Object(
        {
          argv: t.Optional(
            t.Union([
              t.Array(t.String(), {
                minItems: 0,
                description: 'Argv holds the command line arguments used to start this process.',
              }),
              t.Null(),
            ]),
          ),
          pid: t.Integer({
            maximum: 9007199254740991,
            description: 'PID holds the process ID of the service.',
          }),
          ppid: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description: 'Ppid holds the parent process ID of the service.',
              }),
              t.Null(),
            ]),
          ),
          title: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description: 'Title is the process title. It can be the same as process name.',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Process metadata about the monitored service.' },
      ),
      t.Null(),
    ]),
  ),
  service: t.Object(
    {
      agent: t.Object(
        {
          activation_method: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description: 'ActivationMethod of the APM agent capturing information.',
              }),
              t.Null(),
            ]),
          ),
          ephemeral_id: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  'EphemeralID is a free format ID used for metrics correlation by agents',
              }),
              t.Null(),
            ]),
          ),
          name: t.String({
            minLength: 1,
            maxLength: 1024,
            description: 'Name of the APM agent capturing information.',
          }),
          version: t.String({
            maxLength: 1024,
            description: 'Version of the APM agent capturing information.',
          }),
        },
        { description: 'Agent holds information about the APM agent capturing the event.' },
      ),
      environment: t.Optional(
        t.Union([
          t.String({
            maxLength: 1024,
            description:
              'Environment in which the monitored service is running, e.g. `production` or `staging`.',
          }),
          t.Null(),
        ]),
      ),
      framework: t.Optional(
        t.Union([
          t.Object(
            {
              name: t.Optional(
                t.Union([
                  t.String({ maxLength: 1024, description: 'Name of the used framework' }),
                  t.Null(),
                ]),
              ),
              version: t.Optional(
                t.Union([
                  t.String({ maxLength: 1024, description: 'Version of the used framework' }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Framework holds information about the framework used in the monitored service.',
            },
          ),
          t.Null(),
        ]),
      ),
      id: t.Optional(
        t.Union([
          t.String({ description: 'ID holds a unique identifier for the running service.' }),
          t.Null(),
        ]),
      ),
      language: t.Optional(
        t.Union([
          t.Object(
            {
              name: t.String({
                maxLength: 1024,
                description: 'Name of the used programming language',
              }),
              version: t.Optional(
                t.Union([
                  t.String({
                    maxLength: 1024,
                    description: 'Version of the used programming language',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Language holds information about the programming language of the monitored service.',
            },
          ),
          t.Null(),
        ]),
      ),
      name: t.String({
        pattern: '^[a-zA-Z0-9 _-]+$',
        minLength: 1,
        maxLength: 1024,
        description: 'Name of the monitored service.',
      }),
      node: t.Optional(
        t.Union([
          t.Object(
            {
              configured_name: t.Optional(
                t.Union([
                  t.String({ maxLength: 1024, description: 'Name of the service node' }),
                  t.Null(),
                ]),
              ),
            },
            { description: 'Node must be a unique meaningful name of the service node.' },
          ),
          t.Null(),
        ]),
      ),
      runtime: t.Optional(
        t.Union([
          t.Object(
            {
              name: t.String({ maxLength: 1024, description: 'Name of the language runtime' }),
              version: t.String({ maxLength: 1024, description: 'Name of the language runtime' }),
            },
            {
              description:
                'Runtime holds information about the language runtime running the monitored service',
            },
          ),
          t.Null(),
        ]),
      ),
      version: t.Optional(
        t.Union([
          t.String({ maxLength: 1024, description: 'Version of the monitored service.' }),
          t.Null(),
        ]),
      ),
    },
    { description: 'Service metadata about the monitored service.' },
  ),
  system: t.Optional(
    t.Union([
      t.Object(
        {
          architecture: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description: 'Architecture of the system the monitored service is running on.',
              }),
              t.Null(),
            ]),
          ),
          configured_hostname: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  "ConfiguredHostname is the configured name of the host the monitored service is running on. It should only be sent when configured by the user. If given, it is used as the event's hostname.",
              }),
              t.Null(),
            ]),
          ),
          container: t.Optional(
            t.Union([
              t.Object(
                {
                  id: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description: 'ID of the container the monitored service is running in.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: "Container holds the system's container ID if available." },
              ),
              t.Null(),
            ]),
          ),
          detected_hostname: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  "DetectedHostname is the hostname detected by the APM agent. It usually contains what the hostname command returns on the host machine. It will be used as the event's hostname if ConfiguredHostname is not present.",
              }),
              t.Null(),
            ]),
          ),
          host_id: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  'The OpenTelemetry semantic conventions compliant "host.id" attribute, if available.',
              }),
              t.Null(),
            ]),
          ),
          hostname: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  'Deprecated: Use ConfiguredHostname and DetectedHostname instead. DeprecatedHostname is the host name of the system the service is running on. It does not distinguish between configured and detected hostname and therefore is deprecated and only used if no other hostname information is available.',
              }),
              t.Null(),
            ]),
          ),
          kubernetes: t.Optional(
            t.Union([
              t.Object(
                {
                  namespace: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description:
                          'Namespace of the Kubernetes resource the monitored service is run on.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  node: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          name: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the Kubernetes Node',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        { description: 'Node related information' },
                      ),
                      t.Null(),
                    ]),
                  ),
                  pod: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          name: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the Kubernetes Pod',
                              }),
                              t.Null(),
                            ]),
                          ),
                          uid: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  'UID is the system-generated string uniquely identifying the Pod.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        { description: 'Pod related information' },
                      ),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Kubernetes system information if the monitored service runs on Kubernetes.',
                },
              ),
              t.Null(),
            ]),
          ),
          platform: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  'Platform name of the system platform the monitored service is running on.',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'System metadata' },
      ),
      t.Null(),
    ]),
  ),
  user: t.Optional(
    t.Union([
      t.Object(
        {
          domain: t.Optional(
            t.Union([
              t.String({ maxLength: 1024, description: 'Domain of the logged in user' }),
              t.Null(),
            ]),
          ),
          email: t.Optional(
            t.Union([t.String({ maxLength: 1024, description: 'Email of the user.' }), t.Null()]),
          ),
          id: t.Optional(
            t.Union([
              t.Union([
                t.String({
                  maxLength: 1024,
                  description:
                    'ID identifies the logged in user, e.g. can be the primary key of the user',
                }),
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'ID identifies the logged in user, e.g. can be the primary key of the user',
                }),
              ]),
              t.Null(),
            ]),
          ),
          username: t.Optional(
            t.Union([t.String({ maxLength: 1024, description: 'Name of the user.' }), t.Null()]),
          ),
        },
        { description: 'User metadata, which can be overwritten on a per event basis.' },
      ),
      t.Null(),
    ]),
  ),
})

export const MetadataEventSchema = t.Object(
  { metadata: MetadataSchema },
  {
    description:
      'Every new connection to the APM Server starts with a metadata stanza. This provides general metadata concerning the other objects in the stream. Rather than send this metadata information from the agent multiple times, the APM Server hangs on to this information and applies it to other objects in the stream as necessary. TIP: Metadata is stored under context when viewing documents in Elasticsearch. APM agents automatically read Kubernetes data and send it to the APM Server. In most instances, agents are able to read this data from inside the container. If this is not the case, or if you wish to override this data, you can set environment variables for the agents to read. These environment variable are set via the Kubernetes Downward API. \n',
  },
)

export const MetricsetSchema = t.Object({
  faas: t.Optional(
    t.Union([
      t.Object(
        {
          coldstart: t.Optional(
            t.Union([
              t.Boolean({
                description: 'Indicates whether a function invocation was a cold start or not.',
              }),
              t.Null(),
            ]),
          ),
          execution: t.Optional(
            t.Union([
              t.String({ description: 'The request id of the function invocation.' }),
              t.Null(),
            ]),
          ),
          id: t.Optional(
            t.Union([
              t.String({ description: 'A unique identifier of the invoked serverless function.' }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([t.String({ description: 'The lambda function name.' }), t.Null()]),
          ),
          trigger: t.Optional(
            t.Union([
              t.Object(
                {
                  request_id: t.Optional(
                    t.Union([
                      t.String({ description: 'The id of the origin trigger request.' }),
                      t.Null(),
                    ]),
                  ),
                  type: t.Optional(
                    t.Union([t.String({ description: 'The trigger type.' }), t.Null()]),
                  ),
                },
                { description: 'Trigger attributes.' },
              ),
              t.Null(),
            ]),
          ),
          version: t.Optional(
            t.Union([t.String({ description: 'The lambda function version.' }), t.Null()]),
          ),
        },
        { description: 'FAAS holds fields related to Function as a Service events.' },
      ),
      t.Null(),
    ]),
  ),
  samples: t.Object(
    {},
    {
      additionalProperties: false,
      description: 'Samples hold application metrics collected from the agent.',
    },
  ),
  service: t.Optional(
    t.Union([
      t.Object(
        {
          name: t.Optional(
            t.Union([
              t.String({ maxLength: 1024, description: 'Name of the correlated service.' }),
              t.Null(),
            ]),
          ),
          version: t.Optional(
            t.Union([
              t.String({ maxLength: 1024, description: 'Version of the correlated service.' }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Service holds selected information about the correlated service.' },
      ),
      t.Null(),
    ]),
  ),
  span: t.Optional(
    t.Union([
      t.Object(
        {
          subtype: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Span holds selected information about the correlated transaction.' },
      ),
      t.Null(),
    ]),
  ),
  tags: t.Optional(
    t.Union([
      t.Record(
        t.String(),
        t.Union([t.Union([t.String({ maxLength: 1024 }), t.Boolean(), t.Number()]), t.Null()]),
        {
          description:
            'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
        },
      ),
      t.Null(),
    ]),
  ),
  timestamp: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
      }),
      t.Null(),
    ]),
  ),
  transaction: t.Optional(
    t.Union([
      t.Object(
        {
          name: t.Optional(
            t.Union([
              t.String({ maxLength: 1024, description: 'Name of the correlated transaction.' }),
              t.Null(),
            ]),
          ),
          type: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  "Type expresses the correlated transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Transaction holds selected information about the correlated transaction.' },
      ),
      t.Null(),
    ]),
  ),
})

export const MetricSetEventSchema = t.Object(
  { metricset: MetricsetSchema },
  {
    description:
      'Metric sets are events that contain application metric data captured by an APM agent. \n',
  },
)

export const SpanSchema = t.Union([
  t.Object({ start: t.Number() }),
  t.Object({ timestamp: t.Integer({ maximum: 9007199254740991 }) }),
])

export const SpanEventSchema = t.Object(
  { span: SpanSchema },
  { description: 'Spans are events captured by an agent occurring in a monitored service.\n' },
)

export const TransactionSchema = t.Object({
  context: t.Optional(
    t.Union([
      t.Object(
        {
          cloud: t.Optional(
            t.Union([
              t.Object(
                {
                  origin: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          account: t.Optional(
                            t.Union([
                              t.Object(
                                {
                                  id: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                                },
                              ),
                              t.Null(),
                            ]),
                          ),
                          provider: t.Optional(
                            t.Union([
                              t.String({ description: 'Name of the cloud provider.' }),
                              t.Null(),
                            ]),
                          ),
                          region: t.Optional(
                            t.Union([
                              t.String({
                                description:
                                  'Region in which this host, resource, or service is located.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          service: t.Optional(
                            t.Union([
                              t.Object(
                                {
                                  name: t.Optional(
                                    t.Union([
                                      t.String({
                                        description:
                                          'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                                },
                              ),
                              t.Null(),
                            ]),
                          ),
                        },
                        { description: 'Origin contains the self-nested field groups for cloud.' },
                      ),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Cloud holds fields related to the cloud or infrastructure the events are coming from.',
                },
              ),
              t.Null(),
            ]),
          ),
          custom: t.Optional(
            t.Union([
              t.Object(
                {},
                {
                  description:
                    'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
                },
              ),
              t.Null(),
            ]),
          ),
          message: t.Optional(
            t.Union([
              t.Object(
                {
                  age: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          ms: t.Optional(
                            t.Union([
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'Age of the message in milliseconds.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            "Age of the message. If the monitored messaging framework provides a timestamp for the message, agents may use it. Otherwise, the sending agent can add a timestamp in milliseconds since the Unix epoch to the message's metadata to be retrieved by the receiving agent. If a timestamp is not available, agents should omit this field.",
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  body: t.Optional(
                    t.Union([
                      t.String({
                        description:
                          'Body of the received message, similar to an HTTP request body',
                      }),
                      t.Null(),
                    ]),
                  ),
                  headers: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          additionalProperties: false,
                          description:
                            'Headers received with the message, similar to HTTP request headers.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  queue: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          name: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  'Name holds the name of the message queue where the message is received.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Queue holds information about the message queue where the message is received.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  routing_key: t.Optional(
                    t.Union([
                      t.String({
                        description:
                          'RoutingKey holds the optional routing key of the received message as set on the queuing system, such as in RabbitMQ.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Message holds details related to message receiving and publishing if the captured event integrates with a messaging system',
                },
              ),
              t.Null(),
            ]),
          ),
          page: t.Optional(
            t.Union([
              t.Object(
                {
                  referer: t.Optional(
                    t.Union([
                      t.String({
                        description:
                          "Referer holds the URL of the page that 'linked' to the current page.",
                      }),
                      t.Null(),
                    ]),
                  ),
                  url: t.Optional(
                    t.Union([t.String({ description: 'URL of the current page' }), t.Null()]),
                  ),
                },
                {
                  description:
                    'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
                },
              ),
              t.Null(),
            ]),
          ),
          request: t.Optional(
            t.Union([
              t.Object(
                {
                  body: t.Optional(
                    t.Union([
                      t.Union([
                        t.String({
                          description:
                            'Body only contais the request bod, not the query string information. It can either be a dictionary (for standard HTTP requests) or a raw request body.',
                        }),
                        t.Object(
                          {},
                          {
                            description:
                              'Body only contais the request bod, not the query string information. It can either be a dictionary (for standard HTTP requests) or a raw request body.',
                          },
                        ),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  cookies: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          description: 'Cookies used by the request, parsed as key-value objects.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  env: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          description:
                            'Env holds environment variable information passed to the monitored service.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  headers: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          additionalProperties: false,
                          description:
                            'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  http_version: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description: 'HTTPVersion holds information about the used HTTP version.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  method: t.String({
                    maxLength: 1024,
                    description: 'Method holds information about the method of the HTTP request.',
                  }),
                  socket: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          encrypted: t.Optional(
                            t.Union([
                              t.Boolean({
                                description:
                                  'Encrypted indicates whether a request was sent as TLS/HTTPS request. DEPRECATED: this field will be removed in a future release.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          remote_address: t.Optional(
                            t.Union([
                              t.String({
                                description:
                                  "RemoteAddress holds the network address sending the request. It should be obtained through standard APIs and not be parsed from any headers like 'Forwarded'.",
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Socket holds information related to the recorded request, such as whether or not data were encrypted and the remote address.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  url: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          full: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  'Full, possibly agent-assembled URL of the request, e.g. https://example.com:443/search?q=elasticsearch#top.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          hash: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: "Hash of the request URL, e.g. 'top'",
                              }),
                              t.Null(),
                            ]),
                          ),
                          hostname: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  "Hostname information of the request, e.g. 'example.com'.\"",
                              }),
                              t.Null(),
                            ]),
                          ),
                          pathname: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: "Path of the request, e.g. '/search'",
                              }),
                              t.Null(),
                            ]),
                          ),
                          port: t.Optional(
                            t.Union([
                              t.Union([
                                t.String({
                                  maxLength: 1024,
                                  description:
                                    "Port of the request, e.g. '443'. Can be sent as string or int.",
                                }),
                                t.Integer({
                                  maximum: 9007199254740991,
                                  description:
                                    "Port of the request, e.g. '443'. Can be sent as string or int.",
                                }),
                              ]),
                              t.Null(),
                            ]),
                          ),
                          protocol: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  "Protocol information for the recorded request, e.g. 'https:'.",
                              }),
                              t.Null(),
                            ]),
                          ),
                          raw: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  'Raw unparsed URL of the HTTP request line, e.g https://example.com:443/search?q=elasticsearch. This URL may be absolute or relative. For more details, see https://www.w3.org/Protocols/rfc2616/rfc2616-sec5.html#sec5.1.2.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          search: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  'Search contains the query string information of the request. It is expected to have values delimited by ampersands.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'URL holds information sucha as the raw URL, scheme, host and path.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
                },
              ),
              t.Null(),
            ]),
          ),
          response: t.Optional(
            t.Union([
              t.Object(
                {
                  decoded_body_size: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'DecodedBodySize holds the size of the decoded payload.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  encoded_body_size: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'EncodedBodySize holds the size of the encoded payload.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  finished: t.Optional(
                    t.Union([
                      t.Boolean({
                        description: 'Finished indicates whether the response was finished or not.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  headers: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          additionalProperties: false,
                          description: 'Headers holds the http headers sent in the http response.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  headers_sent: t.Optional(
                    t.Union([
                      t.Boolean({
                        description: 'HeadersSent indicates whether http headers were sent.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  status_code: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'StatusCode sent in the http response.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  transfer_size: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'TransferSize holds the total size of the payload.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                },
              ),
              t.Null(),
            ]),
          ),
          service: t.Optional(
            t.Union([
              t.Object(
                {
                  agent: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          ephemeral_id: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  'EphemeralID is a free format ID used for metrics correlation by agents',
                              }),
                              t.Null(),
                            ]),
                          ),
                          name: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the APM agent capturing information.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          version: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Version of the APM agent capturing information.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Agent holds information about the APM agent capturing the event.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  environment: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description:
                          'Environment in which the monitored service is running, e.g. `production` or `staging`.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  framework: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          name: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the used framework',
                              }),
                              t.Null(),
                            ]),
                          ),
                          version: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Version of the used framework',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Framework holds information about the framework used in the monitored service.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  id: t.Optional(
                    t.Union([
                      t.String({ description: 'ID holds a unique identifier for the service.' }),
                      t.Null(),
                    ]),
                  ),
                  language: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          name: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the used programming language',
                              }),
                              t.Null(),
                            ]),
                          ),
                          version: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Version of the used programming language',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Language holds information about the programming language of the monitored service.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  name: t.Optional(
                    t.Union([
                      t.String({
                        pattern: '^[a-zA-Z0-9 _-]+$',
                        maxLength: 1024,
                        description: 'Name of the monitored service.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  node: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          configured_name: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the service node',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description: 'Node must be a unique meaningful name of the service node.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  origin: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          id: t.Optional(
                            t.Union([
                              t.String({
                                description: 'Immutable id of the service emitting this event.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          name: t.Optional(
                            t.Union([
                              t.String({
                                description: 'Immutable name of the service emitting this event.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          version: t.Optional(
                            t.Union([
                              t.String({
                                description:
                                  'The version of the service the data was collected from.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description: 'Origin contains the self-nested field groups for service.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  runtime: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          name: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the language runtime',
                              }),
                              t.Null(),
                            ]),
                          ),
                          version: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Version of the language runtime',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Runtime holds information about the language runtime running the monitored service',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  target: t.Optional(
                    t.Union([
                      t.Union([t.Object({ type: t.String() }), t.Object({ name: t.String() })], {
                        description:
                          'Target holds information about the outgoing service in case of an outgoing event',
                      }),
                      t.Null(),
                    ]),
                  ),
                  version: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description: 'Version of the monitored service.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                },
              ),
              t.Null(),
            ]),
          ),
          tags: t.Optional(
            t.Union([
              t.Record(
                t.String(),
                t.Union([
                  t.Union([t.String({ maxLength: 1024 }), t.Boolean(), t.Number()]),
                  t.Null(),
                ]),
                {
                  description:
                    'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                },
              ),
              t.Null(),
            ]),
          ),
          user: t.Optional(
            t.Union([
              t.Object(
                {
                  domain: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'Domain of the logged in user' }),
                      t.Null(),
                    ]),
                  ),
                  email: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'Email of the user.' }),
                      t.Null(),
                    ]),
                  ),
                  id: t.Optional(
                    t.Union([
                      t.Union([
                        t.String({
                          maxLength: 1024,
                          description:
                            'ID identifies the logged in user, e.g. can be the primary key of the user',
                        }),
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'ID identifies the logged in user, e.g. can be the primary key of the user',
                        }),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  username: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'Name of the user.' }),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
                },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'Context holds arbitrary contextual information for the event.' },
      ),
      t.Null(),
    ]),
  ),
  dropped_spans_stats: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          destination_service_resource: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  "DestinationServiceResource identifies the destination service resource being operated on. e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name'.",
              }),
              t.Null(),
            ]),
          ),
          duration: t.Optional(
            t.Union([
              t.Object(
                {
                  count: t.Optional(
                    t.Union([
                      t.Integer({
                        minimum: 1,
                        maximum: 9007199254740991,
                        description: 'Count holds the number of times the dropped span happened.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  sum: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          us: t.Optional(
                            t.Union([
                              t.Integer({
                                minimum: 0,
                                maximum: 9007199254740991,
                                description: 'Us represents the summation of the span duration.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        { description: "Sum holds dimensions about the dropped span's duration." },
                      ),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Duration holds duration aggregations about the dropped span.' },
              ),
              t.Null(),
            ]),
          ),
          outcome: t.Optional(
            t.Union([
              t.Union(
                [t.Literal('success'), t.Literal('failure'), t.Literal('unknown'), t.Null()],
                {
                  description:
                    'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
                },
              ),
              t.Null(),
            ]),
          ),
          service_target_name: t.Optional(
            t.Union([
              t.String({
                maxLength: 512,
                description:
                  'ServiceTargetName identifies the instance name of the target service being operated on',
              }),
              t.Null(),
            ]),
          ),
          service_target_type: t.Optional(
            t.Union([
              t.String({
                maxLength: 512,
                description:
                  "ServiceTargetType identifies the type of the target service being operated on e.g. 'oracle', 'rabbitmq'",
              }),
              t.Null(),
            ]),
          ),
        }),
        {
          minItems: 0,
          description:
            'DroppedSpanStats holds information about spans that were dropped (for example due to transaction_max_spans or exit_span_min_duration).',
        },
      ),
      t.Null(),
    ]),
  ),
  duration: t.Number({
    minimum: 0,
    description:
      'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
  }),
  experience: t.Optional(
    t.Union([
      t.Object(
        {
          cls: t.Optional(
            t.Union([
              t.Number({
                minimum: 0,
                description:
                  'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
              }),
              t.Null(),
            ]),
          ),
          fid: t.Optional(
            t.Union([
              t.Number({
                minimum: 0,
                description:
                  'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
              }),
              t.Null(),
            ]),
          ),
          longtask: t.Optional(
            t.Union([
              t.Object(
                {
                  count: t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'Count is the total number of of longtasks.',
                  }),
                  max: t.Number({ minimum: 0, description: 'Max longtask duration' }),
                  sum: t.Number({ minimum: 0, description: 'Sum of longtask durations' }),
                },
                { description: 'Longtask holds longtask duration/count metrics.' },
              ),
              t.Null(),
            ]),
          ),
          tbt: t.Optional(
            t.Union([
              t.Number({
                minimum: 0,
                description:
                  'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
        },
      ),
      t.Null(),
    ]),
  ),
  faas: t.Optional(
    t.Union([
      t.Object(
        {
          coldstart: t.Optional(
            t.Union([
              t.Boolean({
                description: 'Indicates whether a function invocation was a cold start or not.',
              }),
              t.Null(),
            ]),
          ),
          execution: t.Optional(
            t.Union([
              t.String({ description: 'The request id of the function invocation.' }),
              t.Null(),
            ]),
          ),
          id: t.Optional(
            t.Union([
              t.String({ description: 'A unique identifier of the invoked serverless function.' }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([t.String({ description: 'The lambda function name.' }), t.Null()]),
          ),
          trigger: t.Optional(
            t.Union([
              t.Object(
                {
                  request_id: t.Optional(
                    t.Union([
                      t.String({ description: 'The id of the origin trigger request.' }),
                      t.Null(),
                    ]),
                  ),
                  type: t.Optional(
                    t.Union([t.String({ description: 'The trigger type.' }), t.Null()]),
                  ),
                },
                { description: 'Trigger attributes.' },
              ),
              t.Null(),
            ]),
          ),
          version: t.Optional(
            t.Union([t.String({ description: 'The lambda function version.' }), t.Null()]),
          ),
        },
        { description: 'FAAS holds fields related to Function as a Service events.' },
      ),
      t.Null(),
    ]),
  ),
  id: t.String({
    maxLength: 1024,
    description: 'ID holds the hex encoded 64 random bits ID of the event.',
  }),
  links: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          span_id: t.String({
            maxLength: 1024,
            description: 'SpanID holds the ID of the linked span.',
          }),
          trace_id: t.String({
            maxLength: 1024,
            description: "TraceID holds the ID of the linked span's trace.",
          }),
        }),
        {
          minItems: 0,
          description: 'Links holds links to other spans, potentially in other traces.',
        },
      ),
      t.Null(),
    ]),
  ),
  marks: t.Optional(
    t.Union([
      t.Record(
        t.String(),
        t.Union([t.Record(t.String(), t.Union([t.Number(), t.Null()])), t.Null()]),
        {
          description:
            'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
        },
      ),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({
        maxLength: 1024,
        description:
          "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
      }),
      t.Null(),
    ]),
  ),
  otel: t.Optional(
    t.Union([
      t.Object(
        {
          attributes: t.Optional(
            t.Union([
              t.Object(
                {},
                { description: 'Attributes hold the unmapped OpenTelemetry attributes.' },
              ),
              t.Null(),
            ]),
          ),
          span_kind: t.Optional(
            t.Union([
              t.String({ description: 'SpanKind holds the incoming OpenTelemetry span kind.' }),
              t.Null(),
            ]),
          ),
        },
        { description: 'OTel contains unmapped OpenTelemetry attributes.' },
      ),
      t.Null(),
    ]),
  ),
  outcome: t.Optional(
    t.Union([
      t.Union([t.Literal('success'), t.Literal('failure'), t.Literal('unknown'), t.Null()], {
        description:
          "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
      }),
      t.Null(),
    ]),
  ),
  parent_id: t.Optional(
    t.Union([
      t.String({
        maxLength: 1024,
        description:
          'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
      }),
      t.Null(),
    ]),
  ),
  result: t.Optional(
    t.Union([
      t.String({
        maxLength: 1024,
        description:
          "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
      }),
      t.Null(),
    ]),
  ),
  sample_rate: t.Optional(
    t.Union([
      t.Number({
        description:
          'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
      }),
      t.Null(),
    ]),
  ),
  sampled: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
      }),
      t.Null(),
    ]),
  ),
  session: t.Optional(
    t.Union([
      t.Object(
        {
          id: t.String({
            maxLength: 1024,
            description: 'ID holds a session ID for grouping a set of related transactions.',
          }),
          sequence: t.Optional(
            t.Union([
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                description:
                  'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Session holds optional transaction session information for RUM.' },
      ),
      t.Null(),
    ]),
  ),
  span_count: t.Object(
    {
      dropped: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
          }),
          t.Null(),
        ]),
      ),
      started: t.Integer({
        maximum: 9007199254740991,
        description: 'Started is the number of correlated spans that are recorded.',
      }),
    },
    { description: 'SpanCount counts correlated spans.' },
  ),
  timestamp: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
      }),
      t.Null(),
    ]),
  ),
  trace_id: t.String({
    maxLength: 1024,
    description: 'TraceID holds the hex encoded 128 random bits ID of the correlated trace.',
  }),
  type: t.String({
    maxLength: 1024,
    description:
      "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
  }),
})

export const TransactionEventSchema = t.Object(
  { transaction: TransactionSchema },
  {
    description:
      'Transactions are events corresponding to an incoming request or similar task occurring in a monitored service.\n',
  },
)

export const Error2Schema = t.Intersect([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()])

export const ErrorEventv3Schema = t.Object({ error: Error2Schema })

export const Metadata2Schema = t.Object({
  l: t.Optional(
    t.Union([
      t.Record(
        t.String(),
        t.Union([t.Union([t.String({ maxLength: 1024 }), t.Boolean(), t.Number()]), t.Null()]),
        {
          description:
            'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
        },
      ),
      t.Null(),
    ]),
  ),
  n: t.Optional(
    t.Union([
      t.Object(
        {
          c: t.Optional(
            t.Union([
              t.Object({ t: t.Optional(t.Union([t.String({ maxLength: 1024 }), t.Null()])) }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'Network holds information about the network over which the monitored service is communicating.',
        },
      ),
      t.Null(),
    ]),
  ),
  se: t.Object(
    {
      a: t.Object(
        {
          n: t.String({
            minLength: 1,
            maxLength: 1024,
            description: 'Name of the APM agent capturing information.',
          }),
          ve: t.String({
            maxLength: 1024,
            description: 'Version of the APM agent capturing information.',
          }),
        },
        { description: 'Agent holds information about the APM agent capturing the event.' },
      ),
      en: t.Optional(
        t.Union([
          t.String({
            maxLength: 1024,
            description:
              'Environment in which the monitored service is running, e.g. `production` or `staging`.',
          }),
          t.Null(),
        ]),
      ),
      fw: t.Optional(
        t.Union([
          t.Object(
            {
              n: t.Optional(
                t.Union([
                  t.String({ maxLength: 1024, description: 'Name of the used framework' }),
                  t.Null(),
                ]),
              ),
              ve: t.Optional(
                t.Union([
                  t.String({ maxLength: 1024, description: 'Version of the used framework' }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Framework holds information about the framework used in the monitored service.',
            },
          ),
          t.Null(),
        ]),
      ),
      la: t.Optional(
        t.Union([
          t.Object(
            {
              n: t.String({
                maxLength: 1024,
                description: 'Name of the used programming language',
              }),
              ve: t.Optional(
                t.Union([
                  t.String({
                    maxLength: 1024,
                    description: 'Version of the used programming language',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Language holds information about the programming language of the monitored service.',
            },
          ),
          t.Null(),
        ]),
      ),
      n: t.String({
        pattern: '^[a-zA-Z0-9 _-]+$',
        minLength: 1,
        maxLength: 1024,
        description: 'Name of the monitored service.',
      }),
      ru: t.Optional(
        t.Union([
          t.Object(
            {
              n: t.String({ maxLength: 1024, description: 'Name of the language runtime' }),
              ve: t.String({ maxLength: 1024, description: 'Name of the language runtime' }),
            },
            {
              description:
                'Runtime holds information about the language runtime running the monitored service',
            },
          ),
          t.Null(),
        ]),
      ),
      ve: t.Optional(
        t.Union([
          t.String({ maxLength: 1024, description: 'Version of the monitored service.' }),
          t.Null(),
        ]),
      ),
    },
    { description: 'Service metadata about the monitored service.' },
  ),
  u: t.Optional(
    t.Union([
      t.Object(
        {
          em: t.Optional(
            t.Union([t.String({ maxLength: 1024, description: 'Email of the user.' }), t.Null()]),
          ),
          id: t.Optional(
            t.Union([
              t.Union([
                t.String({
                  maxLength: 1024,
                  description:
                    'ID identifies the logged in user, e.g. can be the primary key of the user',
                }),
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'ID identifies the logged in user, e.g. can be the primary key of the user',
                }),
              ]),
              t.Null(),
            ]),
          ),
          ud: t.Optional(
            t.Union([t.String({ maxLength: 1024, description: 'Domain of the user' }), t.Null()]),
          ),
          un: t.Optional(
            t.Union([t.String({ maxLength: 1024, description: 'Name of the user.' }), t.Null()]),
          ),
        },
        { description: 'User metadata, which can be overwritten on a per event basis.' },
      ),
      t.Null(),
    ]),
  ),
})

export const MetadataEventv3Schema = t.Object({ metadata: Metadata2Schema })

export const Span2Schema = t.Object({
  ac: t.Optional(
    t.Union([
      t.String({
        maxLength: 1024,
        description:
          'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
      }),
      t.Null(),
    ]),
  ),
  c: t.Optional(
    t.Union([
      t.Object(
        {
          dt: t.Optional(
            t.Union([
              t.Object(
                {
                  ad: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description:
                          "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
                      }),
                      t.Null(),
                    ]),
                  ),
                  po: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Port is the destination network port (e.g. 443)',
                      }),
                      t.Null(),
                    ]),
                  ),
                  se: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          n: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                              }),
                              t.Null(),
                            ]),
                          ),
                          rc: t.String({
                            maxLength: 1024,
                            description:
                              "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                          }),
                          t: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        { description: 'Service describes the destination service' },
                      ),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Destination contains contextual data about the destination of spans',
                },
              ),
              t.Null(),
            ]),
          ),
          g: t.Optional(
            t.Union([
              t.Record(
                t.String(),
                t.Union([
                  t.Union([t.String({ maxLength: 1024 }), t.Boolean(), t.Number()]),
                  t.Null(),
                ]),
                {
                  description:
                    'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                },
              ),
              t.Null(),
            ]),
          ),
          h: t.Optional(
            t.Union([
              t.Object(
                {
                  mt: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description:
                          'Method holds information about the method of the HTTP request.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  r: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          dbs: t.Optional(
                            t.Union([
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  'DecodedBodySize holds the size of the decoded payload.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          ebs: t.Optional(
                            t.Union([
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  'EncodedBodySize holds the size of the encoded payload.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          ts: t.Optional(
                            t.Union([
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'TransferSize holds the total size of the payload.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  sc: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  url: t.Optional(
                    t.Union([
                      t.String({
                        description: 'URL is the raw url of the correlating HTTP request.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'HTTP contains contextual information when the span concerns an HTTP request.',
                },
              ),
              t.Null(),
            ]),
          ),
          se: t.Optional(
            t.Union([
              t.Object(
                {
                  a: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          n: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the APM agent capturing information.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          ve: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Version of the APM agent capturing information.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Agent holds information about the APM agent capturing the event.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  n: t.Optional(
                    t.Union([
                      t.String({
                        pattern: '^[a-zA-Z0-9 _-]+$',
                        maxLength: 1024,
                        description: 'Name of the monitored service.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'Context holds arbitrary contextual information for the event.' },
      ),
      t.Null(),
    ]),
  ),
  d: t.Number({ minimum: 0, description: 'Duration of the span in milliseconds' }),
  id: t.String({
    maxLength: 1024,
    description: 'ID holds the hex encoded 64 random bits ID of the event.',
  }),
  n: t.String({
    maxLength: 1024,
    description: 'Name is the generic designation of a span in the scope of a transaction.',
  }),
  o: t.Optional(
    t.Union([
      t.Union([t.Literal('success'), t.Literal('failure'), t.Literal('unknown'), t.Null()], {
        description:
          'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
      }),
      t.Null(),
    ]),
  ),
  pi: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
      }),
      t.Null(),
    ]),
  ),
  s: t.Number({
    description:
      "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
  }),
  sr: t.Optional(
    t.Union([
      t.Number({
        description:
          'SampleRate applied to the monitored service at the time where this span was recorded.',
      }),
      t.Null(),
    ]),
  ),
  st: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          ap: t.Optional(
            t.Union([
              t.String({ description: "AbsPath is the absolute path of the frame's file." }),
              t.Null(),
            ]),
          ),
          cli: t.Optional(
            t.Union([
              t.String({ description: "ContextLine is the line from the frame's file." }),
              t.Null(),
            ]),
          ),
          cn: t.Optional(t.Union([t.String({ description: 'Classname of the frame.' }), t.Null()])),
          co: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'ColumnNumber of the frame.' }),
              t.Null(),
            ]),
          ),
          f: t.String({ description: "Filename is the relative name of the frame's file." }),
          fn: t.Optional(
            t.Union([t.String({ description: 'Function represented by the frame.' }), t.Null()]),
          ),
          li: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'LineNumber of the frame.' }),
              t.Null(),
            ]),
          ),
          mo: t.Optional(
            t.Union([t.String({ description: 'Module to which the frame belongs to.' }), t.Null()]),
          ),
          poc: t.Optional(
            t.Union([
              t.Array(t.String(), {
                minItems: 0,
                description:
                  "PostContext is a slice of code lines immediately before the line from the frame's file.",
              }),
              t.Null(),
            ]),
          ),
          prc: t.Optional(
            t.Union([
              t.Array(t.String(), {
                minItems: 0,
                description:
                  "PreContext is a slice of code lines immediately after the line from the frame's file.",
              }),
              t.Null(),
            ]),
          ),
        }),
        { minItems: 0, description: 'Stacktrace connected to this span event.' },
      ),
      t.Null(),
    ]),
  ),
  su: t.Optional(
    t.Union([
      t.String({
        maxLength: 1024,
        description:
          'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
      }),
      t.Null(),
    ]),
  ),
  sy: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Sync indicates whether the span was executed synchronously or asynchronously.',
      }),
      t.Null(),
    ]),
  ),
  t: t.String({
    maxLength: 1024,
    description:
      "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
  }),
})

export const SpanEventv3Schema = t.Object({ span: Span2Schema })

export const Transaction2Schema = t.Object({
  c: t.Optional(
    t.Union([
      t.Object(
        {
          cu: t.Optional(
            t.Union([
              t.Object(
                {},
                {
                  description:
                    'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
                },
              ),
              t.Null(),
            ]),
          ),
          g: t.Optional(
            t.Union([
              t.Record(
                t.String(),
                t.Union([
                  t.Union([t.String({ maxLength: 1024 }), t.Boolean(), t.Number()]),
                  t.Null(),
                ]),
                {
                  description:
                    'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                },
              ),
              t.Null(),
            ]),
          ),
          p: t.Optional(
            t.Union([
              t.Object(
                {
                  rf: t.Optional(
                    t.Union([
                      t.String({
                        description:
                          "Referer holds the URL of the page that 'linked' to the current page.",
                      }),
                      t.Null(),
                    ]),
                  ),
                  url: t.Optional(
                    t.Union([t.String({ description: 'URL of the current page' }), t.Null()]),
                  ),
                },
                {
                  description:
                    'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
                },
              ),
              t.Null(),
            ]),
          ),
          q: t.Optional(
            t.Union([
              t.Object(
                {
                  en: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          description:
                            'Env holds environment variable information passed to the monitored service.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  he: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          additionalProperties: false,
                          description:
                            'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  hve: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description: 'HTTPVersion holds information about the used HTTP version.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  mt: t.String({
                    maxLength: 1024,
                    description: 'Method holds information about the method of the HTTP request.',
                  }),
                },
                {
                  description:
                    'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
                },
              ),
              t.Null(),
            ]),
          ),
          r: t.Optional(
            t.Union([
              t.Object(
                {
                  dbs: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'DecodedBodySize holds the size of the decoded payload.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  ebs: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'EncodedBodySize holds the size of the encoded payload.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  he: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          additionalProperties: false,
                          description: 'Headers holds the http headers sent in the http response.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  sc: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'StatusCode sent in the http response.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  ts: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'TransferSize holds the total size of the payload.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                },
              ),
              t.Null(),
            ]),
          ),
          se: t.Optional(
            t.Union([
              t.Object(
                {
                  a: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          n: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the APM agent capturing information.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          ve: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Version of the APM agent capturing information.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Agent holds information about the APM agent capturing the event.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  en: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description:
                          'Environment in which the monitored service is running, e.g. `production` or `staging`.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  fw: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          n: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the used framework',
                              }),
                              t.Null(),
                            ]),
                          ),
                          ve: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Version of the used framework',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Framework holds information about the framework used in the monitored service.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  la: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          n: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the used programming language',
                              }),
                              t.Null(),
                            ]),
                          ),
                          ve: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Version of the used programming language',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Language holds information about the programming language of the monitored service.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  n: t.Optional(
                    t.Union([
                      t.String({
                        pattern: '^[a-zA-Z0-9 _-]+$',
                        maxLength: 1024,
                        description: 'Name of the monitored service.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  ru: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          n: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Name of the language runtime',
                              }),
                              t.Null(),
                            ]),
                          ),
                          ve: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description: 'Version of the language runtime',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Runtime holds information about the language runtime running the monitored service',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  ve: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description: 'Version of the monitored service.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                },
              ),
              t.Null(),
            ]),
          ),
          u: t.Optional(
            t.Union([
              t.Object(
                {
                  em: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'Email of the user.' }),
                      t.Null(),
                    ]),
                  ),
                  id: t.Optional(
                    t.Union([
                      t.Union([
                        t.String({
                          maxLength: 1024,
                          description:
                            'ID identifies the logged in user, e.g. can be the primary key of the user',
                        }),
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'ID identifies the logged in user, e.g. can be the primary key of the user',
                        }),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  ud: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'Domain of the user' }),
                      t.Null(),
                    ]),
                  ),
                  un: t.Optional(
                    t.Union([
                      t.String({ maxLength: 1024, description: 'Name of the user.' }),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
                },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'Context holds arbitrary contextual information for the event.' },
      ),
      t.Null(),
    ]),
  ),
  d: t.Number({
    minimum: 0,
    description:
      'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
  }),
  exp: t.Optional(
    t.Union([
      t.Object(
        {
          cls: t.Optional(
            t.Union([
              t.Number({
                minimum: 0,
                description:
                  'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
              }),
              t.Null(),
            ]),
          ),
          fid: t.Optional(
            t.Union([
              t.Number({
                minimum: 0,
                description:
                  'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
              }),
              t.Null(),
            ]),
          ),
          lt: t.Optional(
            t.Union([
              t.Object(
                {
                  count: t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'Count is the total number of of longtasks.',
                  }),
                  max: t.Number({ minimum: 0, description: 'Max longtask duration' }),
                  sum: t.Number({ minimum: 0, description: 'Sum of longtask durations' }),
                },
                { description: 'Longtask holds longtask duration/count metrics.' },
              ),
              t.Null(),
            ]),
          ),
          tbt: t.Optional(
            t.Union([
              t.Number({
                minimum: 0,
                description:
                  'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
        },
      ),
      t.Null(),
    ]),
  ),
  id: t.String({
    maxLength: 1024,
    description: 'ID holds the hex encoded 64 random bits ID of the event.',
  }),
  k: t.Optional(
    t.Union([
      t.Record(
        t.String(),
        t.Union([t.Record(t.String(), t.Union([t.Number(), t.Null()])), t.Null()]),
        {
          description:
            'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
        },
      ),
      t.Null(),
    ]),
  ),
  me: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          sa: t.Object(
            {
              ysc: t.Optional(
                t.Union([
                  t.Object(
                    {
                      v: t.Number({
                        description: 'Value holds the value of a single metric sample.',
                      }),
                    },
                    {
                      description:
                        "SpanSelfTimeCount holds the count of the related spans' self_time.",
                    },
                  ),
                  t.Null(),
                ]),
              ),
              yss: t.Optional(
                t.Union([
                  t.Object(
                    {
                      v: t.Number({
                        description: 'Value holds the value of a single metric sample.',
                      }),
                    },
                    {
                      description: "SpanSelfTimeSum holds the sum of the related spans' self_time.",
                    },
                  ),
                  t.Null(),
                ]),
              ),
            },
            { description: 'Samples hold application metrics collected from the agent.' },
          ),
          y: t.Optional(
            t.Union([
              t.Object(
                {
                  su: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description:
                          'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
                      }),
                      t.Null(),
                    ]),
                  ),
                  t: t.Optional(
                    t.Union([
                      t.String({
                        maxLength: 1024,
                        description:
                          "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  description: 'Span holds selected information about the correlated transaction.',
                },
              ),
              t.Null(),
            ]),
          ),
        }),
        {
          minItems: 0,
          description: 'Metricsets is a collection metrics related to this transaction.',
        },
      ),
      t.Null(),
    ]),
  ),
  n: t.Optional(
    t.Union([
      t.String({
        maxLength: 1024,
        description:
          "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
      }),
      t.Null(),
    ]),
  ),
  o: t.Optional(
    t.Union([
      t.Union([t.Literal('success'), t.Literal('failure'), t.Literal('unknown'), t.Null()], {
        description:
          "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
      }),
      t.Null(),
    ]),
  ),
  pid: t.Optional(
    t.Union([
      t.String({
        maxLength: 1024,
        description:
          'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
      }),
      t.Null(),
    ]),
  ),
  rt: t.Optional(
    t.Union([
      t.String({
        maxLength: 1024,
        description:
          "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
      }),
      t.Null(),
    ]),
  ),
  ses: t.Optional(
    t.Union([
      t.Object(
        {
          id: t.String({
            description: 'ID holds a session ID for grouping a set of related transactions.',
          }),
          seq: t.Optional(
            t.Union([
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                description:
                  'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Session holds optional transaction session information for RUM.' },
      ),
      t.Null(),
    ]),
  ),
  sm: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
      }),
      t.Null(),
    ]),
  ),
  sr: t.Optional(
    t.Union([
      t.Number({
        description:
          'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
      }),
      t.Null(),
    ]),
  ),
  t: t.String({
    maxLength: 1024,
    description:
      "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
  }),
  tid: t.String({
    maxLength: 1024,
    description: 'TraceID holds the hex encoded 128 random bits ID of the correlated trace.',
  }),
  y: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          ac: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
              }),
              t.Null(),
            ]),
          ),
          c: t.Optional(
            t.Union([
              t.Object(
                {
                  dt: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          ad: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
                              }),
                              t.Null(),
                            ]),
                          ),
                          po: t.Optional(
                            t.Union([
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'Port is the destination network port (e.g. 443)',
                              }),
                              t.Null(),
                            ]),
                          ),
                          se: t.Optional(
                            t.Union([
                              t.Object(
                                {
                                  n: t.Optional(
                                    t.Union([
                                      t.String({
                                        maxLength: 1024,
                                        description:
                                          "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                  rc: t.String({
                                    maxLength: 1024,
                                    description:
                                      "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                                  }),
                                  t: t.Optional(
                                    t.Union([
                                      t.String({
                                        maxLength: 1024,
                                        description:
                                          'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                { description: 'Service describes the destination service' },
                              ),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Destination contains contextual data about the destination of spans',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  g: t.Optional(
                    t.Union([
                      t.Record(
                        t.String(),
                        t.Union([
                          t.Union([t.String({ maxLength: 1024 }), t.Boolean(), t.Number()]),
                          t.Null(),
                        ]),
                        {
                          description:
                            'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  h: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          mt: t.Optional(
                            t.Union([
                              t.String({
                                maxLength: 1024,
                                description:
                                  'Method holds information about the method of the HTTP request.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          r: t.Optional(
                            t.Union([
                              t.Object(
                                {
                                  dbs: t.Optional(
                                    t.Union([
                                      t.Integer({
                                        maximum: 9007199254740991,
                                        description:
                                          'DecodedBodySize holds the size of the decoded payload.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                  ebs: t.Optional(
                                    t.Union([
                                      t.Integer({
                                        maximum: 9007199254740991,
                                        description:
                                          'EncodedBodySize holds the size of the encoded payload.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                  ts: t.Optional(
                                    t.Union([
                                      t.Integer({
                                        maximum: 9007199254740991,
                                        description:
                                          'TransferSize holds the total size of the payload.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                                },
                              ),
                              t.Null(),
                            ]),
                          ),
                          sc: t.Optional(
                            t.Union([
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          url: t.Optional(
                            t.Union([
                              t.String({
                                description: 'URL is the raw url of the correlating HTTP request.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'HTTP contains contextual information when the span concerns an HTTP request.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  se: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          a: t.Optional(
                            t.Union([
                              t.Object(
                                {
                                  n: t.Optional(
                                    t.Union([
                                      t.String({
                                        maxLength: 1024,
                                        description: 'Name of the APM agent capturing information.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                  ve: t.Optional(
                                    t.Union([
                                      t.String({
                                        maxLength: 1024,
                                        description:
                                          'Version of the APM agent capturing information.',
                                      }),
                                      t.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'Agent holds information about the APM agent capturing the event.',
                                },
                              ),
                              t.Null(),
                            ]),
                          ),
                          n: t.Optional(
                            t.Union([
                              t.String({
                                pattern: '^[a-zA-Z0-9 _-]+$',
                                maxLength: 1024,
                                description: 'Name of the monitored service.',
                              }),
                              t.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Context holds arbitrary contextual information for the event.' },
              ),
              t.Null(),
            ]),
          ),
          d: t.Number({ minimum: 0, description: 'Duration of the span in milliseconds' }),
          id: t.String({
            maxLength: 1024,
            description: 'ID holds the hex encoded 64 random bits ID of the event.',
          }),
          n: t.String({
            maxLength: 1024,
            description: 'Name is the generic designation of a span in the scope of a transaction.',
          }),
          o: t.Optional(
            t.Union([
              t.Union(
                [t.Literal('success'), t.Literal('failure'), t.Literal('unknown'), t.Null()],
                {
                  description:
                    'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
                },
              ),
              t.Null(),
            ]),
          ),
          pi: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
              }),
              t.Null(),
            ]),
          ),
          s: t.Number({
            description:
              "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
          }),
          sr: t.Optional(
            t.Union([
              t.Number({
                description:
                  'SampleRate applied to the monitored service at the time where this span was recorded.',
              }),
              t.Null(),
            ]),
          ),
          st: t.Optional(
            t.Union([
              t.Array(
                t.Object({
                  ap: t.Optional(
                    t.Union([
                      t.String({
                        description: "AbsPath is the absolute path of the frame's file.",
                      }),
                      t.Null(),
                    ]),
                  ),
                  cli: t.Optional(
                    t.Union([
                      t.String({ description: "ContextLine is the line from the frame's file." }),
                      t.Null(),
                    ]),
                  ),
                  cn: t.Optional(
                    t.Union([t.String({ description: 'Classname of the frame.' }), t.Null()]),
                  ),
                  co: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'ColumnNumber of the frame.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  f: t.String({
                    description: "Filename is the relative name of the frame's file.",
                  }),
                  fn: t.Optional(
                    t.Union([
                      t.String({ description: 'Function represented by the frame.' }),
                      t.Null(),
                    ]),
                  ),
                  li: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'LineNumber of the frame.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  mo: t.Optional(
                    t.Union([
                      t.String({ description: 'Module to which the frame belongs to.' }),
                      t.Null(),
                    ]),
                  ),
                  poc: t.Optional(
                    t.Union([
                      t.Array(t.String(), {
                        minItems: 0,
                        description:
                          "PostContext is a slice of code lines immediately before the line from the frame's file.",
                      }),
                      t.Null(),
                    ]),
                  ),
                  prc: t.Optional(
                    t.Union([
                      t.Array(t.String(), {
                        minItems: 0,
                        description:
                          "PreContext is a slice of code lines immediately after the line from the frame's file.",
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
                { minItems: 0, description: 'Stacktrace connected to this span event.' },
              ),
              t.Null(),
            ]),
          ),
          su: t.Optional(
            t.Union([
              t.String({
                maxLength: 1024,
                description:
                  'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
              }),
              t.Null(),
            ]),
          ),
          sy: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Sync indicates whether the span was executed synchronously or asynchronously.',
              }),
              t.Null(),
            ]),
          ),
          t: t.String({
            maxLength: 1024,
            description:
              "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
          }),
        }),
        { minItems: 0, description: 'Spans is a collection of spans related to this transaction.' },
      ),
      t.Null(),
    ]),
  ),
  yc: t.Object(
    {
      dd: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
          }),
          t.Null(),
        ]),
      ),
      sd: t.Integer({
        maximum: 9007199254740991,
        description: 'Started is the number of correlated spans that are recorded.',
      }),
    },
    { description: 'SpanCount counts correlated spans.' },
  ),
})

export const TransactionEventv3Schema = t.Object({ transaction: Transaction2Schema })
