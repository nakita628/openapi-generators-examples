import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiKeySchema = z
  .object({
    authorizedEntities: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({
        description:
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        examples: [['a string value']],
      }),
    clientId: z
      .string()
      .meta({
        description:
          'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
        examples: ['a string value'],
      }),
    clientName: z
      .string()
      .meta({
        description: 'The name of the api key, for humans ;-)',
        examples: ['a string value'],
      }),
    clientSecret: z
      .string()
      .meta({
        description:
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        examples: ['a string value'],
      }),
    dailyQuota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Authorized number of calls per day', examples: [123] })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        examples: [true],
      }),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Bunch of metadata for the key', examples: [{ key: 'value' }] })
      .exactOptional(),
    monthlyQuota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Authorized number of calls per month', examples: [123] })
      .exactOptional(),
    throttlingQuota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Authorized number of calls per second, measured on 10 seconds',
        examples: [123],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Otoroshi Api Key. An Api Key is defined for a group of services to allow usage of the same Api Key for multiple services.',
  })

export type ApiKey = z.infer<typeof ApiKeySchema>

export const Auth0ConfigSchema = z
  .object({
    callbackUrl: z
      .string()
      .meta({ description: 'Auth0 callback URL', examples: ['a string value'] }),
    clientId: z.string().meta({ description: 'Auth0 client id', examples: ['a string value'] }),
    clientSecret: z
      .string()
      .meta({ description: 'Auth0 client secret', examples: ['a string value'] }),
    domain: z.string().meta({ description: 'Auth0 domain', examples: ['a string value'] }),
  })
  .meta({ description: 'Configuration for Auth0 domain' })

export type Auth0Config = z.infer<typeof Auth0ConfigSchema>

export const BadResponseSchema = z
  .object({
    body: z
      .string()
      .meta({ description: 'The body of the HTTP response', examples: ['a string value'] }),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'The HTTP headers of the response', examples: [{ key: 'value' }] }),
    status: z.int32().meta({ description: 'The HTTP status for the response', examples: [123123] }),
  })
  .meta({ description: 'An HTTP response that is not supposed to be returned by a service' })

export type BadResponse = z.infer<typeof BadResponseSchema>

export const BadResponsesFaultConfigSchema = z
  .object({
    ratio: z
      .number()
      .meta({
        description:
          'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
        examples: [42.2],
      }),
    responses: z.array(BadResponseSchema).meta({ description: 'The possibles responses' }),
  })
  .meta({ description: 'Config for bad requests injection fault' })

export type BadResponsesFaultConfig = z.infer<typeof BadResponsesFaultConfigSchema>

export const TargetSchema = z
  .object({
    host: z
      .hostname()
      .meta({
        description:
          'The host on which the HTTP call will be forwarded. Can be a domain name, or an IP address. Can also have a port',
        examples: ['www.google.com'],
      }),
    scheme: z
      .string()
      .meta({
        description: 'The protocol used for communication. Can be http or https',
        examples: ['a string value'],
      }),
  })
  .meta({
    description:
      'A Target is where an HTTP call will be forwarded in the end from a service domain',
  })

export type Target = z.infer<typeof TargetSchema>

export const CanarySchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Use canary mode for this service', examples: [true] }),
    root: z
      .string()
      .meta({
        description:
          "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
        examples: ['a string value'],
      }),
    targets: z
      .array(TargetSchema)
      .meta({
        description:
          'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
      }),
    traffic: z
      .int32()
      .meta({
        description: 'Ratio of traffic that will be sent to canary targets.',
        examples: [123123],
      }),
  })
  .meta({ description: 'The configuration of the canary mode for a service descriptor' })

export type Canary = z.infer<typeof CanarySchema>

export const CertificateSchema = z
  .object({
    autoRenew: z
      .string()
      .meta({
        description: 'Allow Otoroshi to renew the certificate (if self signed)',
        examples: ['a string value'],
      }),
    ca: z
      .string()
      .meta({ description: 'Certificate is a CA (read only)', examples: ['a string value'] }),
    caRef: z
      .string()
      .meta({
        description: 'Reference for a CA certificate in otoroshi',
        examples: ['a string value'],
      }),
    chain: z
      .string()
      .meta({
        description: 'Certificate chain of trust in PEM format',
        examples: ['a string value'],
      }),
    domain: z
      .string()
      .meta({ description: 'Domain of the certificate (read only)', examples: ['a string value'] }),
    from: z.string().meta({ description: 'Start date of validity', examples: ['a string value'] }),
    id: z.string().meta({ description: 'Id of the certificate', examples: ['a string value'] }),
    privateKey: z
      .string()
      .meta({ description: 'PKCS8 private key in PEM format', examples: ['a string value'] }),
    selfSigned: z
      .string()
      .meta({
        description: 'Certificate is self signed  read only)',
        examples: ['a string value'],
      }),
    subject: z
      .string()
      .meta({
        description: 'Subject of the certificate (read only)',
        examples: ['a string value'],
      }),
    to: z.string().meta({ description: 'End date of validity', examples: ['a string value'] }),
    valid: z
      .string()
      .meta({ description: 'Certificate is valid (read only)', examples: ['a string value'] }),
  })
  .meta({ description: 'A SSL/TLS X509 certificate' })

export type Certificate = z.infer<typeof CertificateSchema>

export const LargeRequestFaultConfigSchema = z
  .object({
    additionalRequestSize: z
      .int32()
      .meta({
        description:
          'The size added to the request body in bytes. Added payload will be spaces only.',
        examples: [123123],
      }),
    ratio: z
      .number()
      .meta({
        description:
          'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
        examples: [42.2],
      }),
  })
  .meta({ description: 'Config for large request injection fault' })

export type LargeRequestFaultConfig = z.infer<typeof LargeRequestFaultConfigSchema>

export const LargeResponseFaultConfigSchema = z
  .looseObject({
    additionalRequestSize: z
      .int32()
      .meta({
        description:
          'The size added to the response body in bytes. Added payload will be spaces only.',
        examples: [123123],
      })
      .exactOptional(),
    ratio: z
      .number()
      .meta({
        description:
          'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
        examples: [42.2],
      }),
  })
  .refine((val) => ['additionalResponseSize'].every((key) => key in val))
  .meta({ description: 'Config for large response injection fault' })

export type LargeResponseFaultConfig = z.infer<typeof LargeResponseFaultConfigSchema>

export const LatencyInjectionFaultConfigSchema = z
  .object({
    from: z
      .int32()
      .meta({ description: 'The start range of latency added to the request', examples: [123123] }),
    ratio: z
      .number()
      .meta({
        description:
          'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
        examples: [42.2],
      }),
    to: z
      .int32()
      .meta({ description: 'The end range of latency added to the request', examples: [123123] }),
  })
  .meta({ description: 'Config for large latency injection fault' })

export type LatencyInjectionFaultConfig = z.infer<typeof LatencyInjectionFaultConfigSchema>

export const ChaosConfigSchema = z
  .object({
    badResponsesFaultConfig: BadResponsesFaultConfigSchema.exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Whether or not this config is enabled', examples: [true] }),
    largeRequestFaultConfig: LargeRequestFaultConfigSchema.exactOptional(),
    largeResponseFaultConfig: LargeResponseFaultConfigSchema.exactOptional(),
    latencyInjectionFaultConfig: LatencyInjectionFaultConfigSchema.exactOptional(),
  })
  .meta({ description: 'Configuration for the faults that can be injected in requests' })

export type ChaosConfig = z.infer<typeof ChaosConfigSchema>

export const CleverSettingsSchema = z
  .object({
    consumerKey: z
      .string()
      .meta({ description: 'CleverCloud consumer key', examples: ['a string value'] }),
    consumerSecret: z
      .string()
      .meta({ description: 'CleverCloud consumer token', examples: ['a string value'] }),
    orgaId: z
      .string()
      .meta({ description: 'CleverCloud organization id', examples: ['a string value'] }),
    secret: z
      .string()
      .meta({ description: 'CleverCloud oauth secret', examples: ['a string value'] }),
    token: z
      .string()
      .meta({ description: 'CleverCloud oauth token', examples: ['a string value'] }),
  })
  .meta({ description: 'Configuration for CleverCloud client' })

export type CleverSettings = z.infer<typeof CleverSettingsSchema>

export const ClientConfigSchema = z
  .object({
    backoffFactor: z
      .int32()
      .meta({
        description: 'Specify the factor to multiply the delay for each retry',
        examples: [123123],
      }),
    callTimeout: z
      .int32()
      .meta({
        description: 'Specify how long each call should last at most in milliseconds',
        examples: [123123],
      }),
    globalTimeout: z
      .int32()
      .meta({
        description:
          'Specify how long the global call (with retries) should last at most in milliseconds',
        examples: [123123],
      }),
    maxErrors: z
      .int32()
      .meta({
        description: 'Specify how many errors can pass before opening the circuit breaker',
        examples: [123123],
      }),
    retries: z
      .int32()
      .meta({
        description:
          'Specify how many times the client will try to fetch the result of the request after an error before giving up.',
        examples: [123123],
      }),
    retryInitialDelay: z
      .int32()
      .meta({
        description:
          'Specify the delay between two retries. Each retry, the delay is multiplied by the backoff factor',
        examples: [123123],
      }),
    sampleInterval: z
      .int32()
      .meta({
        description:
          'Specify the sliding window time for the circuit breaker in milliseconds, after this time, error count will be reseted',
        examples: [123123],
      }),
    useCircuitBreaker: z
      .boolean()
      .meta({
        description:
          'Use a circuit breaker to avoid cascading failure when calling chains of services. Highly recommended !',
        examples: [true],
      }),
  })
  .meta({ description: 'The configuration of the circuit breaker for a service descriptor' })

export type ClientConfig = z.infer<typeof ClientConfigSchema>

export const ConsoleDataExporterConfigSchema = z.object({})

export type ConsoleDataExporterConfig = z.infer<typeof ConsoleDataExporterConfigSchema>

export const CorsSettingsSchema = z
  .object({
    allowCredentials: z
      .boolean()
      .meta({ description: 'Allow to pass credentials', examples: [true] }),
    allowHeaders: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'The cors allowed headers' }),
    allowMethods: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'The cors allowed methods' }),
    allowOrigin: z
      .string()
      .meta({ description: 'The cors allowed origin', examples: ['a string value'] }),
    enabled: z.boolean().meta({ description: 'Whether or not cors is enabled', examples: [true] }),
    excludedPatterns: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'The cors excluded patterns' }),
    exposeHeaders: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'The cors exposed header' }),
    maxAge: z.int32().meta({ description: 'Cors max age', examples: [123123] }),
  })
  .meta({ description: 'The configuration for cors support' })

export type CorsSettings = z.infer<typeof CorsSettingsSchema>

export const CustomDataExporterConfigSchema = z.object({
  config: z
    .record(z.string(), z.string())
    .meta({ description: 'Custom data exporter config', examples: [{ key: 'value' }] }),
  ref: z.string().meta({ description: 'Script Ref', examples: ['a string value'] }),
})

export type CustomDataExporterConfig = z.infer<typeof CustomDataExporterConfigSchema>

export const ElasticConfigSchema = z
  .object({
    clusterUri: z
      .string()
      .meta({ description: 'URL of the elastic cluster', examples: ['a string value'] }),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Additionnal http headers', examples: [{ key: 'value' }] }),
    index: z
      .string()
      .meta({
        description: 'Index for events. Default is otoroshi-events',
        examples: ['a string value'],
      }),
    password: z.string().meta({ description: 'Optional password', examples: ['a string value'] }),
    type: z
      .string()
      .meta({ description: 'Type of events. Default is event', examples: ['a string value'] }),
    user: z.string().meta({ description: 'Optional user', examples: ['a string value'] }),
  })
  .meta({ description: 'The configuration for elastic access' })

export type ElasticConfig = z.infer<typeof ElasticConfigSchema>

export const KafkaConfigSchema = z
  .object({
    keyPass: z
      .string()
      .meta({ description: 'Optional keypass', examples: ['a string value'] })
      .exactOptional(),
    keyStore: z
      .string()
      .meta({ description: 'Optional path to keystore', examples: ['a string value'] })
      .exactOptional(),
    servers: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'URLs of the kafka servers' }),
    topic: z
      .string()
      .meta({
        description: 'Optional kafka topic (otoroshi-events by default)',
        examples: ['a string value'],
      })
      .exactOptional(),
    trustore: z
      .string()
      .meta({ description: 'Optional path to trustore', examples: ['a string value'] })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for kafka access' })

export type KafkaConfig = z.infer<typeof KafkaConfigSchema>

export const PulsarDataExporterConfigSchema = z
  .object({
    namespace: z.string().meta({ description: 'Namespace', examples: ['a string value'] }),
    tenant: z.string().meta({ description: 'Tenant', examples: ['a string value'] }),
    topic: z.string().meta({ description: 'Topic', examples: ['a string value'] }),
    uri: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'URI of the pulsar server' }),
  })
  .meta({ description: 'The configuration for kafka access' })

export type PulsarDataExporterConfig = z.infer<typeof PulsarDataExporterConfigSchema>

export const FileDataExporterConfigSchema = z.object({
  path: z.string().meta({ description: 'Path to file', examples: ['a string value'] }),
})

export type FileDataExporterConfig = z.infer<typeof FileDataExporterConfigSchema>

export const MailerGenericExporterConfigSchema = z.object({
  headers: z
    .record(z.string(), z.string())
    .meta({ description: 'Optional headers', examples: [{ key: 'value' }] })
    .exactOptional(),
  to: z
    .array(z.string().meta({ examples: ['a string value'] }))
    .meta({ description: 'Email adresses of recipents' })
    .exactOptional(),
  type: z.literal('generic').meta({ description: 'Type of mailer' }),
  url: z
    .string()
    .meta({ description: 'Url of mailer', examples: ['a string value'] })
    .exactOptional(),
})

export type MailerGenericExporterConfig = z.infer<typeof MailerGenericExporterConfigSchema>

export const MailerConsoleExporterConfigSchema = z.object({
  type: z.literal('generic').meta({ description: 'Type of mailer' }).exactOptional(),
})

export type MailerConsoleExporterConfig = z.infer<typeof MailerConsoleExporterConfigSchema>

export const MailerMailgunExporterConfigSchema = z.object({
  apiKey: z
    .string()
    .meta({ description: 'Mailgun apiKey', examples: ['a string value'] })
    .exactOptional(),
  domain: z
    .string()
    .meta({ description: 'Mailgun domain', examples: ['a string value'] })
    .exactOptional(),
  eu: z
    .boolean()
    .meta({ description: 'Whether the mailgun server is european', examples: [true] })
    .exactOptional(),
  to: z
    .array(z.email().meta({ examples: ['admin@otoroshi.io'] }))
    .meta({ description: 'Email adresses of recipents' })
    .exactOptional(),
  type: z.literal('mailgun').meta({ description: 'Type of mailer' }),
})

export type MailerMailgunExporterConfig = z.infer<typeof MailerMailgunExporterConfigSchema>

export const MailerMailjetExporterConfigSchema = z.object({
  apiKeyPrivate: z
    .string()
    .meta({ description: 'Mailjet private apiKey', examples: ['a string value'] })
    .exactOptional(),
  apiKeyPublic: z
    .string()
    .meta({ description: 'Mailjet public apiKey', examples: ['a string value'] })
    .exactOptional(),
  to: z
    .array(z.email().meta({ examples: ['admin@otoroshi.io'] }))
    .meta({ description: 'Email adresses of recipents' })
    .exactOptional(),
  type: z.literal('mailjet').meta({ description: 'Type of mailer' }),
})

export type MailerMailjetExporterConfig = z.infer<typeof MailerMailjetExporterConfigSchema>

export const MailerSendgridExporterConfigSchema = z.object({
  apiKeyPublic: z
    .string()
    .meta({ description: 'Sendgrid apiKey', examples: ['a string value'] })
    .exactOptional(),
  to: z
    .array(z.email().meta({ examples: ['admin@otoroshi.io'] }))
    .meta({ description: 'Email adresses of recipents' })
    .exactOptional(),
  type: z.literal('sendgrid').meta({ description: 'Type of mailer' }),
})

export type MailerSendgridExporterConfig = z.infer<typeof MailerSendgridExporterConfigSchema>

export const FilteringSchema = z
  .looseObject({
    exclude: z
      .array(z.record(z.string(), z.string()).meta({ examples: [{ key: 'value' }] }))
      .meta({ description: 'Excluding pattern' })
      .exactOptional(),
    include: z
      .array(z.record(z.string(), z.string()).meta({ examples: [{ key: 'value' }] }))
      .meta({ description: 'Including pattern' })
      .exactOptional(),
  })
  .refine((val) => ['include, exclude'].every((key) => key in val))

export type Filtering = z.infer<typeof FilteringSchema>

export const LocationSchema = z.object({
  teams: z
    .array(z.record(z.string(), z.string()).meta({ examples: [{ key: 'value' }] }))
    .meta({ description: 'Team ids' }),
  tenant: z.string().meta({ description: 'Tenant id', examples: ['a string value'] }),
})

export type Location = z.infer<typeof LocationSchema>

export const DataExporterConfigSchema = z
  .object({
    bufferSize: z
      .int32()
      .meta({ description: 'buffer size', examples: [123123] })
      .exactOptional(),
    config: z
      .xor([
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
      ])
      .meta({ description: 'Data Exporter config' })
      .exactOptional(),
    desc: z
      .string()
      .meta({ description: 'Description', examples: ['a string value'] })
      .exactOptional(),
    enabled: z
      .string()
      .meta({ description: 'Boolean', examples: ['a string value'] })
      .exactOptional(),
    filtering: FilteringSchema.meta({ description: 'filtering' }).exactOptional(),
    groupDuration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'duration', examples: [123] })
      .exactOptional(),
    groupSize: z
      .int32()
      .meta({ description: 'Group size', examples: [123123] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Id', examples: ['a string value'] })
      .exactOptional(),
    jsonWorkers: z
      .int32()
      .meta({ description: 'nb workers', examples: [123123] })
      .exactOptional(),
    location: LocationSchema.meta({ description: 'location' }).exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Metadata', examples: [{ key: 'value' }] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name', examples: ['a string value'] })
      .exactOptional(),
    projection: z
      .record(z.string(), z.string())
      .meta({ description: 'projection', examples: [{ key: 'value' }] })
      .exactOptional(),
    sendWorkers: z
      .int32()
      .meta({ description: 'send workers', examples: [123123] })
      .exactOptional(),
    typ: z
      .enum(['kafka', 'pulsar', 'file', 'mailer', 'elastic', 'console', 'custom'])
      .meta({ description: 'Type of data exporter' })
      .exactOptional(),
  })
  .meta({ description: 'Settings to export Otorshi events' })

export type DataExporterConfig = z.infer<typeof DataExporterConfigSchema>

export const DeletedSchema = z.object({ deleted: z.boolean().meta({ examples: [true] }) })

export type Deleted = z.infer<typeof DeletedSchema>

export const DoneSchema = z.object({ done: z.boolean().meta({ examples: [true] }) })

export type Done = z.infer<typeof DoneSchema>

export const ESAlgoSettingsSchema = z
  .object({
    privateKey: z
      .string()
      .meta({ description: 'The private key for the RSA function', examples: ['a string value'] })
      .exactOptional(),
    publicKey: z
      .string()
      .meta({ description: 'The public key for the RSA function', examples: ['a string value'] }),
    size: z
      .int32()
      .meta({ description: 'Size for SHA function. can be 256, 384 or 512', examples: [123123] }),
    type: z
      .string()
      .meta({ description: 'String with value ESAlgoSettings', examples: ['a string value'] }),
  })
  .meta({ description: 'Settings for an EC + SHA signing algorithm' })

export type ESAlgoSettings = z.infer<typeof ESAlgoSettingsSchema>

export const EnvironmentSchema = z
  .string()
  .meta({ description: 'The name of the environment for service descriptors', examples: ['prod'] })

export type Environment = z.infer<typeof EnvironmentSchema>

export const ErrorTemplateSchema = z
  .object({
    messages: z
      .record(z.string(), z.string())
      .meta({ description: 'Map for custom messages', examples: [{ key: 'value' }] }),
    serviceId: z
      .string()
      .meta({
        description: 'The Id of the service for which the error template is enabled',
        examples: ['a string value'],
      }),
    template40x: z
      .string()
      .meta({ description: 'The html template for 40x errors', examples: ['a string value'] }),
    template50x: z
      .string()
      .meta({ description: 'The html template for 50x errors', examples: ['a string value'] }),
    templateBuild: z
      .string()
      .meta({ description: 'The html template for build page', examples: ['a string value'] }),
    templateMaintenance: z
      .string()
      .meta({
        description: 'The html template for maintenance page',
        examples: ['a string value'],
      }),
  })
  .meta({ description: 'Error templates for a service descriptor' })

export type ErrorTemplate = z.infer<typeof ErrorTemplateSchema>

export const ExposedApiSchema = z
  .object({
    exposeApi: z
      .boolean()
      .meta({
        description: 'Whether or not the current service expose an API with an Open API descriptor',
        examples: [true],
      }),
    openApiDescriptorUrl: z
      .url()
      .meta({
        description: 'The URL of the Open API descriptor',
        examples: ['http://www.google.com'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The Open API configuration for your service (if one)' })

export type ExposedApi = z.infer<typeof ExposedApiSchema>

export const HSAlgoSettingsSchema = z
  .object({
    secret: z
      .string()
      .meta({
        description: 'The secret value for the HMAC function',
        examples: ['a string value'],
      }),
    size: z
      .int32()
      .meta({ description: 'Size for SHA function. can be 256, 384 or 512', examples: [123123] }),
    type: z
      .string()
      .meta({ description: 'String with value HSAlgoSettings', examples: ['a string value'] }),
  })
  .meta({ description: 'Settings for an HMAC + SHA signing algorithm' })

export type HSAlgoSettings = z.infer<typeof HSAlgoSettingsSchema>

export const RSAlgoSettingsSchema = z
  .object({
    privateKey: z
      .string()
      .meta({ description: 'The private key for the RSA function', examples: ['a string value'] })
      .exactOptional(),
    publicKey: z
      .string()
      .meta({ description: 'The public key for the RSA function', examples: ['a string value'] }),
    size: z
      .int32()
      .meta({ description: 'Size for SHA function. can be 256, 384 or 512', examples: [123123] }),
    type: z
      .string()
      .meta({ description: 'String with value RSAlgoSettings', examples: ['a string value'] }),
  })
  .meta({ description: 'Settings for an HMAC + SHA signing algorithm' })

export type RSAlgoSettings = z.infer<typeof RSAlgoSettingsSchema>

export const JWKSAlgoSettingsSchema = z
  .looseObject({
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'The headers for the http call', examples: [{ key: 'value' }] })
      .exactOptional(),
    kty: z
      .string()
      .meta({ description: 'The type of key: RSA or EC', examples: ['a string value'] })
      .exactOptional(),
    timeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The timeout of the http call', examples: [123] })
      .exactOptional(),
    ttl: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ttl of the keyset', examples: [123] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'String with value JWKSAlgoSettings', examples: ['a string value'] }),
    url: z
      .string()
      .meta({ description: 'The url for the http call', examples: ['a string value'] })
      .exactOptional(),
  })
  .refine((val) => ['size', 'publicKey'].every((key) => key in val))
  .meta({ description: 'Settings for a JWK set' })

export type JWKSAlgoSettings = z.infer<typeof JWKSAlgoSettingsSchema>

export const GenericOauth2ModuleConfigSchema = z
  .object({
    accessTokenField: z
      .string()
      .meta({ description: 'Field name to get access token', examples: ['a string value'] }),
    authorizeUrl: z
      .string()
      .meta({ description: 'OAuth authorize URL', examples: ['a string value'] }),
    callbackUrl: z
      .string()
      .meta({ description: 'Otoroshi callback URL', examples: ['a string value'] }),
    claims: z
      .string()
      .meta({ description: 'The claims of the token', examples: ['a string value'] })
      .exactOptional(),
    clientId: z.string().meta({ description: 'OAuth Client id', examples: ['a string value'] }),
    clientSecret: z
      .string()
      .meta({ description: 'OAuth Client secret', examples: ['a string value'] }),
    desc: z
      .string()
      .meta({ description: 'Description of the config', examples: ['a string value'] }),
    emailField: z
      .string()
      .meta({
        description: 'Field name to get email from user profile',
        examples: ['a string value'],
      }),
    id: z.string().meta({ description: 'Unique id of the config', examples: ['a string value'] }),
    jwtVerifier: z
      .xor([
        HSAlgoSettingsSchema,
        RSAlgoSettingsSchema,
        ESAlgoSettingsSchema,
        JWKSAlgoSettingsSchema,
      ])
      .meta({ description: 'Algo. settings to verify JWT token' })
      .exactOptional(),
    loginUrl: z.string().meta({ description: 'OAuth login URL', examples: ['a string value'] }),
    logoutUrl: z.string().meta({ description: 'OAuth logout URL', examples: ['a string value'] }),
    name: z.string().meta({ description: 'Name of the config', examples: ['a string value'] }),
    nameField: z
      .string()
      .meta({
        description: 'Field name to get name from user profile',
        examples: ['a string value'],
      }),
    oidConfig: z
      .string()
      .meta({ description: 'URL of the OIDC config. file', examples: ['a string value'] })
      .exactOptional(),
    otoroshiDataField: z
      .string()
      .meta({
        description:
          'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
        examples: ['a string value'],
      }),
    readProfileFromToken: z
      .boolean()
      .meta({
        description: 'The user profile will be read from the JWT token in id_token',
        examples: [true],
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({ description: 'The scope of the token', examples: ['a string value'] })
      .exactOptional(),
    sessionMaxAge: z.int32().meta({ description: 'Max age of the session', examples: [123123] }),
    tokenUrl: z.string().meta({ description: 'OAuth token URL', examples: ['a string value'] }),
    type: z
      .string()
      .meta({ description: 'Type of settings. value is oauth2', examples: ['a string value'] }),
    useCookies: z
      .boolean()
      .meta({ description: 'Use for redirection to actual service', examples: [true] })
      .exactOptional(),
    useJson: z
      .boolean()
      .meta({
        description: 'Use JSON or URL Form Encoded as payload with the OAuth provider',
        examples: [true],
      })
      .exactOptional(),
    userInfoUrl: z
      .string()
      .meta({ description: 'OAuth userinfo to get user profile', examples: ['a string value'] }),
  })
  .meta({ description: 'Settings to authenticate users using a generic OAuth2 provider' })

export type GenericOauth2ModuleConfig = z.infer<typeof GenericOauth2ModuleConfigSchema>

export const WebhookSchema = z
  .object({
    headers: z
      .record(z.string(), z.string())
      .meta({
        description: 'Headers to authorize the call or whatever',
        examples: [{ key: 'value' }],
      }),
    url: z
      .url()
      .meta({
        description: 'The URL where events are posted',
        examples: ['http://www.google.com'],
      }),
  })
  .meta({ description: 'A callback URL where events are posted' })

export type Webhook = z.infer<typeof WebhookSchema>

export const IpFilteringSchema = z
  .object({
    blacklist: z
      .array(z.ipv4().meta({ examples: ['192.192.192.192'] }))
      .meta({ description: 'Blacklisted IP addresses' }),
    whitelist: z
      .array(z.ipv4().meta({ examples: ['192.192.192.192'] }))
      .meta({ description: 'Whitelisted IP addresses' }),
  })
  .meta({ description: 'The filtering configuration block for a service of globally.' })

export type IpFiltering = z.infer<typeof IpFilteringSchema>

export const MailerSettingsSchema = z
  .object({
    apiKey: z
      .string()
      .meta({ description: 'Mailgun mailer api key', examples: ['a string value'] }),
    apiKeyPrivate: z
      .string()
      .meta({ description: 'Mailjet mailer private api key', examples: ['a string value'] })
      .exactOptional(),
    apiKeyPublic: z
      .string()
      .meta({ description: 'Mailjet mailer public api key', examples: ['a string value'] })
      .exactOptional(),
    domain: z.string().meta({ description: 'Mailgun mailer domain', examples: ['a string value'] }),
    eu: z
      .boolean()
      .meta({ description: 'Mailgun mailer, use EU tenant api', examples: [true] })
      .exactOptional(),
    header: z
      .record(z.string(), z.string())
      .meta({ description: 'Generic mailer headers', examples: [{ key: 'value' }] })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'Type of the mailer: console, generic, mailgun, mailjet',
        examples: ['a string value'],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'Generic mailer url', examples: ['a string value'] })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for mailgun api client' })

export type MailerSettings = z.infer<typeof MailerSettingsSchema>

export const GlobalConfigSchema = z
  .object({
    alertsEmails: z
      .array(z.email().meta({ examples: ['admin@otoroshi.io'] }))
      .meta({ description: 'Email addresses that will receive all Otoroshi alert events' }),
    alertsWebhooks: z
      .array(WebhookSchema)
      .meta({ description: 'Webhook that will receive all Otoroshi alert events' }),
    analyticsWebhooks: z
      .array(WebhookSchema)
      .meta({ description: 'Webhook that will receive all internal Otoroshi events' }),
    apiReadOnly: z
      .boolean()
      .meta({
        description: "If enabled, Admin API won't be able to write/update/delete entities",
        examples: [true],
      }),
    autoLinkToDefaultGroup: z
      .boolean()
      .meta({
        description:
          'If not defined, every new service descriptor will be added to the default group',
        examples: [true],
      }),
    backofficeAuth0Config: Auth0ConfigSchema.meta({
      description: 'Optional configuration for the backoffice Auth0 domain',
    }).exactOptional(),
    cleverSettings: CleverSettingsSchema.meta({
      description: 'Optional CleverCloud configuration',
    }).exactOptional(),
    elasticReadsConfig: ElasticConfigSchema.meta({
      description: 'Config. for elastic reads',
    }).exactOptional(),
    elasticWritesConfigs: z
      .array(ElasticConfigSchema)
      .meta({ description: 'Configs. for Elastic writes' })
      .exactOptional(),
    endlessIpAddresses: z
      .array(z.ipv4().meta({ examples: ['192.192.192.192'] }))
      .meta({
        description:
          'IP addresses for which any request to Otoroshi will respond with 128 Gb of zeros',
      }),
    ipFiltering: IpFilteringSchema,
    limitConcurrentRequests: z
      .boolean()
      .meta({
        description: 'If enabled, Otoroshi will reject new request if too much at the same time',
        examples: [true],
      }),
    lines: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'Possibles lines for Otoroshi' })
      .exactOptional(),
    mailerSettings: MailerSettingsSchema.meta({
      description: 'Optional mailer configuration',
    }).exactOptional(),
    maxConcurrentRequests: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The number of authorized request processed at the same time',
        examples: [123],
      }),
    maxHttp10ResponseSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The max size in bytes of an HTTP 1.0 response', examples: [123] })
      .exactOptional(),
    maxLogsSize: z
      .int32()
      .meta({ description: 'Number of events kept locally', examples: [123123] })
      .exactOptional(),
    middleFingers: z
      .boolean()
      .meta({
        description: 'Use middle finger emoji as a response character for endless HTTP responses',
        examples: [true],
      })
      .exactOptional(),
    perIpThrottlingQuota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Authorized number of calls per second globally per IP address, measured on 10 seconds',
        examples: [123],
      }),
    privateAppsAuth0Config: Auth0ConfigSchema.meta({
      description: 'Optional configuration for the private apps Auth0 domain',
    }).exactOptional(),
    streamEntityOnly: z
      .boolean()
      .meta({
        description: "HTTP will be streamed only. Doesn't work with old browsers",
        examples: [true],
      }),
    throttlingQuota: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Authorized number of calls per second globally, measured on 10 seconds',
        examples: [123],
      }),
    u2fLoginOnly: z
      .boolean()
      .meta({
        description: 'If enabled, login to backoffice through Auth0 will be disabled',
        examples: [true],
      }),
    useCircuitBreakers: z
      .boolean()
      .meta({
        description: 'If enabled, services will be authorized to use circuit breakers',
        examples: [true],
      }),
  })
  .meta({
    description:
      'The global config object of Otoroshi, used to customize settings of the current Otoroshi instance',
  })

export type GlobalConfig = z.infer<typeof GlobalConfigSchema>

export const InQueryParamSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the query param', examples: ['a string value'] }),
    type: z
      .string()
      .meta({ description: 'String with value InQueryParam', examples: ['a string value'] }),
  })
  .meta({ description: 'JWT location in a query param' })

export type InQueryParam = z.infer<typeof InQueryParamSchema>

export const InHeaderSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the header', examples: ['a string value'] }),
    remove: z
      .string()
      .meta({
        description: "Remove regex inside the value, like 'Bearer '",
        examples: ['a string value'],
      }),
    type: z
      .string()
      .meta({ description: 'String with value InHeader', examples: ['a string value'] }),
  })
  .meta({ description: 'JWT location in a header' })

export type InHeader = z.infer<typeof InHeaderSchema>

export const InCookieSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the cookie', examples: ['a string value'] }),
    type: z
      .string()
      .meta({ description: 'String with value InCookie', examples: ['a string value'] }),
  })
  .meta({ description: 'JWT location in a cookie' })

export type InCookie = z.infer<typeof InCookieSchema>

export const MappingSettingsSchema = z
  .object({
    map: z
      .record(z.string(), z.string())
      .meta({ description: 'Fields to rename', examples: [{ key: 'value' }] }),
    remove: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'Fields to remove' }),
    values: z
      .record(z.string(), z.string())
      .meta({ description: 'Fields to set', examples: [{ key: 'value' }] }),
  })
  .meta({ description: 'Settings to change fields of a JWT token' })

export type MappingSettings = z.infer<typeof MappingSettingsSchema>

export const VerificationSettingsSchema = z
  .object({
    fields: z
      .record(z.string(), z.string())
      .meta({ description: 'Fields to verify with their values', examples: [{ key: 'value' }] }),
    mappingSettings: MappingSettingsSchema.exactOptional(),
  })
  .meta({ description: 'Settings to verify the value of JWT token fields' })

export type VerificationSettings = z.infer<typeof VerificationSettingsSchema>

export const PassThroughSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'String with value PassThrough', examples: ['a string value'] }),
    verificationSettings: VerificationSettingsSchema,
  })
  .meta({ description: 'Strategy where only signature and field values are verified' })

export type PassThrough = z.infer<typeof PassThroughSchema>

export const SignSchema = z
  .object({
    algoSettings: z.xor([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    type: z.string().meta({ description: 'String with value Sign', examples: ['a string value'] }),
    verificationSettings: VerificationSettingsSchema,
  })
  .meta({
    description:
      'Strategy where signature and field values are verified, and then token si re-signed',
  })

export type Sign = z.infer<typeof SignSchema>

export const TransformSettingsSchema = z
  .object({
    location: z.xor([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    mappingSettings: MappingSettingsSchema,
  })
  .meta({ description: 'Settings to transform a JWT token and its location' })

export type TransformSettings = z.infer<typeof TransformSettingsSchema>

export const TransformSchema = z
  .object({
    algoSettings: z.xor([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    transformSettings: TransformSettingsSchema.exactOptional(),
    type: z
      .string()
      .meta({ description: 'String with value Transform', examples: ['a string value'] }),
    verificationSettings: VerificationSettingsSchema,
  })
  .meta({
    description:
      'Strategy where signature and field values are verified, trasnformed and then token si re-signed',
  })

export type Transform = z.infer<typeof TransformSchema>

export const GlobalJwtVerifierSchema = z
  .looseObject({
    algoSettings: z.xor([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    desc: z.string().meta({ description: 'Verifier description', examples: ['a string value'] }),
    enabled: z.boolean().meta({ description: 'Is it enabled', examples: [true] }),
    id: z.string().meta({ description: 'Verifier id', examples: ['a string value'] }),
    name: z.string().meta({ description: 'Verifier name', examples: ['a string value'] }),
    source: z.xor([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    strategy: z.xor([PassThroughSchema, SignSchema, TransformSchema]),
    strict: z.boolean().meta({ description: 'Does it fail if JWT not found', examples: [true] }),
  })
  .refine((val) => ['type'].every((key) => key in val))
  .meta({ description: 'A JWT verifier used by multiple service descriptor' })

export type GlobalJwtVerifier = z.infer<typeof GlobalJwtVerifierSchema>

export const GroupSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The descriptoin of the group', examples: ['a string value'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
        examples: ['a string value'],
      }),
    name: z.string().meta({ description: 'The name of the group', examples: ['a string value'] }),
  })
  .meta({
    description:
      'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
  })

export type Group = z.infer<typeof GroupSchema>

export const GzipSchema = z
  .object({
    blackList: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'Blacklisted mime types. Wildcard supported' }),
    bufferSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Size of the GZip buffer', examples: [123] }),
    chunkedThreshold: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Threshold for chunking data', examples: [123] }),
    compressionLevel: z
      .int32()
      .meta({ description: 'Compression level. From 0 to 9', examples: [123123] }),
    enabled: z
      .boolean()
      .meta({ description: 'Whether gzip compression is enabled or not', examples: [true] }),
    excludedPatterns: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'Patterns that are excluded from gzipping' }),
    whiteList: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'Whitelisted mime types. Wildcard supported' }),
  })
  .meta({ description: 'Configuration for gzip of service responses' })

export type Gzip = z.infer<typeof GzipSchema>

export const HealthCheckSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description: 'Whether or not healthcheck is enabled on the current service descriptor',
        examples: [true],
      }),
    url: z
      .url()
      .meta({ description: 'The URL to check', examples: ['http://www.google.com'] })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for checking health of a service. Otoroshi will perform GET call on the URL to check if the service is still alive',
  })

export type HealthCheck = z.infer<typeof HealthCheckSchema>

export const LocalJwtVerifierSchema = z
  .object({
    algoSettings: z.xor([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    enabled: z.boolean().meta({ description: 'Is it enabled', examples: [true] }),
    source: z.xor([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    strategy: z.xor([PassThroughSchema, SignSchema, TransformSchema]),
    strict: z.boolean().meta({ description: 'Does it fail if JWT not found', examples: [true] }),
    type: z
      .string()
      .meta({ description: "A string with value 'local'", examples: ['a string value'] }),
  })
  .meta({ description: 'A JWT verifier used only for the current service descriptor' })

export type LocalJwtVerifier = z.infer<typeof LocalJwtVerifierSchema>

export const RefJwtVerifierSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Is it enabled', examples: [true] }),
    id: z
      .string()
      .meta({ description: 'The id of the GlobalJWTVerifier', examples: ['a string value'] }),
    type: z
      .string()
      .meta({ description: "A string with value 'ref'", examples: ['a string value'] }),
  })
  .meta({ description: 'Reference to a global JWT verifier' })

export type RefJwtVerifier = z.infer<typeof RefJwtVerifierSchema>

export const RedirectionSettingsSchema = z
  .object({
    code: z.int32().meta({ description: 'The http redirect code', examples: [123123] }),
    enabled: z
      .boolean()
      .meta({ description: 'Whether or not redirection is enabled', examples: [true] }),
    to: z
      .string()
      .meta({ description: 'The location for redirection', examples: ['a string value'] }),
  })
  .meta({ description: 'The configuration for redirection per service' })

export type RedirectionSettings = z.infer<typeof RedirectionSettingsSchema>

export const StatsdConfigSchema = z
  .object({
    datadog: z.boolean().meta({ description: 'Datadog agent', examples: [true] }),
    host: z
      .string()
      .meta({ description: 'The host of the StatsD agent', examples: ['a string value'] }),
    port: z.int32().meta({ description: 'The port of the StatsD agent', examples: [123123] }),
  })
  .meta({ description: 'The configuration for statsd metrics push' })

export type StatsdConfig = z.infer<typeof StatsdConfigSchema>

export const ImportExportStatsSchema = z
  .object({
    calls: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of calls to Otoroshi globally', examples: [123] }),
    dataIn: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The amount of data sent to Otoroshi globally', examples: [123] }),
    dataOut: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The amount of data sent from Otoroshi globally', examples: [123] }),
  })
  .meta({ description: 'Global stats for the current Otoroshi instances' })

export type ImportExportStats = z.infer<typeof ImportExportStatsSchema>

export const ImportExportSchema = z
  .object({
    admins: z
      .array(
        z
          .object({
            createdAt: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The creation date of the user', examples: [123] }),
            label: z
              .string()
              .meta({ description: 'The label for the user', examples: ['a string value'] }),
            password: z
              .string()
              .meta({
                description: 'The hashed password of the user',
                examples: ['a string value'],
              }),
            registration: z
              .record(z.string(), z.string())
              .meta({ description: 'The U2F registration slug', examples: [{ key: 'value' }] }),
            username: z
              .string()
              .meta({ description: 'The email address of the user', examples: ['a string value'] }),
          })
          .meta({ description: 'Administrator using FIDO U2F device to access Otoroshi' }),
      )
      .meta({ description: 'Current U2F admin at the time of export' }),
    apiKeys: z
      .array(
        z
          .object({
            authorizedEntities: z
              .array(z.string().meta({ examples: ['a string value'] }))
              .meta({
                description:
                  'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
                examples: [['a string value']],
              }),
            clientId: z
              .string()
              .meta({
                description:
                  'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
                examples: ['a string value'],
              }),
            clientName: z
              .string()
              .meta({
                description: 'The name of the api key, for humans ;-)',
                examples: ['a string value'],
              }),
            clientSecret: z
              .string()
              .meta({
                description:
                  'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
                examples: ['a string value'],
              }),
            dailyQuota: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Authorized number of calls per day', examples: [123] })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({
                description:
                  "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
                examples: [true],
              }),
            metadata: z
              .record(z.string(), z.string())
              .meta({ description: 'Bunch of metadata for the key', examples: [{ key: 'value' }] })
              .exactOptional(),
            monthlyQuota: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Authorized number of calls per month', examples: [123] })
              .exactOptional(),
            throttlingQuota: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description: 'Authorized number of calls per second, measured on 10 seconds',
                examples: [123],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An Otoroshi Api Key. An Api Key is defined for a group of services to allow usage of the same Api Key for multiple services.',
          }),
      )
      .meta({ description: 'Current apik keys at the time of export' }),
    appConfig: z
      .record(z.string(), z.string())
      .meta({
        description: 'Current env variables at the time of export',
        examples: [{ key: 'value' }],
      })
      .exactOptional(),
    config: GlobalConfigSchema.meta({ description: 'Current global config at the time of export' }),
    date: z.iso.datetime({ offset: true }).meta({ examples: ['2017-07-21T17:32:28Z'] }),
    dateRaw: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [123] }),
    errorTemplates: z
      .array(
        z
          .object({
            messages: z
              .record(z.string(), z.string())
              .meta({ description: 'Map for custom messages', examples: [{ key: 'value' }] }),
            serviceId: z
              .string()
              .meta({
                description: 'The Id of the service for which the error template is enabled',
                examples: ['a string value'],
              }),
            template40x: z
              .string()
              .meta({
                description: 'The html template for 40x errors',
                examples: ['a string value'],
              }),
            template50x: z
              .string()
              .meta({
                description: 'The html template for 50x errors',
                examples: ['a string value'],
              }),
            templateBuild: z
              .string()
              .meta({
                description: 'The html template for build page',
                examples: ['a string value'],
              }),
            templateMaintenance: z
              .string()
              .meta({
                description: 'The html template for maintenance page',
                examples: ['a string value'],
              }),
          })
          .meta({ description: 'Error templates for a service descriptor' }),
      )
      .meta({ description: 'Current error templates at the time of export' }),
    label: z.string().meta({ examples: ['a string value'] }),
    serviceDescriptors: z
      .array(
        z
          .object({
            Canary: CanarySchema.exactOptional(),
            additionalHeaders: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Specify headers that will be added to each client request. Useful to add authentication',
                examples: [{ key: 'value' }],
              })
              .exactOptional(),
            api: ExposedApiSchema.exactOptional(),
            authConfigRef: z
              .string()
              .meta({
                description: 'A reference to a global auth module config',
                examples: ['a string value'],
              })
              .exactOptional(),
            buildMode: z
              .boolean()
              .meta({
                description: 'Display a construction page when a user try to use the service',
                examples: [true],
              }),
            chaosConfig: ChaosConfigSchema.exactOptional(),
            clientConfig: ClientConfigSchema.exactOptional(),
            clientValidatorRef: z
              .string()
              .meta({
                description: 'A reference to validation authority',
                examples: ['a string value'],
              })
              .exactOptional(),
            cors: CorsSettingsSchema.exactOptional(),
            domain: z
              .string()
              .meta({
                description: 'The domain on which the service is available.',
                examples: ['a string value'],
              }),
            enabled: z
              .boolean()
              .meta({
                description:
                  'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
                examples: [true],
              }),
            enforceSecureCommunication: z
              .boolean()
              .meta({
                description:
                  'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
                examples: [true],
              }),
            env: z
              .string()
              .meta({
                description:
                  "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
                examples: ['a string value'],
              }),
            forceHttps: z
              .boolean()
              .meta({
                description: 'Will force redirection to https:// if not present',
                examples: [true],
              }),
            groups: z
              .array(z.string().meta({ examples: ['a string value'] }))
              .meta({
                description:
                  'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
                examples: [['a string value']],
              }),
            gzip: GzipSchema.exactOptional(),
            headersVerification: z
              .record(z.string(), z.string())
              .meta({
                description: 'Specify headers that will be verified after routing.',
                examples: [{ key: 'value' }],
              })
              .exactOptional(),
            healthCheck: HealthCheckSchema.exactOptional(),
            id: z
              .uuid()
              .meta({
                description: 'A unique random string to identify your service',
                examples: ['110e8400-e29b-11d4-a716-446655440000'],
              }),
            ipFiltering: IpFilteringSchema.exactOptional(),
            jwtVerifier: z.xor([LocalJwtVerifierSchema, RefJwtVerifierSchema]).exactOptional(),
            localHost: z
              .string()
              .meta({
                description: 'The host used localy, mainly localhost:xxxx',
                examples: ['a string value'],
              })
              .exactOptional(),
            localScheme: z
              .string()
              .meta({
                description: 'The scheme used localy, mainly http',
                examples: ['a string value'],
              })
              .exactOptional(),
            maintenanceMode: z
              .boolean()
              .meta({
                description: 'Display a maintainance page when a user try to use the service',
                examples: [true],
              }),
            matchingHeaders: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
                examples: [{ key: 'value' }],
              })
              .exactOptional(),
            matchingRoot: z
              .string()
              .meta({
                description: 'The root path on which the service is available',
                examples: ['a string value'],
              })
              .exactOptional(),
            metadata: z
              .record(z.string(), z.string())
              .meta({
                description: 'Just a bunch of random properties',
                examples: [{ key: 'value' }],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'The name of your service. Only for debug and human readability purposes',
                examples: ['a string value'],
              }),
            overrideHost: z
              .boolean()
              .meta({
                description: 'Host header will be overriden with Host of the target',
                examples: [true],
              })
              .exactOptional(),
            privateApp: z
              .boolean()
              .meta({
                description:
                  'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
                examples: [true],
              }),
            privatePatterns: z
              .array(z.string().meta({ examples: ['a string value'] }))
              .meta({
                description:
                  'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
              })
              .exactOptional(),
            publicPatterns: z
              .array(z.string().meta({ examples: ['a string value'] }))
              .meta({
                description:
                  "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
              })
              .exactOptional(),
            redirectToLocal: z
              .boolean()
              .meta({
                description:
                  'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
                examples: [true],
              })
              .exactOptional(),
            redirection: RedirectionSettingsSchema.exactOptional(),
            root: z
              .string()
              .meta({
                description:
                  "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
                examples: ['a string value'],
              }),
            secComExcludedPatterns: z
              .array(z.string().meta({ examples: ['a string value'] }))
              .meta({ description: 'URI patterns excluded from secured communications' })
              .exactOptional(),
            secComSettings: z
              .xor([
                HSAlgoSettingsSchema,
                RSAlgoSettingsSchema,
                ESAlgoSettingsSchema,
                JWKSAlgoSettingsSchema,
              ])
              .exactOptional(),
            sendOtoroshiHeadersBack: z
              .boolean()
              .meta({
                description:
                  'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
                examples: [true],
              })
              .exactOptional(),
            statsdConfig: StatsdConfigSchema.exactOptional(),
            subdomain: z
              .string()
              .meta({
                description: 'The subdomain on which the service is available',
                examples: ['a string value'],
              }),
            targets: z
              .array(TargetSchema)
              .meta({
                description:
                  'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
              }),
            transformerRef: z
              .string()
              .meta({
                description: 'A reference to a request transformer',
                examples: ['a string value'],
              })
              .exactOptional(),
            userFacing: z
              .boolean()
              .meta({
                description:
                  'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
                examples: [true],
              })
              .exactOptional(),
            xForwardedHeaders: z
              .boolean()
              .meta({ description: 'Send X-Forwarded-* headers', examples: [true] })
              .exactOptional(),
          })
          .meta({
            description:
              'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
          }),
      )
      .meta({ description: 'Current service descriptors at the time of export' }),
    serviceGroups: z
      .array(
        z
          .object({
            description: z
              .string()
              .meta({ description: 'The descriptoin of the group', examples: ['a string value'] })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description:
                  'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
                examples: ['a string value'],
              }),
            name: z
              .string()
              .meta({ description: 'The name of the group', examples: ['a string value'] }),
          })
          .meta({
            description:
              'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
          }),
      )
      .meta({ description: 'Current service groups at the time of export' }),
    simpleAdmins: z
      .array(
        z
          .object({
            createdAt: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The creation date of the user', examples: [123] }),
            label: z
              .string()
              .meta({ description: 'The label for the user', examples: ['a string value'] }),
            password: z
              .string()
              .meta({
                description: 'The hashed password of the user',
                examples: ['a string value'],
              }),
            username: z
              .string()
              .meta({ description: 'The email address of the user', examples: ['a string value'] }),
          })
          .meta({
            description: 'Administrator using just login/password tuple to access Otoroshi',
          }),
      )
      .meta({ description: 'Current simple admins at the time of export' }),
    stats: ImportExportStatsSchema.meta({
      description: 'Current global stats at the time of export',
    }),
  })
  .meta({
    description:
      'The structure that can be imported to or exported from Otoroshi. It represent the memory state of Otoroshi',
  })

export type ImportExport = z.infer<typeof ImportExportSchema>

export const InMemoryUserSchema = z
  .object({
    email: z.string().meta({ description: 'Email of the user', examples: ['a string value'] }),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Metadata of the user', examples: [{ key: 'value' }] }),
    name: z.string().meta({ description: 'Name of the user', examples: ['a string value'] }),
    password: z
      .string()
      .meta({ description: 'Password of the user (BCrypt hash)', examples: ['a string value'] }),
  })
  .meta({ description: 'A user' })

export type InMemoryUser = z.infer<typeof InMemoryUserSchema>

export const InMemoryAuthModuleConfigSchema = z
  .object({
    desc: z
      .string()
      .meta({ description: 'Description of the config', examples: ['a string value'] }),
    id: z.string().meta({ description: 'Unique id of the config', examples: ['a string value'] }),
    name: z.string().meta({ description: 'Name of the config', examples: ['a string value'] }),
    sessionMaxAge: z
      .string()
      .meta({ description: 'Max age of the session', examples: ['a string value'] }),
    type: z
      .string()
      .meta({ description: 'Type of settings. value is basic', examples: ['a string value'] }),
    users: z.array(InMemoryUserSchema).meta({ description: 'List of users' }),
  })
  .meta({ description: 'Settings to authenticate users using the in memory user store' })

export type InMemoryAuthModuleConfig = z.infer<typeof InMemoryAuthModuleConfigSchema>

export const LdapAuthModuleConfigSchema = z
  .looseObject({
    adminPassword: z
      .string()
      .meta({ description: 'The admin password', examples: ['a string value'] }),
    adminUsername: z
      .string()
      .meta({ description: 'The admin username', examples: ['a string value'] }),
    desc: z
      .string()
      .meta({ description: 'Description of the config', examples: ['a string value'] }),
    emailField: z
      .string()
      .meta({
        description: 'Field name to get email from user profile',
        examples: ['a string value'],
      }),
    groupFilter: z
      .string()
      .meta({ description: 'Filter for groups', examples: ['a string value'] }),
    id: z.string().meta({ description: 'Unique id of the config', examples: ['a string value'] }),
    name: z.string().meta({ description: 'Name of the config', examples: ['a string value'] }),
    nameField: z
      .string()
      .meta({
        description: 'Field name to get name from user profile',
        examples: ['a string value'],
      }),
    otoroshiDataField: z
      .string()
      .meta({
        description:
          'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
        examples: ['a string value'],
      })
      .exactOptional(),
    searchBase: z.string().meta({ description: 'LDAP search base', examples: ['a string value'] }),
    searchFilter: z
      .string()
      .meta({ description: 'Filter for users', examples: ['a string value'] }),
    serverUrl: z
      .string()
      .meta({ description: 'URL of the ldap server', examples: ['a string value'] }),
    sessionMaxAge: z.int32().meta({ description: 'Max age of the session', examples: [123123] }),
    type: z
      .string()
      .meta({ description: 'Type of settings. value is ldap', examples: ['a string value'] }),
    userBase: z.string().meta({ description: 'LDAP user base DN', examples: ['a string value'] }),
  })
  .refine((val) => ['metadataField'].every((key) => key in val))
  .meta({ description: 'Settings to authenticate users using a generic OAuth2 provider' })

export type LdapAuthModuleConfig = z.infer<typeof LdapAuthModuleConfigSchema>

export const LdapUserSchema = z
  .object({
    email: z.string().meta({ description: 'Email of the user', examples: ['a string value'] }),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Metadata of the user', examples: [{ key: 'value' }] }),
    name: z.string().meta({ description: 'Name of the user', examples: ['a string value'] }),
  })
  .meta({ description: 'A user' })

export type LdapUser = z.infer<typeof LdapUserSchema>

export const OtoroshiHealthSchema = z
  .looseObject({
    datastore: z.enum(['healthy', 'unhealthy', 'unreachable']),
    otoroshi: z.enum(['healthy', 'unhealthy', 'down']),
  })
  .refine((val) => ['label'].every((key) => key in val))
  .meta({ description: 'The structure that represent current Otoroshi health' })

export type OtoroshiHealth = z.infer<typeof OtoroshiHealthSchema>

export const OutageSchema = z
  .object({
    descriptorId: z
      .string()
      .meta({ description: 'The service impacted by outage', examples: ['a string value'] }),
    descriptorName: z
      .string()
      .meta({
        description: 'The name of service impacted by outage',
        examples: ['a string value'],
      }),
    duration: z.int32().meta({ description: 'The duration of the outage', examples: [123123] }),
    until: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .meta({ description: 'The end of the outage', examples: ['17:32:28.000'] }),
  })
  .meta({ description: 'An outage by the Snow Monkey on a service' })

export type Outage = z.infer<typeof OutageSchema>

export const OutageStrategySchema = z.enum(['OneServicePerGroup', 'AllServicesPerGroup'])

export type OutageStrategy = z.infer<typeof OutageStrategySchema>

export const PatchSchema = z
  .array(
    z.object({
      op: z.enum(['add', 'replace', 'remove', 'copy', 'test']),
      path: z.string().meta({ examples: ['a string value'] }),
      value: z.any().exactOptional(),
    }),
  )
  .meta({
    description:
      'A set of changes described in JSON Patch format: http://jsonpatch.com/ (RFC 6902)',
  })

export type Patch = z.infer<typeof PatchSchema>

export const QuotasSchema = z
  .object({
    authorizedCallsPerDay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of authorized calls per day', examples: [123] }),
    authorizedCallsPerMonth: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of authorized calls per month', examples: [123] }),
    authorizedCallsPerSec: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of authorized calls per second', examples: [123] }),
    currentCallsPerDay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current number of calls per day', examples: [123] }),
    currentCallsPerMonth: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current number of calls per month', examples: [123] }),
    currentCallsPerSec: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current number of calls per second', examples: [123] }),
    remainingCallsPerDay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The remaining number of calls per day', examples: [123] }),
    remainingCallsPerMonth: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of authorized calls per month', examples: [123] }),
    remainingCallsPerSec: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The remaining number of calls per second', examples: [123] }),
  })
  .meta({ description: 'Quotas state for an api key on a service group' })

export type Quotas = z.infer<typeof QuotasSchema>

export const ScriptSchema = z
  .object({
    code: z
      .record(z.string(), z.string())
      .meta({ description: 'The code of the script', examples: [{ key: 'value' }] }),
    desc: z
      .record(z.string(), z.string())
      .meta({ description: 'The description of the script', examples: [{ key: 'value' }] }),
    id: z.string().meta({ description: 'The id of the script', examples: ['a string value'] }),
    name: z.string().meta({ description: 'The name of the script', examples: ['a string value'] }),
  })
  .meta({ description: 'A script to transformer otoroshi requests ' })

export type Script = z.infer<typeof ScriptSchema>

export const ScriptCompilationErrorSchema = z
  .object({
    column: z
      .string()
      .meta({ description: 'The column of the error', examples: ['a string value'] }),
    file: z
      .record(z.string(), z.string())
      .meta({ description: 'The file where the error is located', examples: [{ key: 'value' }] }),
    line: z.string().meta({ description: 'The line of the error', examples: ['a string value'] }),
    message: z
      .record(z.string(), z.string())
      .meta({ description: 'The message to display for the error', examples: [{ key: 'value' }] }),
    rawMessage: z
      .record(z.string(), z.string())
      .meta({ description: 'The raw message from the compiler', examples: [{ key: 'value' }] }),
  })
  .meta({ description: 'The error of the compilation of a Script' })

export type ScriptCompilationError = z.infer<typeof ScriptCompilationErrorSchema>

export const ScriptCompilationResultSchema = z
  .object({
    done: z.boolean().meta({ description: 'Is the task done or not', examples: [true] }),
    error: ScriptCompilationErrorSchema.exactOptional(),
  })
  .meta({ description: 'The result of the compilation of a Script' })

export type ScriptCompilationResult = z.infer<typeof ScriptCompilationResultSchema>

export const ServiceSchema = z
  .object({
    Canary: CanarySchema.exactOptional(),
    additionalHeaders: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Specify headers that will be added to each client request. Useful to add authentication',
        examples: [{ key: 'value' }],
      })
      .exactOptional(),
    api: ExposedApiSchema.exactOptional(),
    authConfigRef: z
      .string()
      .meta({
        description: 'A reference to a global auth module config',
        examples: ['a string value'],
      })
      .exactOptional(),
    buildMode: z
      .boolean()
      .meta({
        description: 'Display a construction page when a user try to use the service',
        examples: [true],
      }),
    chaosConfig: ChaosConfigSchema.exactOptional(),
    clientConfig: ClientConfigSchema.exactOptional(),
    clientValidatorRef: z
      .string()
      .meta({ description: 'A reference to validation authority', examples: ['a string value'] })
      .exactOptional(),
    cors: CorsSettingsSchema.exactOptional(),
    domain: z
      .string()
      .meta({
        description: 'The domain on which the service is available.',
        examples: ['a string value'],
      }),
    enabled: z
      .boolean()
      .meta({
        description:
          'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
        examples: [true],
      }),
    enforceSecureCommunication: z
      .boolean()
      .meta({
        description:
          'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
        examples: [true],
      }),
    env: z
      .string()
      .meta({
        description:
          "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
        examples: ['a string value'],
      }),
    forceHttps: z
      .boolean()
      .meta({ description: 'Will force redirection to https:// if not present', examples: [true] }),
    groups: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({
        description:
          'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
        examples: [['a string value']],
      }),
    gzip: GzipSchema.exactOptional(),
    headersVerification: z
      .record(z.string(), z.string())
      .meta({
        description: 'Specify headers that will be verified after routing.',
        examples: [{ key: 'value' }],
      })
      .exactOptional(),
    healthCheck: HealthCheckSchema.exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'A unique random string to identify your service',
        examples: ['110e8400-e29b-11d4-a716-446655440000'],
      }),
    ipFiltering: IpFilteringSchema.exactOptional(),
    jwtVerifier: z.xor([LocalJwtVerifierSchema, RefJwtVerifierSchema]).exactOptional(),
    localHost: z
      .string()
      .meta({
        description: 'The host used localy, mainly localhost:xxxx',
        examples: ['a string value'],
      })
      .exactOptional(),
    localScheme: z
      .string()
      .meta({ description: 'The scheme used localy, mainly http', examples: ['a string value'] })
      .exactOptional(),
    maintenanceMode: z
      .boolean()
      .meta({
        description: 'Display a maintainance page when a user try to use the service',
        examples: [true],
      }),
    matchingHeaders: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
        examples: [{ key: 'value' }],
      })
      .exactOptional(),
    matchingRoot: z
      .string()
      .meta({
        description: 'The root path on which the service is available',
        examples: ['a string value'],
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Just a bunch of random properties', examples: [{ key: 'value' }] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of your service. Only for debug and human readability purposes',
        examples: ['a string value'],
      }),
    overrideHost: z
      .boolean()
      .meta({
        description: 'Host header will be overriden with Host of the target',
        examples: [true],
      })
      .exactOptional(),
    privateApp: z
      .boolean()
      .meta({
        description:
          'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
        examples: [true],
      }),
    privatePatterns: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({
        description:
          'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
      })
      .exactOptional(),
    publicPatterns: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({
        description:
          "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
      })
      .exactOptional(),
    redirectToLocal: z
      .boolean()
      .meta({
        description:
          'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
        examples: [true],
      })
      .exactOptional(),
    redirection: RedirectionSettingsSchema.exactOptional(),
    root: z
      .string()
      .meta({
        description:
          "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
        examples: ['a string value'],
      }),
    secComExcludedPatterns: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'URI patterns excluded from secured communications' })
      .exactOptional(),
    secComSettings: z
      .xor([
        HSAlgoSettingsSchema,
        RSAlgoSettingsSchema,
        ESAlgoSettingsSchema,
        JWKSAlgoSettingsSchema,
      ])
      .exactOptional(),
    sendOtoroshiHeadersBack: z
      .boolean()
      .meta({
        description:
          'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
        examples: [true],
      })
      .exactOptional(),
    statsdConfig: StatsdConfigSchema.exactOptional(),
    subdomain: z
      .string()
      .meta({
        description: 'The subdomain on which the service is available',
        examples: ['a string value'],
      }),
    targets: z
      .array(TargetSchema)
      .meta({
        description:
          'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
      }),
    transformerRef: z
      .string()
      .meta({ description: 'A reference to a request transformer', examples: ['a string value'] })
      .exactOptional(),
    userFacing: z
      .boolean()
      .meta({
        description:
          'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
        examples: [true],
      })
      .exactOptional(),
    xForwardedHeaders: z
      .boolean()
      .meta({ description: 'Send X-Forwarded-* headers', examples: [true] })
      .exactOptional(),
  })
  .meta({
    description:
      'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
  })

export type Service = z.infer<typeof ServiceSchema>

export const SimpleAdminSchema = z
  .object({
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The creation date of the user', examples: [123] }),
    label: z.string().meta({ description: 'The label for the user', examples: ['a string value'] }),
    password: z
      .string()
      .meta({ description: 'The hashed password of the user', examples: ['a string value'] }),
    username: z
      .string()
      .meta({ description: 'The email address of the user', examples: ['a string value'] }),
  })
  .meta({ description: 'Administrator using just login/password tuple to access Otoroshi' })

export type SimpleAdmin = z.infer<typeof SimpleAdminSchema>

export const SnowMonkeyConfigSchema = z
  .object({
    chaosConfig: ChaosConfigSchema,
    dryRun: z
      .boolean()
      .meta({
        description: 'Whether or not outages will actualy impact requests',
        examples: [true],
      }),
    enabled: z
      .boolean()
      .meta({ description: 'Whether or not this config is enabled', examples: [true] }),
    includeUserFacingDescriptors: z
      .boolean()
      .meta({
        description: 'Whether or not user facing apps. will be impacted by Snow Monkey',
        examples: [true],
      }),
    outageDurationFrom: z
      .int32()
      .meta({ description: 'Start of outage duration range', examples: [123123] }),
    outageDurationTo: z
      .int32()
      .meta({ description: 'End of outage duration range', examples: [123123] }),
    outageStrategy: OutageStrategySchema.meta({ description: '' }),
    startTime: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .meta({ description: 'Start time of Snow Monkey each day', examples: ['17:32:28.000'] }),
    stopTime: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .meta({ description: 'Stop time of Snow Monkey each day', examples: ['17:32:28.000'] }),
    targetGroups: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({
        description: 'Groups impacted by Snow Monkey. If empty, all groups will be impacted',
      }),
    timesPerDay: z
      .int32()
      .meta({
        description: 'Number of time per day each service will be outage',
        examples: [123123],
      }),
  })
  .meta({
    description:
      "Configuration for the faults that can be injected in requests. The name Snow Monkey is an hommage to Netflix's Chaos Monkey 😉",
  })

export type SnowMonkeyConfig = z.infer<typeof SnowMonkeyConfigSchema>

export const StatsSchema = z
  .object({
    calls: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of calls on the specified service or globally',
        examples: [123],
      }),
    concurrentHandledRequests: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of concurrent request currently', examples: [123] }),
    dataIn: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The amount of data sent to the specified service or Otoroshi globally',
        examples: [123],
      }),
    dataInRate: z
      .number()
      .meta({
        description: 'The rate of data sent to the specified service or Otoroshi globally',
        examples: [42.2],
      }),
    dataOut: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The amount of data sent from the specified service or Otoroshi globally',
        examples: [123],
      }),
    dataOutRate: z
      .number()
      .meta({
        description: 'The rate of data sent from the specified service or Otoroshi globally',
        examples: [42.2],
      }),
    duration: z.number().meta({ description: 'The average duration for a call', examples: [42.2] }),
    overhead: z
      .number()
      .meta({
        description: 'The average overhead time induced by Otoroshi for each call',
        examples: [42.2],
      }),
    rate: z
      .number()
      .meta({
        description: 'The rate of data sent from and to the specified service or Otoroshi globally',
        examples: [42.2],
      }),
  })
  .meta({ description: 'Live stats for a service or globally' })

export type Stats = z.infer<typeof StatsSchema>

export const U2FAdminSchema = z
  .object({
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The creation date of the user', examples: [123] }),
    label: z.string().meta({ description: 'The label for the user', examples: ['a string value'] }),
    password: z
      .string()
      .meta({ description: 'The hashed password of the user', examples: ['a string value'] }),
    registration: z
      .record(z.string(), z.string())
      .meta({ description: 'The U2F registration slug', examples: [{ key: 'value' }] }),
    username: z
      .string()
      .meta({ description: 'The email address of the user', examples: ['a string value'] }),
  })
  .meta({ description: 'Administrator using FIDO U2F device to access Otoroshi' })

export type U2FAdmin = z.infer<typeof U2FAdminSchema>

export const ValidationAuthoritySchema = z
  .object({
    alwaysValid: z
      .boolean()
      .meta({ description: 'Bypass http calls, every certificates are valids', examples: [true] }),
    badTtl: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The TTL for invalid access response caching', examples: [123] }),
    description: z
      .string()
      .meta({ description: 'The description of the settings', examples: ['a string value'] }),
    goodTtl: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The TTL for valid access response caching', examples: [123] }),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'HTTP call headers', examples: [{ key: 'value' }] }),
    host: z.string().meta({ description: 'The host of the server', examples: ['a string value'] }),
    id: z.string().meta({ description: 'The id of the settings', examples: ['a string value'] }),
    method: z.string().meta({ description: 'The HTTP method', examples: ['a string value'] }),
    name: z
      .string()
      .meta({ description: 'The name of the settings', examples: ['a string value'] }),
    noCache: z.boolean().meta({ description: 'Avoid caching responses', examples: [true] }),
    path: z.string().meta({ description: 'The URL path', examples: ['a string value'] }),
    timeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The call timeout', examples: [123] }),
    url: z.string().meta({ description: 'The URL of the server', examples: ['a string value'] }),
  })
  .meta({ description: 'Settings to access a validation authority server' })

export type ValidationAuthority = z.infer<typeof ValidationAuthoritySchema>

export const WhebhookConfigSchema = z
  .looseObject({
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional headers', examples: [{ key: 'value' }] })
      .exactOptional(),
    url: z
      .array(z.string().meta({ examples: ['a string value'] }))
      .meta({ description: 'URLs of the webhook' })
      .exactOptional(),
  })
  .refine((val) => ['servers'].every((key) => key in val))
  .meta({ description: 'The configuration for webhook' })

export type WhebhookConfig = z.infer<typeof WhebhookConfigSchema>

export const OtoroshiAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiApikeysHandler = defineHandler({ response: z.array(ApiKeySchema) })

export const getApiAuthsHandler = defineHandler({
  response: z.array(
    z.xor([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  ),
})

export const postApiAuthsHandler = defineHandler({
  json: z.xor([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
  response: z.xor([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
})

export const getApiAuthsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.xor([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
})

export const putApiAuthsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.xor([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
  response: z.xor([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
})

export const deleteApiAuthsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeletedSchema,
})

export const patchApiAuthsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: PatchSchema,
  response: z.xor([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
})

export const getApiCertificatesHandler = defineHandler({ response: z.array(CertificateSchema) })

export const postApiCertificatesHandler = defineHandler({
  json: CertificateSchema,
  response: CertificateSchema,
})

export const getApiCertificatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CertificateSchema,
})

export const putApiCertificatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CertificateSchema,
  response: CertificateSchema,
})

export const deleteApiCertificatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeletedSchema,
})

export const patchApiCertificatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: PatchSchema,
  response: CertificateSchema,
})

export const getApiClientValidatorsHandler = defineHandler({
  response: z.array(ValidationAuthoritySchema),
})

export const postApiClientValidatorsHandler = defineHandler({
  json: ValidationAuthoritySchema,
  response: ValidationAuthoritySchema,
})

export const getApiClientValidatorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ValidationAuthoritySchema,
})

export const putApiClientValidatorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ValidationAuthoritySchema,
  response: ValidationAuthoritySchema,
})

export const deleteApiClientValidatorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeletedSchema,
})

export const patchApiClientValidatorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: PatchSchema,
  response: ValidationAuthoritySchema,
})

export const getApiDataExporterConfigsHandler = defineHandler({
  response: z.array(DataExporterConfigSchema),
})

export const postApiDataExporterConfigsHandler = defineHandler({
  json: DataExporterConfigSchema,
  response: DataExporterConfigSchema,
})

export const putApiDataExporterConfigsBulkHandler = defineHandler({
  response: z.array(
    z
      .object({
        id: z
          .boolean()
          .meta({ description: 'Data exporter id', examples: [true] })
          .exactOptional(),
        status: z.literal('200').meta({ description: 'Status' }).exactOptional(),
        updated: z
          .boolean()
          .meta({
            description: 'Whether the action was carried out correctly or not',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({ description: 'The bulk response' }),
  ),
})

export const postApiDataExporterConfigsBulkHandler = defineHandler({
  response: z.array(
    z
      .object({
        created: z
          .boolean()
          .meta({
            description: 'Whether the action was carried out correctly or not',
            examples: [true],
          })
          .exactOptional(),
        id: z
          .boolean()
          .meta({ description: 'Data exporter id', examples: [true] })
          .exactOptional(),
        status: z.literal('201').meta({ description: 'Status' }).exactOptional(),
      })
      .meta({ description: 'The bulk response' }),
  ),
})

export const deleteApiDataExporterConfigsBulkHandler = defineHandler({
  response: z.array(
    z
      .object({
        deleted: z
          .boolean()
          .meta({
            description: 'Whether the action was carried out correctly or not',
            examples: [true],
          })
          .exactOptional(),
        id: z
          .boolean()
          .meta({ description: 'Data exporter id', examples: [true] })
          .exactOptional(),
        status: z.literal('200').meta({ description: 'Status' }).exactOptional(),
      })
      .meta({ description: 'The bulk response' }),
  ),
})

export const patchApiDataExporterConfigsBulkHandler = defineHandler({
  response: z.array(
    z
      .object({
        id: z
          .boolean()
          .meta({ description: 'Data exporter id', examples: [true] })
          .exactOptional(),
        status: z.literal('200').meta({ description: 'Status' }).exactOptional(),
        updated: z
          .boolean()
          .meta({
            description: 'Whether the action was carried out correctly or not',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({ description: 'The bulk response' }),
  ),
})

export const getApiDataExporterConfigsTemplateHandler = defineHandler({
  query: z.object({ type: z.string().exactOptional() }),
  response: DataExporterConfigSchema,
})

export const getApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: z.object({ dataExporterConfigId: z.string() }),
  response: DataExporterConfigSchema,
})

export const putApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: z.object({ dataExporterConfigId: z.string() }),
  json: DataExporterConfigSchema,
  response: DataExporterConfigSchema,
})

export const deleteApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: z.object({ dataExporterConfigId: z.string() }),
  response: DeletedSchema,
})

export const patchApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: z.object({ dataExporterConfigId: z.string() }),
  json: PatchSchema,
  response: DataExporterConfigSchema,
})

export const getApiGlobalconfigHandler = defineHandler({ response: GlobalConfigSchema })

export const putApiGlobalconfigHandler = defineHandler({
  json: GlobalConfigSchema,
  response: GlobalConfigSchema,
})

export const patchApiGlobalconfigHandler = defineHandler({
  json: PatchSchema,
  response: GlobalConfigSchema,
})

export const getApiGroupsHandler = defineHandler({ response: z.array(GroupSchema) })

export const postApiGroupsHandler = defineHandler({ json: GroupSchema, response: GroupSchema })

export const getApiGroupsGroupIdApikeysHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  response: z.array(ApiKeySchema),
})

export const postApiGroupsGroupIdApikeysHandler = defineHandler({
  param: z.object({ groupId: z.string() }),
  json: ApiKeySchema,
  response: ApiKeySchema,
})

export const getApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: z.object({ groupId: z.string(), clientId: z.string() }),
  response: ApiKeySchema,
})

export const putApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: z.object({ groupId: z.string(), clientId: z.string() }),
  json: ApiKeySchema,
  response: ApiKeySchema,
})

export const deleteApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: z.object({ groupId: z.string(), clientId: z.string() }),
  response: DeletedSchema,
})

export const patchApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: z.object({ groupId: z.string(), clientId: z.string() }),
  json: PatchSchema,
  response: ApiKeySchema,
})

export const getApiGroupsGroupIdApikeysClientIdQuotasHandler = defineHandler({
  param: z.object({ groupId: z.string(), clientId: z.string() }),
  response: QuotasSchema,
})

export const deleteApiGroupsGroupIdApikeysClientIdQuotasHandler = defineHandler({
  param: z.object({ groupId: z.string(), clientId: z.string() }),
  response: QuotasSchema,
})

export const getApiGroupsServiceGroupIdHandler = defineHandler({
  param: z.object({ serviceGroupId: z.string() }),
  response: GroupSchema,
})

export const putApiGroupsServiceGroupIdHandler = defineHandler({
  param: z.object({ serviceGroupId: z.string() }),
  json: GroupSchema,
  response: GroupSchema,
})

export const deleteApiGroupsServiceGroupIdHandler = defineHandler({
  param: z.object({ serviceGroupId: z.string() }),
  response: DeletedSchema,
})

export const patchApiGroupsServiceGroupIdHandler = defineHandler({
  param: z.object({ serviceGroupId: z.string() }),
  json: PatchSchema,
  response: GroupSchema,
})

export const getApiGroupsServiceGroupIdServicesHandler = defineHandler({
  param: z.object({ serviceGroupId: z.string() }),
  response: z.array(ApiKeySchema),
})

export const postApiImportHandler = defineHandler({
  json: ImportExportSchema,
  response: DoneSchema,
})

export const getApiLiveHandler = defineHandler({ response: StatsSchema })

export const getApiLiveIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatsSchema,
})

export const getApiOtoroshiJsonHandler = defineHandler({ response: ImportExportSchema })

export const postApiOtoroshiJsonHandler = defineHandler({
  json: ImportExportSchema,
  response: DoneSchema,
})

export const getApiScriptsHandler = defineHandler({ response: z.array(ScriptSchema) })

export const postApiScriptsHandler = defineHandler({ json: ScriptSchema, response: ScriptSchema })

export const postApiScriptsCompileHandler = defineHandler({
  json: ScriptSchema,
  response: ScriptCompilationResultSchema,
})

export const getApiScriptsScriptIdHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
  response: ScriptSchema,
})

export const putApiScriptsScriptIdHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
  json: ScriptSchema,
  response: ScriptSchema,
})

export const deleteApiScriptsScriptIdHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
  response: DeletedSchema,
})

export const patchApiScriptsScriptIdHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
  json: PatchSchema,
  response: ScriptSchema,
})

export const getApiServicesHandler = defineHandler({ response: z.array(ServiceSchema) })

export const postApiServicesHandler = defineHandler({
  json: ServiceSchema,
  response: ServiceSchema,
})

export const getApiServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: ServiceSchema,
})

export const putApiServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: ServiceSchema,
  response: ServiceSchema,
})

export const deleteApiServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: DeletedSchema,
})

export const patchApiServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: PatchSchema,
  response: ServiceSchema,
})

export const getApiServicesServiceIdApikeysHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: z.array(ApiKeySchema),
})

export const postApiServicesServiceIdApikeysHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: ApiKeySchema,
  response: ApiKeySchema,
})

export const getApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: z.object({ serviceId: z.string(), clientId: z.string() }),
  response: ApiKeySchema,
})

export const putApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: z.object({ serviceId: z.string(), clientId: z.string() }),
  json: ApiKeySchema,
  response: ApiKeySchema,
})

export const deleteApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: z.object({ serviceId: z.string(), clientId: z.string() }),
  response: DeletedSchema,
})

export const patchApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: z.object({ serviceId: z.string(), clientId: z.string() }),
  json: PatchSchema,
  response: ApiKeySchema,
})

export const getApiServicesServiceIdApikeysClientIdGroupHandler = defineHandler({
  param: z.object({ serviceId: z.string(), clientId: z.string() }),
  response: GroupSchema,
})

export const getApiServicesServiceIdApikeysClientIdQuotasHandler = defineHandler({
  param: z.object({ serviceId: z.string(), clientId: z.string() }),
  response: QuotasSchema,
})

export const deleteApiServicesServiceIdApikeysClientIdQuotasHandler = defineHandler({
  param: z.object({ serviceId: z.string(), clientId: z.string() }),
  response: QuotasSchema,
})

export const getApiServicesServiceIdTargetsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: z.array(TargetSchema),
})

export const postApiServicesServiceIdTargetsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: TargetSchema,
  response: z.array(TargetSchema),
})

export const deleteApiServicesServiceIdTargetsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: z.array(TargetSchema),
})

export const patchApiServicesServiceIdTargetsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: PatchSchema,
  response: z.array(TargetSchema),
})

export const getApiServicesServiceIdTemplateHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: ErrorTemplateSchema,
})

export const putApiServicesServiceIdTemplateHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: ErrorTemplateSchema,
  response: ErrorTemplateSchema,
})

export const postApiServicesServiceIdTemplateHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: ErrorTemplateSchema,
  response: ErrorTemplateSchema,
})

export const deleteApiServicesServiceIdTemplateHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: DeletedSchema,
})

export const postApiSnowmonkeyStartHandler = defineHandler({ response: DoneSchema })

export const postApiSnowmonkeyStopHandler = defineHandler({ response: DoneSchema })

export const getApiSnowmonkeyConfigHandler = defineHandler({ response: SnowMonkeyConfigSchema })

export const putApiSnowmonkeyConfigHandler = defineHandler({
  json: GroupSchema,
  response: SnowMonkeyConfigSchema,
})

export const patchApiSnowmonkeyConfigHandler = defineHandler({
  json: GroupSchema,
  response: SnowMonkeyConfigSchema,
})

export const getApiSnowmonkeyOutagesHandler = defineHandler({ response: z.array(OutageSchema) })

export const deleteApiSnowmonkeyOutagesHandler = defineHandler({ response: DoneSchema })

export const getApiVerifiersHandler = defineHandler({ response: z.array(GlobalJwtVerifierSchema) })

export const postApiVerifiersHandler = defineHandler({
  json: GlobalJwtVerifierSchema,
  response: GlobalJwtVerifierSchema,
})

export const getApiVerifiersVerifierIdHandler = defineHandler({
  param: z.object({ verifierId: z.string() }),
  response: GlobalJwtVerifierSchema,
})

export const putApiVerifiersVerifierIdHandler = defineHandler({
  param: z.object({ verifierId: z.string() }),
  json: GlobalJwtVerifierSchema,
  response: GlobalJwtVerifierSchema,
})

export const deleteApiVerifiersVerifierIdHandler = defineHandler({
  param: z.object({ verifierId: z.string() }),
  response: DeletedSchema,
})

export const patchApiVerifiersVerifierIdHandler = defineHandler({
  param: z.object({ verifierId: z.string() }),
  json: PatchSchema,
  response: GlobalJwtVerifierSchema,
})

export const getHealthHandler = defineHandler({ response: OtoroshiHealthSchema })

export const getLinesHandler = defineHandler({ response: EnvironmentSchema })

export const getLinesLineServicesHandler = defineHandler({
  param: z.object({ line: z.string() }),
  response: z.array(ServiceSchema),
})

export const getNewApikeyHandler = defineHandler({ response: ApiKeySchema })

export const getNewGroupHandler = defineHandler({ response: GroupSchema })

export const getNewServiceHandler = defineHandler({ response: ServiceSchema })
