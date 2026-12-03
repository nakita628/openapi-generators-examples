import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ApiKeySchema = Schema.Struct({
  authorizedEntities: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
  ).annotate({
    description:
      'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
    jsonSchemaExamples: [['a string value']],
  }),
  clientId: Schema.String.annotate({
    description:
      'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
    jsonSchemaExamples: ['a string value'],
  }),
  clientName: Schema.String.annotate({
    description: 'The name of the api key, for humans ;-)',
    jsonSchemaExamples: ['a string value'],
  }),
  clientSecret: Schema.String.annotate({
    description:
      'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
    jsonSchemaExamples: ['a string value'],
  }),
  dailyQuota: Schema.optionalKey(
    Schema.Union([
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
      )
      .annotate({ description: 'Authorized number of calls per day', jsonSchemaExamples: [123] }),
  ),
  enabled: Schema.Boolean.annotate({
    description:
      "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
    jsonSchemaExamples: [true],
  }),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Bunch of metadata for the key',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  monthlyQuota: Schema.optionalKey(
    Schema.Union([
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
      )
      .annotate({ description: 'Authorized number of calls per month', jsonSchemaExamples: [123] }),
  ),
  throttlingQuota: Schema.optionalKey(
    Schema.Union([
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
      )
      .annotate({
        description: 'Authorized number of calls per second, measured on 10 seconds',
        jsonSchemaExamples: [123],
      }),
  ),
}).annotate({
  description:
    'An Otoroshi Api Key. An Api Key is defined for a group of services to allow usage of the same Api Key for multiple services.',
})

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const Auth0ConfigSchema = Schema.Struct({
  callbackUrl: Schema.String.annotate({
    description: 'Auth0 callback URL',
    jsonSchemaExamples: ['a string value'],
  }),
  clientId: Schema.String.annotate({
    description: 'Auth0 client id',
    jsonSchemaExamples: ['a string value'],
  }),
  clientSecret: Schema.String.annotate({
    description: 'Auth0 client secret',
    jsonSchemaExamples: ['a string value'],
  }),
  domain: Schema.String.annotate({
    description: 'Auth0 domain',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'Configuration for Auth0 domain' })

export type Auth0Config = Schema.Schema.Type<typeof Auth0ConfigSchema>

export const BadResponseSchema = Schema.Struct({
  body: Schema.String.annotate({
    description: 'The body of the HTTP response',
    jsonSchemaExamples: ['a string value'],
  }),
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The HTTP headers of the response',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  status: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The HTTP status for the response',
    jsonSchemaExamples: [123123],
  }),
}).annotate({ description: 'An HTTP response that is not supposed to be returned by a service' })

export type BadResponse = Schema.Schema.Type<typeof BadResponseSchema>

export const BadResponsesFaultConfigSchema = Schema.Struct({
  ratio: Schema.Number.annotate({
    description:
      'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
    jsonSchemaExamples: [42.2],
  }),
  responses: Schema.Array(BadResponseSchema).annotate({ description: 'The possibles responses' }),
}).annotate({ description: 'Config for bad requests injection fault' })

export type BadResponsesFaultConfig = Schema.Schema.Type<typeof BadResponsesFaultConfigSchema>

export const TargetSchema = Schema.Struct({
  host: Schema.String.check(
    Schema.isPattern(
      /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
    ),
  ).annotate({
    description:
      'The host on which the HTTP call will be forwarded. Can be a domain name, or an IP address. Can also have a port',
    jsonSchemaExamples: ['www.google.com'],
  }),
  scheme: Schema.String.annotate({
    description: 'The protocol used for communication. Can be http or https',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({
  description: 'A Target is where an HTTP call will be forwarded in the end from a service domain',
})

export type Target = Schema.Schema.Type<typeof TargetSchema>

export const CanarySchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'Use canary mode for this service',
    jsonSchemaExamples: [true],
  }),
  root: Schema.String.annotate({
    description:
      "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
    jsonSchemaExamples: ['a string value'],
  }),
  targets: Schema.Array(TargetSchema).annotate({
    description:
      'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
  }),
  traffic: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Ratio of traffic that will be sent to canary targets.',
    jsonSchemaExamples: [123123],
  }),
}).annotate({ description: 'The configuration of the canary mode for a service descriptor' })

export type Canary = Schema.Schema.Type<typeof CanarySchema>

export const CertificateSchema = Schema.Struct({
  autoRenew: Schema.String.annotate({
    description: 'Allow Otoroshi to renew the certificate (if self signed)',
    jsonSchemaExamples: ['a string value'],
  }),
  ca: Schema.String.annotate({
    description: 'Certificate is a CA (read only)',
    jsonSchemaExamples: ['a string value'],
  }),
  caRef: Schema.String.annotate({
    description: 'Reference for a CA certificate in otoroshi',
    jsonSchemaExamples: ['a string value'],
  }),
  chain: Schema.String.annotate({
    description: 'Certificate chain of trust in PEM format',
    jsonSchemaExamples: ['a string value'],
  }),
  domain: Schema.String.annotate({
    description: 'Domain of the certificate (read only)',
    jsonSchemaExamples: ['a string value'],
  }),
  from: Schema.String.annotate({
    description: 'Start date of validity',
    jsonSchemaExamples: ['a string value'],
  }),
  id: Schema.String.annotate({
    description: 'Id of the certificate',
    jsonSchemaExamples: ['a string value'],
  }),
  privateKey: Schema.String.annotate({
    description: 'PKCS8 private key in PEM format',
    jsonSchemaExamples: ['a string value'],
  }),
  selfSigned: Schema.String.annotate({
    description: 'Certificate is self signed  read only)',
    jsonSchemaExamples: ['a string value'],
  }),
  subject: Schema.String.annotate({
    description: 'Subject of the certificate (read only)',
    jsonSchemaExamples: ['a string value'],
  }),
  to: Schema.String.annotate({
    description: 'End date of validity',
    jsonSchemaExamples: ['a string value'],
  }),
  valid: Schema.String.annotate({
    description: 'Certificate is valid (read only)',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'A SSL/TLS X509 certificate' })

export type Certificate = Schema.Schema.Type<typeof CertificateSchema>

export const LargeRequestFaultConfigSchema = Schema.Struct({
  additionalRequestSize: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The size added to the request body in bytes. Added payload will be spaces only.',
    jsonSchemaExamples: [123123],
  }),
  ratio: Schema.Number.annotate({
    description:
      'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
    jsonSchemaExamples: [42.2],
  }),
}).annotate({ description: 'Config for large request injection fault' })

export type LargeRequestFaultConfig = Schema.Schema.Type<typeof LargeRequestFaultConfigSchema>

export const LargeResponseFaultConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalRequestSize: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The size added to the response body in bytes. Added payload will be spaces only.',
        jsonSchemaExamples: [123123],
      }),
    ),
    ratio: Schema.Number.annotate({
      description:
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
      jsonSchemaExamples: [42.2],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['additionalResponseSize'].every((key) => key in input)))
  .annotate({ description: 'Config for large response injection fault' })

export type LargeResponseFaultConfig = Schema.Schema.Type<typeof LargeResponseFaultConfigSchema>

export const LatencyInjectionFaultConfigSchema = Schema.Struct({
  from: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The start range of latency added to the request',
    jsonSchemaExamples: [123123],
  }),
  ratio: Schema.Number.annotate({
    description:
      'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
    jsonSchemaExamples: [42.2],
  }),
  to: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The end range of latency added to the request',
    jsonSchemaExamples: [123123],
  }),
}).annotate({ description: 'Config for large latency injection fault' })

export type LatencyInjectionFaultConfig = Schema.Schema.Type<
  typeof LatencyInjectionFaultConfigSchema
>

export const ChaosConfigSchema = Schema.Struct({
  badResponsesFaultConfig: Schema.optionalKey(BadResponsesFaultConfigSchema),
  enabled: Schema.Boolean.annotate({
    description: 'Whether or not this config is enabled',
    jsonSchemaExamples: [true],
  }),
  largeRequestFaultConfig: Schema.optionalKey(LargeRequestFaultConfigSchema),
  largeResponseFaultConfig: Schema.optionalKey(LargeResponseFaultConfigSchema),
  latencyInjectionFaultConfig: Schema.optionalKey(LatencyInjectionFaultConfigSchema),
}).annotate({ description: 'Configuration for the faults that can be injected in requests' })

export type ChaosConfig = Schema.Schema.Type<typeof ChaosConfigSchema>

export const CleverSettingsSchema = Schema.Struct({
  consumerKey: Schema.String.annotate({
    description: 'CleverCloud consumer key',
    jsonSchemaExamples: ['a string value'],
  }),
  consumerSecret: Schema.String.annotate({
    description: 'CleverCloud consumer token',
    jsonSchemaExamples: ['a string value'],
  }),
  orgaId: Schema.String.annotate({
    description: 'CleverCloud organization id',
    jsonSchemaExamples: ['a string value'],
  }),
  secret: Schema.String.annotate({
    description: 'CleverCloud oauth secret',
    jsonSchemaExamples: ['a string value'],
  }),
  token: Schema.String.annotate({
    description: 'CleverCloud oauth token',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'Configuration for CleverCloud client' })

export type CleverSettings = Schema.Schema.Type<typeof CleverSettingsSchema>

export const ClientConfigSchema = Schema.Struct({
  backoffFactor: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specify the factor to multiply the delay for each retry',
    jsonSchemaExamples: [123123],
  }),
  callTimeout: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specify how long each call should last at most in milliseconds',
    jsonSchemaExamples: [123123],
  }),
  globalTimeout: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Specify how long the global call (with retries) should last at most in milliseconds',
    jsonSchemaExamples: [123123],
  }),
  maxErrors: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specify how many errors can pass before opening the circuit breaker',
    jsonSchemaExamples: [123123],
  }),
  retries: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Specify how many times the client will try to fetch the result of the request after an error before giving up.',
    jsonSchemaExamples: [123123],
  }),
  retryInitialDelay: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Specify the delay between two retries. Each retry, the delay is multiplied by the backoff factor',
    jsonSchemaExamples: [123123],
  }),
  sampleInterval: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Specify the sliding window time for the circuit breaker in milliseconds, after this time, error count will be reseted',
    jsonSchemaExamples: [123123],
  }),
  useCircuitBreaker: Schema.Boolean.annotate({
    description:
      'Use a circuit breaker to avoid cascading failure when calling chains of services. Highly recommended !',
    jsonSchemaExamples: [true],
  }),
}).annotate({ description: 'The configuration of the circuit breaker for a service descriptor' })

export type ClientConfig = Schema.Schema.Type<typeof ClientConfigSchema>

export const ConsoleDataExporterConfigSchema = Schema.Struct({})

export type ConsoleDataExporterConfig = Schema.Schema.Type<typeof ConsoleDataExporterConfigSchema>

export const CorsSettingsSchema = Schema.Struct({
  allowCredentials: Schema.Boolean.annotate({
    description: 'Allow to pass credentials',
    jsonSchemaExamples: [true],
  }),
  allowHeaders: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
  ).annotate({ description: 'The cors allowed headers' }),
  allowMethods: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
  ).annotate({ description: 'The cors allowed methods' }),
  allowOrigin: Schema.String.annotate({
    description: 'The cors allowed origin',
    jsonSchemaExamples: ['a string value'],
  }),
  enabled: Schema.Boolean.annotate({
    description: 'Whether or not cors is enabled',
    jsonSchemaExamples: [true],
  }),
  excludedPatterns: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
  ).annotate({ description: 'The cors excluded patterns' }),
  exposeHeaders: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
  ).annotate({ description: 'The cors exposed header' }),
  maxAge: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Cors max age',
    jsonSchemaExamples: [123123],
  }),
}).annotate({ description: 'The configuration for cors support' })

export type CorsSettings = Schema.Schema.Type<typeof CorsSettingsSchema>

export const CustomDataExporterConfigSchema = Schema.Struct({
  config: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Custom data exporter config',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  ref: Schema.String.annotate({
    description: 'Script Ref',
    jsonSchemaExamples: ['a string value'],
  }),
})

export type CustomDataExporterConfig = Schema.Schema.Type<typeof CustomDataExporterConfigSchema>

export const ElasticConfigSchema = Schema.Struct({
  clusterUri: Schema.String.annotate({
    description: 'URL of the elastic cluster',
    jsonSchemaExamples: ['a string value'],
  }),
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Additionnal http headers',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  index: Schema.String.annotate({
    description: 'Index for events. Default is otoroshi-events',
    jsonSchemaExamples: ['a string value'],
  }),
  password: Schema.String.annotate({
    description: 'Optional password',
    jsonSchemaExamples: ['a string value'],
  }),
  type: Schema.String.annotate({
    description: 'Type of events. Default is event',
    jsonSchemaExamples: ['a string value'],
  }),
  user: Schema.String.annotate({
    description: 'Optional user',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'The configuration for elastic access' })

export type ElasticConfig = Schema.Schema.Type<typeof ElasticConfigSchema>

export const KafkaConfigSchema = Schema.Struct({
  keyPass: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional keypass',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  keyStore: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional path to keystore',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  servers: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
  ).annotate({ description: 'URLs of the kafka servers' }),
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional kafka topic (otoroshi-events by default)',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  trustore: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional path to trustore',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
}).annotate({ description: 'The configuration for kafka access' })

export type KafkaConfig = Schema.Schema.Type<typeof KafkaConfigSchema>

export const PulsarDataExporterConfigSchema = Schema.Struct({
  namespace: Schema.String.annotate({
    description: 'Namespace',
    jsonSchemaExamples: ['a string value'],
  }),
  tenant: Schema.String.annotate({ description: 'Tenant', jsonSchemaExamples: ['a string value'] }),
  topic: Schema.String.annotate({ description: 'Topic', jsonSchemaExamples: ['a string value'] }),
  uri: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate({
    description: 'URI of the pulsar server',
  }),
}).annotate({ description: 'The configuration for kafka access' })

export type PulsarDataExporterConfig = Schema.Schema.Type<typeof PulsarDataExporterConfigSchema>

export const FileDataExporterConfigSchema = Schema.Struct({
  path: Schema.String.annotate({
    description: 'Path to file',
    jsonSchemaExamples: ['a string value'],
  }),
})

export type FileDataExporterConfig = Schema.Schema.Type<typeof FileDataExporterConfigSchema>

export const MailerGenericExporterConfigSchema = Schema.Struct({
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional headers',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  to: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate({
      description: 'Email adresses of recipents',
    }),
  ),
  type: Schema.Literal('generic').annotate({ description: 'Type of mailer' }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Url of mailer',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
})

export type MailerGenericExporterConfig = Schema.Schema.Type<
  typeof MailerGenericExporterConfigSchema
>

export const MailerConsoleExporterConfigSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('generic').annotate({ description: 'Type of mailer' })),
})

export type MailerConsoleExporterConfig = Schema.Schema.Type<
  typeof MailerConsoleExporterConfigSchema
>

export const MailerMailgunExporterConfigSchema = Schema.Struct({
  apiKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mailgun apiKey',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mailgun domain',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  eu: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the mailgun server is european',
      jsonSchemaExamples: [true],
    }),
  ),
  to: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({ jsonSchemaExamples: ['admin@otoroshi.io'] }),
    ).annotate({ description: 'Email adresses of recipents' }),
  ),
  type: Schema.Literal('mailgun').annotate({ description: 'Type of mailer' }),
})

export type MailerMailgunExporterConfig = Schema.Schema.Type<
  typeof MailerMailgunExporterConfigSchema
>

export const MailerMailjetExporterConfigSchema = Schema.Struct({
  apiKeyPrivate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mailjet private apiKey',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  apiKeyPublic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mailjet public apiKey',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({ jsonSchemaExamples: ['admin@otoroshi.io'] }),
    ).annotate({ description: 'Email adresses of recipents' }),
  ),
  type: Schema.Literal('mailjet').annotate({ description: 'Type of mailer' }),
})

export type MailerMailjetExporterConfig = Schema.Schema.Type<
  typeof MailerMailjetExporterConfigSchema
>

export const MailerSendgridExporterConfigSchema = Schema.Struct({
  apiKeyPublic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sendgrid apiKey',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({ jsonSchemaExamples: ['admin@otoroshi.io'] }),
    ).annotate({ description: 'Email adresses of recipents' }),
  ),
  type: Schema.Literal('sendgrid').annotate({ description: 'Type of mailer' }),
})

export type MailerSendgridExporterConfig = Schema.Schema.Type<
  typeof MailerSendgridExporterConfigSchema
>

export const FilteringSchema = Schema.StructWithRest(
  Schema.Struct({
    exclude: Schema.optionalKey(
      Schema.Array(
        Schema.Record(Schema.String, Schema.String).annotate({
          jsonSchemaExamples: [{ key: 'value' }],
        }),
      ).annotate({ description: 'Excluding pattern' }),
    ),
    include: Schema.optionalKey(
      Schema.Array(
        Schema.Record(Schema.String, Schema.String).annotate({
          jsonSchemaExamples: [{ key: 'value' }],
        }),
      ).annotate({ description: 'Including pattern' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['include, exclude'].every((key) => key in input)))

export type Filtering = Schema.Schema.Type<typeof FilteringSchema>

export const LocationSchema = Schema.Struct({
  teams: Schema.Array(
    Schema.Record(Schema.String, Schema.String).annotate({
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ).annotate({ description: 'Team ids' }),
  tenant: Schema.String.annotate({
    description: 'Tenant id',
    jsonSchemaExamples: ['a string value'],
  }),
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const DataExporterConfigSchema = Schema.Struct({
  bufferSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'buffer size',
      jsonSchemaExamples: [123123],
    }),
  ),
  config: Schema.optionalKey(
    Schema.Union([
      ElasticConfigSchema,
      KafkaConfigSchema,
      PulsarDataExporterConfigSchema,
      FileDataExporterConfigSchema,
      MailerGenericExporterConfigSchema,
      MailerConsoleExporterConfigSchema,
      MailerMailgunExporterConfigSchema,
      MailerMailjetExporterConfigSchema,
      MailerSendgridExporterConfigSchema,
      ConsoleDataExporterConfigSchema,
      CustomDataExporterConfigSchema,
    ]).annotate({ description: 'Data Exporter config' }),
  ),
  desc: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description', jsonSchemaExamples: ['a string value'] }),
  ),
  enabled: Schema.optionalKey(
    Schema.String.annotate({ description: 'Boolean', jsonSchemaExamples: ['a string value'] }),
  ),
  filtering: Schema.optionalKey(FilteringSchema.annotate({ description: 'filtering' })),
  groupDuration: Schema.optionalKey(
    Schema.Union([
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
      )
      .annotate({ description: 'duration', jsonSchemaExamples: [123] }),
  ),
  groupSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Group size',
      jsonSchemaExamples: [123123],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id', jsonSchemaExamples: ['a string value'] }),
  ),
  jsonWorkers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'nb workers',
      jsonSchemaExamples: [123123],
    }),
  ),
  location: Schema.optionalKey(LocationSchema.annotate({ description: 'location' })),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Metadata',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name', jsonSchemaExamples: ['a string value'] }),
  ),
  projection: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'projection',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  sendWorkers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'send workers',
      jsonSchemaExamples: [123123],
    }),
  ),
  typ: Schema.optionalKey(
    Schema.Literals(['kafka', 'pulsar', 'file', 'mailer', 'elastic', 'console', 'custom']).annotate(
      { description: 'Type of data exporter' },
    ),
  ),
}).annotate({ description: 'Settings to export Otorshi events' })

export type DataExporterConfig = Schema.Schema.Type<typeof DataExporterConfigSchema>

export const DeletedSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
})

export type Deleted = Schema.Schema.Type<typeof DeletedSchema>

export const DoneSchema = Schema.Struct({
  done: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
})

export type Done = Schema.Schema.Type<typeof DoneSchema>

export const ESAlgoSettingsSchema = Schema.Struct({
  privateKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The private key for the RSA function',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  publicKey: Schema.String.annotate({
    description: 'The public key for the RSA function',
    jsonSchemaExamples: ['a string value'],
  }),
  size: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Size for SHA function. can be 256, 384 or 512',
    jsonSchemaExamples: [123123],
  }),
  type: Schema.String.annotate({
    description: 'String with value ESAlgoSettings',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'Settings for an EC + SHA signing algorithm' })

export type ESAlgoSettings = Schema.Schema.Type<typeof ESAlgoSettingsSchema>

export const EnvironmentSchema = Schema.String.annotate({
  description: 'The name of the environment for service descriptors',
  jsonSchemaExamples: ['prod'],
})

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const ErrorTemplateSchema = Schema.Struct({
  messages: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Map for custom messages',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  serviceId: Schema.String.annotate({
    description: 'The Id of the service for which the error template is enabled',
    jsonSchemaExamples: ['a string value'],
  }),
  template40x: Schema.String.annotate({
    description: 'The html template for 40x errors',
    jsonSchemaExamples: ['a string value'],
  }),
  template50x: Schema.String.annotate({
    description: 'The html template for 50x errors',
    jsonSchemaExamples: ['a string value'],
  }),
  templateBuild: Schema.String.annotate({
    description: 'The html template for build page',
    jsonSchemaExamples: ['a string value'],
  }),
  templateMaintenance: Schema.String.annotate({
    description: 'The html template for maintenance page',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'Error templates for a service descriptor' })

export type ErrorTemplate = Schema.Schema.Type<typeof ErrorTemplateSchema>

export const ExposedApiSchema = Schema.Struct({
  exposeApi: Schema.Boolean.annotate({
    description: 'Whether or not the current service expose an API with an Open API descriptor',
    jsonSchemaExamples: [true],
  }),
  openApiDescriptorUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the Open API descriptor',
      jsonSchemaExamples: ['http://www.google.com'],
    }),
  ),
}).annotate({ description: 'The Open API configuration for your service (if one)' })

export type ExposedApi = Schema.Schema.Type<typeof ExposedApiSchema>

export const HSAlgoSettingsSchema = Schema.Struct({
  secret: Schema.String.annotate({
    description: 'The secret value for the HMAC function',
    jsonSchemaExamples: ['a string value'],
  }),
  size: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Size for SHA function. can be 256, 384 or 512',
    jsonSchemaExamples: [123123],
  }),
  type: Schema.String.annotate({
    description: 'String with value HSAlgoSettings',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'Settings for an HMAC + SHA signing algorithm' })

export type HSAlgoSettings = Schema.Schema.Type<typeof HSAlgoSettingsSchema>

export const RSAlgoSettingsSchema = Schema.Struct({
  privateKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The private key for the RSA function',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  publicKey: Schema.String.annotate({
    description: 'The public key for the RSA function',
    jsonSchemaExamples: ['a string value'],
  }),
  size: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Size for SHA function. can be 256, 384 or 512',
    jsonSchemaExamples: [123123],
  }),
  type: Schema.String.annotate({
    description: 'String with value RSAlgoSettings',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'Settings for an HMAC + SHA signing algorithm' })

export type RSAlgoSettings = Schema.Schema.Type<typeof RSAlgoSettingsSchema>

export const JWKSAlgoSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    headers: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'The headers for the http call',
        jsonSchemaExamples: [{ key: 'value' }],
      }),
    ),
    kty: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of key: RSA or EC',
        jsonSchemaExamples: ['a string value'],
      }),
    ),
    timeout: Schema.optionalKey(
      Schema.Union([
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
        )
        .annotate({ description: 'The timeout of the http call', jsonSchemaExamples: [123] }),
    ),
    ttl: Schema.optionalKey(
      Schema.Union([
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
        )
        .annotate({ description: 'The ttl of the keyset', jsonSchemaExamples: [123] }),
    ),
    type: Schema.String.annotate({
      description: 'String with value JWKSAlgoSettings',
      jsonSchemaExamples: ['a string value'],
    }),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The url for the http call',
        jsonSchemaExamples: ['a string value'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['size', 'publicKey'].every((key) => key in input)))
  .annotate({ description: 'Settings for a JWK set' })

export type JWKSAlgoSettings = Schema.Schema.Type<typeof JWKSAlgoSettingsSchema>

export const GenericOauth2ModuleConfigSchema = Schema.Struct({
  accessTokenField: Schema.String.annotate({
    description: 'Field name to get access token',
    jsonSchemaExamples: ['a string value'],
  }),
  authorizeUrl: Schema.String.annotate({
    description: 'OAuth authorize URL',
    jsonSchemaExamples: ['a string value'],
  }),
  callbackUrl: Schema.String.annotate({
    description: 'Otoroshi callback URL',
    jsonSchemaExamples: ['a string value'],
  }),
  claims: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The claims of the token',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  clientId: Schema.String.annotate({
    description: 'OAuth Client id',
    jsonSchemaExamples: ['a string value'],
  }),
  clientSecret: Schema.String.annotate({
    description: 'OAuth Client secret',
    jsonSchemaExamples: ['a string value'],
  }),
  desc: Schema.String.annotate({
    description: 'Description of the config',
    jsonSchemaExamples: ['a string value'],
  }),
  emailField: Schema.String.annotate({
    description: 'Field name to get email from user profile',
    jsonSchemaExamples: ['a string value'],
  }),
  id: Schema.String.annotate({
    description: 'Unique id of the config',
    jsonSchemaExamples: ['a string value'],
  }),
  jwtVerifier: Schema.optionalKey(
    Schema.Union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]).annotate({ description: 'Algo. settings to verify JWT token' }),
  ),
  loginUrl: Schema.String.annotate({
    description: 'OAuth login URL',
    jsonSchemaExamples: ['a string value'],
  }),
  logoutUrl: Schema.String.annotate({
    description: 'OAuth logout URL',
    jsonSchemaExamples: ['a string value'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the config',
    jsonSchemaExamples: ['a string value'],
  }),
  nameField: Schema.String.annotate({
    description: 'Field name to get name from user profile',
    jsonSchemaExamples: ['a string value'],
  }),
  oidConfig: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the OIDC config. file',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  otoroshiDataField: Schema.String.annotate({
    description:
      'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
    jsonSchemaExamples: ['a string value'],
  }),
  readProfileFromToken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The user profile will be read from the JWT token in id_token',
      jsonSchemaExamples: [true],
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The scope of the token',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  sessionMaxAge: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Max age of the session',
    jsonSchemaExamples: [123123],
  }),
  tokenUrl: Schema.String.annotate({
    description: 'OAuth token URL',
    jsonSchemaExamples: ['a string value'],
  }),
  type: Schema.String.annotate({
    description: 'Type of settings. value is oauth2',
    jsonSchemaExamples: ['a string value'],
  }),
  useCookies: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Use for redirection to actual service',
      jsonSchemaExamples: [true],
    }),
  ),
  useJson: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Use JSON or URL Form Encoded as payload with the OAuth provider',
      jsonSchemaExamples: [true],
    }),
  ),
  userInfoUrl: Schema.String.annotate({
    description: 'OAuth userinfo to get user profile',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'Settings to authenticate users using a generic OAuth2 provider' })

export type GenericOauth2ModuleConfig = Schema.Schema.Type<typeof GenericOauth2ModuleConfigSchema>

export const WebhookSchema = Schema.Struct({
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Headers to authorize the call or whatever',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL where events are posted',
    jsonSchemaExamples: ['http://www.google.com'],
  }),
}).annotate({ description: 'A callback URL where events are posted' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const IpFilteringSchema = Schema.Struct({
  blacklist: Schema.Array(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ jsonSchemaExamples: ['192.192.192.192'] }),
  ).annotate({ description: 'Blacklisted IP addresses' }),
  whitelist: Schema.Array(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ jsonSchemaExamples: ['192.192.192.192'] }),
  ).annotate({ description: 'Whitelisted IP addresses' }),
}).annotate({ description: 'The filtering configuration block for a service of globally.' })

export type IpFiltering = Schema.Schema.Type<typeof IpFilteringSchema>

export const MailerSettingsSchema = Schema.Struct({
  apiKey: Schema.String.annotate({
    description: 'Mailgun mailer api key',
    jsonSchemaExamples: ['a string value'],
  }),
  apiKeyPrivate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mailjet mailer private api key',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  apiKeyPublic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mailjet mailer public api key',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  domain: Schema.String.annotate({
    description: 'Mailgun mailer domain',
    jsonSchemaExamples: ['a string value'],
  }),
  eu: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Mailgun mailer, use EU tenant api',
      jsonSchemaExamples: [true],
    }),
  ),
  header: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Generic mailer headers',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the mailer: console, generic, mailgun, mailjet',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Generic mailer url',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
}).annotate({ description: 'Configuration for mailgun api client' })

export type MailerSettings = Schema.Schema.Type<typeof MailerSettingsSchema>

export const GlobalConfigSchema = Schema.Struct({
  alertsEmails: Schema.Array(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ jsonSchemaExamples: ['admin@otoroshi.io'] }),
  ).annotate({ description: 'Email addresses that will receive all Otoroshi alert events' }),
  alertsWebhooks: Schema.Array(WebhookSchema).annotate({
    description: 'Webhook that will receive all Otoroshi alert events',
  }),
  analyticsWebhooks: Schema.Array(WebhookSchema).annotate({
    description: 'Webhook that will receive all internal Otoroshi events',
  }),
  apiReadOnly: Schema.Boolean.annotate({
    description: "If enabled, Admin API won't be able to write/update/delete entities",
    jsonSchemaExamples: [true],
  }),
  autoLinkToDefaultGroup: Schema.Boolean.annotate({
    description: 'If not defined, every new service descriptor will be added to the default group',
    jsonSchemaExamples: [true],
  }),
  backofficeAuth0Config: Schema.optionalKey(
    Auth0ConfigSchema.annotate({
      description: 'Optional configuration for the backoffice Auth0 domain',
    }),
  ),
  cleverSettings: Schema.optionalKey(
    CleverSettingsSchema.annotate({ description: 'Optional CleverCloud configuration' }),
  ),
  elasticReadsConfig: Schema.optionalKey(
    ElasticConfigSchema.annotate({ description: 'Config. for elastic reads' }),
  ),
  elasticWritesConfigs: Schema.optionalKey(
    Schema.Array(ElasticConfigSchema).annotate({ description: 'Configs. for Elastic writes' }),
  ),
  endlessIpAddresses: Schema.Array(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ jsonSchemaExamples: ['192.192.192.192'] }),
  ).annotate({
    description: 'IP addresses for which any request to Otoroshi will respond with 128 Gb of zeros',
  }),
  ipFiltering: IpFilteringSchema,
  limitConcurrentRequests: Schema.Boolean.annotate({
    description: 'If enabled, Otoroshi will reject new request if too much at the same time',
    jsonSchemaExamples: [true],
  }),
  lines: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate({
      description: 'Possibles lines for Otoroshi',
    }),
  ),
  mailerSettings: Schema.optionalKey(
    MailerSettingsSchema.annotate({ description: 'Optional mailer configuration' }),
  ),
  maxConcurrentRequests: Schema.Union([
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
    )
    .annotate({
      description: 'The number of authorized request processed at the same time',
      jsonSchemaExamples: [123],
    }),
  maxHttp10ResponseSize: Schema.optionalKey(
    Schema.Union([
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
      )
      .annotate({
        description: 'The max size in bytes of an HTTP 1.0 response',
        jsonSchemaExamples: [123],
      }),
  ),
  maxLogsSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of events kept locally',
      jsonSchemaExamples: [123123],
    }),
  ),
  middleFingers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Use middle finger emoji as a response character for endless HTTP responses',
      jsonSchemaExamples: [true],
    }),
  ),
  perIpThrottlingQuota: Schema.Union([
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
    )
    .annotate({
      description:
        'Authorized number of calls per second globally per IP address, measured on 10 seconds',
      jsonSchemaExamples: [123],
    }),
  privateAppsAuth0Config: Schema.optionalKey(
    Auth0ConfigSchema.annotate({
      description: 'Optional configuration for the private apps Auth0 domain',
    }),
  ),
  streamEntityOnly: Schema.Boolean.annotate({
    description: "HTTP will be streamed only. Doesn't work with old browsers",
    jsonSchemaExamples: [true],
  }),
  throttlingQuota: Schema.Union([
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
    )
    .annotate({
      description: 'Authorized number of calls per second globally, measured on 10 seconds',
      jsonSchemaExamples: [123],
    }),
  u2fLoginOnly: Schema.Boolean.annotate({
    description: 'If enabled, login to backoffice through Auth0 will be disabled',
    jsonSchemaExamples: [true],
  }),
  useCircuitBreakers: Schema.Boolean.annotate({
    description: 'If enabled, services will be authorized to use circuit breakers',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  description:
    'The global config object of Otoroshi, used to customize settings of the current Otoroshi instance',
})

export type GlobalConfig = Schema.Schema.Type<typeof GlobalConfigSchema>

export const InQueryParamSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the query param',
    jsonSchemaExamples: ['a string value'],
  }),
  type: Schema.String.annotate({
    description: 'String with value InQueryParam',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'JWT location in a query param' })

export type InQueryParam = Schema.Schema.Type<typeof InQueryParamSchema>

export const InHeaderSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the header',
    jsonSchemaExamples: ['a string value'],
  }),
  remove: Schema.String.annotate({
    description: "Remove regex inside the value, like 'Bearer '",
    jsonSchemaExamples: ['a string value'],
  }),
  type: Schema.String.annotate({
    description: 'String with value InHeader',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'JWT location in a header' })

export type InHeader = Schema.Schema.Type<typeof InHeaderSchema>

export const InCookieSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the cookie',
    jsonSchemaExamples: ['a string value'],
  }),
  type: Schema.String.annotate({
    description: 'String with value InCookie',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'JWT location in a cookie' })

export type InCookie = Schema.Schema.Type<typeof InCookieSchema>

export const MappingSettingsSchema = Schema.Struct({
  map: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Fields to rename',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  remove: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate(
    { description: 'Fields to remove' },
  ),
  values: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Fields to set',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
}).annotate({ description: 'Settings to change fields of a JWT token' })

export type MappingSettings = Schema.Schema.Type<typeof MappingSettingsSchema>

export const VerificationSettingsSchema = Schema.Struct({
  fields: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Fields to verify with their values',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  mappingSettings: Schema.optionalKey(MappingSettingsSchema),
}).annotate({ description: 'Settings to verify the value of JWT token fields' })

export type VerificationSettings = Schema.Schema.Type<typeof VerificationSettingsSchema>

export const PassThroughSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'String with value PassThrough',
    jsonSchemaExamples: ['a string value'],
  }),
  verificationSettings: VerificationSettingsSchema,
}).annotate({ description: 'Strategy where only signature and field values are verified' })

export type PassThrough = Schema.Schema.Type<typeof PassThroughSchema>

export const SignSchema = Schema.Struct({
  algoSettings: Schema.Union([
    HSAlgoSettingsSchema,
    RSAlgoSettingsSchema,
    ESAlgoSettingsSchema,
    JWKSAlgoSettingsSchema,
  ]),
  type: Schema.String.annotate({
    description: 'String with value Sign',
    jsonSchemaExamples: ['a string value'],
  }),
  verificationSettings: VerificationSettingsSchema,
}).annotate({
  description:
    'Strategy where signature and field values are verified, and then token si re-signed',
})

export type Sign = Schema.Schema.Type<typeof SignSchema>

export const TransformSettingsSchema = Schema.Struct({
  location: Schema.Union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
  mappingSettings: MappingSettingsSchema,
}).annotate({ description: 'Settings to transform a JWT token and its location' })

export type TransformSettings = Schema.Schema.Type<typeof TransformSettingsSchema>

export const TransformSchema = Schema.Struct({
  algoSettings: Schema.Union([
    HSAlgoSettingsSchema,
    RSAlgoSettingsSchema,
    ESAlgoSettingsSchema,
    JWKSAlgoSettingsSchema,
  ]),
  transformSettings: Schema.optionalKey(TransformSettingsSchema),
  type: Schema.String.annotate({
    description: 'String with value Transform',
    jsonSchemaExamples: ['a string value'],
  }),
  verificationSettings: VerificationSettingsSchema,
}).annotate({
  description:
    'Strategy where signature and field values are verified, trasnformed and then token si re-signed',
})

export type Transform = Schema.Schema.Type<typeof TransformSchema>

export const GlobalJwtVerifierSchema = Schema.StructWithRest(
  Schema.Struct({
    algoSettings: Schema.Union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    desc: Schema.String.annotate({
      description: 'Verifier description',
      jsonSchemaExamples: ['a string value'],
    }),
    enabled: Schema.Boolean.annotate({ description: 'Is it enabled', jsonSchemaExamples: [true] }),
    id: Schema.String.annotate({
      description: 'Verifier id',
      jsonSchemaExamples: ['a string value'],
    }),
    name: Schema.String.annotate({
      description: 'Verifier name',
      jsonSchemaExamples: ['a string value'],
    }),
    source: Schema.Union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    strategy: Schema.Union([PassThroughSchema, SignSchema, TransformSchema]),
    strict: Schema.Boolean.annotate({
      description: 'Does it fail if JWT not found',
      jsonSchemaExamples: [true],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
  .annotate({ description: 'A JWT verifier used by multiple service descriptor' })

export type GlobalJwtVerifier = Schema.Schema.Type<typeof GlobalJwtVerifierSchema>

export const GroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The descriptoin of the group',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  id: Schema.String.annotate({
    description:
      'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
    jsonSchemaExamples: ['a string value'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the group',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({
  description:
    'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GzipSchema = Schema.Struct({
  blackList: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
  ).annotate({ description: 'Blacklisted mime types. Wildcard supported' }),
  bufferSize: Schema.Union([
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
    )
    .annotate({ description: 'Size of the GZip buffer', jsonSchemaExamples: [123] }),
  chunkedThreshold: Schema.Union([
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
    )
    .annotate({ description: 'Threshold for chunking data', jsonSchemaExamples: [123] }),
  compressionLevel: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Compression level. From 0 to 9',
    jsonSchemaExamples: [123123],
  }),
  enabled: Schema.Boolean.annotate({
    description: 'Whether gzip compression is enabled or not',
    jsonSchemaExamples: [true],
  }),
  excludedPatterns: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
  ).annotate({ description: 'Patterns that are excluded from gzipping' }),
  whiteList: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
  ).annotate({ description: 'Whitelisted mime types. Wildcard supported' }),
}).annotate({ description: 'Configuration for gzip of service responses' })

export type Gzip = Schema.Schema.Type<typeof GzipSchema>

export const HealthCheckSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'Whether or not healthcheck is enabled on the current service descriptor',
    jsonSchemaExamples: [true],
  }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to check',
      jsonSchemaExamples: ['http://www.google.com'],
    }),
  ),
}).annotate({
  description:
    'The configuration for checking health of a service. Otoroshi will perform GET call on the URL to check if the service is still alive',
})

export type HealthCheck = Schema.Schema.Type<typeof HealthCheckSchema>

export const LocalJwtVerifierSchema = Schema.Struct({
  algoSettings: Schema.Union([
    HSAlgoSettingsSchema,
    RSAlgoSettingsSchema,
    ESAlgoSettingsSchema,
    JWKSAlgoSettingsSchema,
  ]),
  enabled: Schema.Boolean.annotate({ description: 'Is it enabled', jsonSchemaExamples: [true] }),
  source: Schema.Union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
  strategy: Schema.Union([PassThroughSchema, SignSchema, TransformSchema]),
  strict: Schema.Boolean.annotate({
    description: 'Does it fail if JWT not found',
    jsonSchemaExamples: [true],
  }),
  type: Schema.String.annotate({
    description: "A string with value 'local'",
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'A JWT verifier used only for the current service descriptor' })

export type LocalJwtVerifier = Schema.Schema.Type<typeof LocalJwtVerifierSchema>

export const RefJwtVerifierSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Is it enabled', jsonSchemaExamples: [true] }),
  id: Schema.String.annotate({
    description: 'The id of the GlobalJWTVerifier',
    jsonSchemaExamples: ['a string value'],
  }),
  type: Schema.String.annotate({
    description: "A string with value 'ref'",
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'Reference to a global JWT verifier' })

export type RefJwtVerifier = Schema.Schema.Type<typeof RefJwtVerifierSchema>

export const RedirectionSettingsSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The http redirect code',
    jsonSchemaExamples: [123123],
  }),
  enabled: Schema.Boolean.annotate({
    description: 'Whether or not redirection is enabled',
    jsonSchemaExamples: [true],
  }),
  to: Schema.String.annotate({
    description: 'The location for redirection',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'The configuration for redirection per service' })

export type RedirectionSettings = Schema.Schema.Type<typeof RedirectionSettingsSchema>

export const StatsdConfigSchema = Schema.Struct({
  datadog: Schema.Boolean.annotate({ description: 'Datadog agent', jsonSchemaExamples: [true] }),
  host: Schema.String.annotate({
    description: 'The host of the StatsD agent',
    jsonSchemaExamples: ['a string value'],
  }),
  port: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The port of the StatsD agent',
    jsonSchemaExamples: [123123],
  }),
}).annotate({ description: 'The configuration for statsd metrics push' })

export type StatsdConfig = Schema.Schema.Type<typeof StatsdConfigSchema>

export const ImportExportStatsSchema = Schema.Struct({
  calls: Schema.Union([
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
    )
    .annotate({ description: 'Number of calls to Otoroshi globally', jsonSchemaExamples: [123] }),
  dataIn: Schema.Union([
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
    )
    .annotate({
      description: 'The amount of data sent to Otoroshi globally',
      jsonSchemaExamples: [123],
    }),
  dataOut: Schema.Union([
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
    )
    .annotate({
      description: 'The amount of data sent from Otoroshi globally',
      jsonSchemaExamples: [123],
    }),
}).annotate({ description: 'Global stats for the current Otoroshi instances' })

export type ImportExportStats = Schema.Schema.Type<typeof ImportExportStatsSchema>

export const ImportExportSchema = Schema.Struct({
  admins: Schema.Array(
    Schema.Struct({
      createdAt: Schema.Union([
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
        )
        .annotate({ description: 'The creation date of the user', jsonSchemaExamples: [123] }),
      label: Schema.String.annotate({
        description: 'The label for the user',
        jsonSchemaExamples: ['a string value'],
      }),
      password: Schema.String.annotate({
        description: 'The hashed password of the user',
        jsonSchemaExamples: ['a string value'],
      }),
      registration: Schema.Record(Schema.String, Schema.String).annotate({
        description: 'The U2F registration slug',
        jsonSchemaExamples: [{ key: 'value' }],
      }),
      username: Schema.String.annotate({
        description: 'The email address of the user',
        jsonSchemaExamples: ['a string value'],
      }),
    }).annotate({ description: 'Administrator using FIDO U2F device to access Otoroshi' }),
  ).annotate({ description: 'Current U2F admin at the time of export' }),
  apiKeys: Schema.Array(
    Schema.Struct({
      authorizedEntities: Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
      ).annotate({
        description:
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        jsonSchemaExamples: [['a string value']],
      }),
      clientId: Schema.String.annotate({
        description:
          'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
        jsonSchemaExamples: ['a string value'],
      }),
      clientName: Schema.String.annotate({
        description: 'The name of the api key, for humans ;-)',
        jsonSchemaExamples: ['a string value'],
      }),
      clientSecret: Schema.String.annotate({
        description:
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        jsonSchemaExamples: ['a string value'],
      }),
      dailyQuota: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description: 'Authorized number of calls per day',
            jsonSchemaExamples: [123],
          }),
      ),
      enabled: Schema.Boolean.annotate({
        description:
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        jsonSchemaExamples: [true],
      }),
      metadata: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'Bunch of metadata for the key',
          jsonSchemaExamples: [{ key: 'value' }],
        }),
      ),
      monthlyQuota: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description: 'Authorized number of calls per month',
            jsonSchemaExamples: [123],
          }),
      ),
      throttlingQuota: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description: 'Authorized number of calls per second, measured on 10 seconds',
            jsonSchemaExamples: [123],
          }),
      ),
    }).annotate({
      description:
        'An Otoroshi Api Key. An Api Key is defined for a group of services to allow usage of the same Api Key for multiple services.',
    }),
  ).annotate({ description: 'Current apik keys at the time of export' }),
  appConfig: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Current env variables at the time of export',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  config: GlobalConfigSchema.annotate({
    description: 'Current global config at the time of export',
  }),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2017-07-21T17:32:28Z'] }),
  dateRaw: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [123] }),
  errorTemplates: Schema.Array(
    Schema.Struct({
      messages: Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Map for custom messages',
        jsonSchemaExamples: [{ key: 'value' }],
      }),
      serviceId: Schema.String.annotate({
        description: 'The Id of the service for which the error template is enabled',
        jsonSchemaExamples: ['a string value'],
      }),
      template40x: Schema.String.annotate({
        description: 'The html template for 40x errors',
        jsonSchemaExamples: ['a string value'],
      }),
      template50x: Schema.String.annotate({
        description: 'The html template for 50x errors',
        jsonSchemaExamples: ['a string value'],
      }),
      templateBuild: Schema.String.annotate({
        description: 'The html template for build page',
        jsonSchemaExamples: ['a string value'],
      }),
      templateMaintenance: Schema.String.annotate({
        description: 'The html template for maintenance page',
        jsonSchemaExamples: ['a string value'],
      }),
    }).annotate({ description: 'Error templates for a service descriptor' }),
  ).annotate({ description: 'Current error templates at the time of export' }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
  serviceDescriptors: Schema.Array(
    Schema.Struct({
      Canary: Schema.optionalKey(CanarySchema),
      additionalHeaders: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Specify headers that will be added to each client request. Useful to add authentication',
          jsonSchemaExamples: [{ key: 'value' }],
        }),
      ),
      api: Schema.optionalKey(ExposedApiSchema),
      authConfigRef: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A reference to a global auth module config',
          jsonSchemaExamples: ['a string value'],
        }),
      ),
      buildMode: Schema.Boolean.annotate({
        description: 'Display a construction page when a user try to use the service',
        jsonSchemaExamples: [true],
      }),
      chaosConfig: Schema.optionalKey(ChaosConfigSchema),
      clientConfig: Schema.optionalKey(ClientConfigSchema),
      clientValidatorRef: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A reference to validation authority',
          jsonSchemaExamples: ['a string value'],
        }),
      ),
      cors: Schema.optionalKey(CorsSettingsSchema),
      domain: Schema.String.annotate({
        description: 'The domain on which the service is available.',
        jsonSchemaExamples: ['a string value'],
      }),
      enabled: Schema.Boolean.annotate({
        description:
          'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
        jsonSchemaExamples: [true],
      }),
      enforceSecureCommunication: Schema.Boolean.annotate({
        description:
          'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
        jsonSchemaExamples: [true],
      }),
      env: Schema.String.annotate({
        description:
          "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
        jsonSchemaExamples: ['a string value'],
      }),
      forceHttps: Schema.Boolean.annotate({
        description: 'Will force redirection to https:// if not present',
        jsonSchemaExamples: [true],
      }),
      groups: Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
      ).annotate({
        description:
          'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
        jsonSchemaExamples: [['a string value']],
      }),
      gzip: Schema.optionalKey(GzipSchema),
      headersVerification: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'Specify headers that will be verified after routing.',
          jsonSchemaExamples: [{ key: 'value' }],
        }),
      ),
      healthCheck: Schema.optionalKey(HealthCheckSchema),
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'A unique random string to identify your service',
        jsonSchemaExamples: ['110e8400-e29b-11d4-a716-446655440000'],
      }),
      ipFiltering: Schema.optionalKey(IpFilteringSchema),
      jwtVerifier: Schema.optionalKey(Schema.Union([LocalJwtVerifierSchema, RefJwtVerifierSchema])),
      localHost: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The host used localy, mainly localhost:xxxx',
          jsonSchemaExamples: ['a string value'],
        }),
      ),
      localScheme: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The scheme used localy, mainly http',
          jsonSchemaExamples: ['a string value'],
        }),
      ),
      maintenanceMode: Schema.Boolean.annotate({
        description: 'Display a maintainance page when a user try to use the service',
        jsonSchemaExamples: [true],
      }),
      matchingHeaders: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
          jsonSchemaExamples: [{ key: 'value' }],
        }),
      ),
      matchingRoot: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The root path on which the service is available',
          jsonSchemaExamples: ['a string value'],
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'Just a bunch of random properties',
          jsonSchemaExamples: [{ key: 'value' }],
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of your service. Only for debug and human readability purposes',
        jsonSchemaExamples: ['a string value'],
      }),
      overrideHost: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Host header will be overriden with Host of the target',
          jsonSchemaExamples: [true],
        }),
      ),
      privateApp: Schema.Boolean.annotate({
        description:
          'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
        jsonSchemaExamples: [true],
      }),
      privatePatterns: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate({
          description:
            'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
        }),
      ),
      publicPatterns: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate({
          description:
            "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
        }),
      ),
      redirectToLocal: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
          jsonSchemaExamples: [true],
        }),
      ),
      redirection: Schema.optionalKey(RedirectionSettingsSchema),
      root: Schema.String.annotate({
        description:
          "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
        jsonSchemaExamples: ['a string value'],
      }),
      secComExcludedPatterns: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate({
          description: 'URI patterns excluded from secured communications',
        }),
      ),
      secComSettings: Schema.optionalKey(
        Schema.Union([
          HSAlgoSettingsSchema,
          RSAlgoSettingsSchema,
          ESAlgoSettingsSchema,
          JWKSAlgoSettingsSchema,
        ]),
      ),
      sendOtoroshiHeadersBack: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
          jsonSchemaExamples: [true],
        }),
      ),
      statsdConfig: Schema.optionalKey(StatsdConfigSchema),
      subdomain: Schema.String.annotate({
        description: 'The subdomain on which the service is available',
        jsonSchemaExamples: ['a string value'],
      }),
      targets: Schema.Array(TargetSchema).annotate({
        description:
          'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
      }),
      transformerRef: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A reference to a request transformer',
          jsonSchemaExamples: ['a string value'],
        }),
      ),
      userFacing: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
          jsonSchemaExamples: [true],
        }),
      ),
      xForwardedHeaders: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send X-Forwarded-* headers',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({
      description:
        'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
    }),
  ).annotate({ description: 'Current service descriptors at the time of export' }),
  serviceGroups: Schema.Array(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The descriptoin of the group',
          jsonSchemaExamples: ['a string value'],
        }),
      ),
      id: Schema.String.annotate({
        description:
          'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
        jsonSchemaExamples: ['a string value'],
      }),
      name: Schema.String.annotate({
        description: 'The name of the group',
        jsonSchemaExamples: ['a string value'],
      }),
    }).annotate({
      description:
        'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
    }),
  ).annotate({ description: 'Current service groups at the time of export' }),
  simpleAdmins: Schema.Array(
    Schema.Struct({
      createdAt: Schema.Union([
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
        )
        .annotate({ description: 'The creation date of the user', jsonSchemaExamples: [123] }),
      label: Schema.String.annotate({
        description: 'The label for the user',
        jsonSchemaExamples: ['a string value'],
      }),
      password: Schema.String.annotate({
        description: 'The hashed password of the user',
        jsonSchemaExamples: ['a string value'],
      }),
      username: Schema.String.annotate({
        description: 'The email address of the user',
        jsonSchemaExamples: ['a string value'],
      }),
    }).annotate({
      description: 'Administrator using just login/password tuple to access Otoroshi',
    }),
  ).annotate({ description: 'Current simple admins at the time of export' }),
  stats: ImportExportStatsSchema.annotate({
    description: 'Current global stats at the time of export',
  }),
}).annotate({
  description:
    'The structure that can be imported to or exported from Otoroshi. It represent the memory state of Otoroshi',
})

export type ImportExport = Schema.Schema.Type<typeof ImportExportSchema>

export const InMemoryUserSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'Email of the user',
    jsonSchemaExamples: ['a string value'],
  }),
  metadata: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Metadata of the user',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  name: Schema.String.annotate({
    description: 'Name of the user',
    jsonSchemaExamples: ['a string value'],
  }),
  password: Schema.String.annotate({
    description: 'Password of the user (BCrypt hash)',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'A user' })

export type InMemoryUser = Schema.Schema.Type<typeof InMemoryUserSchema>

export const InMemoryAuthModuleConfigSchema = Schema.Struct({
  desc: Schema.String.annotate({
    description: 'Description of the config',
    jsonSchemaExamples: ['a string value'],
  }),
  id: Schema.String.annotate({
    description: 'Unique id of the config',
    jsonSchemaExamples: ['a string value'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the config',
    jsonSchemaExamples: ['a string value'],
  }),
  sessionMaxAge: Schema.String.annotate({
    description: 'Max age of the session',
    jsonSchemaExamples: ['a string value'],
  }),
  type: Schema.String.annotate({
    description: 'Type of settings. value is basic',
    jsonSchemaExamples: ['a string value'],
  }),
  users: Schema.Array(InMemoryUserSchema).annotate({ description: 'List of users' }),
}).annotate({ description: 'Settings to authenticate users using the in memory user store' })

export type InMemoryAuthModuleConfig = Schema.Schema.Type<typeof InMemoryAuthModuleConfigSchema>

export const LdapAuthModuleConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    adminPassword: Schema.String.annotate({
      description: 'The admin password',
      jsonSchemaExamples: ['a string value'],
    }),
    adminUsername: Schema.String.annotate({
      description: 'The admin username',
      jsonSchemaExamples: ['a string value'],
    }),
    desc: Schema.String.annotate({
      description: 'Description of the config',
      jsonSchemaExamples: ['a string value'],
    }),
    emailField: Schema.String.annotate({
      description: 'Field name to get email from user profile',
      jsonSchemaExamples: ['a string value'],
    }),
    groupFilter: Schema.String.annotate({
      description: 'Filter for groups',
      jsonSchemaExamples: ['a string value'],
    }),
    id: Schema.String.annotate({
      description: 'Unique id of the config',
      jsonSchemaExamples: ['a string value'],
    }),
    name: Schema.String.annotate({
      description: 'Name of the config',
      jsonSchemaExamples: ['a string value'],
    }),
    nameField: Schema.String.annotate({
      description: 'Field name to get name from user profile',
      jsonSchemaExamples: ['a string value'],
    }),
    otoroshiDataField: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
        jsonSchemaExamples: ['a string value'],
      }),
    ),
    searchBase: Schema.String.annotate({
      description: 'LDAP search base',
      jsonSchemaExamples: ['a string value'],
    }),
    searchFilter: Schema.String.annotate({
      description: 'Filter for users',
      jsonSchemaExamples: ['a string value'],
    }),
    serverUrl: Schema.String.annotate({
      description: 'URL of the ldap server',
      jsonSchemaExamples: ['a string value'],
    }),
    sessionMaxAge: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Max age of the session',
      jsonSchemaExamples: [123123],
    }),
    type: Schema.String.annotate({
      description: 'Type of settings. value is ldap',
      jsonSchemaExamples: ['a string value'],
    }),
    userBase: Schema.String.annotate({
      description: 'LDAP user base DN',
      jsonSchemaExamples: ['a string value'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['metadataField'].every((key) => key in input)))
  .annotate({ description: 'Settings to authenticate users using a generic OAuth2 provider' })

export type LdapAuthModuleConfig = Schema.Schema.Type<typeof LdapAuthModuleConfigSchema>

export const LdapUserSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'Email of the user',
    jsonSchemaExamples: ['a string value'],
  }),
  metadata: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Metadata of the user',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  name: Schema.String.annotate({
    description: 'Name of the user',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'A user' })

export type LdapUser = Schema.Schema.Type<typeof LdapUserSchema>

export const OtoroshiHealthSchema = Schema.StructWithRest(
  Schema.Struct({
    datastore: Schema.Literals(['healthy', 'unhealthy', 'unreachable']),
    otoroshi: Schema.Literals(['healthy', 'unhealthy', 'down']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['label'].every((key) => key in input)))
  .annotate({ description: 'The structure that represent current Otoroshi health' })

export type OtoroshiHealth = Schema.Schema.Type<typeof OtoroshiHealthSchema>

export const OutageSchema = Schema.Struct({
  descriptorId: Schema.String.annotate({
    description: 'The service impacted by outage',
    jsonSchemaExamples: ['a string value'],
  }),
  descriptorName: Schema.String.annotate({
    description: 'The name of service impacted by outage',
    jsonSchemaExamples: ['a string value'],
  }),
  duration: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The duration of the outage',
    jsonSchemaExamples: [123123],
  }),
  until: Schema.String.check(
    Schema.isPattern(
      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
    ),
  ).annotate({ description: 'The end of the outage', jsonSchemaExamples: ['17:32:28.000'] }),
}).annotate({ description: 'An outage by the Snow Monkey on a service' })

export type Outage = Schema.Schema.Type<typeof OutageSchema>

export const OutageStrategySchema = Schema.Literals(['OneServicePerGroup', 'AllServicesPerGroup'])

export type OutageStrategy = Schema.Schema.Type<typeof OutageStrategySchema>

export const PatchSchema = Schema.Array(
  Schema.Struct({
    op: Schema.Literals(['add', 'replace', 'remove', 'copy', 'test']),
    path: Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
    value: Schema.optionalKey(Schema.Unknown),
  }),
).annotate({
  description: 'A set of changes described in JSON Patch format: http://jsonpatch.com/ (RFC 6902)',
})

export type Patch = Schema.Schema.Type<typeof PatchSchema>

export const QuotasSchema = Schema.Struct({
  authorizedCallsPerDay: Schema.Union([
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
    )
    .annotate({ description: 'The number of authorized calls per day', jsonSchemaExamples: [123] }),
  authorizedCallsPerMonth: Schema.Union([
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
    )
    .annotate({
      description: 'The number of authorized calls per month',
      jsonSchemaExamples: [123],
    }),
  authorizedCallsPerSec: Schema.Union([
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
    )
    .annotate({
      description: 'The number of authorized calls per second',
      jsonSchemaExamples: [123],
    }),
  currentCallsPerDay: Schema.Union([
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
    )
    .annotate({ description: 'The current number of calls per day', jsonSchemaExamples: [123] }),
  currentCallsPerMonth: Schema.Union([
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
    )
    .annotate({ description: 'The current number of calls per month', jsonSchemaExamples: [123] }),
  currentCallsPerSec: Schema.Union([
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
    )
    .annotate({ description: 'The current number of calls per second', jsonSchemaExamples: [123] }),
  remainingCallsPerDay: Schema.Union([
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
    )
    .annotate({ description: 'The remaining number of calls per day', jsonSchemaExamples: [123] }),
  remainingCallsPerMonth: Schema.Union([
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
    )
    .annotate({
      description: 'The number of authorized calls per month',
      jsonSchemaExamples: [123],
    }),
  remainingCallsPerSec: Schema.Union([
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
    )
    .annotate({
      description: 'The remaining number of calls per second',
      jsonSchemaExamples: [123],
    }),
}).annotate({ description: 'Quotas state for an api key on a service group' })

export type Quotas = Schema.Schema.Type<typeof QuotasSchema>

export const ScriptSchema = Schema.Struct({
  code: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The code of the script',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  desc: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The description of the script',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  id: Schema.String.annotate({
    description: 'The id of the script',
    jsonSchemaExamples: ['a string value'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the script',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'A script to transformer otoroshi requests ' })

export type Script = Schema.Schema.Type<typeof ScriptSchema>

export const ScriptCompilationErrorSchema = Schema.Struct({
  column: Schema.String.annotate({
    description: 'The column of the error',
    jsonSchemaExamples: ['a string value'],
  }),
  file: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The file where the error is located',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  line: Schema.String.annotate({
    description: 'The line of the error',
    jsonSchemaExamples: ['a string value'],
  }),
  message: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The message to display for the error',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  rawMessage: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The raw message from the compiler',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
}).annotate({ description: 'The error of the compilation of a Script' })

export type ScriptCompilationError = Schema.Schema.Type<typeof ScriptCompilationErrorSchema>

export const ScriptCompilationResultSchema = Schema.Struct({
  done: Schema.Boolean.annotate({
    description: 'Is the task done or not',
    jsonSchemaExamples: [true],
  }),
  error: Schema.optionalKey(ScriptCompilationErrorSchema),
}).annotate({ description: 'The result of the compilation of a Script' })

export type ScriptCompilationResult = Schema.Schema.Type<typeof ScriptCompilationResultSchema>

export const ServiceSchema = Schema.Struct({
  Canary: Schema.optionalKey(CanarySchema),
  additionalHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Specify headers that will be added to each client request. Useful to add authentication',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  api: Schema.optionalKey(ExposedApiSchema),
  authConfigRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A reference to a global auth module config',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  buildMode: Schema.Boolean.annotate({
    description: 'Display a construction page when a user try to use the service',
    jsonSchemaExamples: [true],
  }),
  chaosConfig: Schema.optionalKey(ChaosConfigSchema),
  clientConfig: Schema.optionalKey(ClientConfigSchema),
  clientValidatorRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A reference to validation authority',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  cors: Schema.optionalKey(CorsSettingsSchema),
  domain: Schema.String.annotate({
    description: 'The domain on which the service is available.',
    jsonSchemaExamples: ['a string value'],
  }),
  enabled: Schema.Boolean.annotate({
    description:
      'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
    jsonSchemaExamples: [true],
  }),
  enforceSecureCommunication: Schema.Boolean.annotate({
    description:
      'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
    jsonSchemaExamples: [true],
  }),
  env: Schema.String.annotate({
    description:
      "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
    jsonSchemaExamples: ['a string value'],
  }),
  forceHttps: Schema.Boolean.annotate({
    description: 'Will force redirection to https:// if not present',
    jsonSchemaExamples: [true],
  }),
  groups: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate(
    {
      description:
        'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
      jsonSchemaExamples: [['a string value']],
    },
  ),
  gzip: Schema.optionalKey(GzipSchema),
  headersVerification: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Specify headers that will be verified after routing.',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  healthCheck: Schema.optionalKey(HealthCheckSchema),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'A unique random string to identify your service',
    jsonSchemaExamples: ['110e8400-e29b-11d4-a716-446655440000'],
  }),
  ipFiltering: Schema.optionalKey(IpFilteringSchema),
  jwtVerifier: Schema.optionalKey(Schema.Union([LocalJwtVerifierSchema, RefJwtVerifierSchema])),
  localHost: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The host used localy, mainly localhost:xxxx',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  localScheme: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The scheme used localy, mainly http',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  maintenanceMode: Schema.Boolean.annotate({
    description: 'Display a maintainance page when a user try to use the service',
    jsonSchemaExamples: [true],
  }),
  matchingHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  matchingRoot: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The root path on which the service is available',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Just a bunch of random properties',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of your service. Only for debug and human readability purposes',
    jsonSchemaExamples: ['a string value'],
  }),
  overrideHost: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Host header will be overriden with Host of the target',
      jsonSchemaExamples: [true],
    }),
  ),
  privateApp: Schema.Boolean.annotate({
    description:
      'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
    jsonSchemaExamples: [true],
  }),
  privatePatterns: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate({
      description:
        'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
    }),
  ),
  publicPatterns: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate({
      description:
        "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
    }),
  ),
  redirectToLocal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
      jsonSchemaExamples: [true],
    }),
  ),
  redirection: Schema.optionalKey(RedirectionSettingsSchema),
  root: Schema.String.annotate({
    description:
      "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
    jsonSchemaExamples: ['a string value'],
  }),
  secComExcludedPatterns: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate({
      description: 'URI patterns excluded from secured communications',
    }),
  ),
  secComSettings: Schema.optionalKey(
    Schema.Union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
  ),
  sendOtoroshiHeadersBack: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
      jsonSchemaExamples: [true],
    }),
  ),
  statsdConfig: Schema.optionalKey(StatsdConfigSchema),
  subdomain: Schema.String.annotate({
    description: 'The subdomain on which the service is available',
    jsonSchemaExamples: ['a string value'],
  }),
  targets: Schema.Array(TargetSchema).annotate({
    description:
      'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
  }),
  transformerRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A reference to a request transformer',
      jsonSchemaExamples: ['a string value'],
    }),
  ),
  userFacing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
      jsonSchemaExamples: [true],
    }),
  ),
  xForwardedHeaders: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Send X-Forwarded-* headers',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const SimpleAdminSchema = Schema.Struct({
  createdAt: Schema.Union([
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
    )
    .annotate({ description: 'The creation date of the user', jsonSchemaExamples: [123] }),
  label: Schema.String.annotate({
    description: 'The label for the user',
    jsonSchemaExamples: ['a string value'],
  }),
  password: Schema.String.annotate({
    description: 'The hashed password of the user',
    jsonSchemaExamples: ['a string value'],
  }),
  username: Schema.String.annotate({
    description: 'The email address of the user',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'Administrator using just login/password tuple to access Otoroshi' })

export type SimpleAdmin = Schema.Schema.Type<typeof SimpleAdminSchema>

export const SnowMonkeyConfigSchema = Schema.Struct({
  chaosConfig: ChaosConfigSchema,
  dryRun: Schema.Boolean.annotate({
    description: 'Whether or not outages will actualy impact requests',
    jsonSchemaExamples: [true],
  }),
  enabled: Schema.Boolean.annotate({
    description: 'Whether or not this config is enabled',
    jsonSchemaExamples: [true],
  }),
  includeUserFacingDescriptors: Schema.Boolean.annotate({
    description: 'Whether or not user facing apps. will be impacted by Snow Monkey',
    jsonSchemaExamples: [true],
  }),
  outageDurationFrom: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Start of outage duration range',
    jsonSchemaExamples: [123123],
  }),
  outageDurationTo: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'End of outage duration range',
    jsonSchemaExamples: [123123],
  }),
  outageStrategy: OutageStrategySchema.annotate({ description: '' }),
  startTime: Schema.String.check(
    Schema.isPattern(
      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
    ),
  ).annotate({
    description: 'Start time of Snow Monkey each day',
    jsonSchemaExamples: ['17:32:28.000'],
  }),
  stopTime: Schema.String.check(
    Schema.isPattern(
      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
    ),
  ).annotate({
    description: 'Stop time of Snow Monkey each day',
    jsonSchemaExamples: ['17:32:28.000'],
  }),
  targetGroups: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
  ).annotate({
    description: 'Groups impacted by Snow Monkey. If empty, all groups will be impacted',
  }),
  timesPerDay: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of time per day each service will be outage',
    jsonSchemaExamples: [123123],
  }),
}).annotate({
  description:
    "Configuration for the faults that can be injected in requests. The name Snow Monkey is an hommage to Netflix's Chaos Monkey 😉",
})

export type SnowMonkeyConfig = Schema.Schema.Type<typeof SnowMonkeyConfigSchema>

export const StatsSchema = Schema.Struct({
  calls: Schema.Union([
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
    )
    .annotate({
      description: 'Number of calls on the specified service or globally',
      jsonSchemaExamples: [123],
    }),
  concurrentHandledRequests: Schema.Union([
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
    )
    .annotate({
      description: 'The number of concurrent request currently',
      jsonSchemaExamples: [123],
    }),
  dataIn: Schema.Union([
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
    )
    .annotate({
      description: 'The amount of data sent to the specified service or Otoroshi globally',
      jsonSchemaExamples: [123],
    }),
  dataInRate: Schema.Number.annotate({
    description: 'The rate of data sent to the specified service or Otoroshi globally',
    jsonSchemaExamples: [42.2],
  }),
  dataOut: Schema.Union([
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
    )
    .annotate({
      description: 'The amount of data sent from the specified service or Otoroshi globally',
      jsonSchemaExamples: [123],
    }),
  dataOutRate: Schema.Number.annotate({
    description: 'The rate of data sent from the specified service or Otoroshi globally',
    jsonSchemaExamples: [42.2],
  }),
  duration: Schema.Number.annotate({
    description: 'The average duration for a call',
    jsonSchemaExamples: [42.2],
  }),
  overhead: Schema.Number.annotate({
    description: 'The average overhead time induced by Otoroshi for each call',
    jsonSchemaExamples: [42.2],
  }),
  rate: Schema.Number.annotate({
    description: 'The rate of data sent from and to the specified service or Otoroshi globally',
    jsonSchemaExamples: [42.2],
  }),
}).annotate({ description: 'Live stats for a service or globally' })

export type Stats = Schema.Schema.Type<typeof StatsSchema>

export const U2FAdminSchema = Schema.Struct({
  createdAt: Schema.Union([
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
    )
    .annotate({ description: 'The creation date of the user', jsonSchemaExamples: [123] }),
  label: Schema.String.annotate({
    description: 'The label for the user',
    jsonSchemaExamples: ['a string value'],
  }),
  password: Schema.String.annotate({
    description: 'The hashed password of the user',
    jsonSchemaExamples: ['a string value'],
  }),
  registration: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The U2F registration slug',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  username: Schema.String.annotate({
    description: 'The email address of the user',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'Administrator using FIDO U2F device to access Otoroshi' })

export type U2FAdmin = Schema.Schema.Type<typeof U2FAdminSchema>

export const ValidationAuthoritySchema = Schema.Struct({
  alwaysValid: Schema.Boolean.annotate({
    description: 'Bypass http calls, every certificates are valids',
    jsonSchemaExamples: [true],
  }),
  badTtl: Schema.Union([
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
    )
    .annotate({
      description: 'The TTL for invalid access response caching',
      jsonSchemaExamples: [123],
    }),
  description: Schema.String.annotate({
    description: 'The description of the settings',
    jsonSchemaExamples: ['a string value'],
  }),
  goodTtl: Schema.Union([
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
    )
    .annotate({
      description: 'The TTL for valid access response caching',
      jsonSchemaExamples: [123],
    }),
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'HTTP call headers',
    jsonSchemaExamples: [{ key: 'value' }],
  }),
  host: Schema.String.annotate({
    description: 'The host of the server',
    jsonSchemaExamples: ['a string value'],
  }),
  id: Schema.String.annotate({
    description: 'The id of the settings',
    jsonSchemaExamples: ['a string value'],
  }),
  method: Schema.String.annotate({
    description: 'The HTTP method',
    jsonSchemaExamples: ['a string value'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the settings',
    jsonSchemaExamples: ['a string value'],
  }),
  noCache: Schema.Boolean.annotate({
    description: 'Avoid caching responses',
    jsonSchemaExamples: [true],
  }),
  path: Schema.String.annotate({
    description: 'The URL path',
    jsonSchemaExamples: ['a string value'],
  }),
  timeout: Schema.Union([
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
    )
    .annotate({ description: 'The call timeout', jsonSchemaExamples: [123] }),
  url: Schema.String.annotate({
    description: 'The URL of the server',
    jsonSchemaExamples: ['a string value'],
  }),
}).annotate({ description: 'Settings to access a validation authority server' })

export type ValidationAuthority = Schema.Schema.Type<typeof ValidationAuthoritySchema>

export const WhebhookConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    headers: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Optional headers',
        jsonSchemaExamples: [{ key: 'value' }],
      }),
    ),
    url: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a string value'] })).annotate({
        description: 'URLs of the webhook',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['servers'].every((key) => key in input)))
  .annotate({ description: 'The configuration for webhook' })

export type WhebhookConfig = Schema.Schema.Type<typeof WhebhookConfigSchema>

export const OtoroshiAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiApikeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ApiKeySchema)),
})

export const getApiAuthsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Union([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    ),
  ),
})

export const postApiAuthsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  ),
})

export const getApiAuthsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  ),
})

export const putApiAuthsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  ),
})

export const deleteApiAuthsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedSchema),
})

export const patchApiAuthsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  ),
})

export const getApiCertificatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CertificateSchema)),
})

export const postApiCertificatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CertificateSchema),
  response: Schema.toStandardSchemaV1(CertificateSchema),
})

export const getApiCertificatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CertificateSchema),
})

export const putApiCertificatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CertificateSchema),
  response: Schema.toStandardSchemaV1(CertificateSchema),
})

export const deleteApiCertificatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedSchema),
})

export const patchApiCertificatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(CertificateSchema),
})

export const getApiClientValidatorsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ValidationAuthoritySchema)),
})

export const postApiClientValidatorsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ValidationAuthoritySchema),
  response: Schema.toStandardSchemaV1(ValidationAuthoritySchema),
})

export const getApiClientValidatorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ValidationAuthoritySchema),
})

export const putApiClientValidatorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ValidationAuthoritySchema),
  response: Schema.toStandardSchemaV1(ValidationAuthoritySchema),
})

export const deleteApiClientValidatorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedSchema),
})

export const patchApiClientValidatorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(ValidationAuthoritySchema),
})

export const getApiDataExporterConfigsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DataExporterConfigSchema)),
})

export const postApiDataExporterConfigsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DataExporterConfigSchema),
  response: Schema.toStandardSchemaV1(DataExporterConfigSchema),
})

export const putApiDataExporterConfigsBulkHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Data exporter id', jsonSchemaExamples: [true] }),
        ),
        status: Schema.optionalKey(Schema.Literal('200').annotate({ description: 'Status' })),
        updated: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the action was carried out correctly or not',
            jsonSchemaExamples: [true],
          }),
        ),
      }).annotate({ description: 'The bulk response' }),
    ),
  ),
})

export const postApiDataExporterConfigsBulkHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        created: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the action was carried out correctly or not',
            jsonSchemaExamples: [true],
          }),
        ),
        id: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Data exporter id', jsonSchemaExamples: [true] }),
        ),
        status: Schema.optionalKey(Schema.Literal('201').annotate({ description: 'Status' })),
      }).annotate({ description: 'The bulk response' }),
    ),
  ),
})

export const deleteApiDataExporterConfigsBulkHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        deleted: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the action was carried out correctly or not',
            jsonSchemaExamples: [true],
          }),
        ),
        id: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Data exporter id', jsonSchemaExamples: [true] }),
        ),
        status: Schema.optionalKey(Schema.Literal('200').annotate({ description: 'Status' })),
      }).annotate({ description: 'The bulk response' }),
    ),
  ),
})

export const patchApiDataExporterConfigsBulkHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Data exporter id', jsonSchemaExamples: [true] }),
        ),
        status: Schema.optionalKey(Schema.Literal('200').annotate({ description: 'Status' })),
        updated: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the action was carried out correctly or not',
            jsonSchemaExamples: [true],
          }),
        ),
      }).annotate({ description: 'The bulk response' }),
    ),
  ),
})

export const getApiDataExporterConfigsTemplateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(DataExporterConfigSchema),
})

export const getApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dataExporterConfigId: Schema.String })),
  response: Schema.toStandardSchemaV1(DataExporterConfigSchema),
})

export const putApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dataExporterConfigId: Schema.String })),
  json: Schema.toStandardSchemaV1(DataExporterConfigSchema),
  response: Schema.toStandardSchemaV1(DataExporterConfigSchema),
})

export const deleteApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dataExporterConfigId: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedSchema),
})

export const patchApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dataExporterConfigId: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(DataExporterConfigSchema),
})

export const getApiGlobalconfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GlobalConfigSchema),
})

export const putApiGlobalconfigHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GlobalConfigSchema),
  response: Schema.toStandardSchemaV1(GlobalConfigSchema),
})

export const patchApiGlobalconfigHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(GlobalConfigSchema),
})

export const getApiGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const postApiGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getApiGroupsGroupIdApikeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ApiKeySchema)),
})

export const postApiGroupsGroupIdApikeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })),
  json: Schema.toStandardSchemaV1(ApiKeySchema),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const getApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const putApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, clientId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ApiKeySchema),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const deleteApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeletedSchema),
})

export const patchApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, clientId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const getApiGroupsGroupIdApikeysClientIdQuotasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(QuotasSchema),
})

export const deleteApiGroupsGroupIdApikeysClientIdQuotasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(QuotasSchema),
})

export const getApiGroupsServiceGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const putApiGroupsServiceGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })),
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const deleteApiGroupsServiceGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedSchema),
})

export const patchApiGroupsServiceGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getApiGroupsServiceGroupIdServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ApiKeySchema)),
})

export const postApiImportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImportExportSchema),
  response: Schema.toStandardSchemaV1(DoneSchema),
})

export const getApiLiveHandler = defineHandler({ response: Schema.toStandardSchemaV1(StatsSchema) })

export const getApiLiveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatsSchema),
})

export const getApiOtoroshiJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ImportExportSchema),
})

export const postApiOtoroshiJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImportExportSchema),
  response: Schema.toStandardSchemaV1(DoneSchema),
})

export const getApiScriptsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ScriptSchema)),
})

export const postApiScriptsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScriptSchema),
  response: Schema.toStandardSchemaV1(ScriptSchema),
})

export const postApiScriptsCompileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScriptSchema),
  response: Schema.toStandardSchemaV1(ScriptCompilationResultSchema),
})

export const getApiScriptsScriptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
  response: Schema.toStandardSchemaV1(ScriptSchema),
})

export const putApiScriptsScriptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
  json: Schema.toStandardSchemaV1(ScriptSchema),
  response: Schema.toStandardSchemaV1(ScriptSchema),
})

export const deleteApiScriptsScriptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedSchema),
})

export const patchApiScriptsScriptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(ScriptSchema),
})

export const getApiServicesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)),
})

export const postApiServicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ServiceSchema),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const getApiServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const putApiServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(ServiceSchema),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const deleteApiServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedSchema),
})

export const patchApiServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const getApiServicesServiceIdApikeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ApiKeySchema)),
})

export const postApiServicesServiceIdApikeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(ApiKeySchema),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const getApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const putApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ApiKeySchema),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const deleteApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeletedSchema),
})

export const patchApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const getApiServicesServiceIdApikeysClientIdGroupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getApiServicesServiceIdApikeysClientIdQuotasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(QuotasSchema),
})

export const deleteApiServicesServiceIdApikeysClientIdQuotasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(QuotasSchema),
})

export const getApiServicesServiceIdTargetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TargetSchema)),
})

export const postApiServicesServiceIdTargetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(TargetSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(TargetSchema)),
})

export const deleteApiServicesServiceIdTargetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TargetSchema)),
})

export const patchApiServicesServiceIdTargetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(TargetSchema)),
})

export const getApiServicesServiceIdTemplateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(ErrorTemplateSchema),
})

export const putApiServicesServiceIdTemplateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(ErrorTemplateSchema),
  response: Schema.toStandardSchemaV1(ErrorTemplateSchema),
})

export const postApiServicesServiceIdTemplateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(ErrorTemplateSchema),
  response: Schema.toStandardSchemaV1(ErrorTemplateSchema),
})

export const deleteApiServicesServiceIdTemplateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedSchema),
})

export const postApiSnowmonkeyStartHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DoneSchema),
})

export const postApiSnowmonkeyStopHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DoneSchema),
})

export const getApiSnowmonkeyConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SnowMonkeyConfigSchema),
})

export const putApiSnowmonkeyConfigHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(SnowMonkeyConfigSchema),
})

export const patchApiSnowmonkeyConfigHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(SnowMonkeyConfigSchema),
})

export const getApiSnowmonkeyOutagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OutageSchema)),
})

export const deleteApiSnowmonkeyOutagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DoneSchema),
})

export const getApiVerifiersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(GlobalJwtVerifierSchema)),
})

export const postApiVerifiersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GlobalJwtVerifierSchema),
  response: Schema.toStandardSchemaV1(GlobalJwtVerifierSchema),
})

export const getApiVerifiersVerifierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ verifierId: Schema.String })),
  response: Schema.toStandardSchemaV1(GlobalJwtVerifierSchema),
})

export const putApiVerifiersVerifierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ verifierId: Schema.String })),
  json: Schema.toStandardSchemaV1(GlobalJwtVerifierSchema),
  response: Schema.toStandardSchemaV1(GlobalJwtVerifierSchema),
})

export const deleteApiVerifiersVerifierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ verifierId: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedSchema),
})

export const patchApiVerifiersVerifierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ verifierId: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(GlobalJwtVerifierSchema),
})

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OtoroshiHealthSchema),
})

export const getLinesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EnvironmentSchema),
})

export const getLinesLineServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ line: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)),
})

export const getNewApikeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const getNewGroupHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getNewServiceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServiceSchema),
})
