import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ErrorSchema = Schema.Union([
  Schema.Struct({ exception: Schema.Struct({}) }),
  Schema.Struct({ log: Schema.Struct({}) }),
]).annotate({
  description:
    'errorEvent represents an error or a logged error message, captured by an APM agent in a monitored service.',
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorEventSchema = Schema.Struct({ error: ErrorSchema }).annotate({
  description:
    'Errors are events that occur in a monitored service and correspond to an error or a logged message captured by an agent.\n',
})

export type ErrorEvent = Schema.Schema.Type<typeof ErrorEventSchema>

export const MetadataSchema = Schema.Struct({
  cloud: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        account: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'ID of the cloud account.' }),
              ),
              name: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Name of the cloud account.' }),
              ),
            }),
          ).annotate({ description: 'Account where the monitored service is running.' }),
        ),
        availability_zone: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description: 'AvailabilityZone where the monitored service is running, e.g. us-east-1a',
          }),
        ),
        instance: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'ID of the cloud instance.' }),
              ),
              name: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Name of the cloud instance.' }),
              ),
            }),
          ).annotate({ description: 'Instance on which the monitored service is running.' }),
        ),
        machine: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'ID of the cloud machine.' }),
              ),
            }),
          ).annotate({ description: 'Machine on which the monitored service is running.' }),
        ),
        project: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'ID of the cloud project.' }),
              ),
              name: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Name of the cloud project.' }),
              ),
            }),
          ).annotate({ description: 'Project in which the monitored service is running.' }),
        ),
        provider: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ description: 'Provider that is used, e.g. aws, azure, gcp, digitalocean.' }),
        region: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description: 'Region where the monitored service is running, e.g. us-east-1',
          }),
        ),
        service: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({
                  description:
                    'Name of the cloud service, intended to distinguish services running on different platforms within a provider, eg AWS EC2 vs Lambda, GCP GCE vs App Engine, Azure VM vs App Server.',
                }),
              ),
            }),
          ).annotate({ description: 'Service that is monitored on cloud' }),
        ),
      }),
    ).annotate({ description: 'Cloud metadata about where the monitored service is running.' }),
  ),
  labels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.NullOr(
          Schema.Union([
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
            Schema.Boolean,
            Schema.Number,
          ]),
        ),
      ),
    ).annotate({
      description:
        'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        connection: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ),
              ),
            }),
          ),
        ),
      }),
    ).annotate({
      description:
        'Network holds information about the network over which the monitored service is communicating.',
    }),
  ),
  process: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        argv: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String).check(Schema.isMinLength(0))).annotate({
            description: 'Argv holds the command line arguments used to start this process.',
          }),
        ),
        pid: Schema.Number.check(Schema.isInt()).annotate({
          description: 'PID holds the process ID of the service.',
        }),
        ppid: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Ppid holds the parent process ID of the service.',
          }),
        ),
        title: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description: 'Title is the process title. It can be the same as process name.',
          }),
        ),
      }),
    ).annotate({ description: 'Process metadata about the monitored service.' }),
  ),
  service: Schema.Struct({
    agent: Schema.Struct({
      activation_method: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        ).annotate({ description: 'ActivationMethod of the APM agent capturing information.' }),
      ),
      ephemeral_id: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        ).annotate({
          description: 'EphemeralID is a free format ID used for metrics correlation by agents',
        }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({ description: 'Name of the APM agent capturing information.' }),
      version: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({ description: 'Version of the APM agent capturing information.' }),
    }).annotate({
      description: 'Agent holds information about the APM agent capturing the event.',
    }),
    environment: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).annotate({
        description:
          'Environment in which the monitored service is running, e.g. `production` or `staging`.',
      }),
    ),
    framework: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({ description: 'Name of the used framework' }),
          ),
          version: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({ description: 'Version of the used framework' }),
          ),
        }),
      ).annotate({
        description:
          'Framework holds information about the framework used in the monitored service.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'ID holds a unique identifier for the running service.',
      }),
    ),
    language: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Name of the used programming language' }),
          version: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({ description: 'Version of the used programming language' }),
          ),
        }),
      ).annotate({
        description:
          'Language holds information about the programming language of the monitored service.',
      }),
    ),
    name: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9 _-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Name of the monitored service.' }),
    node: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          configured_name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({ description: 'Name of the service node' }),
          ),
        }),
      ).annotate({ description: 'Node must be a unique meaningful name of the service node.' }),
    ),
    runtime: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Name of the language runtime' }),
          version: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Name of the language runtime' }),
        }),
      ).annotate({
        description:
          'Runtime holds information about the language runtime running the monitored service',
      }),
    ),
    version: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).annotate({ description: 'Version of the monitored service.' }),
    ),
  }).annotate({ description: 'Service metadata about the monitored service.' }),
  system: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        architecture: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description: 'Architecture of the system the monitored service is running on.',
          }),
        ),
        configured_hostname: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description:
              "ConfiguredHostname is the configured name of the host the monitored service is running on. It should only be sent when configured by the user. If given, it is used as the event's hostname.",
          }),
        ),
        container: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({
                  description: 'ID of the container the monitored service is running in.',
                }),
              ),
            }),
          ).annotate({ description: "Container holds the system's container ID if available." }),
        ),
        detected_hostname: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description:
              "DetectedHostname is the hostname detected by the APM agent. It usually contains what the hostname command returns on the host machine. It will be used as the event's hostname if ConfiguredHostname is not present.",
          }),
        ),
        host_id: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description:
              'The OpenTelemetry semantic conventions compliant "host.id" attribute, if available.',
          }),
        ),
        hostname: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description:
              'Deprecated: Use ConfiguredHostname and DetectedHostname instead. DeprecatedHostname is the host name of the system the service is running on. It does not distinguish between configured and detected hostname and therefore is deprecated and only used if no other hostname information is available.',
          }),
        ),
        kubernetes: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              namespace: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({
                  description:
                    'Namespace of the Kubernetes resource the monitored service is run on.',
                }),
              ),
              node: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the Kubernetes Node' }),
                    ),
                  }),
                ).annotate({ description: 'Node related information' }),
              ),
              pod: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the Kubernetes Pod' }),
                    ),
                    uid: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description:
                          'UID is the system-generated string uniquely identifying the Pod.',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Pod related information' }),
              ),
            }),
          ).annotate({
            description:
              'Kubernetes system information if the monitored service runs on Kubernetes.',
          }),
        ),
        platform: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description:
              'Platform name of the system platform the monitored service is running on.',
          }),
        ),
      }),
    ).annotate({ description: 'System metadata' }),
  ),
  user: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        domain: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'Domain of the logged in user' }),
        ),
        email: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'Email of the user.' }),
        ),
        id: Schema.optionalKey(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
              Schema.Number.check(Schema.isInt()),
            ]),
          ).annotate({
            description:
              'ID identifies the logged in user, e.g. can be the primary key of the user',
          }),
        ),
        username: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'Name of the user.' }),
        ),
      }),
    ).annotate({ description: 'User metadata, which can be overwritten on a per event basis.' }),
  ),
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const MetadataEventSchema = Schema.Struct({ metadata: MetadataSchema }).annotate({
  description:
    'Every new connection to the APM Server starts with a metadata stanza. This provides general metadata concerning the other objects in the stream. Rather than send this metadata information from the agent multiple times, the APM Server hangs on to this information and applies it to other objects in the stream as necessary. TIP: Metadata is stored under context when viewing documents in Elasticsearch. APM agents automatically read Kubernetes data and send it to the APM Server. In most instances, agents are able to read this data from inside the container. If this is not the case, or if you wish to override this data, you can set environment variables for the agents to read. These environment variable are set via the Kubernetes Downward API. \n',
})

export type MetadataEvent = Schema.Schema.Type<typeof MetadataEventSchema>

export const MetricsetSchema = Schema.Struct({
  faas: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        coldstart: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Indicates whether a function invocation was a cold start or not.',
          }),
        ),
        execution: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The request id of the function invocation.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'A unique identifier of the invoked serverless function.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The lambda function name.' }),
        ),
        trigger: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              request_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The id of the origin trigger request.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'The trigger type.' }),
              ),
            }),
          ).annotate({ description: 'Trigger attributes.' }),
        ),
        version: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The lambda function version.' }),
        ),
      }),
    ).annotate({ description: 'FAAS holds fields related to Function as a Service events.' }),
  ),
  samples: Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)])
    .check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            !new RegExp('^[^*"]*$').test(key) ||
            Schema.is(
              Schema.toEncoded(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Struct({ value: Schema.Number }),
                    Schema.Struct({ values: Schema.Array(Schema.Unknown) }),
                  ]),
                ),
              ),
            )(value),
        ),
      ),
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => new RegExp('^[^*"]*$').test(key)),
      ),
    )
    .annotate({ description: 'Samples hold application metrics collected from the agent.' }),
  service: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'Name of the correlated service.' }),
        ),
        version: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'Version of the correlated service.' }),
        ),
      }),
    ).annotate({ description: 'Service holds selected information about the correlated service.' }),
  ),
  span: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        subtype: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description:
              'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
          }),
        ),
        type: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description:
              "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
          }),
        ),
      }),
    ).annotate({
      description: 'Span holds selected information about the correlated transaction.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.NullOr(
          Schema.Union([
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
            Schema.Boolean,
            Schema.Number,
          ]),
        ),
      ),
    ).annotate({
      description:
        'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
    }),
  ),
  transaction: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'Name of the correlated transaction.' }),
        ),
        type: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description:
              "Type expresses the correlated transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
          }),
        ),
      }),
    ).annotate({
      description: 'Transaction holds selected information about the correlated transaction.',
    }),
  ),
})

export type Metricset = Schema.Schema.Type<typeof MetricsetSchema>

export const MetricSetEventSchema = Schema.Struct({ metricset: MetricsetSchema }).annotate({
  description:
    'Metric sets are events that contain application metric data captured by an APM agent. \n',
})

export type MetricSetEvent = Schema.Schema.Type<typeof MetricSetEventSchema>

export const SpanSchema = Schema.Union([
  Schema.Struct({ start: Schema.Number }),
  Schema.Struct({ timestamp: Schema.Number.check(Schema.isInt()) }),
])

export type Span = Schema.Schema.Type<typeof SpanSchema>

export const SpanEventSchema = Schema.Struct({ span: SpanSchema }).annotate({
  description: 'Spans are events captured by an agent occurring in a monitored service.\n',
})

export type SpanEvent = Schema.Schema.Type<typeof SpanEventSchema>

export const TransactionSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        cloud: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              origin: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    account: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          'The cloud account or organization id used to identify different entities in a multi-tenant environment.',
                      }),
                    ),
                    provider: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Name of the cloud provider.',
                      }),
                    ),
                    region: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Region in which this host, resource, or service is located.',
                      }),
                    ),
                    service: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          'The cloud service name is intended to distinguish services running on different platforms within a provider.',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Origin contains the self-nested field groups for cloud.',
                }),
              ),
            }),
          ).annotate({
            description:
              'Cloud holds fields related to the cloud or infrastructure the events are coming from.',
          }),
        ),
        custom: Schema.optionalKey(
          Schema.NullOr(Schema.Struct({})).annotate({
            description:
              'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
          }),
        ),
        message: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              age: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    ms: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'Age of the message in milliseconds.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    "Age of the message. If the monitored messaging framework provides a timestamp for the message, agents may use it. Otherwise, the sending agent can add a timestamp in milliseconds since the Unix epoch to the message's metadata to be retrieved by the receiving agent. If a timestamp is not available, agents should omit this field.",
                }),
              ),
              body: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Body of the received message, similar to an HTTP request body',
                }),
              ),
              headers: Schema.optionalKey(
                Schema.NullOr(
                  Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          !new RegExp('[.*]*$').test(key) ||
                          Schema.is(Schema.toEncoded(Schema.NullOr(Schema.String)))(value),
                      ),
                    ),
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => new RegExp('[.*]*$').test(key)),
                    ),
                  ),
                ).annotate({
                  description:
                    'Headers received with the message, similar to HTTP request headers.',
                }),
              ),
              queue: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description:
                          'Name holds the name of the message queue where the message is received.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Queue holds information about the message queue where the message is received.',
                }),
              ),
              routing_key: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'RoutingKey holds the optional routing key of the received message as set on the queuing system, such as in RabbitMQ.',
                }),
              ),
            }),
          ).annotate({
            description:
              'Message holds details related to message receiving and publishing if the captured event integrates with a messaging system',
          }),
        ),
        page: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              referer: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "Referer holds the URL of the page that 'linked' to the current page.",
                }),
              ),
              url: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'URL of the current page' }),
              ),
            }),
          ).annotate({
            description:
              'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
          }),
        ),
        request: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              body: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Body only contais the request bod, not the query string information. It can either be a dictionary (for standard HTTP requests) or a raw request body.',
                }),
              ),
              cookies: Schema.optionalKey(
                Schema.NullOr(Schema.Struct({})).annotate({
                  description: 'Cookies used by the request, parsed as key-value objects.',
                }),
              ),
              env: Schema.optionalKey(
                Schema.NullOr(Schema.Struct({})).annotate({
                  description:
                    'Env holds environment variable information passed to the monitored service.',
                }),
              ),
              headers: Schema.optionalKey(
                Schema.NullOr(
                  Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          !new RegExp('[.*]*$').test(key) ||
                          Schema.is(Schema.toEncoded(Schema.NullOr(Schema.String)))(value),
                      ),
                    ),
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => new RegExp('[.*]*$').test(key)),
                    ),
                  ),
                ).annotate({
                  description:
                    'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
                }),
              ),
              http_version: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({
                  description: 'HTTPVersion holds information about the used HTTP version.',
                }),
              ),
              method: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ).annotate({
                description: 'Method holds information about the method of the HTTP request.',
              }),
              socket: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    encrypted: Schema.optionalKey(
                      Schema.NullOr(Schema.Boolean).annotate({
                        description:
                          'Encrypted indicates whether a request was sent as TLS/HTTPS request. DEPRECATED: this field will be removed in a future release.',
                      }),
                    ),
                    remote_address: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          "RemoteAddress holds the network address sending the request. It should be obtained through standard APIs and not be parsed from any headers like 'Forwarded'.",
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Socket holds information related to the recorded request, such as whether or not data were encrypted and the remote address.',
                }),
              ),
              url: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    full: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description:
                          'Full, possibly agent-assembled URL of the request, e.g. https://example.com:443/search?q=elasticsearch#top.',
                      }),
                    ),
                    hash: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: "Hash of the request URL, e.g. 'top'" }),
                    ),
                    hostname: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description: "Hostname information of the request, e.g. 'example.com'.\"",
                      }),
                    ),
                    pathname: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: "Path of the request, e.g. '/search'" }),
                    ),
                    port: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Union([
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1024, {
                              expected: 'a string of at most 1024 characters',
                            }),
                          ),
                          Schema.Number.check(Schema.isInt()),
                        ]),
                      ).annotate({
                        description:
                          "Port of the request, e.g. '443'. Can be sent as string or int.",
                      }),
                    ),
                    protocol: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description:
                          "Protocol information for the recorded request, e.g. 'https:'.",
                      }),
                    ),
                    raw: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description:
                          'Raw unparsed URL of the HTTP request line, e.g https://example.com:443/search?q=elasticsearch. This URL may be absolute or relative. For more details, see https://www.w3.org/Protocols/rfc2616/rfc2616-sec5.html#sec5.1.2.',
                      }),
                    ),
                    search: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description:
                          'Search contains the query string information of the request. It is expected to have values delimited by ampersands.',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'URL holds information sucha as the raw URL, scheme, host and path.',
                }),
              ),
            }),
          ).annotate({
            description:
              'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
          }),
        ),
        response: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              decoded_body_size: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'DecodedBodySize holds the size of the decoded payload.',
                }),
              ),
              encoded_body_size: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'EncodedBodySize holds the size of the encoded payload.',
                }),
              ),
              finished: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({
                  description: 'Finished indicates whether the response was finished or not.',
                }),
              ),
              headers: Schema.optionalKey(
                Schema.NullOr(
                  Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          !new RegExp('[.*]*$').test(key) ||
                          Schema.is(Schema.toEncoded(Schema.NullOr(Schema.String)))(value),
                      ),
                    ),
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => new RegExp('[.*]*$').test(key)),
                    ),
                  ),
                ).annotate({
                  description: 'Headers holds the http headers sent in the http response.',
                }),
              ),
              headers_sent: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({
                  description: 'HeadersSent indicates whether http headers were sent.',
                }),
              ),
              status_code: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'StatusCode sent in the http response.',
                }),
              ),
              transfer_size: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'TransferSize holds the total size of the payload.',
                }),
              ),
            }),
          ).annotate({
            description:
              'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
          }),
        ),
        service: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              agent: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    ephemeral_id: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description:
                          'EphemeralID is a free format ID used for metrics correlation by agents',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the APM agent capturing information.' }),
                    ),
                    version: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description: 'Version of the APM agent capturing information.',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Agent holds information about the APM agent capturing the event.',
                }),
              ),
              environment: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({
                  description:
                    'Environment in which the monitored service is running, e.g. `production` or `staging`.',
                }),
              ),
              framework: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the used framework' }),
                    ),
                    version: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Version of the used framework' }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Framework holds information about the framework used in the monitored service.',
                }),
              ),
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'ID holds a unique identifier for the service.',
                }),
              ),
              language: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the used programming language' }),
                    ),
                    version: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Version of the used programming language' }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Language holds information about the programming language of the monitored service.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9 _-]+$/),
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Name of the monitored service.' }),
              ),
              node: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    configured_name: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the service node' }),
                    ),
                  }),
                ).annotate({
                  description: 'Node must be a unique meaningful name of the service node.',
                }),
              ),
              origin: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Immutable id of the service emitting this event.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Immutable name of the service emitting this event.',
                      }),
                    ),
                    version: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The version of the service the data was collected from.',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Origin contains the self-nested field groups for service.',
                }),
              ),
              runtime: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the language runtime' }),
                    ),
                    version: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Version of the language runtime' }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Runtime holds information about the language runtime running the monitored service',
                }),
              ),
              target: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Struct({ type: Schema.String }),
                    Schema.Struct({ name: Schema.String }),
                  ]),
                ).annotate({
                  description:
                    'Target holds information about the outgoing service in case of an outgoing event',
                }),
              ),
              version: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Version of the monitored service.' }),
              ),
            }),
          ).annotate({
            description:
              'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
          }),
        ),
        tags: Schema.optionalKey(
          Schema.NullOr(
            Schema.Record(
              Schema.String,
              Schema.NullOr(
                Schema.Union([
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                  Schema.Boolean,
                  Schema.Number,
                ]),
              ),
            ),
          ).annotate({
            description:
              'Tags are a flat mapping of user-defined tags. On the agent side, tags are called labels. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
          }),
        ),
        user: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              domain: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Domain of the logged in user' }),
              ),
              email: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Email of the user.' }),
              ),
              id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 1024, {
                        expected: 'a string of at most 1024 characters',
                      }),
                    ),
                    Schema.Number.check(Schema.isInt()),
                  ]),
                ).annotate({
                  description:
                    'ID identifies the logged in user, e.g. can be the primary key of the user',
                }),
              ),
              username: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Name of the user.' }),
              ),
            }),
          ).annotate({
            description:
              "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
          }),
        ),
      }),
    ).annotate({ description: 'Context holds arbitrary contextual information for the event.' }),
  ),
  dropped_spans_stats: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          destination_service_resource: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({
              description:
                "DestinationServiceResource identifies the destination service resource being operated on. e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name'.",
            }),
          ),
          duration: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                count: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                  ).annotate({
                    description: 'Count holds the number of times the dropped span happened.',
                  }),
                ),
                sum: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      us: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                        ).annotate({
                          description: 'Us represents the summation of the span duration.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description: "Sum holds dimensions about the dropped span's duration.",
                  }),
                ),
              }),
            ).annotate({
              description: 'Duration holds duration aggregations about the dropped span.',
            }),
          ),
          outcome: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['success', 'failure', 'unknown'])).annotate({
              description:
                'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
            }),
          ),
          service_target_name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ),
            ).annotate({
              description:
                'ServiceTargetName identifies the instance name of the target service being operated on',
            }),
          ),
          service_target_type: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ),
            ).annotate({
              description:
                "ServiceTargetType identifies the type of the target service being operated on e.g. 'oracle', 'rabbitmq'",
            }),
          ),
        }),
      ).check(Schema.isMinLength(0)),
    ).annotate({
      description:
        'DroppedSpanStats holds information about spans that were dropped (for example due to transaction_max_spans or exit_span_min_duration).',
    }),
  ),
  duration: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
  }),
  experience: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        cls: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
            description:
              'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
          }),
        ),
        fid: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
            description:
              'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
          }),
        ),
        longtask: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
                { description: 'Count is the total number of of longtasks.' },
              ),
              max: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'Max longtask duration',
              }),
              sum: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'Sum of longtask durations',
              }),
            }),
          ).annotate({ description: 'Longtask holds longtask duration/count metrics.' }),
        ),
        tbt: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
            description:
              'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
          }),
        ),
      }),
    ).annotate({
      description:
        'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
    }),
  ),
  faas: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        coldstart: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Indicates whether a function invocation was a cold start or not.',
          }),
        ),
        execution: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The request id of the function invocation.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'A unique identifier of the invoked serverless function.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The lambda function name.' }),
        ),
        trigger: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              request_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The id of the origin trigger request.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'The trigger type.' }),
              ),
            }),
          ).annotate({ description: 'Trigger attributes.' }),
        ),
        version: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The lambda function version.' }),
        ),
      }),
    ).annotate({ description: 'FAAS holds fields related to Function as a Service events.' }),
  ),
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({ description: 'ID holds the hex encoded 64 random bits ID of the event.' }),
  links: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          span_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'SpanID holds the ID of the linked span.' }),
          trace_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: "TraceID holds the ID of the linked span's trace." }),
        }),
      ).check(Schema.isMinLength(0)),
    ).annotate({ description: 'Links holds links to other spans, potentially in other traces.' }),
  ),
  marks: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.Number))),
      ),
    ).annotate({
      description:
        'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description:
        "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
    }),
  ),
  otel: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        attributes: Schema.optionalKey(
          Schema.NullOr(Schema.Struct({})).annotate({
            description: 'Attributes hold the unmapped OpenTelemetry attributes.',
          }),
        ),
        span_kind: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'SpanKind holds the incoming OpenTelemetry span kind.',
          }),
        ),
      }),
    ).annotate({ description: 'OTel contains unmapped OpenTelemetry attributes.' }),
  ),
  outcome: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['success', 'failure', 'unknown'])).annotate({
      description:
        "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
    }),
  ),
  parent_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description:
        'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
    }),
  ),
  result: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description:
        "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
    }),
  ),
  sample_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
    }),
  ),
  sampled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
    }),
  ),
  session: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({
          description: 'ID holds a session ID for grouping a set of related transactions.',
        }),
        sequence: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ).annotate({
            description:
              'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
          }),
        ),
      }),
    ).annotate({ description: 'Session holds optional transaction session information for RUM.' }),
  ),
  span_count: Schema.Struct({
    dropped: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
      }),
    ),
    started: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Started is the number of correlated spans that are recorded.',
    }),
  }).annotate({ description: 'SpanCount counts correlated spans.' }),
  timestamp: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Timestamp holds the recorded time of the event, UTC based and formatted as microseconds since Unix epoch',
    }),
  ),
  trace_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    description: 'TraceID holds the hex encoded 128 random bits ID of the correlated trace.',
  }),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    description:
      "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
  }),
})

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const TransactionEventSchema = Schema.Struct({ transaction: TransactionSchema }).annotate({
  description:
    'Transactions are events corresponding to an incoming request or similar task occurring in a monitored service.\n',
})

export type TransactionEvent = Schema.Schema.Type<typeof TransactionEventSchema>

export const Error2Schema = Schema.Union([
  Schema.Struct({ ex: Schema.Struct({}) }),
  Schema.Struct({ log: Schema.Struct({}) }),
])

export type Error2 = Schema.Schema.Type<typeof Error2Schema>

export const ErrorEventv3Schema = Schema.Struct({ error: Error2Schema })

export type ErrorEventv3 = Schema.Schema.Type<typeof ErrorEventv3Schema>

export const Metadata2Schema = Schema.Struct({
  l: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.NullOr(
          Schema.Union([
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
            Schema.Boolean,
            Schema.Number,
          ]),
        ),
      ),
    ).annotate({
      description:
        'Labels are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Labels are indexed and searchable.',
    }),
  ),
  n: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        c: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              t: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ),
              ),
            }),
          ),
        ),
      }),
    ).annotate({
      description:
        'Network holds information about the network over which the monitored service is communicating.',
    }),
  ),
  se: Schema.Struct({
    a: Schema.Struct({
      n: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({ description: 'Name of the APM agent capturing information.' }),
      ve: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({ description: 'Version of the APM agent capturing information.' }),
    }).annotate({
      description: 'Agent holds information about the APM agent capturing the event.',
    }),
    en: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).annotate({
        description:
          'Environment in which the monitored service is running, e.g. `production` or `staging`.',
      }),
    ),
    fw: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          n: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({ description: 'Name of the used framework' }),
          ),
          ve: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({ description: 'Version of the used framework' }),
          ),
        }),
      ).annotate({
        description:
          'Framework holds information about the framework used in the monitored service.',
      }),
    ),
    la: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          n: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Name of the used programming language' }),
          ve: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({ description: 'Version of the used programming language' }),
          ),
        }),
      ).annotate({
        description:
          'Language holds information about the programming language of the monitored service.',
      }),
    ),
    n: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9 _-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Name of the monitored service.' }),
    ru: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          n: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Name of the language runtime' }),
          ve: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Name of the language runtime' }),
        }),
      ).annotate({
        description:
          'Runtime holds information about the language runtime running the monitored service',
      }),
    ),
    ve: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).annotate({ description: 'Version of the monitored service.' }),
    ),
  }).annotate({ description: 'Service metadata about the monitored service.' }),
  u: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        em: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'Email of the user.' }),
        ),
        id: Schema.optionalKey(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
              Schema.Number.check(Schema.isInt()),
            ]),
          ).annotate({
            description:
              'ID identifies the logged in user, e.g. can be the primary key of the user',
          }),
        ),
        ud: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'Domain of the user' }),
        ),
        un: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'Name of the user.' }),
        ),
      }),
    ).annotate({ description: 'User metadata, which can be overwritten on a per event basis.' }),
  ),
})

export type Metadata2 = Schema.Schema.Type<typeof Metadata2Schema>

export const MetadataEventv3Schema = Schema.Struct({ metadata: Metadata2Schema })

export type MetadataEventv3 = Schema.Schema.Type<typeof MetadataEventv3Schema>

export const Span2Schema = Schema.Struct({
  ac: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description:
        'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
    }),
  ),
  c: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        dt: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              ad: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({
                  description:
                    "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
                }),
              ),
              po: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Port is the destination network port (e.g. 443)',
                }),
              ),
              se: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    n: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description:
                          "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                      }),
                    ),
                    rc: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 1024, {
                        expected: 'a string of at most 1024 characters',
                      }),
                    ).annotate({
                      description:
                        "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                    }),
                    t: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description:
                          'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Service describes the destination service' }),
              ),
            }),
          ).annotate({
            description: 'Destination contains contextual data about the destination of spans',
          }),
        ),
        g: Schema.optionalKey(
          Schema.NullOr(
            Schema.Record(
              Schema.String,
              Schema.NullOr(
                Schema.Union([
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                  Schema.Boolean,
                  Schema.Number,
                ]),
              ),
            ),
          ).annotate({
            description:
              'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
          }),
        ),
        h: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              mt: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({
                  description: 'Method holds information about the method of the HTTP request.',
                }),
              ),
              r: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    dbs: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'DecodedBodySize holds the size of the decoded payload.',
                      }),
                    ),
                    ebs: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'EncodedBodySize holds the size of the encoded payload.',
                      }),
                    ),
                    ts: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'TransferSize holds the total size of the payload.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                }),
              ),
              sc: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
                }),
              ),
              url: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'URL is the raw url of the correlating HTTP request.',
                }),
              ),
            }),
          ).annotate({
            description:
              'HTTP contains contextual information when the span concerns an HTTP request.',
          }),
        ),
        se: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              a: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    n: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the APM agent capturing information.' }),
                    ),
                    ve: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description: 'Version of the APM agent capturing information.',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Agent holds information about the APM agent capturing the event.',
                }),
              ),
              n: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9 _-]+$/),
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Name of the monitored service.' }),
              ),
            }),
          ).annotate({
            description:
              'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
          }),
        ),
      }),
    ).annotate({ description: 'Context holds arbitrary contextual information for the event.' }),
  ),
  d: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Duration of the span in milliseconds',
  }),
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({ description: 'ID holds the hex encoded 64 random bits ID of the event.' }),
  n: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    description: 'Name is the generic designation of a span in the scope of a transaction.',
  }),
  o: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['success', 'failure', 'unknown'])).annotate({
      description:
        'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
    }),
  ),
  pi: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
    }),
  ),
  s: Schema.Number.annotate({
    description:
      "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
  }),
  sr: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'SampleRate applied to the monitored service at the time where this span was recorded.',
    }),
  ),
  st: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          ap: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "AbsPath is the absolute path of the frame's file.",
            }),
          ),
          cli: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "ContextLine is the line from the frame's file.",
            }),
          ),
          cn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Classname of the frame.' }),
          ),
          co: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'ColumnNumber of the frame.',
            }),
          ),
          f: Schema.String.annotate({
            description: "Filename is the relative name of the frame's file.",
          }),
          fn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Function represented by the frame.',
            }),
          ),
          li: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'LineNumber of the frame.',
            }),
          ),
          mo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Module to which the frame belongs to.',
            }),
          ),
          poc: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isMinLength(0))).annotate({
              description:
                "PostContext is a slice of code lines immediately before the line from the frame's file.",
            }),
          ),
          prc: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isMinLength(0))).annotate({
              description:
                "PreContext is a slice of code lines immediately after the line from the frame's file.",
            }),
          ),
        }),
      ).check(Schema.isMinLength(0)),
    ).annotate({ description: 'Stacktrace connected to this span event.' }),
  ),
  su: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description: 'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
    }),
  ),
  sy: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Sync indicates whether the span was executed synchronously or asynchronously.',
    }),
  ),
  t: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    description:
      "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
  }),
})

export type Span2 = Schema.Schema.Type<typeof Span2Schema>

export const SpanEventv3Schema = Schema.Struct({ span: Span2Schema })

export type SpanEventv3 = Schema.Schema.Type<typeof SpanEventv3Schema>

export const Transaction2Schema = Schema.Struct({
  c: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        cu: Schema.optionalKey(
          Schema.NullOr(Schema.Struct({})).annotate({
            description:
              'Custom can contain additional metadata to be stored with the event. The format is unspecified and can be deeply nested objects. The information will not be indexed or searchable in Elasticsearch.',
          }),
        ),
        g: Schema.optionalKey(
          Schema.NullOr(
            Schema.Record(
              Schema.String,
              Schema.NullOr(
                Schema.Union([
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                  Schema.Boolean,
                  Schema.Number,
                ]),
              ),
            ),
          ).annotate({
            description:
              'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
          }),
        ),
        p: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              rf: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "Referer holds the URL of the page that 'linked' to the current page.",
                }),
              ),
              url: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'URL of the current page' }),
              ),
            }),
          ).annotate({
            description:
              'Page holds information related to the current page and page referers. It is only sent from RUM agents.',
          }),
        ),
        q: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              en: Schema.optionalKey(
                Schema.NullOr(Schema.Struct({})).annotate({
                  description:
                    'Env holds environment variable information passed to the monitored service.',
                }),
              ),
              he: Schema.optionalKey(
                Schema.NullOr(
                  Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          !new RegExp('[.*]*$').test(key) ||
                          Schema.is(Schema.toEncoded(Schema.NullOr(Schema.String)))(value),
                      ),
                    ),
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => new RegExp('[.*]*$').test(key)),
                    ),
                  ),
                ).annotate({
                  description:
                    'Headers includes any HTTP headers sent by the requester. Cookies will be taken by headers if supplied.',
                }),
              ),
              hve: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({
                  description: 'HTTPVersion holds information about the used HTTP version.',
                }),
              ),
              mt: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ).annotate({
                description: 'Method holds information about the method of the HTTP request.',
              }),
            }),
          ).annotate({
            description:
              'Request describes the HTTP request information in case the event was created as a result of an HTTP request.',
          }),
        ),
        r: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              dbs: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'DecodedBodySize holds the size of the decoded payload.',
                }),
              ),
              ebs: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'EncodedBodySize holds the size of the encoded payload.',
                }),
              ),
              he: Schema.optionalKey(
                Schema.NullOr(
                  Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          !new RegExp('[.*]*$').test(key) ||
                          Schema.is(Schema.toEncoded(Schema.NullOr(Schema.String)))(value),
                      ),
                    ),
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => new RegExp('[.*]*$').test(key)),
                    ),
                  ),
                ).annotate({
                  description: 'Headers holds the http headers sent in the http response.',
                }),
              ),
              sc: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'StatusCode sent in the http response.',
                }),
              ),
              ts: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'TransferSize holds the total size of the payload.',
                }),
              ),
            }),
          ).annotate({
            description:
              'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
          }),
        ),
        se: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              a: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    n: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the APM agent capturing information.' }),
                    ),
                    ve: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({
                        description: 'Version of the APM agent capturing information.',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Agent holds information about the APM agent capturing the event.',
                }),
              ),
              en: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({
                  description:
                    'Environment in which the monitored service is running, e.g. `production` or `staging`.',
                }),
              ),
              fw: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    n: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the used framework' }),
                    ),
                    ve: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Version of the used framework' }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Framework holds information about the framework used in the monitored service.',
                }),
              ),
              la: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    n: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the used programming language' }),
                    ),
                    ve: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Version of the used programming language' }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Language holds information about the programming language of the monitored service.',
                }),
              ),
              n: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9 _-]+$/),
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Name of the monitored service.' }),
              ),
              ru: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    n: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Name of the language runtime' }),
                    ),
                    ve: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1024, {
                            expected: 'a string of at most 1024 characters',
                          }),
                        ),
                      ).annotate({ description: 'Version of the language runtime' }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Runtime holds information about the language runtime running the monitored service',
                }),
              ),
              ve: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Version of the monitored service.' }),
              ),
            }),
          ).annotate({
            description:
              'Service related information can be sent per event. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
          }),
        ),
        u: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              em: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Email of the user.' }),
              ),
              id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 1024, {
                        expected: 'a string of at most 1024 characters',
                      }),
                    ),
                    Schema.Number.check(Schema.isInt()),
                  ]),
                ).annotate({
                  description:
                    'ID identifies the logged in user, e.g. can be the primary key of the user',
                }),
              ),
              ud: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Domain of the user' }),
              ),
              un: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ),
                ).annotate({ description: 'Name of the user.' }),
              ),
            }),
          ).annotate({
            description:
              "User holds information about the correlated user for this event. If user data are provided here, all user related information from metadata is ignored, otherwise the metadata's user information will be stored with the event.",
          }),
        ),
      }),
    ).annotate({ description: 'Context holds arbitrary contextual information for the event.' }),
  ),
  d: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Duration how long the transaction took to complete, in milliseconds with 3 decimal points.',
  }),
  exp: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        cls: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
            description:
              'CumulativeLayoutShift holds the Cumulative Layout Shift (CLS) metric value, or a negative value if CLS is unknown. See https://web.dev/cls/',
          }),
        ),
        fid: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
            description:
              'FirstInputDelay holds the First Input Delay (FID) metric value, or a negative value if FID is unknown. See https://web.dev/fid/',
          }),
        ),
        lt: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
                { description: 'Count is the total number of of longtasks.' },
              ),
              max: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'Max longtask duration',
              }),
              sum: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'Sum of longtask durations',
              }),
            }),
          ).annotate({ description: 'Longtask holds longtask duration/count metrics.' }),
        ),
        tbt: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
            description:
              'TotalBlockingTime holds the Total Blocking Time (TBT) metric value, or a negative value if TBT is unknown. See https://web.dev/tbt/',
          }),
        ),
      }),
    ).annotate({
      description:
        'UserExperience holds metrics for measuring real user experience. This information is only sent by RUM agents.',
    }),
  ),
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({ description: 'ID holds the hex encoded 64 random bits ID of the event.' }),
  k: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.Number))),
      ),
    ).annotate({
      description:
        'Marks capture the timing of a significant event during the lifetime of a transaction. Marks are organized into groups and can be set by the user or the agent. Marks are only reported by RUM agents.',
    }),
  ),
  me: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          sa: Schema.Struct({
            ysc: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  v: Schema.Number.annotate({
                    description: 'Value holds the value of a single metric sample.',
                  }),
                }),
              ).annotate({
                description: "SpanSelfTimeCount holds the count of the related spans' self_time.",
              }),
            ),
            yss: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  v: Schema.Number.annotate({
                    description: 'Value holds the value of a single metric sample.',
                  }),
                }),
              ).annotate({
                description: "SpanSelfTimeSum holds the sum of the related spans' self_time.",
              }),
            ),
          }).annotate({
            description: 'Samples hold application metrics collected from the agent.',
          }),
          y: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                su: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 1024, {
                        expected: 'a string of at most 1024 characters',
                      }),
                    ),
                  ).annotate({
                    description:
                      'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
                  }),
                ),
                t: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 1024, {
                        expected: 'a string of at most 1024 characters',
                      }),
                    ),
                  ).annotate({
                    description:
                      "Type expresses the correlated span's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
                  }),
                ),
              }),
            ).annotate({
              description: 'Span holds selected information about the correlated transaction.',
            }),
          ),
        }),
      ).check(Schema.isMinLength(0)),
    ).annotate({ description: 'Metricsets is a collection metrics related to this transaction.' }),
  ),
  n: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description:
        "Name is the generic designation of a transaction in the scope of a single service, eg: 'GET /users/:id'.",
    }),
  ),
  o: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['success', 'failure', 'unknown'])).annotate({
      description:
        "Outcome of the transaction with a limited set of permitted values, describing the success or failure of the transaction from the service's perspective. It is used for calculating error rates for incoming requests. Permitted values: success, failure, unknown.",
    }),
  ),
  pid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description:
        'ParentID holds the hex encoded 64 random bits ID of the parent transaction or span.',
    }),
  ),
  rt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description:
        "Result of the transaction. For HTTP-related transactions, this should be the status code formatted like 'HTTP 2xx'.",
    }),
  ),
  ses: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.String.annotate({
          description: 'ID holds a session ID for grouping a set of related transactions.',
        }),
        seq: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ).annotate({
            description:
              'Sequence holds an optional sequence number for a transaction within a session. It is not meaningful to compare sequences across two different sessions.',
          }),
        ),
      }),
    ).annotate({ description: 'Session holds optional transaction session information for RUM.' }),
  ),
  sm: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Sampled indicates whether or not the full information for a transaction is captured. If a transaction is unsampled no spans and less context information will be reported.',
    }),
  ),
  sr: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'SampleRate applied to the monitored service at the time where this transaction was recorded. Allowed values are [0..1]. A SampleRate <1 indicates that not all spans are recorded.',
    }),
  ),
  t: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    description:
      "Type expresses the transaction's type as keyword that has specific relevance within the service's domain, eg: 'request', 'backgroundjob'.",
  }),
  tid: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    description: 'TraceID holds the hex encoded 128 random bits ID of the correlated trace.',
  }),
  y: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          ac: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({
              description:
                'Action holds the specific kind of event within the sub-type represented by the span (e.g. query, connect)',
            }),
          ),
          c: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                dt: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      ad: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1024, {
                              expected: 'a string of at most 1024 characters',
                            }),
                          ),
                        ).annotate({
                          description:
                            "Address is the destination network address: hostname (e.g. 'localhost'), FQDN (e.g. 'elastic.co'), IPv4 (e.g. '127.0.0.1') IPv6 (e.g. '::1')",
                        }),
                      ),
                      po: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description: 'Port is the destination network port (e.g. 443)',
                        }),
                      ),
                      se: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            n: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 1024, {
                                    expected: 'a string of at most 1024 characters',
                                  }),
                                ),
                              ).annotate({
                                description:
                                  "Name is the identifier for the destination service, e.g. 'http://elastic.co', 'elasticsearch', 'rabbitmq' DEPRECATED: this field will be removed in a future release",
                              }),
                            ),
                            rc: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length <= 1024, {
                                expected: 'a string of at most 1024 characters',
                              }),
                            ).annotate({
                              description:
                                "Resource identifies the destination service resource being operated on e.g. 'http://elastic.co:80', 'elasticsearch', 'rabbitmq/queue_name' DEPRECATED: this field will be removed in a future release",
                            }),
                            t: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 1024, {
                                    expected: 'a string of at most 1024 characters',
                                  }),
                                ),
                              ).annotate({
                                description:
                                  'Type of the destination service, e.g. db, elasticsearch. Should typically be the same as span.type. DEPRECATED: this field will be removed in a future release',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Service describes the destination service' }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Destination contains contextual data about the destination of spans',
                  }),
                ),
                g: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Record(
                      Schema.String,
                      Schema.NullOr(
                        Schema.Union([
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1024, {
                              expected: 'a string of at most 1024 characters',
                            }),
                          ),
                          Schema.Boolean,
                          Schema.Number,
                        ]),
                      ),
                    ),
                  ).annotate({
                    description:
                      'Tags are a flat mapping of user-defined tags. Allowed value types are string, boolean and number values. Tags are indexed and searchable.',
                  }),
                ),
                h: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      mt: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1024, {
                              expected: 'a string of at most 1024 characters',
                            }),
                          ),
                        ).annotate({
                          description:
                            'Method holds information about the method of the HTTP request.',
                        }),
                      ),
                      r: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            dbs: Schema.optionalKey(
                              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                                description:
                                  'DecodedBodySize holds the size of the decoded payload.',
                              }),
                            ),
                            ebs: Schema.optionalKey(
                              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                                description:
                                  'EncodedBodySize holds the size of the encoded payload.',
                              }),
                            ),
                            ts: Schema.optionalKey(
                              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                                description: 'TransferSize holds the total size of the payload.',
                              }),
                            ),
                          }),
                        ).annotate({
                          description:
                            'Response describes the HTTP response information in case the event was created as a result of an HTTP request.',
                        }),
                      ),
                      sc: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description:
                            'Deprecated: Use Response.StatusCode instead. StatusCode sent in the http response.',
                        }),
                      ),
                      url: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'URL is the raw url of the correlating HTTP request.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'HTTP contains contextual information when the span concerns an HTTP request.',
                  }),
                ),
                se: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      a: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            n: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 1024, {
                                    expected: 'a string of at most 1024 characters',
                                  }),
                                ),
                              ).annotate({
                                description: 'Name of the APM agent capturing information.',
                              }),
                            ),
                            ve: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 1024, {
                                    expected: 'a string of at most 1024 characters',
                                  }),
                                ),
                              ).annotate({
                                description: 'Version of the APM agent capturing information.',
                              }),
                            ),
                          }),
                        ).annotate({
                          description:
                            'Agent holds information about the APM agent capturing the event.',
                        }),
                      ),
                      n: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9 _-]+$/),
                            Schema.makeFilter((input) => [...input].length <= 1024, {
                              expected: 'a string of at most 1024 characters',
                            }),
                          ),
                        ).annotate({ description: 'Name of the monitored service.' }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Service related information can be sent per span. Information provided here will override the more generic information retrieved from metadata, missing service fields will be retrieved from the metadata information.',
                  }),
                ),
              }),
            ).annotate({
              description: 'Context holds arbitrary contextual information for the event.',
            }),
          ),
          d: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'Duration of the span in milliseconds',
          }),
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'ID holds the hex encoded 64 random bits ID of the event.' }),
          n: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description: 'Name is the generic designation of a span in the scope of a transaction.',
          }),
          o: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['success', 'failure', 'unknown'])).annotate({
              description:
                'Outcome of the span: success, failure, or unknown. Outcome may be one of a limited set of permitted values describing the success or failure of the span. It can be used for calculating error rates for outgoing requests.',
            }),
          ),
          pi: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'ParentIndex is the index of the parent span in the list. Absent when the parent is a transaction.',
            }),
          ),
          s: Schema.Number.annotate({
            description:
              "Start is the offset relative to the transaction's timestamp identifying the start of the span, in milliseconds.",
          }),
          sr: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'SampleRate applied to the monitored service at the time where this span was recorded.',
            }),
          ),
          st: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  ap: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: "AbsPath is the absolute path of the frame's file.",
                    }),
                  ),
                  cli: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: "ContextLine is the line from the frame's file.",
                    }),
                  ),
                  cn: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Classname of the frame.',
                    }),
                  ),
                  co: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'ColumnNumber of the frame.',
                    }),
                  ),
                  f: Schema.String.annotate({
                    description: "Filename is the relative name of the frame's file.",
                  }),
                  fn: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Function represented by the frame.',
                    }),
                  ),
                  li: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'LineNumber of the frame.',
                    }),
                  ),
                  mo: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Module to which the frame belongs to.',
                    }),
                  ),
                  poc: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Array(Schema.String).check(Schema.isMinLength(0)),
                    ).annotate({
                      description:
                        "PostContext is a slice of code lines immediately before the line from the frame's file.",
                    }),
                  ),
                  prc: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Array(Schema.String).check(Schema.isMinLength(0)),
                    ).annotate({
                      description:
                        "PreContext is a slice of code lines immediately after the line from the frame's file.",
                    }),
                  ),
                }),
              ).check(Schema.isMinLength(0)),
            ).annotate({ description: 'Stacktrace connected to this span event.' }),
          ),
          su: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({
              description:
                'Subtype is a further sub-division of the type (e.g. postgresql, elasticsearch)',
            }),
          ),
          sy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Sync indicates whether the span was executed synchronously or asynchronously.',
            }),
          ),
          t: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              "Type holds the span's type, and can have specific keywords within the service's domain (eg: 'request', 'backgroundjob', etc)",
          }),
        }),
      ).check(Schema.isMinLength(0)),
    ).annotate({ description: 'Spans is a collection of spans related to this transaction.' }),
  ),
  yc: Schema.Struct({
    dd: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Dropped is the number of correlated spans that have been dropped by the APM agent recording the transaction.',
      }),
    ),
    sd: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Started is the number of correlated spans that are recorded.',
    }),
  }).annotate({ description: 'SpanCount counts correlated spans.' }),
})

export type Transaction2 = Schema.Schema.Type<typeof Transaction2Schema>

export const TransactionEventv3Schema = Schema.Struct({ transaction: Transaction2Schema })

export type TransactionEventv3 = Schema.Schema.Type<typeof TransactionEventv3Schema>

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
      schema: Schema.Struct({
        build_date: Schema.optionalKey(Schema.String),
        build_sha: Schema.optionalKey(Schema.String),
        publish_ready: Schema.optionalKey(Schema.Boolean),
        version: Schema.optionalKey(Schema.String),
      }).annotate({
        description:
          'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
      }),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      build_date: Schema.optionalKey(Schema.String),
      build_sha: Schema.optionalKey(Schema.String),
      publish_ready: Schema.optionalKey(Schema.Boolean),
      version: Schema.optionalKey(Schema.String),
    }).annotate({
      description:
        'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
    }),
  ),
})

export const postHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      build_date: Schema.optionalKey(Schema.String),
      build_sha: Schema.optionalKey(Schema.String),
      publish_ready: Schema.optionalKey(Schema.Boolean),
      version: Schema.optionalKey(Schema.String),
    }).annotate({
      description:
        'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
    }),
  ),
})

export const getConfigV1AgentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'service.name': Schema.String,
      'service.environment': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postConfigV1AgentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      CAPTURE_BODY: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['off'] })),
      service: Schema.Struct({
        environment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['all'] })),
        name: Schema.String.annotate({ jsonSchemaExamples: ['test-service'] }),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      capture_body: Schema.optionalKey(
        Schema.Literals(['off', 'errors', 'transactions', 'all']).annotate({
          description:
            'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
          jsonSchemaExamples: ['off'],
        }),
      ),
      transaction_max_spans: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'The maximum number of spans that are recorded per transaction.',
          jsonSchemaExamples: [500],
        }),
      ),
      transaction_sample_rate: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        ).annotate({
          description: 'The agent samples transactions at this rate.',
          jsonSchemaExamples: [0.3],
        }),
      ),
    }),
  ),
})

export const getConfigV1RumAgentsHandler = defineHandler({})

export const postIntakeV2EventsHandler = defineHandler({})

export const postIntakeV2RumEventsHandler = defineHandler({})

export const postIntakeV3RumEventsHandler = defineHandler({})

export const postOpentelemetryProtoCollectorMetricsV1MetricsServiceExportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postOpentelemetryProtoCollectorTraceV1TraceServiceExportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postOpentelemetryProtoCollectorLogsV1LogsServiceExportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV1MetricsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV1TracesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV1LogsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})
