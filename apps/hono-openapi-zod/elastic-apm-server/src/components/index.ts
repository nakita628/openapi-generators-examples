import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ErrorSchema = z
  .union([z.object({ exception: z.object({}) }), z.object({ log: z.object({}) })])
  .meta({
    description:
      'errorEvent represents an error or a logged error message, captured by an APM agent in a monitored service.',
  })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorEventSchema = z
  .object({ error: ErrorSchema })
  .meta({
    description:
      'Errors are events that occur in a monitored service and correspond to an error or a logged message captured by an agent.\n',
  })
  .meta({ ref: 'ErrorEvent' })

export type ErrorEvent = z.infer<typeof ErrorEventSchema>

export const MetadataSchema = z
  .object({
    cloud: z
      .object({
        account: z
          .object({
            id: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'ID of the cloud account.' })
              .exactOptional(),
            name: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Name of the cloud account.' })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Account where the monitored service is running.' })
          .exactOptional(),
        availability_zone: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description: 'AvailabilityZone where the monitored service is running, e.g. us-east-1a',
          })
          .exactOptional(),
        instance: z
          .object({
            id: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'ID of the cloud instance.' })
              .exactOptional(),
            name: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Name of the cloud instance.' })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Instance on which the monitored service is running.' })
          .exactOptional(),
        machine: z
          .object({
            type: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'ID of the cloud machine.' })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Machine on which the monitored service is running.' })
          .exactOptional(),
        project: z
          .object({
            id: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'ID of the cloud project.' })
              .exactOptional(),
            name: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Name of the cloud project.' })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Project in which the monitored service is running.' })
          .exactOptional(),
        provider: z
          .string()
          .max(1024)
          .meta({ description: 'Provider that is used, e.g. aws, azure, gcp, digitalocean.' }),
        region: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Region where the monitored service is running, e.g. us-east-1' })
          .exactOptional(),
        service: z
          .object({
            name: z
              .string()
              .max(1024)
              .nullable()
              .meta({
                description:
                  'Name of the cloud service, intended to distinguish services running on different platforms within a provider, eg AWS EC2 vs Lambda, GCP GCE vs App Engine, Azure VM vs App Server.',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Service that is monitored on cloud' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Cloud metadata about where the monitored service is running.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.union([z.string().max(1024), z.boolean(), z.number()]).nullable())
      .nullable()
      .meta({
        description:
          'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
      })
      .exactOptional(),
    network: z
      .object({
        connection: z
          .object({ type: z.string().max(1024).nullable().exactOptional() })
          .nullable()
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Network holds information about the network over which the monitored service is communicating.',
      })
      .exactOptional(),
    process: z
      .object({
        argv: z
          .array(z.string())
          .min(0)
          .nullable()
          .meta({
            description: 'Argv holds the command line arguments used to start this process.',
          })
          .exactOptional(),
        pid: z.int().meta({ description: 'PID holds the process ID of the service.' }),
        ppid: z
          .int()
          .nullable()
          .meta({ description: 'Ppid holds the parent process ID of the service.' })
          .exactOptional(),
        title: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Title is the process title. It can be the same as process name.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Process metadata about the monitored service.' })
      .exactOptional(),
    service: z
      .object({
        agent: z
          .object({
            activation_method: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'ActivationMethod of the APM agent capturing information.' })
              .exactOptional(),
            ephemeral_id: z
              .string()
              .max(1024)
              .nullable()
              .meta({
                description:
                  'EphemeralID is a free format ID used for metrics correlation by agents',
              })
              .exactOptional(),
            name: z
              .string()
              .min(1)
              .max(1024)
              .meta({ description: 'Name of the APM agent capturing information.' }),
            version: z
              .string()
              .max(1024)
              .meta({ description: 'Version of the APM agent capturing information.' }),
          })
          .meta({
            description: 'Agent holds information about the APM agent capturing the event.',
          }),
        environment: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              'Environment in which the monitored service is running, e.g. `production` or `staging`.',
          })
          .exactOptional(),
        framework: z
          .object({
            name: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Name of the used framework' })
              .exactOptional(),
            version: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Version of the used framework' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Framework holds information about the framework used in the monitored service.',
          })
          .exactOptional(),
        id: z
          .string()
          .nullable()
          .meta({ description: 'ID holds a unique identifier for the running service.' })
          .exactOptional(),
        language: z
          .object({
            name: z
              .string()
              .max(1024)
              .meta({ description: 'Name of the used programming language' }),
            version: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Version of the used programming language' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Language holds information about the programming language of the monitored service.',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[a-zA-Z0-9 _-]+$/)
          .min(1)
          .max(1024)
          .meta({ description: 'Name of the monitored service.' }),
        node: z
          .object({
            configured_name: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Name of the service node' })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Node must be a unique meaningful name of the service node.' })
          .exactOptional(),
        runtime: z
          .object({
            name: z.string().max(1024).meta({ description: 'Name of the language runtime' }),
            version: z.string().max(1024).meta({ description: 'Name of the language runtime' }),
          })
          .nullable()
          .meta({
            description:
              'Runtime holds information about the language runtime running the monitored service',
          })
          .exactOptional(),
        version: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Version of the monitored service.' })
          .exactOptional(),
      })
      .meta({ description: 'Service metadata about the monitored service.' }),
    system: z
      .object({
        architecture: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Architecture of the system the monitored service is running on.' })
          .exactOptional(),
        configured_hostname: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              "ConfiguredHostname is the configured name of the host the monitored service is running on. It should only be sent when configured by the user. If given, it is used as the event's hostname.",
          })
          .exactOptional(),
        container: z
          .object({
            id: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'ID of the container the monitored service is running in.' })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: "Container holds the system's container ID if available." })
          .exactOptional(),
        detected_hostname: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              "DetectedHostname is the hostname detected by the APM agent. It usually contains what the hostname command returns on the host machine. It will be used as the event's hostname if ConfiguredHostname is not present.",
          })
          .exactOptional(),
        host_id: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              'The OpenTelemetry semantic conventions compliant "host.id" attribute, if available.',
          })
          .exactOptional(),
        hostname: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              'Deprecated: Use ConfiguredHostname and DetectedHostname instead. DeprecatedHostname is the host name of the system the service is running on. It does not distinguish between configured and detected hostname and therefore is deprecated and only used if no other hostname information is available.',
          })
          .exactOptional(),
        kubernetes: z
          .object({
            namespace: z
              .string()
              .max(1024)
              .nullable()
              .meta({
                description:
                  'Namespace of the Kubernetes resource the monitored service is run on.',
              })
              .exactOptional(),
            node: z
              .object({
                name: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the Kubernetes Node' })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Node related information' })
              .exactOptional(),
            pod: z
              .object({
                name: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the Kubernetes Pod' })
                  .exactOptional(),
                uid: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({
                    description: 'UID is the system-generated string uniquely identifying the Pod.',
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Pod related information' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Kubernetes system information if the monitored service runs on Kubernetes.',
          })
          .exactOptional(),
        platform: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              'Platform name of the system platform the monitored service is running on.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'System metadata' })
      .exactOptional(),
    user: z
      .object({
        domain: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Domain of the logged in user' })
          .exactOptional(),
        email: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Email of the user.' })
          .exactOptional(),
        id: z
          .union([z.string().max(1024), z.int()])
          .nullable()
          .meta({
            description:
              'ID identifies the logged in user, e.g. can be the primary key of the user',
          })
          .exactOptional(),
        username: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Name of the user.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'User metadata, which can be overwritten on a per event basis.' })
      .exactOptional(),
  })
  .meta({ ref: 'metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const MetadataEventSchema = z
  .object({ metadata: MetadataSchema })
  .meta({
    description:
      'Every new connection to the APM Server starts with a metadata stanza. This provides general metadata concerning the other objects in the stream. Rather than send this metadata information from the agent multiple times, the APM Server hangs on to this information and applies it to other objects in the stream as necessary. TIP: Metadata is stored under context when viewing documents in Elasticsearch. APM agents automatically read Kubernetes data and send it to the APM Server. In most instances, agents are able to read this data from inside the container. If this is not the case, or if you wish to override this data, you can set environment variables for the agents to read. These environment variable are set via the Kubernetes Downward API. \n',
  })
  .meta({ ref: 'MetadataEvent' })

export type MetadataEvent = z.infer<typeof MetadataEventSchema>

export const MetricsetSchema = z
  .object({
    faas: z
      .object({
        coldstart: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates whether a function invocation was a cold start or not.' })
          .exactOptional(),
        execution: z
          .string()
          .nullable()
          .meta({ description: 'The request id of the function invocation.' })
          .exactOptional(),
        id: z
          .string()
          .nullable()
          .meta({ description: 'A unique identifier of the invoked serverless function.' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The lambda function name.' })
          .exactOptional(),
        trigger: z
          .object({
            request_id: z
              .string()
              .nullable()
              .meta({ description: 'The id of the origin trigger request.' })
              .exactOptional(),
            type: z.string().nullable().meta({ description: 'The trigger type.' }).exactOptional(),
          })
          .nullable()
          .meta({ description: 'Trigger attributes.' })
          .exactOptional(),
        version: z
          .string()
          .nullable()
          .meta({ description: 'The lambda function version.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'FAAS holds fields related to Function as a Service events.' })
      .exactOptional(),
    samples: z
      .looseObject({})
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            !new RegExp('^[^*"]*$').test(key) ||
            z
              .union([z.object({ value: z.number() }), z.object({ values: z.array(z.any()) })])
              .nullable()
              .safeParse(value).success,
        ),
      )
      .refine((val) => Object.keys(val).every((key) => new RegExp('^[^*"]*$').test(key)))
      .meta({ description: 'Samples hold application metrics collected from the agent.' }),
    service: z
      .object({
        name: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Name of the correlated service.' })
          .exactOptional(),
        version: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Version of the correlated service.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Service holds selected information about the correlated service.' })
      .exactOptional(),
    span: z
      .object({
        subtype: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
          })
          .exactOptional(),
        type: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Span holds selected information about the correlated transaction.' })
      .exactOptional(),
    tags: z
      .record(z.string(), z.union([z.string().max(1024), z.boolean(), z.number()]).nullable())
      .nullable()
      .meta({
        description:
          'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
      })
      .exactOptional(),
    timestamp: z
      .int()
      .nullable()
      .meta({
        description:
          'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
      })
      .exactOptional(),
    transaction: z
      .object({
        name: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Name of the correlated transaction.' })
          .exactOptional(),
        type: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              "Type expresses the correlated transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description: 'Transaction holds selected information about the correlated transaction.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'metricset' })

export type Metricset = z.infer<typeof MetricsetSchema>

export const MetricSetEventSchema = z
  .object({ metricset: MetricsetSchema })
  .meta({
    description:
      'Metric sets are events that contain application metric data captured by an APM agent. \n',
  })
  .meta({ ref: 'MetricSetEvent' })

export type MetricSetEvent = z.infer<typeof MetricSetEventSchema>

export const SpanSchema = z
  .union([z.object({ start: z.number() }), z.object({ timestamp: z.int() })])
  .meta({ ref: 'span' })

export type Span = z.infer<typeof SpanSchema>

export const SpanEventSchema = z
  .object({ span: SpanSchema })
  .meta({
    description: 'Spans are events captured by an agent occurring in a monitored service.\n',
  })
  .meta({ ref: 'SpanEvent' })

export type SpanEvent = z.infer<typeof SpanEventSchema>

export const TransactionSchema = z
  .object({
    context: z
      .object({
        cloud: z
          .object({
            origin: z
              .object({
                account: z
                  .object({
                    id: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                      })
                      .exactOptional(),
                  })
                  .nullable()
                  .meta({
                    description:
                      'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                  })
                  .exactOptional(),
                provider: z
                  .string()
                  .nullable()
                  .meta({ description: 'Name of the cloud provider.' })
                  .exactOptional(),
                region: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Region in which this host, resource, or service is located.',
                  })
                  .exactOptional(),
                service: z
                  .object({
                    name: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                      })
                      .exactOptional(),
                  })
                  .nullable()
                  .meta({
                    description:
                      'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Origin contains the self-nested field groups for cloud.' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Cloud holds fields related to the cloud or infrastructure the events are coming from.',
          })
          .exactOptional(),
        custom: z
          .object({})
          .nullable()
          .meta({
            description:
              'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
          })
          .exactOptional(),
        message: z
          .object({
            age: z
              .object({
                ms: z
                  .int()
                  .nullable()
                  .meta({ description: 'Age of the message in milliseconds.' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  "Age of the message. If the monitored messaging framework provides a timestamp for the message, agents may use it. Otherwise, the sending agent can add a timestamp in milliseconds since the Unix epoch to the message's metadata to be retrieved by the receiving agent. If a timestamp is not available, agents should omit this field.",
              })
              .exactOptional(),
            body: z
              .string()
              .nullable()
              .meta({
                description: 'Body of the received message, similar to an HTTP request body',
              })
              .exactOptional(),
            headers: z
              .looseObject({})
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) =>
                    !new RegExp('[.*]*$').test(key) ||
                    z.string().nullable().safeParse(value).success,
                ),
              )
              .refine((val) => Object.keys(val).every((key) => new RegExp('[.*]*$').test(key)))
              .nullable()
              .meta({
                description: 'Headers received with the message, similar to HTTP request headers.',
              })
              .exactOptional(),
            queue: z
              .object({
                name: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({
                    description:
                      'Name holds the name of the message queue where the message is received.',
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'Queue holds information about the message queue where the message is received.',
              })
              .exactOptional(),
            routing_key: z
              .string()
              .nullable()
              .meta({
                description:
                  'RoutingKey holds the optional routing key of the received message as set on the queuing system, such as in RabbitMQ.',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Message holds details related to message receiving and publishing if the captured event integrates with a messaging system',
          })
          .exactOptional(),
        page: z
          .object({
            referer: z
              .string()
              .nullable()
              .meta({
                description: "Referer holds the URL of the page that 'linked' to the current page.",
              })
              .exactOptional(),
            url: z
              .string()
              .nullable()
              .meta({ description: 'URL of the current page' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
          })
          .exactOptional(),
        request: z
          .object({
            body: z
              .string()
              .nullable()
              .meta({
                description:
                  'Body only contais the request bod, not the query string information. It can either be a dictionary (for standard HTTP requests) or a raw request body.',
              })
              .exactOptional(),
            cookies: z
              .object({})
              .nullable()
              .meta({ description: 'Cookies used by the request, parsed as key-value objects.' })
              .exactOptional(),
            env: z
              .object({})
              .nullable()
              .meta({
                description:
                  'Env holds environment variable information passed to the monitored service.',
              })
              .exactOptional(),
            headers: z
              .looseObject({})
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) =>
                    !new RegExp('[.*]*$').test(key) ||
                    z.string().nullable().safeParse(value).success,
                ),
              )
              .refine((val) => Object.keys(val).every((key) => new RegExp('[.*]*$').test(key)))
              .nullable()
              .meta({
                description:
                  'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
              })
              .exactOptional(),
            http_version: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'HTTPVersion holds information about the used HTTP version.' })
              .exactOptional(),
            method: z
              .string()
              .max(1024)
              .meta({
                description: 'Method holds information about the method of the HTTP request.',
              }),
            socket: z
              .object({
                encrypted: z
                  .boolean()
                  .nullable()
                  .meta({
                    description:
                      'Encrypted indicates whether a request was sent as TLS/HTTPS request. DEPRECATED: this field will be removed in a future release.',
                  })
                  .exactOptional(),
                remote_address: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      "RemoteAddress holds the network address sending the request. It should be obtained through standard APIs and not be parsed from any headers like 'Forwarded'.",
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'Socket holds information related to the recorded request, such as whether or not data were encrypted and the remote address.',
              })
              .exactOptional(),
            url: z
              .object({
                full: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({
                    description:
                      'Full, possibly agent-assembled URL of the request, e.g. https://example.com:443/search?q=elasticsearch#top.',
                  })
                  .exactOptional(),
                hash: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: "Hash of the request URL, e.g. 'top'" })
                  .exactOptional(),
                hostname: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({
                    description: "Hostname information of the request, e.g. 'example.com'.\"",
                  })
                  .exactOptional(),
                pathname: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: "Path of the request, e.g. '/search'" })
                  .exactOptional(),
                port: z
                  .union([z.string().max(1024), z.int()])
                  .nullable()
                  .meta({
                    description: "Port of the request, e.g. '443'. Can be sent as string or int.",
                  })
                  .exactOptional(),
                protocol: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({
                    description: "Protocol information for the recorded request, e.g. 'https:'.",
                  })
                  .exactOptional(),
                raw: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({
                    description:
                      'Raw unparsed URL of the HTTP request line, e.g https://example.com:443/search?q=elasticsearch. This URL may be absolute or relative. For more details, see https://www.w3.org/Protocols/rfc2616/rfc2616-sec5.html#sec5.1.2.',
                  })
                  .exactOptional(),
                search: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({
                    description:
                      'Search contains the query string information of the request. It is expected to have values delimited by ampersands.',
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description: 'URL holds information sucha as the raw URL, scheme, host and path.',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
          })
          .exactOptional(),
        response: z
          .object({
            decoded_body_size: z
              .int()
              .nullable()
              .meta({ description: 'DecodedBodySize holds the size of the decoded payload.' })
              .exactOptional(),
            encoded_body_size: z
              .int()
              .nullable()
              .meta({ description: 'EncodedBodySize holds the size of the encoded payload.' })
              .exactOptional(),
            finished: z
              .boolean()
              .nullable()
              .meta({ description: 'Finished indicates whether the response was finished or not.' })
              .exactOptional(),
            headers: z
              .looseObject({})
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) =>
                    !new RegExp('[.*]*$').test(key) ||
                    z.string().nullable().safeParse(value).success,
                ),
              )
              .refine((val) => Object.keys(val).every((key) => new RegExp('[.*]*$').test(key)))
              .nullable()
              .meta({ description: 'Headers holds the http headers sent in the http response.' })
              .exactOptional(),
            headers_sent: z
              .boolean()
              .nullable()
              .meta({ description: 'HeadersSent indicates whether http headers were sent.' })
              .exactOptional(),
            status_code: z
              .int()
              .nullable()
              .meta({ description: 'StatusCode sent in the http response.' })
              .exactOptional(),
            transfer_size: z
              .int()
              .nullable()
              .meta({ description: 'TransferSize holds the total size of the payload.' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
          })
          .exactOptional(),
        service: z
          .object({
            agent: z
              .object({
                ephemeral_id: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({
                    description:
                      'EphemeralID is a free format ID used for metrics correlation by agents',
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the APM agent capturing information.' })
                  .exactOptional(),
                version: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Version of the APM agent capturing information.' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description: 'Agent holds information about the APM agent capturing the event.',
              })
              .exactOptional(),
            environment: z
              .string()
              .max(1024)
              .nullable()
              .meta({
                description:
                  'Environment in which the monitored service is running, e.g. `production` or `staging`.',
              })
              .exactOptional(),
            framework: z
              .object({
                name: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the used framework' })
                  .exactOptional(),
                version: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Version of the used framework' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'Framework holds information about the framework used in the monitored service.',
              })
              .exactOptional(),
            id: z
              .string()
              .nullable()
              .meta({ description: 'ID holds a unique identifier for the service.' })
              .exactOptional(),
            language: z
              .object({
                name: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the used programming language' })
                  .exactOptional(),
                version: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Version of the used programming language' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'Language holds information about the programming language of the monitored service.',
              })
              .exactOptional(),
            name: z
              .string()
              .regex(/^[a-zA-Z0-9 _-]+$/)
              .max(1024)
              .nullable()
              .meta({ description: 'Name of the monitored service.' })
              .exactOptional(),
            node: z
              .object({
                configured_name: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the service node' })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Node must be a unique meaningful name of the service node.' })
              .exactOptional(),
            origin: z
              .object({
                id: z
                  .string()
                  .nullable()
                  .meta({ description: 'Immutable id of the service emitting this event.' })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({ description: 'Immutable name of the service emitting this event.' })
                  .exactOptional(),
                version: z
                  .string()
                  .nullable()
                  .meta({ description: 'The version of the service the data was collected from.' })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Origin contains the self-nested field groups for service.' })
              .exactOptional(),
            runtime: z
              .object({
                name: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the language runtime' })
                  .exactOptional(),
                version: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Version of the language runtime' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'Runtime holds information about the language runtime running the monitored service',
              })
              .exactOptional(),
            target: z
              .union([z.object({ type: z.string() }), z.object({ name: z.string() })])
              .nullable()
              .meta({
                description:
                  'Target holds information about the outgoing service in case of an outgoing event',
              })
              .exactOptional(),
            version: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Version of the monitored service.' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), z.union([z.string().max(1024), z.boolean(), z.number()]).nullable())
          .nullable()
          .meta({
            description:
              'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
          })
          .exactOptional(),
        user: z
          .object({
            domain: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Domain of the logged in user' })
              .exactOptional(),
            email: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Email of the user.' })
              .exactOptional(),
            id: z
              .union([z.string().max(1024), z.int()])
              .nullable()
              .meta({
                description:
                  'ID identifies the logged in user, e.g. can be the primary key of the user',
              })
              .exactOptional(),
            username: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Name of the user.' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Context holds arbitrary contextual information for the event.' })
      .exactOptional(),
    dropped_spans_stats: z
      .array(
        z.object({
          destination_service_resource: z
            .string()
            .max(1024)
            .nullable()
            .meta({
              description:
                "DestinationServiceResource identifies the destination service resource being operated on. e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name'.",
            })
            .exactOptional(),
          duration: z
            .object({
              count: z
                .int()
                .min(1)
                .nullable()
                .meta({ description: 'Count holds the number of times the dropped span happened.' })
                .exactOptional(),
              sum: z
                .object({
                  us: z
                    .int()
                    .min(0)
                    .nullable()
                    .meta({ description: 'Us represents the summation of the span duration.' })
                    .exactOptional(),
                })
                .nullable()
                .meta({ description: "Sum holds dimensions about the dropped span's duration." })
                .exactOptional(),
            })
            .nullable()
            .meta({ description: 'Duration holds duration aggregations about the dropped span.' })
            .exactOptional(),
          outcome: z
            .enum(['success', 'failure', 'unknown'])
            .nullable()
            .meta({
              description:
                'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
            })
            .exactOptional(),
          service_target_name: z
            .string()
            .max(512)
            .nullable()
            .meta({
              description:
                'ServiceTargetName identifies the instance name of the target service being operated on',
            })
            .exactOptional(),
          service_target_type: z
            .string()
            .max(512)
            .nullable()
            .meta({
              description:
                "ServiceTargetType identifies the type of the target service being operated on e.g. 'oracle', 'rabbitmq'",
            })
            .exactOptional(),
        }),
      )
      .min(0)
      .nullable()
      .meta({
        description:
          'DroppedSpanStats holds information about spans that were dropped (for example due to transaction_max_spans or exit_span_min_duration).',
      })
      .exactOptional(),
    duration: z
      .number()
      .min(0)
      .meta({
        description:
          'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
      }),
    experience: z
      .object({
        cls: z
          .number()
          .min(0)
          .nullable()
          .meta({
            description:
              'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
          })
          .exactOptional(),
        fid: z
          .number()
          .min(0)
          .nullable()
          .meta({
            description:
              'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
          })
          .exactOptional(),
        longtask: z
          .object({
            count: z
              .int()
              .min(0)
              .meta({ description: 'Count is the total number of of longtasks.' }),
            max: z.number().min(0).meta({ description: 'Max longtask duration' }),
            sum: z.number().min(0).meta({ description: 'Sum of longtask durations' }),
          })
          .nullable()
          .meta({ description: 'Longtask holds longtask duration/count metrics.' })
          .exactOptional(),
        tbt: z
          .number()
          .min(0)
          .nullable()
          .meta({
            description:
              'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
      })
      .exactOptional(),
    faas: z
      .object({
        coldstart: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates whether a function invocation was a cold start or not.' })
          .exactOptional(),
        execution: z
          .string()
          .nullable()
          .meta({ description: 'The request id of the function invocation.' })
          .exactOptional(),
        id: z
          .string()
          .nullable()
          .meta({ description: 'A unique identifier of the invoked serverless function.' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The lambda function name.' })
          .exactOptional(),
        trigger: z
          .object({
            request_id: z
              .string()
              .nullable()
              .meta({ description: 'The id of the origin trigger request.' })
              .exactOptional(),
            type: z.string().nullable().meta({ description: 'The trigger type.' }).exactOptional(),
          })
          .nullable()
          .meta({ description: 'Trigger attributes.' })
          .exactOptional(),
        version: z
          .string()
          .nullable()
          .meta({ description: 'The lambda function version.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'FAAS holds fields related to Function as a Service events.' })
      .exactOptional(),
    id: z
      .string()
      .max(1024)
      .meta({ description: 'ID holds the hex encoded 64 random bits ID of the event.' }),
    links: z
      .array(
        z.object({
          span_id: z
            .string()
            .max(1024)
            .meta({ description: 'SpanID holds the ID of the linked span.' }),
          trace_id: z
            .string()
            .max(1024)
            .meta({ description: "TraceID holds the ID of the linked span's trace." }),
        }),
      )
      .min(0)
      .nullable()
      .meta({ description: 'Links holds links to other spans, potentially in other traces.' })
      .exactOptional(),
    marks: z
      .record(z.string(), z.record(z.string(), z.number().nullable()).nullable())
      .nullable()
      .meta({
        description:
          'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
      })
      .exactOptional(),
    name: z
      .string()
      .max(1024)
      .nullable()
      .meta({
        description:
          "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
      })
      .exactOptional(),
    otel: z
      .object({
        attributes: z
          .object({})
          .nullable()
          .meta({ description: 'Attributes hold the unmapped OpenTelemetry attributes.' })
          .exactOptional(),
        span_kind: z
          .string()
          .nullable()
          .meta({ description: 'SpanKind holds the incoming OpenTelemetry span kind.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'OTel contains unmapped OpenTelemetry attributes.' })
      .exactOptional(),
    outcome: z
      .enum(['success', 'failure', 'unknown'])
      .nullable()
      .meta({
        description:
          "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
      })
      .exactOptional(),
    parent_id: z
      .string()
      .max(1024)
      .nullable()
      .meta({
        description:
          'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
      })
      .exactOptional(),
    result: z
      .string()
      .max(1024)
      .nullable()
      .meta({
        description:
          "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
      })
      .exactOptional(),
    sample_rate: z
      .number()
      .nullable()
      .meta({
        description:
          'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
      })
      .exactOptional(),
    sampled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
      })
      .exactOptional(),
    session: z
      .object({
        id: z
          .string()
          .max(1024)
          .meta({
            description: 'ID holds a session ID for grouping a set of related transactions.',
          }),
        sequence: z
          .int()
          .min(1)
          .nullable()
          .meta({
            description:
              'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Session holds optional transaction session information for RUM.' })
      .exactOptional(),
    span_count: z
      .object({
        dropped: z
          .int()
          .nullable()
          .meta({
            description:
              'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
          })
          .exactOptional(),
        started: z
          .int()
          .meta({ description: 'Started is the number of correlated spans that are recorded.' }),
      })
      .meta({ description: 'SpanCount counts correlated spans.' }),
    timestamp: z
      .int()
      .nullable()
      .meta({
        description:
          'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
      })
      .exactOptional(),
    trace_id: z
      .string()
      .max(1024)
      .meta({
        description: 'TraceID holds the hex encoded 128 random bits ID of the correlated trace.',
      }),
    type: z
      .string()
      .max(1024)
      .meta({
        description:
          "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
      }),
  })
  .meta({ ref: 'transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const TransactionEventSchema = z
  .object({ transaction: TransactionSchema })
  .meta({
    description:
      'Transactions are events corresponding to an incoming request or similar task occurring in a monitored service.\n',
  })
  .meta({ ref: 'TransactionEvent' })

export type TransactionEvent = z.infer<typeof TransactionEventSchema>

export const Error2Schema = z
  .union([z.object({ ex: z.object({}) }), z.object({ log: z.object({}) })])
  .meta({ ref: 'error-2' })

export type Error2 = z.infer<typeof Error2Schema>

export const ErrorEventv3Schema = z.object({ error: Error2Schema }).meta({ ref: 'ErrorEventv3' })

export type ErrorEventv3 = z.infer<typeof ErrorEventv3Schema>

export const Metadata2Schema = z
  .object({
    l: z
      .record(z.string(), z.union([z.string().max(1024), z.boolean(), z.number()]).nullable())
      .nullable()
      .meta({
        description:
          'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
      })
      .exactOptional(),
    n: z
      .object({
        c: z
          .object({ t: z.string().max(1024).nullable().exactOptional() })
          .nullable()
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Network holds information about the network over which the monitored service is communicating.',
      })
      .exactOptional(),
    se: z
      .object({
        a: z
          .object({
            n: z
              .string()
              .min(1)
              .max(1024)
              .meta({ description: 'Name of the APM agent capturing information.' }),
            ve: z
              .string()
              .max(1024)
              .meta({ description: 'Version of the APM agent capturing information.' }),
          })
          .meta({
            description: 'Agent holds information about the APM agent capturing the event.',
          }),
        en: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              'Environment in which the monitored service is running, e.g. `production` or `staging`.',
          })
          .exactOptional(),
        fw: z
          .object({
            n: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Name of the used framework' })
              .exactOptional(),
            ve: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Version of the used framework' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Framework holds information about the framework used in the monitored service.',
          })
          .exactOptional(),
        la: z
          .object({
            n: z.string().max(1024).meta({ description: 'Name of the used programming language' }),
            ve: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Version of the used programming language' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Language holds information about the programming language of the monitored service.',
          })
          .exactOptional(),
        n: z
          .string()
          .regex(/^[a-zA-Z0-9 _-]+$/)
          .min(1)
          .max(1024)
          .meta({ description: 'Name of the monitored service.' }),
        ru: z
          .object({
            n: z.string().max(1024).meta({ description: 'Name of the language runtime' }),
            ve: z.string().max(1024).meta({ description: 'Name of the language runtime' }),
          })
          .nullable()
          .meta({
            description:
              'Runtime holds information about the language runtime running the monitored service',
          })
          .exactOptional(),
        ve: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Version of the monitored service.' })
          .exactOptional(),
      })
      .meta({ description: 'Service metadata about the monitored service.' }),
    u: z
      .object({
        em: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Email of the user.' })
          .exactOptional(),
        id: z
          .union([z.string().max(1024), z.int()])
          .nullable()
          .meta({
            description:
              'ID identifies the logged in user, e.g. can be the primary key of the user',
          })
          .exactOptional(),
        ud: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Domain of the user' })
          .exactOptional(),
        un: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'Name of the user.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'User metadata, which can be overwritten on a per event basis.' })
      .exactOptional(),
  })
  .meta({ ref: 'metadata-2' })

export type Metadata2 = z.infer<typeof Metadata2Schema>

export const MetadataEventv3Schema = z
  .object({ metadata: Metadata2Schema })
  .meta({ ref: 'MetadataEventv3' })

export type MetadataEventv3 = z.infer<typeof MetadataEventv3Schema>

export const Span2Schema = z
  .object({
    ac: z
      .string()
      .max(1024)
      .nullable()
      .meta({
        description:
          'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
      })
      .exactOptional(),
    c: z
      .object({
        dt: z
          .object({
            ad: z
              .string()
              .max(1024)
              .nullable()
              .meta({
                description:
                  "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
              })
              .exactOptional(),
            po: z
              .int()
              .nullable()
              .meta({ description: 'Port is the destination network port (e.g. 443)' })
              .exactOptional(),
            se: z
              .object({
                n: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({
                    description:
                      "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                  })
                  .exactOptional(),
                rc: z
                  .string()
                  .max(1024)
                  .meta({
                    description:
                      "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                  }),
                t: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({
                    description:
                      'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Service describes the destination service' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description: 'Destination contains contextual data about the destination of spans',
          })
          .exactOptional(),
        g: z
          .record(z.string(), z.union([z.string().max(1024), z.boolean(), z.number()]).nullable())
          .nullable()
          .meta({
            description:
              'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
          })
          .exactOptional(),
        h: z
          .object({
            mt: z
              .string()
              .max(1024)
              .nullable()
              .meta({
                description: 'Method holds information about the method of the HTTP request.',
              })
              .exactOptional(),
            r: z
              .object({
                dbs: z
                  .int()
                  .nullable()
                  .meta({ description: 'DecodedBodySize holds the size of the decoded payload.' })
                  .exactOptional(),
                ebs: z
                  .int()
                  .nullable()
                  .meta({ description: 'EncodedBodySize holds the size of the encoded payload.' })
                  .exactOptional(),
                ts: z
                  .int()
                  .nullable()
                  .meta({ description: 'TransferSize holds the total size of the payload.' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
              })
              .exactOptional(),
            sc: z
              .int()
              .nullable()
              .meta({
                description:
                  'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
              })
              .exactOptional(),
            url: z
              .string()
              .nullable()
              .meta({ description: 'URL is the raw url of the correlating HTTP request.' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'HTTP contains contextual information when the span concerns an HTTP request.',
          })
          .exactOptional(),
        se: z
          .object({
            a: z
              .object({
                n: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the APM agent capturing information.' })
                  .exactOptional(),
                ve: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Version of the APM agent capturing information.' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description: 'Agent holds information about the APM agent capturing the event.',
              })
              .exactOptional(),
            n: z
              .string()
              .regex(/^[a-zA-Z0-9 _-]+$/)
              .max(1024)
              .nullable()
              .meta({ description: 'Name of the monitored service.' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Context holds arbitrary contextual information for the event.' })
      .exactOptional(),
    d: z.number().min(0).meta({ description: 'Duration of the span in milliseconds' }),
    id: z
      .string()
      .max(1024)
      .meta({ description: 'ID holds the hex encoded 64 random bits ID of the event.' }),
    n: z
      .string()
      .max(1024)
      .meta({
        description: 'Name is the generic designation of a span in the scope of a transaction.',
      }),
    o: z
      .enum(['success', 'failure', 'unknown'])
      .nullable()
      .meta({
        description:
          'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
      })
      .exactOptional(),
    pi: z
      .int()
      .nullable()
      .meta({
        description:
          'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
      })
      .exactOptional(),
    s: z
      .number()
      .meta({
        description:
          "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
      }),
    sr: z
      .number()
      .nullable()
      .meta({
        description:
          'SampleRate applied to the monitored service at the time where this span was recorded.',
      })
      .exactOptional(),
    st: z
      .array(
        z.object({
          ap: z
            .string()
            .nullable()
            .meta({ description: "AbsPath is the absolute path of the frame's file." })
            .exactOptional(),
          cli: z
            .string()
            .nullable()
            .meta({ description: "ContextLine is the line from the frame's file." })
            .exactOptional(),
          cn: z
            .string()
            .nullable()
            .meta({ description: 'Classname of the frame.' })
            .exactOptional(),
          co: z
            .int()
            .nullable()
            .meta({ description: 'ColumnNumber of the frame.' })
            .exactOptional(),
          f: z.string().meta({ description: "Filename is the relative name of the frame's file." }),
          fn: z
            .string()
            .nullable()
            .meta({ description: 'Function represented by the frame.' })
            .exactOptional(),
          li: z.int().nullable().meta({ description: 'LineNumber of the frame.' }).exactOptional(),
          mo: z
            .string()
            .nullable()
            .meta({ description: 'Module to which the frame belongs to.' })
            .exactOptional(),
          poc: z
            .array(z.string())
            .min(0)
            .nullable()
            .meta({
              description:
                "PostContext is a slice of code lines immediately before the line from the frame's file.",
            })
            .exactOptional(),
          prc: z
            .array(z.string())
            .min(0)
            .nullable()
            .meta({
              description:
                "PreContext is a slice of code lines immediately after the line from the frame's file.",
            })
            .exactOptional(),
        }),
      )
      .min(0)
      .nullable()
      .meta({ description: 'Stacktrace connected to this span event.' })
      .exactOptional(),
    su: z
      .string()
      .max(1024)
      .nullable()
      .meta({
        description:
          'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
      })
      .exactOptional(),
    sy: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Sync indicates whether the span was executed synchronously or asynchronously.',
      })
      .exactOptional(),
    t: z
      .string()
      .max(1024)
      .meta({
        description:
          "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
      }),
  })
  .meta({ ref: 'span-2' })

export type Span2 = z.infer<typeof Span2Schema>

export const SpanEventv3Schema = z.object({ span: Span2Schema }).meta({ ref: 'SpanEventv3' })

export type SpanEventv3 = z.infer<typeof SpanEventv3Schema>

export const Transaction2Schema = z
  .object({
    c: z
      .object({
        cu: z
          .object({})
          .nullable()
          .meta({
            description:
              'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
          })
          .exactOptional(),
        g: z
          .record(z.string(), z.union([z.string().max(1024), z.boolean(), z.number()]).nullable())
          .nullable()
          .meta({
            description:
              'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
          })
          .exactOptional(),
        p: z
          .object({
            rf: z
              .string()
              .nullable()
              .meta({
                description: "Referer holds the URL of the page that 'linked' to the current page.",
              })
              .exactOptional(),
            url: z
              .string()
              .nullable()
              .meta({ description: 'URL of the current page' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
          })
          .exactOptional(),
        q: z
          .object({
            en: z
              .object({})
              .nullable()
              .meta({
                description:
                  'Env holds environment variable information passed to the monitored service.',
              })
              .exactOptional(),
            he: z
              .looseObject({})
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) =>
                    !new RegExp('[.*]*$').test(key) ||
                    z.string().nullable().safeParse(value).success,
                ),
              )
              .refine((val) => Object.keys(val).every((key) => new RegExp('[.*]*$').test(key)))
              .nullable()
              .meta({
                description:
                  'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
              })
              .exactOptional(),
            hve: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'HTTPVersion holds information about the used HTTP version.' })
              .exactOptional(),
            mt: z
              .string()
              .max(1024)
              .meta({
                description: 'Method holds information about the method of the HTTP request.',
              }),
          })
          .nullable()
          .meta({
            description:
              'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
          })
          .exactOptional(),
        r: z
          .object({
            dbs: z
              .int()
              .nullable()
              .meta({ description: 'DecodedBodySize holds the size of the decoded payload.' })
              .exactOptional(),
            ebs: z
              .int()
              .nullable()
              .meta({ description: 'EncodedBodySize holds the size of the encoded payload.' })
              .exactOptional(),
            he: z
              .looseObject({})
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) =>
                    !new RegExp('[.*]*$').test(key) ||
                    z.string().nullable().safeParse(value).success,
                ),
              )
              .refine((val) => Object.keys(val).every((key) => new RegExp('[.*]*$').test(key)))
              .nullable()
              .meta({ description: 'Headers holds the http headers sent in the http response.' })
              .exactOptional(),
            sc: z
              .int()
              .nullable()
              .meta({ description: 'StatusCode sent in the http response.' })
              .exactOptional(),
            ts: z
              .int()
              .nullable()
              .meta({ description: 'TransferSize holds the total size of the payload.' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
          })
          .exactOptional(),
        se: z
          .object({
            a: z
              .object({
                n: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the APM agent capturing information.' })
                  .exactOptional(),
                ve: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Version of the APM agent capturing information.' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description: 'Agent holds information about the APM agent capturing the event.',
              })
              .exactOptional(),
            en: z
              .string()
              .max(1024)
              .nullable()
              .meta({
                description:
                  'Environment in which the monitored service is running, e.g. `production` or `staging`.',
              })
              .exactOptional(),
            fw: z
              .object({
                n: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the used framework' })
                  .exactOptional(),
                ve: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Version of the used framework' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'Framework holds information about the framework used in the monitored service.',
              })
              .exactOptional(),
            la: z
              .object({
                n: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the used programming language' })
                  .exactOptional(),
                ve: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Version of the used programming language' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'Language holds information about the programming language of the monitored service.',
              })
              .exactOptional(),
            n: z
              .string()
              .regex(/^[a-zA-Z0-9 _-]+$/)
              .max(1024)
              .nullable()
              .meta({ description: 'Name of the monitored service.' })
              .exactOptional(),
            ru: z
              .object({
                n: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Name of the language runtime' })
                  .exactOptional(),
                ve: z
                  .string()
                  .max(1024)
                  .nullable()
                  .meta({ description: 'Version of the language runtime' })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'Runtime holds information about the language runtime running the monitored service',
              })
              .exactOptional(),
            ve: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Version of the monitored service.' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
          })
          .exactOptional(),
        u: z
          .object({
            em: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Email of the user.' })
              .exactOptional(),
            id: z
              .union([z.string().max(1024), z.int()])
              .nullable()
              .meta({
                description:
                  'ID identifies the logged in user, e.g. can be the primary key of the user',
              })
              .exactOptional(),
            ud: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Domain of the user' })
              .exactOptional(),
            un: z
              .string()
              .max(1024)
              .nullable()
              .meta({ description: 'Name of the user.' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Context holds arbitrary contextual information for the event.' })
      .exactOptional(),
    d: z
      .number()
      .min(0)
      .meta({
        description:
          'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
      }),
    exp: z
      .object({
        cls: z
          .number()
          .min(0)
          .nullable()
          .meta({
            description:
              'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
          })
          .exactOptional(),
        fid: z
          .number()
          .min(0)
          .nullable()
          .meta({
            description:
              'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
          })
          .exactOptional(),
        lt: z
          .object({
            count: z
              .int()
              .min(0)
              .meta({ description: 'Count is the total number of of longtasks.' }),
            max: z.number().min(0).meta({ description: 'Max longtask duration' }),
            sum: z.number().min(0).meta({ description: 'Sum of longtask durations' }),
          })
          .nullable()
          .meta({ description: 'Longtask holds longtask duration/count metrics.' })
          .exactOptional(),
        tbt: z
          .number()
          .min(0)
          .nullable()
          .meta({
            description:
              'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
      })
      .exactOptional(),
    id: z
      .string()
      .max(1024)
      .meta({ description: 'ID holds the hex encoded 64 random bits ID of the event.' }),
    k: z
      .record(z.string(), z.record(z.string(), z.number().nullable()).nullable())
      .nullable()
      .meta({
        description:
          'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
      })
      .exactOptional(),
    me: z
      .array(
        z.object({
          sa: z
            .object({
              ysc: z
                .object({
                  v: z
                    .number()
                    .meta({ description: 'Value holds the value of a single metric sample.' }),
                })
                .nullable()
                .meta({
                  description: "SpanSelfTimeCount holds the count of the related spans' self_time.",
                })
                .exactOptional(),
              yss: z
                .object({
                  v: z
                    .number()
                    .meta({ description: 'Value holds the value of a single metric sample.' }),
                })
                .nullable()
                .meta({
                  description: "SpanSelfTimeSum holds the sum of the related spans' self_time.",
                })
                .exactOptional(),
            })
            .meta({ description: 'Samples hold application metrics collected from the agent.' }),
          y: z
            .object({
              su: z
                .string()
                .max(1024)
                .nullable()
                .meta({
                  description:
                    'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
                })
                .exactOptional(),
              t: z
                .string()
                .max(1024)
                .nullable()
                .meta({
                  description:
                    "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
                })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description: 'Span holds selected information about the correlated transaction.',
            })
            .exactOptional(),
        }),
      )
      .min(0)
      .nullable()
      .meta({ description: 'Metricsets is a collection metrics related to this transaction.' })
      .exactOptional(),
    n: z
      .string()
      .max(1024)
      .nullable()
      .meta({
        description:
          "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
      })
      .exactOptional(),
    o: z
      .enum(['success', 'failure', 'unknown'])
      .nullable()
      .meta({
        description:
          "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
      })
      .exactOptional(),
    pid: z
      .string()
      .max(1024)
      .nullable()
      .meta({
        description:
          'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
      })
      .exactOptional(),
    rt: z
      .string()
      .max(1024)
      .nullable()
      .meta({
        description:
          "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
      })
      .exactOptional(),
    ses: z
      .object({
        id: z
          .string()
          .meta({
            description: 'ID holds a session ID for grouping a set of related transactions.',
          }),
        seq: z
          .int()
          .min(1)
          .nullable()
          .meta({
            description:
              'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Session holds optional transaction session information for RUM.' })
      .exactOptional(),
    sm: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
      })
      .exactOptional(),
    sr: z
      .number()
      .nullable()
      .meta({
        description:
          'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
      })
      .exactOptional(),
    t: z
      .string()
      .max(1024)
      .meta({
        description:
          "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
      }),
    tid: z
      .string()
      .max(1024)
      .meta({
        description: 'TraceID holds the hex encoded 128 random bits ID of the correlated trace.',
      }),
    y: z
      .array(
        z.object({
          ac: z
            .string()
            .max(1024)
            .nullable()
            .meta({
              description:
                'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
            })
            .exactOptional(),
          c: z
            .object({
              dt: z
                .object({
                  ad: z
                    .string()
                    .max(1024)
                    .nullable()
                    .meta({
                      description:
                        "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
                    })
                    .exactOptional(),
                  po: z
                    .int()
                    .nullable()
                    .meta({ description: 'Port is the destination network port (e.g. 443)' })
                    .exactOptional(),
                  se: z
                    .object({
                      n: z
                        .string()
                        .max(1024)
                        .nullable()
                        .meta({
                          description:
                            "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                        })
                        .exactOptional(),
                      rc: z
                        .string()
                        .max(1024)
                        .meta({
                          description:
                            "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                        }),
                      t: z
                        .string()
                        .max(1024)
                        .nullable()
                        .meta({
                          description:
                            'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                        })
                        .exactOptional(),
                    })
                    .nullable()
                    .meta({ description: 'Service describes the destination service' })
                    .exactOptional(),
                })
                .nullable()
                .meta({
                  description:
                    'Destination contains contextual data about the destination of spans',
                })
                .exactOptional(),
              g: z
                .record(
                  z.string(),
                  z.union([z.string().max(1024), z.boolean(), z.number()]).nullable(),
                )
                .nullable()
                .meta({
                  description:
                    'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                })
                .exactOptional(),
              h: z
                .object({
                  mt: z
                    .string()
                    .max(1024)
                    .nullable()
                    .meta({
                      description: 'Method holds information about the method of the HTTP request.',
                    })
                    .exactOptional(),
                  r: z
                    .object({
                      dbs: z
                        .int()
                        .nullable()
                        .meta({
                          description: 'DecodedBodySize holds the size of the decoded payload.',
                        })
                        .exactOptional(),
                      ebs: z
                        .int()
                        .nullable()
                        .meta({
                          description: 'EncodedBodySize holds the size of the encoded payload.',
                        })
                        .exactOptional(),
                      ts: z
                        .int()
                        .nullable()
                        .meta({ description: 'TransferSize holds the total size of the payload.' })
                        .exactOptional(),
                    })
                    .nullable()
                    .meta({
                      description:
                        'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                    })
                    .exactOptional(),
                  sc: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .nullable()
                    .meta({ description: 'URL is the raw url of the correlating HTTP request.' })
                    .exactOptional(),
                })
                .nullable()
                .meta({
                  description:
                    'HTTP contains contextual information when the span concerns an HTTP request.',
                })
                .exactOptional(),
              se: z
                .object({
                  a: z
                    .object({
                      n: z
                        .string()
                        .max(1024)
                        .nullable()
                        .meta({ description: 'Name of the APM agent capturing information.' })
                        .exactOptional(),
                      ve: z
                        .string()
                        .max(1024)
                        .nullable()
                        .meta({ description: 'Version of the APM agent capturing information.' })
                        .exactOptional(),
                    })
                    .nullable()
                    .meta({
                      description:
                        'Agent holds information about the APM agent capturing the event.',
                    })
                    .exactOptional(),
                  n: z
                    .string()
                    .regex(/^[a-zA-Z0-9 _-]+$/)
                    .max(1024)
                    .nullable()
                    .meta({ description: 'Name of the monitored service.' })
                    .exactOptional(),
                })
                .nullable()
                .meta({
                  description:
                    'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                })
                .exactOptional(),
            })
            .nullable()
            .meta({ description: 'Context holds arbitrary contextual information for the event.' })
            .exactOptional(),
          d: z.number().min(0).meta({ description: 'Duration of the span in milliseconds' }),
          id: z
            .string()
            .max(1024)
            .meta({ description: 'ID holds the hex encoded 64 random bits ID of the event.' }),
          n: z
            .string()
            .max(1024)
            .meta({
              description:
                'Name is the generic designation of a span in the scope of a transaction.',
            }),
          o: z
            .enum(['success', 'failure', 'unknown'])
            .nullable()
            .meta({
              description:
                'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
            })
            .exactOptional(),
          pi: z
            .int()
            .nullable()
            .meta({
              description:
                'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
            })
            .exactOptional(),
          s: z
            .number()
            .meta({
              description:
                "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
            }),
          sr: z
            .number()
            .nullable()
            .meta({
              description:
                'SampleRate applied to the monitored service at the time where this span was recorded.',
            })
            .exactOptional(),
          st: z
            .array(
              z.object({
                ap: z
                  .string()
                  .nullable()
                  .meta({ description: "AbsPath is the absolute path of the frame's file." })
                  .exactOptional(),
                cli: z
                  .string()
                  .nullable()
                  .meta({ description: "ContextLine is the line from the frame's file." })
                  .exactOptional(),
                cn: z
                  .string()
                  .nullable()
                  .meta({ description: 'Classname of the frame.' })
                  .exactOptional(),
                co: z
                  .int()
                  .nullable()
                  .meta({ description: 'ColumnNumber of the frame.' })
                  .exactOptional(),
                f: z
                  .string()
                  .meta({ description: "Filename is the relative name of the frame's file." }),
                fn: z
                  .string()
                  .nullable()
                  .meta({ description: 'Function represented by the frame.' })
                  .exactOptional(),
                li: z
                  .int()
                  .nullable()
                  .meta({ description: 'LineNumber of the frame.' })
                  .exactOptional(),
                mo: z
                  .string()
                  .nullable()
                  .meta({ description: 'Module to which the frame belongs to.' })
                  .exactOptional(),
                poc: z
                  .array(z.string())
                  .min(0)
                  .nullable()
                  .meta({
                    description:
                      "PostContext is a slice of code lines immediately before the line from the frame's file.",
                  })
                  .exactOptional(),
                prc: z
                  .array(z.string())
                  .min(0)
                  .nullable()
                  .meta({
                    description:
                      "PreContext is a slice of code lines immediately after the line from the frame's file.",
                  })
                  .exactOptional(),
              }),
            )
            .min(0)
            .nullable()
            .meta({ description: 'Stacktrace connected to this span event.' })
            .exactOptional(),
          su: z
            .string()
            .max(1024)
            .nullable()
            .meta({
              description:
                'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
            })
            .exactOptional(),
          sy: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Sync indicates whether the span was executed synchronously or asynchronously.',
            })
            .exactOptional(),
          t: z
            .string()
            .max(1024)
            .meta({
              description:
                "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
            }),
        }),
      )
      .min(0)
      .nullable()
      .meta({ description: 'Spans is a collection of spans related to this transaction.' })
      .exactOptional(),
    yc: z
      .object({
        dd: z
          .int()
          .nullable()
          .meta({
            description:
              'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
          })
          .exactOptional(),
        sd: z
          .int()
          .meta({ description: 'Started is the number of correlated spans that are recorded.' }),
      })
      .meta({ description: 'SpanCount counts correlated spans.' }),
  })
  .meta({ ref: 'transaction-2' })

export type Transaction2 = z.infer<typeof Transaction2Schema>

export const TransactionEventv3Schema = z
  .object({ transaction: Transaction2Schema })
  .meta({ ref: 'TransactionEventv3' })

export type TransactionEventv3 = z.infer<typeof TransactionEventv3Schema>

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
        z
          .object({
            build_date: z.string().exactOptional(),
            build_sha: z.string().exactOptional(),
            publish_ready: z.boolean().exactOptional(),
            version: z.string().exactOptional(),
          })
          .meta({
            description:
              'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
          }),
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
