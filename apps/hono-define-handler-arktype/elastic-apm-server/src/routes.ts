import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type(type({ exception: type({}) }))
  .or(type({ log: type({}) }))
  .describe(
    'errorEvent represents an error or a logged error message, captured by an APM agent in a monitored service.',
  )

export type Error = typeof ErrorSchema.infer

export const ErrorEventSchema = type({ error: ErrorSchema }).describe(
  'Errors are events that occur in a monitored service and correspond to an error or a logged message captured by an agent.\n',
)

export type ErrorEvent = typeof ErrorEventSchema.infer

export const MetadataSchema = type({
  'cloud?': type(
    type({
      'account?': type(
        type({
          'id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('ID of the cloud account.'),
          'name?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Name of the cloud account.'),
        }),
      )
        .or('null')
        .describe('Account where the monitored service is running.'),
      'availability_zone?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('AvailabilityZone where the monitored service is running, e.g. us-east-1a'),
      'instance?': type(
        type({
          'id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('ID of the cloud instance.'),
          'name?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Name of the cloud instance.'),
        }),
      )
        .or('null')
        .describe('Instance on which the monitored service is running.'),
      'machine?': type(
        type({
          'type?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('ID of the cloud machine.'),
        }),
      )
        .or('null')
        .describe('Machine on which the monitored service is running.'),
      'project?': type(
        type({
          'id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('ID of the cloud project.'),
          'name?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Name of the cloud project.'),
        }),
      )
        .or('null')
        .describe('Project in which the monitored service is running.'),
      provider: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Provider that is used, e.g. aws, azure, gcp, digitalocean.'),
      'region?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Region where the monitored service is running, e.g. us-east-1'),
      'service?': type(
        type({
          'name?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe(
              'Name of the cloud service, intended to distinguish services running on different platforms within a provider, eg AWS EC2 vs Lambda, GCP GCE vs App Engine, Azure VM vs App Server.',
            ),
        }),
      )
        .or('null')
        .describe('Service that is monitored on cloud'),
    }),
  )
    .or('null')
    .describe('Cloud metadata about where the monitored service is running.'),
  'labels?': type(
    type({
      '[string]': type(
        type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          ).or('boolean'),
        ).or('number'),
      ).or('null'),
    }),
  )
    .or('null')
    .describe(
      'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
    ),
  'network?': type(
    type({
      'connection?': type(
        type({
          'type?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          ).or('null'),
        }),
      ).or('null'),
    }),
  )
    .or('null')
    .describe(
      'Network holds information about the network over which the monitored service is communicating.',
    ),
  'process?': type(
    type({
      'argv?': type(type('string[]').and(type('unknown[] >= 0')))
        .or('null')
        .describe('Argv holds the command line arguments used to start this process.'),
      pid: type('number.integer').describe('PID holds the process ID of the service.'),
      'ppid?': type('number.integer | null').describe(
        'Ppid holds the parent process ID of the service.',
      ),
      'title?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Title is the process title. It can be the same as process name.'),
    }),
  )
    .or('null')
    .describe('Process metadata about the monitored service.'),
  service: type({
    agent: type({
      'activation_method?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('ActivationMethod of the APM agent capturing information.'),
      'ephemeral_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('EphemeralID is a free format ID used for metrics correlation by agents'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Name of the APM agent capturing information.'),
      version: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Version of the APM agent capturing information.'),
    }).describe('Agent holds information about the APM agent capturing the event.'),
    'environment?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    )
      .or('null')
      .describe(
        'Environment in which the monitored service is running, e.g. `production` or `staging`.',
      ),
    'framework?': type(
      type({
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe('Name of the used framework'),
        'version?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe('Version of the used framework'),
      }),
    )
      .or('null')
      .describe('Framework holds information about the framework used in the monitored service.'),
    'id?': type('string | null').describe('ID holds a unique identifier for the running service.'),
    'language?': type(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the used programming language'),
        'version?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe('Version of the used programming language'),
      }),
    )
      .or('null')
      .describe(
        'Language holds information about the programming language of the monitored service.',
      ),
    name: type('string')
      .and(/^[a-zA-Z0-9 _-]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
      .describe('Name of the monitored service.'),
    'node?': type(
      type({
        'configured_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe('Name of the service node'),
      }),
    )
      .or('null')
      .describe('Node must be a unique meaningful name of the service node.'),
    'runtime?': type(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the language runtime'),
        version: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the language runtime'),
      }),
    )
      .or('null')
      .describe(
        'Runtime holds information about the language runtime running the monitored service',
      ),
    'version?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    )
      .or('null')
      .describe('Version of the monitored service.'),
  }).describe('Service metadata about the monitored service.'),
  'system?': type(
    type({
      'architecture?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Architecture of the system the monitored service is running on.'),
      'configured_hostname?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe(
          "ConfiguredHostname is the configured name of the host the monitored service is running on. It should only be sent when configured by the user. If given, it is used as the event's hostname.",
        ),
      'container?': type(
        type({
          'id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('ID of the container the monitored service is running in.'),
        }),
      )
        .or('null')
        .describe("Container holds the system's container ID if available."),
      'detected_hostname?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe(
          "DetectedHostname is the hostname detected by the APM agent. It usually contains what the hostname command returns on the host machine. It will be used as the event's hostname if ConfiguredHostname is not present.",
        ),
      'host_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe(
          'The OpenTelemetry semantic conventions compliant "host.id" attribute, if available.',
        ),
      'hostname?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe(
          'Deprecated: Use ConfiguredHostname and DetectedHostname instead. DeprecatedHostname is the host name of the system the service is running on. It does not distinguish between configured and detected hostname and therefore is deprecated and only used if no other hostname information is available.',
        ),
      'kubernetes?': type(
        type({
          'namespace?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Namespace of the Kubernetes resource the monitored service is run on.'),
          'node?': type(
            type({
              'name?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the Kubernetes Node'),
            }),
          )
            .or('null')
            .describe('Node related information'),
          'pod?': type(
            type({
              'name?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the Kubernetes Pod'),
              'uid?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('UID is the system-generated string uniquely identifying the Pod.'),
            }),
          )
            .or('null')
            .describe('Pod related information'),
        }),
      )
        .or('null')
        .describe('Kubernetes system information if the monitored service runs on Kubernetes.'),
      'platform?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Platform name of the system platform the monitored service is running on.'),
    }),
  )
    .or('null')
    .describe('System metadata'),
  'user?': type(
    type({
      'domain?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Domain of the logged in user'),
      'email?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Email of the user.'),
      'id?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        ).or('number.integer'),
      )
        .or('null')
        .describe('ID identifies the logged in user, e.g. can be the primary key of the user'),
      'username?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Name of the user.'),
    }),
  )
    .or('null')
    .describe('User metadata, which can be overwritten on a per event basis.'),
})

export type Metadata = typeof MetadataSchema.infer

export const MetadataEventSchema = type({ metadata: MetadataSchema }).describe(
  'Every new connection to the APM Server starts with a metadata stanza. This provides general metadata concerning the other objects in the stream. Rather than send this metadata information from the agent multiple times, the APM Server hangs on to this information and applies it to other objects in the stream as necessary. TIP: Metadata is stored under context when viewing documents in Elasticsearch. APM agents automatically read Kubernetes data and send it to the APM Server. In most instances, agents are able to read this data from inside the container. If this is not the case, or if you wish to override this data, you can set environment variables for the agents to read. These environment variable are set via the Kubernetes Downward API. \n',
)

export type MetadataEvent = typeof MetadataEventSchema.infer

export const MetricsetSchema = type({
  'faas?': type(
    type({
      'coldstart?': type('boolean | null').describe(
        'Indicates whether a function invocation was a cold start or not.',
      ),
      'execution?': type('string | null').describe('The request id of the function invocation.'),
      'id?': type('string | null').describe(
        'A unique identifier of the invoked serverless function.',
      ),
      'name?': type('string | null').describe('The lambda function name.'),
      'trigger?': type(
        type({
          'request_id?': type('string | null').describe('The id of the origin trigger request.'),
          'type?': type('string | null').describe('The trigger type.'),
        }),
      )
        .or('null')
        .describe('Trigger attributes.'),
      'version?': type('string | null').describe('The lambda function version.'),
    }),
  )
    .or('null')
    .describe('FAAS holds fields related to Function as a Service events.'),
  samples: type({})
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          !new RegExp('^[^*"]*$').test(key) ||
          type(type(type({ value: 'number' })).or(type({ values: 'unknown[]' })))
            .or('null')
            .allows(value),
      ),
    )
    .narrow((data) => Object.keys(data).every((key) => new RegExp('^[^*"]*$').test(key)))
    .describe('Samples hold application metrics collected from the agent.'),
  'service?': type(
    type({
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Name of the correlated service.'),
      'version?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Version of the correlated service.'),
    }),
  )
    .or('null')
    .describe('Service holds selected information about the correlated service.'),
  'span?': type(
    type({
      'subtype?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)'),
      'type?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe(
          "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
        ),
    }),
  )
    .or('null')
    .describe('Span holds selected information about the correlated transaction.'),
  'tags?': type(
    type({
      '[string]': type(
        type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          ).or('boolean'),
        ).or('number'),
      ).or('null'),
    }),
  )
    .or('null')
    .describe(
      'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
    ),
  'timestamp?': type('number.integer | null').describe(
    'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
  ),
  'transaction?': type(
    type({
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Name of the correlated transaction.'),
      'type?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe(
          "Type expresses the correlated transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
        ),
    }),
  )
    .or('null')
    .describe('Transaction holds selected information about the correlated transaction.'),
})

export type Metricset = typeof MetricsetSchema.infer

export const MetricSetEventSchema = type({ metricset: MetricsetSchema }).describe(
  'Metric sets are events that contain application metric data captured by an APM agent. \n',
)

export type MetricSetEvent = typeof MetricSetEventSchema.infer

export const SpanSchema = type(type({ start: 'number' })).or(type({ timestamp: 'number.integer' }))

export type Span = typeof SpanSchema.infer

export const SpanEventSchema = type({ span: SpanSchema }).describe(
  'Spans are events captured by an agent occurring in a monitored service.\n',
)

export type SpanEvent = typeof SpanEventSchema.infer

export const TransactionSchema = type({
  'context?': type(
    type({
      'cloud?': type(
        type({
          'origin?': type(
            type({
              'account?': type(
                type({
                  'id?': type('string | null').describe(
                    'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                  ),
                }),
              )
                .or('null')
                .describe(
                  'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                ),
              'provider?': type('string | null').describe('Name of the cloud provider.'),
              'region?': type('string | null').describe(
                'Region in which this host, resource, or service is located.',
              ),
              'service?': type(
                type({
                  'name?': type('string | null').describe(
                    'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                  ),
                }),
              )
                .or('null')
                .describe(
                  'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                ),
            }),
          )
            .or('null')
            .describe('Origin contains the self-nested field groups for cloud.'),
        }),
      )
        .or('null')
        .describe(
          'Cloud holds fields related to the cloud or infrastructure the events are coming from.',
        ),
      'custom?': type(type({}))
        .or('null')
        .describe(
          'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
        ),
      'message?': type(
        type({
          'age?': type(
            type({
              'ms?': type('number.integer | null').describe('Age of the message in milliseconds.'),
            }),
          )
            .or('null')
            .describe(
              "Age of the message. If the monitored messaging framework provides a timestamp for the message, agents may use it. Otherwise, the sending agent can add a timestamp in milliseconds since the Unix epoch to the message's metadata to be retrieved by the receiving agent. If a timestamp is not available, agents should omit this field.",
            ),
          'body?': type('string | null').describe(
            'Body of the received message, similar to an HTTP request body',
          ),
          'headers?': type(
            type({})
              .narrow((data) =>
                Object.entries(data).every(
                  ([key, value]) =>
                    !new RegExp('[.*]*$').test(key) || type('string | null').allows(value),
                ),
              )
              .narrow((data) => Object.keys(data).every((key) => new RegExp('[.*]*$').test(key))),
          )
            .or('null')
            .describe('Headers received with the message, similar to HTTP request headers.'),
          'queue?': type(
            type({
              'name?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe(
                  'Name holds the name of the message queue where the message is received.',
                ),
            }),
          )
            .or('null')
            .describe(
              'Queue holds information about the message queue where the message is received.',
            ),
          'routing_key?': type('string | null').describe(
            'RoutingKey holds the optional routing key of the received message as set on the queuing system, such as in RabbitMQ.',
          ),
        }),
      )
        .or('null')
        .describe(
          'Message holds details related to message receiving and publishing if the captured event integrates with a messaging system',
        ),
      'page?': type(
        type({
          'referer?': type('string | null').describe(
            "Referer holds the URL of the page that 'linked' to the current page.",
          ),
          'url?': type('string | null').describe('URL of the current page'),
        }),
      )
        .or('null')
        .describe(
          'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
        ),
      'request?': type(
        type({
          'body?': type('string | null').describe(
            'Body only contais the request bod, not the query string information. It can either be a dictionary (for standard HTTP requests) or a raw request body.',
          ),
          'cookies?': type(type({}))
            .or('null')
            .describe('Cookies used by the request, parsed as key-value objects.'),
          'env?': type(type({}))
            .or('null')
            .describe(
              'Env holds environment variable information passed to the monitored service.',
            ),
          'headers?': type(
            type({})
              .narrow((data) =>
                Object.entries(data).every(
                  ([key, value]) =>
                    !new RegExp('[.*]*$').test(key) || type('string | null').allows(value),
                ),
              )
              .narrow((data) => Object.keys(data).every((key) => new RegExp('[.*]*$').test(key))),
          )
            .or('null')
            .describe(
              'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
            ),
          'http_version?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('HTTPVersion holds information about the used HTTP version.'),
          method: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('Method holds information about the method of the HTTP request.'),
          'socket?': type(
            type({
              'encrypted?': type('boolean | null').describe(
                'Encrypted indicates whether a request was sent as TLS/HTTPS request. DEPRECATED: this field will be removed in a future release.',
              ),
              'remote_address?': type('string | null').describe(
                "RemoteAddress holds the network address sending the request. It should be obtained through standard APIs and not be parsed from any headers like 'Forwarded'.",
              ),
            }),
          )
            .or('null')
            .describe(
              'Socket holds information related to the recorded request, such as whether or not data were encrypted and the remote address.',
            ),
          'url?': type(
            type({
              'full?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe(
                  'Full, possibly agent-assembled URL of the request, e.g. https://example.com:443/search?q=elasticsearch#top.',
                ),
              'hash?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe("Hash of the request URL, e.g. 'top'"),
              'hostname?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe("Hostname information of the request, e.g. 'example.com'.\""),
              'pathname?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe("Path of the request, e.g. '/search'"),
              'port?': type(
                type(
                  type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                  ),
                ).or('number.integer'),
              )
                .or('null')
                .describe("Port of the request, e.g. '443'. Can be sent as string or int."),
              'protocol?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe("Protocol information for the recorded request, e.g. 'https:'."),
              'raw?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe(
                  'Raw unparsed URL of the HTTP request line, e.g https://example.com:443/search?q=elasticsearch. This URL may be absolute or relative. For more details, see https://www.w3.org/Protocols/rfc2616/rfc2616-sec5.html#sec5.1.2.',
                ),
              'search?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe(
                  'Search contains the query string information of the request. It is expected to have values delimited by ampersands.',
                ),
            }),
          )
            .or('null')
            .describe('URL holds information sucha as the raw URL, scheme, host and path.'),
        }),
      )
        .or('null')
        .describe(
          'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
        ),
      'response?': type(
        type({
          'decoded_body_size?': type('number.integer | null').describe(
            'DecodedBodySize holds the size of the decoded payload.',
          ),
          'encoded_body_size?': type('number.integer | null').describe(
            'EncodedBodySize holds the size of the encoded payload.',
          ),
          'finished?': type('boolean | null').describe(
            'Finished indicates whether the response was finished or not.',
          ),
          'headers?': type(
            type({})
              .narrow((data) =>
                Object.entries(data).every(
                  ([key, value]) =>
                    !new RegExp('[.*]*$').test(key) || type('string | null').allows(value),
                ),
              )
              .narrow((data) => Object.keys(data).every((key) => new RegExp('[.*]*$').test(key))),
          )
            .or('null')
            .describe('Headers holds the http headers sent in the http response.'),
          'headers_sent?': type('boolean | null').describe(
            'HeadersSent indicates whether http headers were sent.',
          ),
          'status_code?': type('number.integer | null').describe(
            'StatusCode sent in the http response.',
          ),
          'transfer_size?': type('number.integer | null').describe(
            'TransferSize holds the total size of the payload.',
          ),
        }),
      )
        .or('null')
        .describe(
          'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
        ),
      'service?': type(
        type({
          'agent?': type(
            type({
              'ephemeral_id?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('EphemeralID is a free format ID used for metrics correlation by agents'),
              'name?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the APM agent capturing information.'),
              'version?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Version of the APM agent capturing information.'),
            }),
          )
            .or('null')
            .describe('Agent holds information about the APM agent capturing the event.'),
          'environment?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe(
              'Environment in which the monitored service is running, e.g. `production` or `staging`.',
            ),
          'framework?': type(
            type({
              'name?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the used framework'),
              'version?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Version of the used framework'),
            }),
          )
            .or('null')
            .describe(
              'Framework holds information about the framework used in the monitored service.',
            ),
          'id?': type('string | null').describe('ID holds a unique identifier for the service.'),
          'language?': type(
            type({
              'name?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the used programming language'),
              'version?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Version of the used programming language'),
            }),
          )
            .or('null')
            .describe(
              'Language holds information about the programming language of the monitored service.',
            ),
          'name?': type(
            type('string')
              .and(/^[a-zA-Z0-9 _-]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          )
            .or('null')
            .describe('Name of the monitored service.'),
          'node?': type(
            type({
              'configured_name?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the service node'),
            }),
          )
            .or('null')
            .describe('Node must be a unique meaningful name of the service node.'),
          'origin?': type(
            type({
              'id?': type('string | null').describe(
                'Immutable id of the service emitting this event.',
              ),
              'name?': type('string | null').describe(
                'Immutable name of the service emitting this event.',
              ),
              'version?': type('string | null').describe(
                'The version of the service the data was collected from.',
              ),
            }),
          )
            .or('null')
            .describe('Origin contains the self-nested field groups for service.'),
          'runtime?': type(
            type({
              'name?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the language runtime'),
              'version?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Version of the language runtime'),
            }),
          )
            .or('null')
            .describe(
              'Runtime holds information about the language runtime running the monitored service',
            ),
          'target?': type(type(type({ type: 'string' })).or(type({ name: 'string' })))
            .or('null')
            .describe(
              'Target holds information about the outgoing service in case of an outgoing event',
            ),
          'version?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Version of the monitored service.'),
        }),
      )
        .or('null')
        .describe(
          'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
        ),
      'tags?': type(
        type({
          '[string]': type(
            type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              ).or('boolean'),
            ).or('number'),
          ).or('null'),
        }),
      )
        .or('null')
        .describe(
          'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
        ),
      'user?': type(
        type({
          'domain?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Domain of the logged in user'),
          'email?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Email of the user.'),
          'id?': type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
            ).or('number.integer'),
          )
            .or('null')
            .describe('ID identifies the logged in user, e.g. can be the primary key of the user'),
          'username?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Name of the user.'),
        }),
      )
        .or('null')
        .describe(
          "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
        ),
    }),
  )
    .or('null')
    .describe('Context holds arbitrary contextual information for the event.'),
  'dropped_spans_stats?': type(
    type(
      type(
        type({
          'destination_service_resource?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe(
              "DestinationServiceResource identifies the destination service resource being operated on. e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name'.",
            ),
          'duration?': type(
            type({
              'count?': type('number.integer >= 1 | null').describe(
                'Count holds the number of times the dropped span happened.',
              ),
              'sum?': type(
                type({
                  'us?': type('number.integer >= 0 | null').describe(
                    'Us represents the summation of the span duration.',
                  ),
                }),
              )
                .or('null')
                .describe("Sum holds dimensions about the dropped span's duration."),
            }),
          )
            .or('null')
            .describe('Duration holds duration aggregations about the dropped span.'),
          'outcome?': type("'success' | 'failure' | 'unknown' | null").describe(
            'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
          ),
          'service_target_name?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
            ),
          )
            .or('null')
            .describe(
              'ServiceTargetName identifies the instance name of the target service being operated on',
            ),
          'service_target_type?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
            ),
          )
            .or('null')
            .describe(
              "ServiceTargetType identifies the type of the target service being operated on e.g. 'oracle', 'rabbitmq'",
            ),
        }),
      ).array(),
    ).and(type('unknown[] >= 0')),
  )
    .or('null')
    .describe(
      'DroppedSpanStats holds information about spans that were dropped (for example due to transaction_max_spans or exit_span_min_duration).',
    ),
  duration: type('number >= 0').describe(
    'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
  ),
  'experience?': type(
    type({
      'cls?': type('number >= 0 | null').describe(
        'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
      ),
      'fid?': type('number >= 0 | null').describe(
        'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
      ),
      'longtask?': type(
        type({
          count: type('number.integer >= 0').describe('Count is the total number of of longtasks.'),
          max: type('number >= 0').describe('Max longtask duration'),
          sum: type('number >= 0').describe('Sum of longtask durations'),
        }),
      )
        .or('null')
        .describe('Longtask holds longtask duration/count metrics.'),
      'tbt?': type('number >= 0 | null').describe(
        'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
      ),
    }),
  )
    .or('null')
    .describe(
      'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
    ),
  'faas?': type(
    type({
      'coldstart?': type('boolean | null').describe(
        'Indicates whether a function invocation was a cold start or not.',
      ),
      'execution?': type('string | null').describe('The request id of the function invocation.'),
      'id?': type('string | null').describe(
        'A unique identifier of the invoked serverless function.',
      ),
      'name?': type('string | null').describe('The lambda function name.'),
      'trigger?': type(
        type({
          'request_id?': type('string | null').describe('The id of the origin trigger request.'),
          'type?': type('string | null').describe('The trigger type.'),
        }),
      )
        .or('null')
        .describe('Trigger attributes.'),
      'version?': type('string | null').describe('The lambda function version.'),
    }),
  )
    .or('null')
    .describe('FAAS holds fields related to Function as a Service events.'),
  id: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('ID holds the hex encoded 64 random bits ID of the event.'),
  'links?': type(
    type(
      type(
        type({
          span_id: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('SpanID holds the ID of the linked span.'),
          trace_id: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe("TraceID holds the ID of the linked span's trace."),
        }),
      ).array(),
    ).and(type('unknown[] >= 0')),
  )
    .or('null')
    .describe('Links holds links to other spans, potentially in other traces.'),
  'marks?': type(type({ '[string]': type(type({ '[string]': 'number | null' })).or('null') }))
    .or('null')
    .describe(
      'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
    ),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe(
      "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
    ),
  'otel?': type(
    type({
      'attributes?': type(type({}))
        .or('null')
        .describe('Attributes hold the unmapped OpenTelemetry attributes.'),
      'span_kind?': type('string | null').describe(
        'SpanKind holds the incoming OpenTelemetry span kind.',
      ),
    }),
  )
    .or('null')
    .describe('OTel contains unmapped OpenTelemetry attributes.'),
  'outcome?': type("'success' | 'failure' | 'unknown' | null").describe(
    "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
  ),
  'parent_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe(
      'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
    ),
  'result?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe(
      "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
    ),
  'sample_rate?': type('number | null').describe(
    'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
  ),
  'sampled?': type('boolean | null').describe(
    'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
  ),
  'session?': type(
    type({
      id: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('ID holds a session ID for grouping a set of related transactions.'),
      'sequence?': type('number.integer >= 1 | null').describe(
        'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
      ),
    }),
  )
    .or('null')
    .describe('Session holds optional transaction session information for RUM.'),
  span_count: type({
    'dropped?': type('number.integer | null').describe(
      'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
    ),
    started: type('number.integer').describe(
      'Started is the number of correlated spans that are recorded.',
    ),
  }).describe('SpanCount counts correlated spans.'),
  'timestamp?': type('number.integer | null').describe(
    'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
  ),
  trace_id: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('TraceID holds the hex encoded 128 random bits ID of the correlated trace.'),
  type: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
    ),
})

export type Transaction = typeof TransactionSchema.infer

export const TransactionEventSchema = type({ transaction: TransactionSchema }).describe(
  'Transactions are events corresponding to an incoming request or similar task occurring in a monitored service.\n',
)

export type TransactionEvent = typeof TransactionEventSchema.infer

export const Error2Schema = type(type({ ex: type({}) })).or(type({ log: type({}) }))

export type Error2 = typeof Error2Schema.infer

export const ErrorEventv3Schema = type({ error: Error2Schema })

export type ErrorEventv3 = typeof ErrorEventv3Schema.infer

export const Metadata2Schema = type({
  'l?': type(
    type({
      '[string]': type(
        type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          ).or('boolean'),
        ).or('number'),
      ).or('null'),
    }),
  )
    .or('null')
    .describe(
      'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
    ),
  'n?': type(
    type({
      'c?': type(
        type({
          't?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          ).or('null'),
        }),
      ).or('null'),
    }),
  )
    .or('null')
    .describe(
      'Network holds information about the network over which the monitored service is communicating.',
    ),
  se: type({
    a: type({
      n: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Name of the APM agent capturing information.'),
      ve: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Version of the APM agent capturing information.'),
    }).describe('Agent holds information about the APM agent capturing the event.'),
    'en?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    )
      .or('null')
      .describe(
        'Environment in which the monitored service is running, e.g. `production` or `staging`.',
      ),
    'fw?': type(
      type({
        'n?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe('Name of the used framework'),
        've?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe('Version of the used framework'),
      }),
    )
      .or('null')
      .describe('Framework holds information about the framework used in the monitored service.'),
    'la?': type(
      type({
        n: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the used programming language'),
        've?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .or('null')
          .describe('Version of the used programming language'),
      }),
    )
      .or('null')
      .describe(
        'Language holds information about the programming language of the monitored service.',
      ),
    n: type('string')
      .and(/^[a-zA-Z0-9 _-]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
      .describe('Name of the monitored service.'),
    'ru?': type(
      type({
        n: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the language runtime'),
        ve: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the language runtime'),
      }),
    )
      .or('null')
      .describe(
        'Runtime holds information about the language runtime running the monitored service',
      ),
    've?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    )
      .or('null')
      .describe('Version of the monitored service.'),
  }).describe('Service metadata about the monitored service.'),
  'u?': type(
    type({
      'em?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Email of the user.'),
      'id?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        ).or('number.integer'),
      )
        .or('null')
        .describe('ID identifies the logged in user, e.g. can be the primary key of the user'),
      'ud?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Domain of the user'),
      'un?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('Name of the user.'),
    }),
  )
    .or('null')
    .describe('User metadata, which can be overwritten on a per event basis.'),
})

export type Metadata2 = typeof Metadata2Schema.infer

export const MetadataEventv3Schema = type({ metadata: Metadata2Schema })

export type MetadataEventv3 = typeof MetadataEventv3Schema.infer

export const Span2Schema = type({
  'ac?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe(
      'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
    ),
  'c?': type(
    type({
      'dt?': type(
        type({
          'ad?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe(
              "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
            ),
          'po?': type('number.integer | null').describe(
            'Port is the destination network port (e.g. 443)',
          ),
          'se?': type(
            type({
              'n?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe(
                  "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                ),
              rc: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe(
                  "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                ),
              't?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe(
                  'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                ),
            }),
          )
            .or('null')
            .describe('Service describes the destination service'),
        }),
      )
        .or('null')
        .describe('Destination contains contextual data about the destination of spans'),
      'g?': type(
        type({
          '[string]': type(
            type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              ).or('boolean'),
            ).or('number'),
          ).or('null'),
        }),
      )
        .or('null')
        .describe(
          'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
        ),
      'h?': type(
        type({
          'mt?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Method holds information about the method of the HTTP request.'),
          'r?': type(
            type({
              'dbs?': type('number.integer | null').describe(
                'DecodedBodySize holds the size of the decoded payload.',
              ),
              'ebs?': type('number.integer | null').describe(
                'EncodedBodySize holds the size of the encoded payload.',
              ),
              'ts?': type('number.integer | null').describe(
                'TransferSize holds the total size of the payload.',
              ),
            }),
          )
            .or('null')
            .describe(
              'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
            ),
          'sc?': type('number.integer | null').describe(
            'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
          ),
          'url?': type('string | null').describe(
            'URL is the raw url of the correlating HTTP request.',
          ),
        }),
      )
        .or('null')
        .describe('HTTP contains contextual information when the span concerns an HTTP request.'),
      'se?': type(
        type({
          'a?': type(
            type({
              'n?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the APM agent capturing information.'),
              've?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Version of the APM agent capturing information.'),
            }),
          )
            .or('null')
            .describe('Agent holds information about the APM agent capturing the event.'),
          'n?': type(
            type('string')
              .and(/^[a-zA-Z0-9 _-]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          )
            .or('null')
            .describe('Name of the monitored service.'),
        }),
      )
        .or('null')
        .describe(
          'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
        ),
    }),
  )
    .or('null')
    .describe('Context holds arbitrary contextual information for the event.'),
  d: type('number >= 0').describe('Duration of the span in milliseconds'),
  id: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('ID holds the hex encoded 64 random bits ID of the event.'),
  n: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Name is the generic designation of a span in the scope of a transaction.'),
  'o?': type("'success' | 'failure' | 'unknown' | null").describe(
    'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
  ),
  'pi?': type('number.integer | null').describe(
    'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
  ),
  s: type('number').describe(
    "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
  ),
  'sr?': type('number | null').describe(
    'SampleRate applied to the monitored service at the time where this span was recorded.',
  ),
  'st?': type(
    type(
      type(
        type({
          'ap?': type('string | null').describe(
            "AbsPath is the absolute path of the frame's file.",
          ),
          'cli?': type('string | null').describe("ContextLine is the line from the frame's file."),
          'cn?': type('string | null').describe('Classname of the frame.'),
          'co?': type('number.integer | null').describe('ColumnNumber of the frame.'),
          f: type('string').describe("Filename is the relative name of the frame's file."),
          'fn?': type('string | null').describe('Function represented by the frame.'),
          'li?': type('number.integer | null').describe('LineNumber of the frame.'),
          'mo?': type('string | null').describe('Module to which the frame belongs to.'),
          'poc?': type(type('string[]').and(type('unknown[] >= 0')))
            .or('null')
            .describe(
              "PostContext is a slice of code lines immediately before the line from the frame's file.",
            ),
          'prc?': type(type('string[]').and(type('unknown[] >= 0')))
            .or('null')
            .describe(
              "PreContext is a slice of code lines immediately after the line from the frame's file.",
            ),
        }),
      ).array(),
    ).and(type('unknown[] >= 0')),
  )
    .or('null')
    .describe('Stacktrace connected to this span event.'),
  'su?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe('Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)'),
  'sy?': type('boolean | null').describe(
    'Sync indicates whether the span was executed synchronously or asynchronously.',
  ),
  t: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
    ),
})

export type Span2 = typeof Span2Schema.infer

export const SpanEventv3Schema = type({ span: Span2Schema })

export type SpanEventv3 = typeof SpanEventv3Schema.infer

export const Transaction2Schema = type({
  'c?': type(
    type({
      'cu?': type(type({}))
        .or('null')
        .describe(
          'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
        ),
      'g?': type(
        type({
          '[string]': type(
            type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              ).or('boolean'),
            ).or('number'),
          ).or('null'),
        }),
      )
        .or('null')
        .describe(
          'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
        ),
      'p?': type(
        type({
          'rf?': type('string | null').describe(
            "Referer holds the URL of the page that 'linked' to the current page.",
          ),
          'url?': type('string | null').describe('URL of the current page'),
        }),
      )
        .or('null')
        .describe(
          'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
        ),
      'q?': type(
        type({
          'en?': type(type({}))
            .or('null')
            .describe(
              'Env holds environment variable information passed to the monitored service.',
            ),
          'he?': type(
            type({})
              .narrow((data) =>
                Object.entries(data).every(
                  ([key, value]) =>
                    !new RegExp('[.*]*$').test(key) || type('string | null').allows(value),
                ),
              )
              .narrow((data) => Object.keys(data).every((key) => new RegExp('[.*]*$').test(key))),
          )
            .or('null')
            .describe(
              'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
            ),
          'hve?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('HTTPVersion holds information about the used HTTP version.'),
          mt: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('Method holds information about the method of the HTTP request.'),
        }),
      )
        .or('null')
        .describe(
          'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
        ),
      'r?': type(
        type({
          'dbs?': type('number.integer | null').describe(
            'DecodedBodySize holds the size of the decoded payload.',
          ),
          'ebs?': type('number.integer | null').describe(
            'EncodedBodySize holds the size of the encoded payload.',
          ),
          'he?': type(
            type({})
              .narrow((data) =>
                Object.entries(data).every(
                  ([key, value]) =>
                    !new RegExp('[.*]*$').test(key) || type('string | null').allows(value),
                ),
              )
              .narrow((data) => Object.keys(data).every((key) => new RegExp('[.*]*$').test(key))),
          )
            .or('null')
            .describe('Headers holds the http headers sent in the http response.'),
          'sc?': type('number.integer | null').describe('StatusCode sent in the http response.'),
          'ts?': type('number.integer | null').describe(
            'TransferSize holds the total size of the payload.',
          ),
        }),
      )
        .or('null')
        .describe(
          'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
        ),
      'se?': type(
        type({
          'a?': type(
            type({
              'n?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the APM agent capturing information.'),
              've?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Version of the APM agent capturing information.'),
            }),
          )
            .or('null')
            .describe('Agent holds information about the APM agent capturing the event.'),
          'en?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe(
              'Environment in which the monitored service is running, e.g. `production` or `staging`.',
            ),
          'fw?': type(
            type({
              'n?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the used framework'),
              've?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Version of the used framework'),
            }),
          )
            .or('null')
            .describe(
              'Framework holds information about the framework used in the monitored service.',
            ),
          'la?': type(
            type({
              'n?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the used programming language'),
              've?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Version of the used programming language'),
            }),
          )
            .or('null')
            .describe(
              'Language holds information about the programming language of the monitored service.',
            ),
          'n?': type(
            type('string')
              .and(/^[a-zA-Z0-9 _-]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          )
            .or('null')
            .describe('Name of the monitored service.'),
          'ru?': type(
            type({
              'n?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Name of the language runtime'),
              've?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe('Version of the language runtime'),
            }),
          )
            .or('null')
            .describe(
              'Runtime holds information about the language runtime running the monitored service',
            ),
          've?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Version of the monitored service.'),
        }),
      )
        .or('null')
        .describe(
          'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
        ),
      'u?': type(
        type({
          'em?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Email of the user.'),
          'id?': type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
            ).or('number.integer'),
          )
            .or('null')
            .describe('ID identifies the logged in user, e.g. can be the primary key of the user'),
          'ud?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Domain of the user'),
          'un?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe('Name of the user.'),
        }),
      )
        .or('null')
        .describe(
          "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
        ),
    }),
  )
    .or('null')
    .describe('Context holds arbitrary contextual information for the event.'),
  d: type('number >= 0').describe(
    'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
  ),
  'exp?': type(
    type({
      'cls?': type('number >= 0 | null').describe(
        'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
      ),
      'fid?': type('number >= 0 | null').describe(
        'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
      ),
      'lt?': type(
        type({
          count: type('number.integer >= 0').describe('Count is the total number of of longtasks.'),
          max: type('number >= 0').describe('Max longtask duration'),
          sum: type('number >= 0').describe('Sum of longtask durations'),
        }),
      )
        .or('null')
        .describe('Longtask holds longtask duration/count metrics.'),
      'tbt?': type('number >= 0 | null').describe(
        'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
      ),
    }),
  )
    .or('null')
    .describe(
      'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
    ),
  id: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('ID holds the hex encoded 64 random bits ID of the event.'),
  'k?': type(type({ '[string]': type(type({ '[string]': 'number | null' })).or('null') }))
    .or('null')
    .describe(
      'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
    ),
  'me?': type(
    type(
      type(
        type({
          sa: type({
            'ysc?': type(
              type({
                v: type('number').describe('Value holds the value of a single metric sample.'),
              }),
            )
              .or('null')
              .describe("SpanSelfTimeCount holds the count of the related spans' self_time."),
            'yss?': type(
              type({
                v: type('number').describe('Value holds the value of a single metric sample.'),
              }),
            )
              .or('null')
              .describe("SpanSelfTimeSum holds the sum of the related spans' self_time."),
          }).describe('Samples hold application metrics collected from the agent.'),
          'y?': type(
            type({
              'su?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe(
                  'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
                ),
              't?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
              )
                .or('null')
                .describe(
                  "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
                ),
            }),
          )
            .or('null')
            .describe('Span holds selected information about the correlated transaction.'),
        }),
      ).array(),
    ).and(type('unknown[] >= 0')),
  )
    .or('null')
    .describe('Metricsets is a collection metrics related to this transaction.'),
  'n?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe(
      "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
    ),
  'o?': type("'success' | 'failure' | 'unknown' | null").describe(
    "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
  ),
  'pid?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe(
      'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
    ),
  'rt?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe(
      "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
    ),
  'ses?': type(
    type({
      id: type('string').describe(
        'ID holds a session ID for grouping a set of related transactions.',
      ),
      'seq?': type('number.integer >= 1 | null').describe(
        'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
      ),
    }),
  )
    .or('null')
    .describe('Session holds optional transaction session information for RUM.'),
  'sm?': type('boolean | null').describe(
    'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
  ),
  'sr?': type('number | null').describe(
    'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
  ),
  t: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
    ),
  tid: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('TraceID holds the hex encoded 128 random bits ID of the correlated trace.'),
  'y?': type(
    type(
      type(
        type({
          'ac?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe(
              'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
            ),
          'c?': type(
            type({
              'dt?': type(
                type({
                  'ad?': type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                    ),
                  )
                    .or('null')
                    .describe(
                      "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
                    ),
                  'po?': type('number.integer | null').describe(
                    'Port is the destination network port (e.g. 443)',
                  ),
                  'se?': type(
                    type({
                      'n?': type(
                        type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                        ),
                      )
                        .or('null')
                        .describe(
                          "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                        ),
                      rc: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                        )
                        .describe(
                          "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                        ),
                      't?': type(
                        type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                        ),
                      )
                        .or('null')
                        .describe(
                          'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                        ),
                    }),
                  )
                    .or('null')
                    .describe('Service describes the destination service'),
                }),
              )
                .or('null')
                .describe('Destination contains contextual data about the destination of spans'),
              'g?': type(
                type({
                  '[string]': type(
                    type(
                      type(
                        type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                        ),
                      ).or('boolean'),
                    ).or('number'),
                  ).or('null'),
                }),
              )
                .or('null')
                .describe(
                  'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                ),
              'h?': type(
                type({
                  'mt?': type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                    ),
                  )
                    .or('null')
                    .describe('Method holds information about the method of the HTTP request.'),
                  'r?': type(
                    type({
                      'dbs?': type('number.integer | null').describe(
                        'DecodedBodySize holds the size of the decoded payload.',
                      ),
                      'ebs?': type('number.integer | null').describe(
                        'EncodedBodySize holds the size of the encoded payload.',
                      ),
                      'ts?': type('number.integer | null').describe(
                        'TransferSize holds the total size of the payload.',
                      ),
                    }),
                  )
                    .or('null')
                    .describe(
                      'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                    ),
                  'sc?': type('number.integer | null').describe(
                    'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
                  ),
                  'url?': type('string | null').describe(
                    'URL is the raw url of the correlating HTTP request.',
                  ),
                }),
              )
                .or('null')
                .describe(
                  'HTTP contains contextual information when the span concerns an HTTP request.',
                ),
              'se?': type(
                type({
                  'a?': type(
                    type({
                      'n?': type(
                        type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                        ),
                      )
                        .or('null')
                        .describe('Name of the APM agent capturing information.'),
                      've?': type(
                        type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                        ),
                      )
                        .or('null')
                        .describe('Version of the APM agent capturing information.'),
                    }),
                  )
                    .or('null')
                    .describe('Agent holds information about the APM agent capturing the event.'),
                  'n?': type(
                    type('string')
                      .and(/^[a-zA-Z0-9 _-]+$/)
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                      ),
                  )
                    .or('null')
                    .describe('Name of the monitored service.'),
                }),
              )
                .or('null')
                .describe(
                  'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                ),
            }),
          )
            .or('null')
            .describe('Context holds arbitrary contextual information for the event.'),
          d: type('number >= 0').describe('Duration of the span in milliseconds'),
          id: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('ID holds the hex encoded 64 random bits ID of the event.'),
          n: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('Name is the generic designation of a span in the scope of a transaction.'),
          'o?': type("'success' | 'failure' | 'unknown' | null").describe(
            'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
          ),
          'pi?': type('number.integer | null').describe(
            'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
          ),
          s: type('number').describe(
            "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
          ),
          'sr?': type('number | null').describe(
            'SampleRate applied to the monitored service at the time where this span was recorded.',
          ),
          'st?': type(
            type(
              type(
                type({
                  'ap?': type('string | null').describe(
                    "AbsPath is the absolute path of the frame's file.",
                  ),
                  'cli?': type('string | null').describe(
                    "ContextLine is the line from the frame's file.",
                  ),
                  'cn?': type('string | null').describe('Classname of the frame.'),
                  'co?': type('number.integer | null').describe('ColumnNumber of the frame.'),
                  f: type('string').describe("Filename is the relative name of the frame's file."),
                  'fn?': type('string | null').describe('Function represented by the frame.'),
                  'li?': type('number.integer | null').describe('LineNumber of the frame.'),
                  'mo?': type('string | null').describe('Module to which the frame belongs to.'),
                  'poc?': type(type('string[]').and(type('unknown[] >= 0')))
                    .or('null')
                    .describe(
                      "PostContext is a slice of code lines immediately before the line from the frame's file.",
                    ),
                  'prc?': type(type('string[]').and(type('unknown[] >= 0')))
                    .or('null')
                    .describe(
                      "PreContext is a slice of code lines immediately after the line from the frame's file.",
                    ),
                }),
              ).array(),
            ).and(type('unknown[] >= 0')),
          )
            .or('null')
            .describe('Stacktrace connected to this span event.'),
          'su?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
          )
            .or('null')
            .describe(
              'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
            ),
          'sy?': type('boolean | null').describe(
            'Sync indicates whether the span was executed synchronously or asynchronously.',
          ),
          t: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe(
              "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
            ),
        }),
      ).array(),
    ).and(type('unknown[] >= 0')),
  )
    .or('null')
    .describe('Spans is a collection of spans related to this transaction.'),
  yc: type({
    'dd?': type('number.integer | null').describe(
      'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
    ),
    sd: type('number.integer').describe(
      'Started is the number of correlated spans that are recorded.',
    ),
  }).describe('SpanCount counts correlated spans.'),
})

export type Transaction2 = typeof Transaction2Schema.infer

export const TransactionEventv3Schema = type({ transaction: Transaction2Schema })

export type TransactionEventv3 = typeof TransactionEventv3Schema.infer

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
      schema: type({
        'build_date?': 'string',
        'build_sha?': 'string',
        'publish_ready?': 'boolean',
        'version?': 'string',
      }).describe(
        'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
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

export const getHandler = defineHandler({
  response: {
    '~standard': type({
      'build_date?': 'string',
      'build_sha?': 'string',
      'publish_ready?': 'boolean',
      'version?': 'string',
    }).describe(
      'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
    )['~standard'],
  },
})

export const postHandler = defineHandler({
  response: {
    '~standard': type({
      'build_date?': 'string',
      'build_sha?': 'string',
      'publish_ready?': 'boolean',
      'version?': 'string',
    }).describe(
      'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
    )['~standard'],
  },
})

export const getConfigV1AgentsHandler = defineHandler({
  query: {
    '~standard': type({ 'service.name': 'string', 'service.environment?': 'string' })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postConfigV1AgentsHandler = defineHandler({
  json: {
    '~standard': type({
      'CAPTURE_BODY?': 'string',
      service: type({ 'environment?': 'string', name: 'string' }),
      '+': 'delete',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'capture_body?': type("'off' | 'errors' | 'transactions' | 'all'").describe(
        'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
      ),
      'transaction_max_spans?': type('number.integer >= 0').describe(
        'The maximum number of spans that are recorded per transaction.',
      ),
      'transaction_sample_rate?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .atLeast(0)
        .atMost(1)
        .describe('The agent samples transactions at this rate.'),
      '+': 'delete',
    })['~standard'],
  },
})

export const getConfigV1RumAgentsHandler = defineHandler({})

export const postIntakeV2EventsHandler = defineHandler({})

export const postIntakeV2RumEventsHandler = defineHandler({})

export const postIntakeV3RumEventsHandler = defineHandler({})

export const postOpentelemetryProtoCollectorMetricsV1MetricsServiceExportHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postOpentelemetryProtoCollectorTraceV1TraceServiceExportHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postOpentelemetryProtoCollectorLogsV1LogsServiceExportHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postV1MetricsHandler = defineHandler({ json: { '~standard': type({})['~standard'] } })

export const postV1TracesHandler = defineHandler({ json: { '~standard': type({})['~standard'] } })

export const postV1LogsHandler = defineHandler({ json: { '~standard': type({})['~standard'] } })
