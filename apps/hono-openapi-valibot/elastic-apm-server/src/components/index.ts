import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.pipe(
    v.union([v.object({ exception: v.object({}) }), v.object({ log: v.object({}) })]),
    v.description(
      'errorEvent represents an error or a logged error message, captured by an APM agent in a monitored service.',
    ),
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorEventSchema = v.pipe(
  v.pipe(
    v.object({ error: ErrorSchema }),
    v.description(
      'Errors are events that occur in a monitored service and correspond to an error or a logged message captured by an agent.\n',
    ),
  ),
  v.metadata({ ref: 'ErrorEvent' }),
)

export type ErrorEvent = v.InferOutput<typeof ErrorEventSchema>

export const MetadataSchema = v.pipe(
  v.object({
    cloud: v.optional(
      v.pipe(
        v.nullable(
          v.object({
            account: v.optional(
              v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('ID of the cloud account.'),
                      ),
                      name: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('Name of the cloud account.'),
                      ),
                    }),
                  ),
                ),
                v.description('Account where the monitored service is running.'),
              ),
            ),
            availability_zone: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description(
                  'AvailabilityZone where the monitored service is running, e.g. us-east-1a',
                ),
              ),
            ),
            instance: v.optional(
              v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('ID of the cloud instance.'),
                      ),
                      name: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('Name of the cloud instance.'),
                      ),
                    }),
                  ),
                ),
                v.description('Instance on which the monitored service is running.'),
              ),
            ),
            machine: v.optional(
              v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      type: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('ID of the cloud machine.'),
                      ),
                    }),
                  ),
                ),
                v.description('Machine on which the monitored service is running.'),
              ),
            ),
            project: v.optional(
              v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('ID of the cloud project.'),
                      ),
                      name: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('Name of the cloud project.'),
                      ),
                    }),
                  ),
                ),
                v.description('Project in which the monitored service is running.'),
              ),
            ),
            provider: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1024)),
              v.description('Provider that is used, e.g. aws, azure, gcp, digitalocean.'),
            ),
            region: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Region where the monitored service is running, e.g. us-east-1'),
              ),
            ),
            service: v.optional(
              v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      name: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description(
                          'Name of the cloud service, intended to distinguish services running on different platforms within a provider, eg AWS EC2 vs Lambda, GCP GCE vs App Engine, Azure VM vs App Server.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Service that is monitored on cloud'),
              ),
            ),
          }),
        ),
        v.description('Cloud metadata about where the monitored service is running.'),
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.nullable(
          v.record(
            v.string(),
            v.nullable(
              v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.boolean(), v.number()]),
            ),
          ),
        ),
        v.description(
          'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
        ),
      ),
    ),
    network: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              connection: v.nullable(
                v.partial(
                  v.object({ type: v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))) }),
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Network holds information about the network over which the monitored service is communicating.',
        ),
      ),
    ),
    process: v.optional(
      v.pipe(
        v.nullable(
          v.object({
            argv: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.array(v.string()), v.minLength(0))),
                v.description('Argv holds the command line arguments used to start this process.'),
              ),
            ),
            pid: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('PID holds the process ID of the service.'),
            ),
            ppid: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('Ppid holds the parent process ID of the service.'),
              ),
            ),
            title: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Title is the process title. It can be the same as process name.'),
              ),
            ),
          }),
        ),
        v.description('Process metadata about the monitored service.'),
      ),
    ),
    service: v.pipe(
      v.object({
        agent: v.pipe(
          v.object({
            activation_method: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('ActivationMethod of the APM agent capturing information.'),
              ),
            ),
            ephemeral_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description(
                  'EphemeralID is a free format ID used for metrics correlation by agents',
                ),
              ),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
              v.description('Name of the APM agent capturing information.'),
            ),
            version: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1024)),
              v.description('Version of the APM agent capturing information.'),
            ),
          }),
          v.description('Agent holds information about the APM agent capturing the event.'),
        ),
        environment: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description(
              'Environment in which the monitored service is running, e.g. `production` or `staging`.',
            ),
          ),
        ),
        framework: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                    v.description('Name of the used framework'),
                  ),
                  version: v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                    v.description('Version of the used framework'),
                  ),
                }),
              ),
            ),
            v.description(
              'Framework holds information about the framework used in the monitored service.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('ID holds a unique identifier for the running service.'),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('Name of the used programming language'),
                ),
                version: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                    v.description('Version of the used programming language'),
                  ),
                ),
              }),
            ),
            v.description(
              'Language holds information about the programming language of the monitored service.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9 _-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('Name of the monitored service.'),
        ),
        node: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  configured_name: v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                    v.description('Name of the service node'),
                  ),
                }),
              ),
            ),
            v.description('Node must be a unique meaningful name of the service node.'),
          ),
        ),
        runtime: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('Name of the language runtime'),
                ),
                version: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('Name of the language runtime'),
                ),
              }),
            ),
            v.description(
              'Runtime holds information about the language runtime running the monitored service',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description('Version of the monitored service.'),
          ),
        ),
      }),
      v.description('Service metadata about the monitored service.'),
    ),
    system: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              architecture: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Architecture of the system the monitored service is running on.'),
              ),
              configured_hostname: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description(
                  "ConfiguredHostname is the configured name of the host the monitored service is running on. It should only be sent when configured by the user. If given, it is used as the event's hostname.",
                ),
              ),
              container: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('ID of the container the monitored service is running in.'),
                      ),
                    }),
                  ),
                ),
                v.description("Container holds the system's container ID if available."),
              ),
              detected_hostname: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description(
                  "DetectedHostname is the hostname detected by the APM agent. It usually contains what the hostname command returns on the host machine. It will be used as the event's hostname if ConfiguredHostname is not present.",
                ),
              ),
              host_id: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description(
                  'The OpenTelemetry semantic conventions compliant "host.id" attribute, if available.',
                ),
              ),
              hostname: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description(
                  'Deprecated: Use ConfiguredHostname and DetectedHostname instead. DeprecatedHostname is the host name of the system the service is running on. It does not distinguish between configured and detected hostname and therefore is deprecated and only used if no other hostname information is available.',
                ),
              ),
              kubernetes: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      namespace: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description(
                          'Namespace of the Kubernetes resource the monitored service is run on.',
                        ),
                      ),
                      node: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              name: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the Kubernetes Node'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Node related information'),
                      ),
                      pod: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              name: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the Kubernetes Pod'),
                              ),
                              uid: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description(
                                  'UID is the system-generated string uniquely identifying the Pod.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('Pod related information'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Kubernetes system information if the monitored service runs on Kubernetes.',
                ),
              ),
              platform: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description(
                  'Platform name of the system platform the monitored service is running on.',
                ),
              ),
            }),
          ),
        ),
        v.description('System metadata'),
      ),
    ),
    user: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              domain: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Domain of the logged in user'),
              ),
              email: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Email of the user.'),
              ),
              id: v.pipe(
                v.nullable(
                  v.union([
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.pipe(v.number(), v.integer()),
                  ]),
                ),
                v.description(
                  'ID identifies the logged in user, e.g. can be the primary key of the user',
                ),
              ),
              username: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Name of the user.'),
              ),
            }),
          ),
        ),
        v.description('User metadata, which can be overwritten on a per event basis.'),
      ),
    ),
  }),
  v.metadata({ ref: 'metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const MetadataEventSchema = v.pipe(
  v.pipe(
    v.object({ metadata: MetadataSchema }),
    v.description(
      'Every new connection to the APM Server starts with a metadata stanza. This provides general metadata concerning the other objects in the stream. Rather than send this metadata information from the agent multiple times, the APM Server hangs on to this information and applies it to other objects in the stream as necessary. TIP: Metadata is stored under context when viewing documents in Elasticsearch. APM agents automatically read Kubernetes data and send it to the APM Server. In most instances, agents are able to read this data from inside the container. If this is not the case, or if you wish to override this data, you can set environment variables for the agents to read. These environment variable are set via the Kubernetes Downward API. \n',
    ),
  ),
  v.metadata({ ref: 'MetadataEvent' }),
)

export type MetadataEvent = v.InferOutput<typeof MetadataEventSchema>

export const MetricsetSchema = v.pipe(
  v.object({
    faas: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              coldstart: v.pipe(
                v.nullable(v.boolean()),
                v.description('Indicates whether a function invocation was a cold start or not.'),
              ),
              execution: v.pipe(
                v.nullable(v.string()),
                v.description('The request id of the function invocation.'),
              ),
              id: v.pipe(
                v.nullable(v.string()),
                v.description('A unique identifier of the invoked serverless function.'),
              ),
              name: v.pipe(v.nullable(v.string()), v.description('The lambda function name.')),
              trigger: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      request_id: v.pipe(
                        v.nullable(v.string()),
                        v.description('The id of the origin trigger request.'),
                      ),
                      type: v.pipe(v.nullable(v.string()), v.description('The trigger type.')),
                    }),
                  ),
                ),
                v.description('Trigger attributes.'),
              ),
              version: v.pipe(
                v.nullable(v.string()),
                v.description('The lambda function version.'),
              ),
            }),
          ),
        ),
        v.description('FAAS holds fields related to Function as a Service events.'),
      ),
    ),
    samples: v.pipe(
      v.pipe(
        v.partial(v.looseObject({})),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              !new RegExp('^[^*"]*$').test(key) ||
              v.safeParse(
                v.nullable(
                  v.union([
                    v.object({ value: v.number() }),
                    v.object({ values: v.array(v.any()) }),
                  ]),
                ),
                value,
              ).success,
          ),
        ),
        v.check((input) => Object.keys(input).every((key) => new RegExp('^[^*"]*$').test(key))),
      ),
      v.description('Samples hold application metrics collected from the agent.'),
    ),
    service: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              name: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Name of the correlated service.'),
              ),
              version: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Version of the correlated service.'),
              ),
            }),
          ),
        ),
        v.description('Service holds selected information about the correlated service.'),
      ),
    ),
    span: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              subtype: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description(
                  'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
                ),
              ),
              type: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description(
                  "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
                ),
              ),
            }),
          ),
        ),
        v.description('Span holds selected information about the correlated transaction.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.nullable(
          v.record(
            v.string(),
            v.nullable(
              v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.boolean(), v.number()]),
            ),
          ),
        ),
        v.description(
          'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
        ),
      ),
    ),
    timestamp: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
        ),
      ),
    ),
    transaction: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              name: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Name of the correlated transaction.'),
              ),
              type: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description(
                  "Type expresses the correlated transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
                ),
              ),
            }),
          ),
        ),
        v.description('Transaction holds selected information about the correlated transaction.'),
      ),
    ),
  }),
  v.metadata({ ref: 'metricset' }),
)

export type Metricset = v.InferOutput<typeof MetricsetSchema>

export const MetricSetEventSchema = v.pipe(
  v.pipe(
    v.object({ metricset: MetricsetSchema }),
    v.description(
      'Metric sets are events that contain application metric data captured by an APM agent. \n',
    ),
  ),
  v.metadata({ ref: 'MetricSetEvent' }),
)

export type MetricSetEvent = v.InferOutput<typeof MetricSetEventSchema>

export const SpanSchema = v.pipe(
  v.union([
    v.object({ start: v.number() }),
    v.object({ timestamp: v.pipe(v.number(), v.integer()) }),
  ]),
  v.metadata({ ref: 'span' }),
)

export type Span = v.InferOutput<typeof SpanSchema>

export const SpanEventSchema = v.pipe(
  v.pipe(
    v.object({ span: SpanSchema }),
    v.description('Spans are events captured by an agent occurring in a monitored service.\n'),
  ),
  v.metadata({ ref: 'SpanEvent' }),
)

export type SpanEvent = v.InferOutput<typeof SpanEventSchema>

export const TransactionSchema = v.pipe(
  v.object({
    context: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              cloud: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      origin: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              account: v.pipe(
                                v.nullable(
                                  v.partial(
                                    v.object({
                                      id: v.pipe(
                                        v.nullable(v.string()),
                                        v.description(
                                          'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                v.description(
                                  'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                                ),
                              ),
                              provider: v.pipe(
                                v.nullable(v.string()),
                                v.description('Name of the cloud provider.'),
                              ),
                              region: v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  'Region in which this host, resource, or service is located.',
                                ),
                              ),
                              service: v.pipe(
                                v.nullable(
                                  v.partial(
                                    v.object({
                                      name: v.pipe(
                                        v.nullable(v.string()),
                                        v.description(
                                          'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                v.description(
                                  'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('Origin contains the self-nested field groups for cloud.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Cloud holds fields related to the cloud or infrastructure the events are coming from.',
                ),
              ),
              custom: v.pipe(
                v.nullable(v.object({})),
                v.description(
                  'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
                ),
              ),
              message: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      age: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              ms: v.pipe(
                                v.nullable(v.pipe(v.number(), v.integer())),
                                v.description('Age of the message in milliseconds.'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          "Age of the message. If the monitored messaging framework provides a timestamp for the message, agents may use it. Otherwise, the sending agent can add a timestamp in milliseconds since the Unix epoch to the message's metadata to be retrieved by the receiving agent. If a timestamp is not available, agents should omit this field.",
                        ),
                      ),
                      body: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Body of the received message, similar to an HTTP request body',
                        ),
                      ),
                      headers: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.partial(v.looseObject({})),
                            v.check((input) =>
                              Object.entries(input).every(
                                ([key, value]) =>
                                  !new RegExp('[.*]*$').test(key) ||
                                  v.safeParse(v.nullable(v.string()), value).success,
                              ),
                            ),
                            v.check((input) =>
                              Object.keys(input).every((key) => new RegExp('[.*]*$').test(key)),
                            ),
                          ),
                        ),
                        v.description(
                          'Headers received with the message, similar to HTTP request headers.',
                        ),
                      ),
                      queue: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              name: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description(
                                  'Name holds the name of the message queue where the message is received.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Queue holds information about the message queue where the message is received.',
                        ),
                      ),
                      routing_key: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'RoutingKey holds the optional routing key of the received message as set on the queuing system, such as in RabbitMQ.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Message holds details related to message receiving and publishing if the captured event integrates with a messaging system',
                ),
              ),
              page: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      referer: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          "Referer holds the URL of the page that 'linked' to the current page.",
                        ),
                      ),
                      url: v.pipe(v.nullable(v.string()), v.description('URL of the current page')),
                    }),
                  ),
                ),
                v.description(
                  'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
                ),
              ),
              request: v.pipe(
                v.nullable(
                  v.object({
                    body: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Body only contais the request bod, not the query string information. It can either be a dictionary (for standard HTTP requests) or a raw request body.',
                        ),
                      ),
                    ),
                    cookies: v.optional(
                      v.pipe(
                        v.nullable(v.object({})),
                        v.description('Cookies used by the request, parsed as key-value objects.'),
                      ),
                    ),
                    env: v.optional(
                      v.pipe(
                        v.nullable(v.object({})),
                        v.description(
                          'Env holds environment variable information passed to the monitored service.',
                        ),
                      ),
                    ),
                    headers: v.optional(
                      v.pipe(
                        v.nullable(
                          v.pipe(
                            v.partial(v.looseObject({})),
                            v.check((input) =>
                              Object.entries(input).every(
                                ([key, value]) =>
                                  !new RegExp('[.*]*$').test(key) ||
                                  v.safeParse(v.nullable(v.string()), value).success,
                              ),
                            ),
                            v.check((input) =>
                              Object.keys(input).every((key) => new RegExp('[.*]*$').test(key)),
                            ),
                          ),
                        ),
                        v.description(
                          'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
                        ),
                      ),
                    ),
                    http_version: v.optional(
                      v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('HTTPVersion holds information about the used HTTP version.'),
                      ),
                    ),
                    method: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(1024)),
                      v.description(
                        'Method holds information about the method of the HTTP request.',
                      ),
                    ),
                    socket: v.optional(
                      v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              encrypted: v.pipe(
                                v.nullable(v.boolean()),
                                v.description(
                                  'Encrypted indicates whether a request was sent as TLS/HTTPS request. DEPRECATED: this field will be removed in a future release.',
                                ),
                              ),
                              remote_address: v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  "RemoteAddress holds the network address sending the request. It should be obtained through standard APIs and not be parsed from any headers like 'Forwarded'.",
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Socket holds information related to the recorded request, such as whether or not data were encrypted and the remote address.',
                        ),
                      ),
                    ),
                    url: v.optional(
                      v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              full: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description(
                                  'Full, possibly agent-assembled URL of the request, e.g. https://example.com:443/search?q=elasticsearch#top.',
                                ),
                              ),
                              hash: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description("Hash of the request URL, e.g. 'top'"),
                              ),
                              hostname: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description(
                                  "Hostname information of the request, e.g. 'example.com'.\"",
                                ),
                              ),
                              pathname: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description("Path of the request, e.g. '/search'"),
                              ),
                              port: v.pipe(
                                v.nullable(
                                  v.union([
                                    v.pipe(v.string(), v.maxCodePoints(1024)),
                                    v.pipe(v.number(), v.integer()),
                                  ]),
                                ),
                                v.description(
                                  "Port of the request, e.g. '443'. Can be sent as string or int.",
                                ),
                              ),
                              protocol: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description(
                                  "Protocol information for the recorded request, e.g. 'https:'.",
                                ),
                              ),
                              raw: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description(
                                  'Raw unparsed URL of the HTTP request line, e.g https://example.com:443/search?q=elasticsearch. This URL may be absolute or relative. For more details, see https://www.w3.org/Protocols/rfc2616/rfc2616-sec5.html#sec5.1.2.',
                                ),
                              ),
                              search: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description(
                                  'Search contains the query string information of the request. It is expected to have values delimited by ampersands.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'URL holds information sucha as the raw URL, scheme, host and path.',
                        ),
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
                ),
              ),
              response: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      decoded_body_size: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('DecodedBodySize holds the size of the decoded payload.'),
                      ),
                      encoded_body_size: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('EncodedBodySize holds the size of the encoded payload.'),
                      ),
                      finished: v.pipe(
                        v.nullable(v.boolean()),
                        v.description(
                          'Finished indicates whether the response was finished or not.',
                        ),
                      ),
                      headers: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.partial(v.looseObject({})),
                            v.check((input) =>
                              Object.entries(input).every(
                                ([key, value]) =>
                                  !new RegExp('[.*]*$').test(key) ||
                                  v.safeParse(v.nullable(v.string()), value).success,
                              ),
                            ),
                            v.check((input) =>
                              Object.keys(input).every((key) => new RegExp('[.*]*$').test(key)),
                            ),
                          ),
                        ),
                        v.description('Headers holds the http headers sent in the http response.'),
                      ),
                      headers_sent: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('HeadersSent indicates whether http headers were sent.'),
                      ),
                      status_code: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('StatusCode sent in the http response.'),
                      ),
                      transfer_size: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('TransferSize holds the total size of the payload.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                ),
              ),
              service: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      agent: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              ephemeral_id: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description(
                                  'EphemeralID is a free format ID used for metrics correlation by agents',
                                ),
                              ),
                              name: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the APM agent capturing information.'),
                              ),
                              version: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Version of the APM agent capturing information.'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Agent holds information about the APM agent capturing the event.',
                        ),
                      ),
                      environment: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description(
                          'Environment in which the monitored service is running, e.g. `production` or `staging`.',
                        ),
                      ),
                      framework: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              name: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the used framework'),
                              ),
                              version: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Version of the used framework'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Framework holds information about the framework used in the monitored service.',
                        ),
                      ),
                      id: v.pipe(
                        v.nullable(v.string()),
                        v.description('ID holds a unique identifier for the service.'),
                      ),
                      language: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              name: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the used programming language'),
                              ),
                              version: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Version of the used programming language'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Language holds information about the programming language of the monitored service.',
                        ),
                      ),
                      name: v.pipe(
                        v.nullable(
                          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9 _-]+$/), v.maxCodePoints(1024)),
                        ),
                        v.description('Name of the monitored service.'),
                      ),
                      node: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              configured_name: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the service node'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Node must be a unique meaningful name of the service node.'),
                      ),
                      origin: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.nullable(v.string()),
                                v.description('Immutable id of the service emitting this event.'),
                              ),
                              name: v.pipe(
                                v.nullable(v.string()),
                                v.description('Immutable name of the service emitting this event.'),
                              ),
                              version: v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  'The version of the service the data was collected from.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('Origin contains the self-nested field groups for service.'),
                      ),
                      runtime: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              name: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the language runtime'),
                              ),
                              version: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Version of the language runtime'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Runtime holds information about the language runtime running the monitored service',
                        ),
                      ),
                      target: v.pipe(
                        v.nullable(
                          v.union([v.object({ type: v.string() }), v.object({ name: v.string() })]),
                        ),
                        v.description(
                          'Target holds information about the outgoing service in case of an outgoing event',
                        ),
                      ),
                      version: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('Version of the monitored service.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                ),
              ),
              tags: v.pipe(
                v.nullable(
                  v.record(
                    v.string(),
                    v.nullable(
                      v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.boolean(), v.number()]),
                    ),
                  ),
                ),
                v.description(
                  'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                ),
              ),
              user: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      domain: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('Domain of the logged in user'),
                      ),
                      email: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('Email of the user.'),
                      ),
                      id: v.pipe(
                        v.nullable(
                          v.union([
                            v.pipe(v.string(), v.maxCodePoints(1024)),
                            v.pipe(v.number(), v.integer()),
                          ]),
                        ),
                        v.description(
                          'ID identifies the logged in user, e.g. can be the primary key of the user',
                        ),
                      ),
                      username: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('Name of the user.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
                ),
              ),
            }),
          ),
        ),
        v.description('Context holds arbitrary contextual information for the event.'),
      ),
    ),
    dropped_spans_stats: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  destination_service_resource: v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                    v.description(
                      "DestinationServiceResource identifies the destination service resource being operated on. e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name'.",
                    ),
                  ),
                  duration: v.pipe(
                    v.nullable(
                      v.partial(
                        v.object({
                          count: v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
                            v.description(
                              'Count holds the number of times the dropped span happened.',
                            ),
                          ),
                          sum: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  us: v.pipe(
                                    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
                                    v.description(
                                      'Us represents the summation of the span duration.',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              "Sum holds dimensions about the dropped span's duration.",
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('Duration holds duration aggregations about the dropped span.'),
                  ),
                  outcome: v.pipe(
                    v.nullable(v.picklist(['success', 'failure', 'unknown'])),
                    v.description(
                      'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
                    ),
                  ),
                  service_target_name: v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
                    v.description(
                      'ServiceTargetName identifies the instance name of the target service being operated on',
                    ),
                  ),
                  service_target_type: v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
                    v.description(
                      "ServiceTargetType identifies the type of the target service being operated on e.g. 'oracle', 'rabbitmq'",
                    ),
                  ),
                }),
              ),
            ),
            v.minLength(0),
          ),
        ),
        v.description(
          'DroppedSpanStats holds information about spans that were dropped (for example due to transaction_max_spans or exit_span_min_duration).',
        ),
      ),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description(
        'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
      ),
    ),
    experience: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              cls: v.pipe(
                v.nullable(v.pipe(v.number(), v.minValue(0))),
                v.description(
                  'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
                ),
              ),
              fid: v.pipe(
                v.nullable(v.pipe(v.number(), v.minValue(0))),
                v.description(
                  'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
                ),
              ),
              longtask: v.pipe(
                v.nullable(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                      v.description('Count is the total number of of longtasks.'),
                    ),
                    max: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description('Max longtask duration'),
                    ),
                    sum: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description('Sum of longtask durations'),
                    ),
                  }),
                ),
                v.description('Longtask holds longtask duration/count metrics.'),
              ),
              tbt: v.pipe(
                v.nullable(v.pipe(v.number(), v.minValue(0))),
                v.description(
                  'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
        ),
      ),
    ),
    faas: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              coldstart: v.pipe(
                v.nullable(v.boolean()),
                v.description('Indicates whether a function invocation was a cold start or not.'),
              ),
              execution: v.pipe(
                v.nullable(v.string()),
                v.description('The request id of the function invocation.'),
              ),
              id: v.pipe(
                v.nullable(v.string()),
                v.description('A unique identifier of the invoked serverless function.'),
              ),
              name: v.pipe(v.nullable(v.string()), v.description('The lambda function name.')),
              trigger: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      request_id: v.pipe(
                        v.nullable(v.string()),
                        v.description('The id of the origin trigger request.'),
                      ),
                      type: v.pipe(v.nullable(v.string()), v.description('The trigger type.')),
                    }),
                  ),
                ),
                v.description('Trigger attributes.'),
              ),
              version: v.pipe(
                v.nullable(v.string()),
                v.description('The lambda function version.'),
              ),
            }),
          ),
        ),
        v.description('FAAS holds fields related to Function as a Service events.'),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('ID holds the hex encoded 64 random bits ID of the event.'),
    ),
    links: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.array(
              v.object({
                span_id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('SpanID holds the ID of the linked span.'),
                ),
                trace_id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description("TraceID holds the ID of the linked span's trace."),
                ),
              }),
            ),
            v.minLength(0),
          ),
        ),
        v.description('Links holds links to other spans, potentially in other traces.'),
      ),
    ),
    marks: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.nullable(v.record(v.string(), v.nullable(v.number()))))),
        v.description(
          'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description(
          "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
        ),
      ),
    ),
    otel: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              attributes: v.pipe(
                v.nullable(v.object({})),
                v.description('Attributes hold the unmapped OpenTelemetry attributes.'),
              ),
              span_kind: v.pipe(
                v.nullable(v.string()),
                v.description('SpanKind holds the incoming OpenTelemetry span kind.'),
              ),
            }),
          ),
        ),
        v.description('OTel contains unmapped OpenTelemetry attributes.'),
      ),
    ),
    outcome: v.optional(
      v.pipe(
        v.nullable(v.picklist(['success', 'failure', 'unknown'])),
        v.description(
          "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
        ),
      ),
    ),
    parent_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description(
          'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
        ),
      ),
    ),
    result: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description(
          "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
        ),
      ),
    ),
    sample_rate: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
        ),
      ),
    ),
    sampled: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
        ),
      ),
    ),
    session: v.optional(
      v.pipe(
        v.nullable(
          v.object({
            id: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1024)),
              v.description('ID holds a session ID for grouping a set of related transactions.'),
            ),
            sequence: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
                v.description(
                  'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
                ),
              ),
            ),
          }),
        ),
        v.description('Session holds optional transaction session information for RUM.'),
      ),
    ),
    span_count: v.pipe(
      v.object({
        dropped: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
            ),
          ),
        ),
        started: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Started is the number of correlated spans that are recorded.'),
        ),
      }),
      v.description('SpanCount counts correlated spans.'),
    ),
    timestamp: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
        ),
      ),
    ),
    trace_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('TraceID holds the hex encoded 128 random bits ID of the correlated trace.'),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description(
        "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
      ),
    ),
  }),
  v.metadata({ ref: 'transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const TransactionEventSchema = v.pipe(
  v.pipe(
    v.object({ transaction: TransactionSchema }),
    v.description(
      'Transactions are events corresponding to an incoming request or similar task occurring in a monitored service.\n',
    ),
  ),
  v.metadata({ ref: 'TransactionEvent' }),
)

export type TransactionEvent = v.InferOutput<typeof TransactionEventSchema>

export const Error2Schema = v.pipe(
  v.union([v.object({ ex: v.object({}) }), v.object({ log: v.object({}) })]),
  v.metadata({ ref: 'error-2' }),
)

export type Error2 = v.InferOutput<typeof Error2Schema>

export const ErrorEventv3Schema = v.pipe(
  v.object({ error: Error2Schema }),
  v.metadata({ ref: 'ErrorEventv3' }),
)

export type ErrorEventv3 = v.InferOutput<typeof ErrorEventv3Schema>

export const Metadata2Schema = v.pipe(
  v.object({
    l: v.optional(
      v.pipe(
        v.nullable(
          v.record(
            v.string(),
            v.nullable(
              v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.boolean(), v.number()]),
            ),
          ),
        ),
        v.description(
          'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
        ),
      ),
    ),
    n: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              c: v.nullable(
                v.partial(v.object({ t: v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))) })),
              ),
            }),
          ),
        ),
        v.description(
          'Network holds information about the network over which the monitored service is communicating.',
        ),
      ),
    ),
    se: v.pipe(
      v.object({
        a: v.pipe(
          v.object({
            n: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
              v.description('Name of the APM agent capturing information.'),
            ),
            ve: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1024)),
              v.description('Version of the APM agent capturing information.'),
            ),
          }),
          v.description('Agent holds information about the APM agent capturing the event.'),
        ),
        en: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description(
              'Environment in which the monitored service is running, e.g. `production` or `staging`.',
            ),
          ),
        ),
        fw: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  n: v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                    v.description('Name of the used framework'),
                  ),
                  ve: v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                    v.description('Version of the used framework'),
                  ),
                }),
              ),
            ),
            v.description(
              'Framework holds information about the framework used in the monitored service.',
            ),
          ),
        ),
        la: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                n: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('Name of the used programming language'),
                ),
                ve: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                    v.description('Version of the used programming language'),
                  ),
                ),
              }),
            ),
            v.description(
              'Language holds information about the programming language of the monitored service.',
            ),
          ),
        ),
        n: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9 _-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('Name of the monitored service.'),
        ),
        ru: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                n: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('Name of the language runtime'),
                ),
                ve: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('Name of the language runtime'),
                ),
              }),
            ),
            v.description(
              'Runtime holds information about the language runtime running the monitored service',
            ),
          ),
        ),
        ve: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description('Version of the monitored service.'),
          ),
        ),
      }),
      v.description('Service metadata about the monitored service.'),
    ),
    u: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              em: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Email of the user.'),
              ),
              id: v.pipe(
                v.nullable(
                  v.union([
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.pipe(v.number(), v.integer()),
                  ]),
                ),
                v.description(
                  'ID identifies the logged in user, e.g. can be the primary key of the user',
                ),
              ),
              ud: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Domain of the user'),
              ),
              un: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                v.description('Name of the user.'),
              ),
            }),
          ),
        ),
        v.description('User metadata, which can be overwritten on a per event basis.'),
      ),
    ),
  }),
  v.metadata({ ref: 'metadata-2' }),
)

export type Metadata2 = v.InferOutput<typeof Metadata2Schema>

export const MetadataEventv3Schema = v.pipe(
  v.object({ metadata: Metadata2Schema }),
  v.metadata({ ref: 'MetadataEventv3' }),
)

export type MetadataEventv3 = v.InferOutput<typeof MetadataEventv3Schema>

export const Span2Schema = v.pipe(
  v.object({
    ac: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description(
          'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
        ),
      ),
    ),
    c: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              dt: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      ad: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description(
                          "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
                        ),
                      ),
                      po: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('Port is the destination network port (e.g. 443)'),
                      ),
                      se: v.pipe(
                        v.nullable(
                          v.object({
                            n: v.optional(
                              v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description(
                                  "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                                ),
                              ),
                            ),
                            rc: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(1024)),
                              v.description(
                                "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                              ),
                            ),
                            t: v.optional(
                              v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description(
                                  'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                                ),
                              ),
                            ),
                          }),
                        ),
                        v.description('Service describes the destination service'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Destination contains contextual data about the destination of spans',
                ),
              ),
              g: v.pipe(
                v.nullable(
                  v.record(
                    v.string(),
                    v.nullable(
                      v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.boolean(), v.number()]),
                    ),
                  ),
                ),
                v.description(
                  'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                ),
              ),
              h: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      mt: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description(
                          'Method holds information about the method of the HTTP request.',
                        ),
                      ),
                      r: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              dbs: v.pipe(
                                v.nullable(v.pipe(v.number(), v.integer())),
                                v.description(
                                  'DecodedBodySize holds the size of the decoded payload.',
                                ),
                              ),
                              ebs: v.pipe(
                                v.nullable(v.pipe(v.number(), v.integer())),
                                v.description(
                                  'EncodedBodySize holds the size of the encoded payload.',
                                ),
                              ),
                              ts: v.pipe(
                                v.nullable(v.pipe(v.number(), v.integer())),
                                v.description('TransferSize holds the total size of the payload.'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                        ),
                      ),
                      sc: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
                        ),
                      ),
                      url: v.pipe(
                        v.nullable(v.string()),
                        v.description('URL is the raw url of the correlating HTTP request.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'HTTP contains contextual information when the span concerns an HTTP request.',
                ),
              ),
              se: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      a: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              n: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the APM agent capturing information.'),
                              ),
                              ve: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Version of the APM agent capturing information.'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Agent holds information about the APM agent capturing the event.',
                        ),
                      ),
                      n: v.pipe(
                        v.nullable(
                          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9 _-]+$/), v.maxCodePoints(1024)),
                        ),
                        v.description('Name of the monitored service.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                ),
              ),
            }),
          ),
        ),
        v.description('Context holds arbitrary contextual information for the event.'),
      ),
    ),
    d: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description('Duration of the span in milliseconds'),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('ID holds the hex encoded 64 random bits ID of the event.'),
    ),
    n: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('Name is the generic designation of a span in the scope of a transaction.'),
    ),
    o: v.optional(
      v.pipe(
        v.nullable(v.picklist(['success', 'failure', 'unknown'])),
        v.description(
          'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
        ),
      ),
    ),
    pi: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
        ),
      ),
    ),
    s: v.pipe(
      v.number(),
      v.description(
        "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
      ),
    ),
    sr: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          'SampleRate applied to the monitored service at the time where this span was recorded.',
        ),
      ),
    ),
    st: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.array(
              v.object({
                ap: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description("AbsPath is the absolute path of the frame's file."),
                  ),
                ),
                cli: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description("ContextLine is the line from the frame's file."),
                  ),
                ),
                cn: v.optional(
                  v.pipe(v.nullable(v.string()), v.description('Classname of the frame.')),
                ),
                co: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('ColumnNumber of the frame.'),
                  ),
                ),
                f: v.pipe(
                  v.string(),
                  v.description("Filename is the relative name of the frame's file."),
                ),
                fn: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('Function represented by the frame.'),
                  ),
                ),
                li: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('LineNumber of the frame.'),
                  ),
                ),
                mo: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('Module to which the frame belongs to.'),
                  ),
                ),
                poc: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.array(v.string()), v.minLength(0))),
                    v.description(
                      "PostContext is a slice of code lines immediately before the line from the frame's file.",
                    ),
                  ),
                ),
                prc: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.array(v.string()), v.minLength(0))),
                    v.description(
                      "PreContext is a slice of code lines immediately after the line from the frame's file.",
                    ),
                  ),
                ),
              }),
            ),
            v.minLength(0),
          ),
        ),
        v.description('Stacktrace connected to this span event.'),
      ),
    ),
    su: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description(
          'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
        ),
      ),
    ),
    sy: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Sync indicates whether the span was executed synchronously or asynchronously.',
        ),
      ),
    ),
    t: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description(
        "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
      ),
    ),
  }),
  v.metadata({ ref: 'span-2' }),
)

export type Span2 = v.InferOutput<typeof Span2Schema>

export const SpanEventv3Schema = v.pipe(
  v.object({ span: Span2Schema }),
  v.metadata({ ref: 'SpanEventv3' }),
)

export type SpanEventv3 = v.InferOutput<typeof SpanEventv3Schema>

export const Transaction2Schema = v.pipe(
  v.object({
    c: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              cu: v.pipe(
                v.nullable(v.object({})),
                v.description(
                  'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
                ),
              ),
              g: v.pipe(
                v.nullable(
                  v.record(
                    v.string(),
                    v.nullable(
                      v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.boolean(), v.number()]),
                    ),
                  ),
                ),
                v.description(
                  'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                ),
              ),
              p: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      rf: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          "Referer holds the URL of the page that 'linked' to the current page.",
                        ),
                      ),
                      url: v.pipe(v.nullable(v.string()), v.description('URL of the current page')),
                    }),
                  ),
                ),
                v.description(
                  'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
                ),
              ),
              q: v.pipe(
                v.nullable(
                  v.object({
                    en: v.optional(
                      v.pipe(
                        v.nullable(v.object({})),
                        v.description(
                          'Env holds environment variable information passed to the monitored service.',
                        ),
                      ),
                    ),
                    he: v.optional(
                      v.pipe(
                        v.nullable(
                          v.pipe(
                            v.partial(v.looseObject({})),
                            v.check((input) =>
                              Object.entries(input).every(
                                ([key, value]) =>
                                  !new RegExp('[.*]*$').test(key) ||
                                  v.safeParse(v.nullable(v.string()), value).success,
                              ),
                            ),
                            v.check((input) =>
                              Object.keys(input).every((key) => new RegExp('[.*]*$').test(key)),
                            ),
                          ),
                        ),
                        v.description(
                          'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
                        ),
                      ),
                    ),
                    hve: v.optional(
                      v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('HTTPVersion holds information about the used HTTP version.'),
                      ),
                    ),
                    mt: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(1024)),
                      v.description(
                        'Method holds information about the method of the HTTP request.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
                ),
              ),
              r: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      dbs: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('DecodedBodySize holds the size of the decoded payload.'),
                      ),
                      ebs: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('EncodedBodySize holds the size of the encoded payload.'),
                      ),
                      he: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.partial(v.looseObject({})),
                            v.check((input) =>
                              Object.entries(input).every(
                                ([key, value]) =>
                                  !new RegExp('[.*]*$').test(key) ||
                                  v.safeParse(v.nullable(v.string()), value).success,
                              ),
                            ),
                            v.check((input) =>
                              Object.keys(input).every((key) => new RegExp('[.*]*$').test(key)),
                            ),
                          ),
                        ),
                        v.description('Headers holds the http headers sent in the http response.'),
                      ),
                      sc: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('StatusCode sent in the http response.'),
                      ),
                      ts: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('TransferSize holds the total size of the payload.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                ),
              ),
              se: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      a: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              n: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the APM agent capturing information.'),
                              ),
                              ve: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Version of the APM agent capturing information.'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Agent holds information about the APM agent capturing the event.',
                        ),
                      ),
                      en: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description(
                          'Environment in which the monitored service is running, e.g. `production` or `staging`.',
                        ),
                      ),
                      fw: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              n: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the used framework'),
                              ),
                              ve: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Version of the used framework'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Framework holds information about the framework used in the monitored service.',
                        ),
                      ),
                      la: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              n: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the used programming language'),
                              ),
                              ve: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Version of the used programming language'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Language holds information about the programming language of the monitored service.',
                        ),
                      ),
                      n: v.pipe(
                        v.nullable(
                          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9 _-]+$/), v.maxCodePoints(1024)),
                        ),
                        v.description('Name of the monitored service.'),
                      ),
                      ru: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              n: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Name of the language runtime'),
                              ),
                              ve: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                v.description('Version of the language runtime'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Runtime holds information about the language runtime running the monitored service',
                        ),
                      ),
                      ve: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('Version of the monitored service.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                ),
              ),
              u: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      em: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('Email of the user.'),
                      ),
                      id: v.pipe(
                        v.nullable(
                          v.union([
                            v.pipe(v.string(), v.maxCodePoints(1024)),
                            v.pipe(v.number(), v.integer()),
                          ]),
                        ),
                        v.description(
                          'ID identifies the logged in user, e.g. can be the primary key of the user',
                        ),
                      ),
                      ud: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('Domain of the user'),
                      ),
                      un: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                        v.description('Name of the user.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
                ),
              ),
            }),
          ),
        ),
        v.description('Context holds arbitrary contextual information for the event.'),
      ),
    ),
    d: v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description(
        'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
      ),
    ),
    exp: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              cls: v.pipe(
                v.nullable(v.pipe(v.number(), v.minValue(0))),
                v.description(
                  'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
                ),
              ),
              fid: v.pipe(
                v.nullable(v.pipe(v.number(), v.minValue(0))),
                v.description(
                  'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
                ),
              ),
              lt: v.pipe(
                v.nullable(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                      v.description('Count is the total number of of longtasks.'),
                    ),
                    max: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description('Max longtask duration'),
                    ),
                    sum: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description('Sum of longtask durations'),
                    ),
                  }),
                ),
                v.description('Longtask holds longtask duration/count metrics.'),
              ),
              tbt: v.pipe(
                v.nullable(v.pipe(v.number(), v.minValue(0))),
                v.description(
                  'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('ID holds the hex encoded 64 random bits ID of the event.'),
    ),
    k: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.nullable(v.record(v.string(), v.nullable(v.number()))))),
        v.description(
          'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
        ),
      ),
    ),
    me: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.array(
              v.object({
                sa: v.pipe(
                  v.partial(
                    v.object({
                      ysc: v.pipe(
                        v.nullable(
                          v.object({
                            v: v.pipe(
                              v.number(),
                              v.description('Value holds the value of a single metric sample.'),
                            ),
                          }),
                        ),
                        v.description(
                          "SpanSelfTimeCount holds the count of the related spans' self_time.",
                        ),
                      ),
                      yss: v.pipe(
                        v.nullable(
                          v.object({
                            v: v.pipe(
                              v.number(),
                              v.description('Value holds the value of a single metric sample.'),
                            ),
                          }),
                        ),
                        v.description(
                          "SpanSelfTimeSum holds the sum of the related spans' self_time.",
                        ),
                      ),
                    }),
                  ),
                  v.description('Samples hold application metrics collected from the agent.'),
                ),
                y: v.optional(
                  v.pipe(
                    v.nullable(
                      v.partial(
                        v.object({
                          su: v.pipe(
                            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                            v.description(
                              'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
                            ),
                          ),
                          t: v.pipe(
                            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                            v.description(
                              "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'Span holds selected information about the correlated transaction.',
                    ),
                  ),
                ),
              }),
            ),
            v.minLength(0),
          ),
        ),
        v.description('Metricsets is a collection metrics related to this transaction.'),
      ),
    ),
    n: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description(
          "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
        ),
      ),
    ),
    o: v.optional(
      v.pipe(
        v.nullable(v.picklist(['success', 'failure', 'unknown'])),
        v.description(
          "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
        ),
      ),
    ),
    pid: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description(
          'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
        ),
      ),
    ),
    rt: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description(
          "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
        ),
      ),
    ),
    ses: v.optional(
      v.pipe(
        v.nullable(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('ID holds a session ID for grouping a set of related transactions.'),
            ),
            seq: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
                v.description(
                  'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
                ),
              ),
            ),
          }),
        ),
        v.description('Session holds optional transaction session information for RUM.'),
      ),
    ),
    sm: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
        ),
      ),
    ),
    sr: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
        ),
      ),
    ),
    t: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description(
        "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
      ),
    ),
    tid: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('TraceID holds the hex encoded 128 random bits ID of the correlated trace.'),
    ),
    y: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.array(
              v.object({
                ac: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                    v.description(
                      'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
                    ),
                  ),
                ),
                c: v.optional(
                  v.pipe(
                    v.nullable(
                      v.partial(
                        v.object({
                          dt: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  ad: v.pipe(
                                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                    v.description(
                                      "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
                                    ),
                                  ),
                                  po: v.pipe(
                                    v.nullable(v.pipe(v.number(), v.integer())),
                                    v.description(
                                      'Port is the destination network port (e.g. 443)',
                                    ),
                                  ),
                                  se: v.pipe(
                                    v.nullable(
                                      v.object({
                                        n: v.optional(
                                          v.pipe(
                                            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                            v.description(
                                              "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                                            ),
                                          ),
                                        ),
                                        rc: v.pipe(
                                          v.pipe(v.string(), v.maxCodePoints(1024)),
                                          v.description(
                                            "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                                          ),
                                        ),
                                        t: v.optional(
                                          v.pipe(
                                            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                            v.description(
                                              'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                                            ),
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('Service describes the destination service'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Destination contains contextual data about the destination of spans',
                            ),
                          ),
                          g: v.pipe(
                            v.nullable(
                              v.record(
                                v.string(),
                                v.nullable(
                                  v.union([
                                    v.pipe(v.string(), v.maxCodePoints(1024)),
                                    v.boolean(),
                                    v.number(),
                                  ]),
                                ),
                              ),
                            ),
                            v.description(
                              'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                            ),
                          ),
                          h: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  mt: v.pipe(
                                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                    v.description(
                                      'Method holds information about the method of the HTTP request.',
                                    ),
                                  ),
                                  r: v.pipe(
                                    v.nullable(
                                      v.partial(
                                        v.object({
                                          dbs: v.pipe(
                                            v.nullable(v.pipe(v.number(), v.integer())),
                                            v.description(
                                              'DecodedBodySize holds the size of the decoded payload.',
                                            ),
                                          ),
                                          ebs: v.pipe(
                                            v.nullable(v.pipe(v.number(), v.integer())),
                                            v.description(
                                              'EncodedBodySize holds the size of the encoded payload.',
                                            ),
                                          ),
                                          ts: v.pipe(
                                            v.nullable(v.pipe(v.number(), v.integer())),
                                            v.description(
                                              'TransferSize holds the total size of the payload.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                                    ),
                                  ),
                                  sc: v.pipe(
                                    v.nullable(v.pipe(v.number(), v.integer())),
                                    v.description(
                                      'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
                                    ),
                                  ),
                                  url: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'URL is the raw url of the correlating HTTP request.',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'HTTP contains contextual information when the span concerns an HTTP request.',
                            ),
                          ),
                          se: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  a: v.pipe(
                                    v.nullable(
                                      v.partial(
                                        v.object({
                                          n: v.pipe(
                                            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                            v.description(
                                              'Name of the APM agent capturing information.',
                                            ),
                                          ),
                                          ve: v.pipe(
                                            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                                            v.description(
                                              'Version of the APM agent capturing information.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Agent holds information about the APM agent capturing the event.',
                                    ),
                                  ),
                                  n: v.pipe(
                                    v.nullable(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^[a-zA-Z0-9 _-]+$/),
                                        v.maxCodePoints(1024),
                                      ),
                                    ),
                                    v.description('Name of the monitored service.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('Context holds arbitrary contextual information for the event.'),
                  ),
                ),
                d: v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description('Duration of the span in milliseconds'),
                ),
                id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description('ID holds the hex encoded 64 random bits ID of the event.'),
                ),
                n: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description(
                    'Name is the generic designation of a span in the scope of a transaction.',
                  ),
                ),
                o: v.optional(
                  v.pipe(
                    v.nullable(v.picklist(['success', 'failure', 'unknown'])),
                    v.description(
                      'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
                    ),
                  ),
                ),
                pi: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
                    ),
                  ),
                ),
                s: v.pipe(
                  v.number(),
                  v.description(
                    "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
                  ),
                ),
                sr: v.optional(
                  v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'SampleRate applied to the monitored service at the time where this span was recorded.',
                    ),
                  ),
                ),
                st: v.optional(
                  v.pipe(
                    v.nullable(
                      v.pipe(
                        v.array(
                          v.object({
                            ap: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description("AbsPath is the absolute path of the frame's file."),
                              ),
                            ),
                            cli: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description("ContextLine is the line from the frame's file."),
                              ),
                            ),
                            cn: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description('Classname of the frame.'),
                              ),
                            ),
                            co: v.optional(
                              v.pipe(
                                v.nullable(v.pipe(v.number(), v.integer())),
                                v.description('ColumnNumber of the frame.'),
                              ),
                            ),
                            f: v.pipe(
                              v.string(),
                              v.description("Filename is the relative name of the frame's file."),
                            ),
                            fn: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description('Function represented by the frame.'),
                              ),
                            ),
                            li: v.optional(
                              v.pipe(
                                v.nullable(v.pipe(v.number(), v.integer())),
                                v.description('LineNumber of the frame.'),
                              ),
                            ),
                            mo: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description('Module to which the frame belongs to.'),
                              ),
                            ),
                            poc: v.optional(
                              v.pipe(
                                v.nullable(v.pipe(v.array(v.string()), v.minLength(0))),
                                v.description(
                                  "PostContext is a slice of code lines immediately before the line from the frame's file.",
                                ),
                              ),
                            ),
                            prc: v.optional(
                              v.pipe(
                                v.nullable(v.pipe(v.array(v.string()), v.minLength(0))),
                                v.description(
                                  "PreContext is a slice of code lines immediately after the line from the frame's file.",
                                ),
                              ),
                            ),
                          }),
                        ),
                        v.minLength(0),
                      ),
                    ),
                    v.description('Stacktrace connected to this span event.'),
                  ),
                ),
                su: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
                    v.description(
                      'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
                    ),
                  ),
                ),
                sy: v.optional(
                  v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'Sync indicates whether the span was executed synchronously or asynchronously.',
                    ),
                  ),
                ),
                t: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description(
                    "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
                  ),
                ),
              }),
            ),
            v.minLength(0),
          ),
        ),
        v.description('Spans is a collection of spans related to this transaction.'),
      ),
    ),
    yc: v.pipe(
      v.object({
        dd: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
            ),
          ),
        ),
        sd: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Started is the number of correlated spans that are recorded.'),
        ),
      }),
      v.description('SpanCount counts correlated spans.'),
    ),
  }),
  v.metadata({ ref: 'transaction-2' }),
)

export type Transaction2 = v.InferOutput<typeof Transaction2Schema>

export const TransactionEventv3Schema = v.pipe(
  v.object({ transaction: Transaction2Schema }),
  v.metadata({ ref: 'TransactionEventv3' }),
)

export type TransactionEventv3 = v.InferOutput<typeof TransactionEventv3Schema>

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
        v.pipe(
          v.partial(
            v.object({
              build_date: v.string(),
              build_sha: v.string(),
              publish_ready: v.boolean(),
              version: v.string(),
            }),
          ),
          v.description(
            'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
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
