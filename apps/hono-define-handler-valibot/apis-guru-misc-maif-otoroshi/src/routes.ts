import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiKeySchema = v.pipe(
  v.object({
    authorizedEntities: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description(
        'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
      ),
      v.metadata({ examples: [['a string value']] }),
    ),
    clientId: v.pipe(
      v.string(),
      v.description(
        'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
      ),
      v.metadata({ examples: ['a string value'] }),
    ),
    clientName: v.pipe(
      v.string(),
      v.description('The name of the api key, for humans ;-)'),
      v.metadata({ examples: ['a string value'] }),
    ),
    clientSecret: v.pipe(
      v.string(),
      v.description(
        'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
      ),
      v.metadata({ examples: ['a string value'] }),
    ),
    dailyQuota: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Authorized number of calls per day'),
        v.metadata({ examples: [123] }),
      ),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
      ),
      v.metadata({ examples: [true] }),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Bunch of metadata for the key'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
    ),
    monthlyQuota: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Authorized number of calls per month'),
        v.metadata({ examples: [123] }),
      ),
    ),
    throttlingQuota: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Authorized number of calls per second, measured on 10 seconds'),
        v.metadata({ examples: [123] }),
      ),
    ),
  }),
  v.description(
    'An Otoroshi Api Key. An Api Key is defined for a group of services to allow usage of the same Api Key for multiple services.',
  ),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const Auth0ConfigSchema = v.pipe(
  v.object({
    callbackUrl: v.pipe(
      v.string(),
      v.description('Auth0 callback URL'),
      v.metadata({ examples: ['a string value'] }),
    ),
    clientId: v.pipe(
      v.string(),
      v.description('Auth0 client id'),
      v.metadata({ examples: ['a string value'] }),
    ),
    clientSecret: v.pipe(
      v.string(),
      v.description('Auth0 client secret'),
      v.metadata({ examples: ['a string value'] }),
    ),
    domain: v.pipe(
      v.string(),
      v.description('Auth0 domain'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('Configuration for Auth0 domain'),
)

export type Auth0Config = v.InferOutput<typeof Auth0ConfigSchema>

export const BadResponseSchema = v.pipe(
  v.object({
    body: v.pipe(
      v.string(),
      v.description('The body of the HTTP response'),
      v.metadata({ examples: ['a string value'] }),
    ),
    headers: v.pipe(
      v.record(v.string(), v.string()),
      v.description('The HTTP headers of the response'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The HTTP status for the response'),
      v.metadata({ examples: [123123] }),
    ),
  }),
  v.description('An HTTP response that is not supposed to be returned by a service'),
)

export type BadResponse = v.InferOutput<typeof BadResponseSchema>

export const BadResponsesFaultConfigSchema = v.pipe(
  v.object({
    ratio: v.pipe(
      v.number(),
      v.description(
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
      ),
      v.metadata({ examples: [42.2] }),
    ),
    responses: v.pipe(v.array(BadResponseSchema), v.description('The possibles responses')),
  }),
  v.description('Config for bad requests injection fault'),
)

export type BadResponsesFaultConfig = v.InferOutput<typeof BadResponsesFaultConfigSchema>

export const TargetSchema = v.pipe(
  v.object({
    host: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
      v.description(
        'The host on which the HTTP call will be forwarded. Can be a domain name, or an IP address. Can also have a port',
      ),
      v.metadata({ examples: ['www.google.com'] }),
    ),
    scheme: v.pipe(
      v.string(),
      v.description('The protocol used for communication. Can be http or https'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description(
    'A Target is where an HTTP call will be forwarded in the end from a service domain',
  ),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const CanarySchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Use canary mode for this service'),
      v.metadata({ examples: [true] }),
    ),
    root: v.pipe(
      v.string(),
      v.description(
        "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
      ),
      v.metadata({ examples: ['a string value'] }),
    ),
    targets: v.pipe(
      v.array(TargetSchema),
      v.description(
        'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
      ),
    ),
    traffic: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Ratio of traffic that will be sent to canary targets.'),
      v.metadata({ examples: [123123] }),
    ),
  }),
  v.description('The configuration of the canary mode for a service descriptor'),
)

export type Canary = v.InferOutput<typeof CanarySchema>

export const CertificateSchema = v.pipe(
  v.object({
    autoRenew: v.pipe(
      v.string(),
      v.description('Allow Otoroshi to renew the certificate (if self signed)'),
      v.metadata({ examples: ['a string value'] }),
    ),
    ca: v.pipe(
      v.string(),
      v.description('Certificate is a CA (read only)'),
      v.metadata({ examples: ['a string value'] }),
    ),
    caRef: v.pipe(
      v.string(),
      v.description('Reference for a CA certificate in otoroshi'),
      v.metadata({ examples: ['a string value'] }),
    ),
    chain: v.pipe(
      v.string(),
      v.description('Certificate chain of trust in PEM format'),
      v.metadata({ examples: ['a string value'] }),
    ),
    domain: v.pipe(
      v.string(),
      v.description('Domain of the certificate (read only)'),
      v.metadata({ examples: ['a string value'] }),
    ),
    from: v.pipe(
      v.string(),
      v.description('Start date of validity'),
      v.metadata({ examples: ['a string value'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Id of the certificate'),
      v.metadata({ examples: ['a string value'] }),
    ),
    privateKey: v.pipe(
      v.string(),
      v.description('PKCS8 private key in PEM format'),
      v.metadata({ examples: ['a string value'] }),
    ),
    selfSigned: v.pipe(
      v.string(),
      v.description('Certificate is self signed  read only)'),
      v.metadata({ examples: ['a string value'] }),
    ),
    subject: v.pipe(
      v.string(),
      v.description('Subject of the certificate (read only)'),
      v.metadata({ examples: ['a string value'] }),
    ),
    to: v.pipe(
      v.string(),
      v.description('End date of validity'),
      v.metadata({ examples: ['a string value'] }),
    ),
    valid: v.pipe(
      v.string(),
      v.description('Certificate is valid (read only)'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('A SSL/TLS X509 certificate'),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const LargeRequestFaultConfigSchema = v.pipe(
  v.object({
    additionalRequestSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The size added to the request body in bytes. Added payload will be spaces only.',
      ),
      v.metadata({ examples: [123123] }),
    ),
    ratio: v.pipe(
      v.number(),
      v.description(
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
      ),
      v.metadata({ examples: [42.2] }),
    ),
  }),
  v.description('Config for large request injection fault'),
)

export type LargeRequestFaultConfig = v.InferOutput<typeof LargeRequestFaultConfigSchema>

export const LargeResponseFaultConfigSchema = v.pipe(
  v.pipe(
    v.looseObject({
      additionalRequestSize: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The size added to the response body in bytes. Added payload will be spaces only.',
          ),
          v.metadata({ examples: [123123] }),
        ),
      ),
      ratio: v.pipe(
        v.number(),
        v.description(
          'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
        ),
        v.metadata({ examples: [42.2] }),
      ),
    }),
    v.check((input) => ['additionalResponseSize'].every((key) => key in input)),
  ),
  v.description('Config for large response injection fault'),
)

export type LargeResponseFaultConfig = v.InferOutput<typeof LargeResponseFaultConfigSchema>

export const LatencyInjectionFaultConfigSchema = v.pipe(
  v.object({
    from: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The start range of latency added to the request'),
      v.metadata({ examples: [123123] }),
    ),
    ratio: v.pipe(
      v.number(),
      v.description(
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
      ),
      v.metadata({ examples: [42.2] }),
    ),
    to: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The end range of latency added to the request'),
      v.metadata({ examples: [123123] }),
    ),
  }),
  v.description('Config for large latency injection fault'),
)

export type LatencyInjectionFaultConfig = v.InferOutput<typeof LatencyInjectionFaultConfigSchema>

export const ChaosConfigSchema = v.pipe(
  v.object({
    badResponsesFaultConfig: v.optional(BadResponsesFaultConfigSchema),
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether or not this config is enabled'),
      v.metadata({ examples: [true] }),
    ),
    largeRequestFaultConfig: v.optional(LargeRequestFaultConfigSchema),
    largeResponseFaultConfig: v.optional(LargeResponseFaultConfigSchema),
    latencyInjectionFaultConfig: v.optional(LatencyInjectionFaultConfigSchema),
  }),
  v.description('Configuration for the faults that can be injected in requests'),
)

export type ChaosConfig = v.InferOutput<typeof ChaosConfigSchema>

export const CleverSettingsSchema = v.pipe(
  v.object({
    consumerKey: v.pipe(
      v.string(),
      v.description('CleverCloud consumer key'),
      v.metadata({ examples: ['a string value'] }),
    ),
    consumerSecret: v.pipe(
      v.string(),
      v.description('CleverCloud consumer token'),
      v.metadata({ examples: ['a string value'] }),
    ),
    orgaId: v.pipe(
      v.string(),
      v.description('CleverCloud organization id'),
      v.metadata({ examples: ['a string value'] }),
    ),
    secret: v.pipe(
      v.string(),
      v.description('CleverCloud oauth secret'),
      v.metadata({ examples: ['a string value'] }),
    ),
    token: v.pipe(
      v.string(),
      v.description('CleverCloud oauth token'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('Configuration for CleverCloud client'),
)

export type CleverSettings = v.InferOutput<typeof CleverSettingsSchema>

export const ClientConfigSchema = v.pipe(
  v.object({
    backoffFactor: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specify the factor to multiply the delay for each retry'),
      v.metadata({ examples: [123123] }),
    ),
    callTimeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specify how long each call should last at most in milliseconds'),
      v.metadata({ examples: [123123] }),
    ),
    globalTimeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Specify how long the global call (with retries) should last at most in milliseconds',
      ),
      v.metadata({ examples: [123123] }),
    ),
    maxErrors: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specify how many errors can pass before opening the circuit breaker'),
      v.metadata({ examples: [123123] }),
    ),
    retries: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Specify how many times the client will try to fetch the result of the request after an error before giving up.',
      ),
      v.metadata({ examples: [123123] }),
    ),
    retryInitialDelay: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Specify the delay between two retries. Each retry, the delay is multiplied by the backoff factor',
      ),
      v.metadata({ examples: [123123] }),
    ),
    sampleInterval: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Specify the sliding window time for the circuit breaker in milliseconds, after this time, error count will be reseted',
      ),
      v.metadata({ examples: [123123] }),
    ),
    useCircuitBreaker: v.pipe(
      v.boolean(),
      v.description(
        'Use a circuit breaker to avoid cascading failure when calling chains of services. Highly recommended !',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('The configuration of the circuit breaker for a service descriptor'),
)

export type ClientConfig = v.InferOutput<typeof ClientConfigSchema>

export const ConsoleDataExporterConfigSchema = v.partial(v.object({}))

export type ConsoleDataExporterConfig = v.InferOutput<typeof ConsoleDataExporterConfigSchema>

export const CorsSettingsSchema = v.pipe(
  v.object({
    allowCredentials: v.pipe(
      v.boolean(),
      v.description('Allow to pass credentials'),
      v.metadata({ examples: [true] }),
    ),
    allowHeaders: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('The cors allowed headers'),
    ),
    allowMethods: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('The cors allowed methods'),
    ),
    allowOrigin: v.pipe(
      v.string(),
      v.description('The cors allowed origin'),
      v.metadata({ examples: ['a string value'] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether or not cors is enabled'),
      v.metadata({ examples: [true] }),
    ),
    excludedPatterns: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('The cors excluded patterns'),
    ),
    exposeHeaders: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('The cors exposed header'),
    ),
    maxAge: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Cors max age'),
      v.metadata({ examples: [123123] }),
    ),
  }),
  v.description('The configuration for cors support'),
)

export type CorsSettings = v.InferOutput<typeof CorsSettingsSchema>

export const CustomDataExporterConfigSchema = v.object({
  config: v.pipe(
    v.record(v.string(), v.string()),
    v.description('Custom data exporter config'),
    v.metadata({ examples: [{ key: 'value' }] }),
  ),
  ref: v.pipe(
    v.string(),
    v.description('Script Ref'),
    v.metadata({ examples: ['a string value'] }),
  ),
})

export type CustomDataExporterConfig = v.InferOutput<typeof CustomDataExporterConfigSchema>

export const ElasticConfigSchema = v.pipe(
  v.object({
    clusterUri: v.pipe(
      v.string(),
      v.description('URL of the elastic cluster'),
      v.metadata({ examples: ['a string value'] }),
    ),
    headers: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Additionnal http headers'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    index: v.pipe(
      v.string(),
      v.description('Index for events. Default is otoroshi-events'),
      v.metadata({ examples: ['a string value'] }),
    ),
    password: v.pipe(
      v.string(),
      v.description('Optional password'),
      v.metadata({ examples: ['a string value'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type of events. Default is event'),
      v.metadata({ examples: ['a string value'] }),
    ),
    user: v.pipe(
      v.string(),
      v.description('Optional user'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('The configuration for elastic access'),
)

export type ElasticConfig = v.InferOutput<typeof ElasticConfigSchema>

export const KafkaConfigSchema = v.pipe(
  v.object({
    keyPass: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional keypass'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    keyStore: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional path to keystore'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    servers: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('URLs of the kafka servers'),
    ),
    topic: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional kafka topic (otoroshi-events by default)'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    trustore: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional path to trustore'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
  }),
  v.description('The configuration for kafka access'),
)

export type KafkaConfig = v.InferOutput<typeof KafkaConfigSchema>

export const PulsarDataExporterConfigSchema = v.pipe(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description('Namespace'),
      v.metadata({ examples: ['a string value'] }),
    ),
    tenant: v.pipe(
      v.string(),
      v.description('Tenant'),
      v.metadata({ examples: ['a string value'] }),
    ),
    topic: v.pipe(v.string(), v.description('Topic'), v.metadata({ examples: ['a string value'] })),
    uri: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('URI of the pulsar server'),
    ),
  }),
  v.description('The configuration for kafka access'),
)

export type PulsarDataExporterConfig = v.InferOutput<typeof PulsarDataExporterConfigSchema>

export const FileDataExporterConfigSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description('Path to file'),
    v.metadata({ examples: ['a string value'] }),
  ),
})

export type FileDataExporterConfig = v.InferOutput<typeof FileDataExporterConfigSchema>

export const MailerGenericExporterConfigSchema = v.object({
  headers: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('Optional headers'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
  ),
  to: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('Email adresses of recipents'),
    ),
  ),
  type: v.pipe(v.literal('generic'), v.description('Type of mailer')),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('Url of mailer'),
      v.metadata({ examples: ['a string value'] }),
    ),
  ),
})

export type MailerGenericExporterConfig = v.InferOutput<typeof MailerGenericExporterConfigSchema>

export const MailerConsoleExporterConfigSchema = v.partial(
  v.object({ type: v.pipe(v.literal('generic'), v.description('Type of mailer')) }),
)

export type MailerConsoleExporterConfig = v.InferOutput<typeof MailerConsoleExporterConfigSchema>

export const MailerMailgunExporterConfigSchema = v.object({
  apiKey: v.optional(
    v.pipe(
      v.string(),
      v.description('Mailgun apiKey'),
      v.metadata({ examples: ['a string value'] }),
    ),
  ),
  domain: v.optional(
    v.pipe(
      v.string(),
      v.description('Mailgun domain'),
      v.metadata({ examples: ['a string value'] }),
    ),
  ),
  eu: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the mailgun server is european'),
      v.metadata({ examples: [true] }),
    ),
  ),
  to: v.optional(
    v.pipe(
      v.array(
        v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['admin@otoroshi.io'] })),
      ),
      v.description('Email adresses of recipents'),
    ),
  ),
  type: v.pipe(v.literal('mailgun'), v.description('Type of mailer')),
})

export type MailerMailgunExporterConfig = v.InferOutput<typeof MailerMailgunExporterConfigSchema>

export const MailerMailjetExporterConfigSchema = v.object({
  apiKeyPrivate: v.optional(
    v.pipe(
      v.string(),
      v.description('Mailjet private apiKey'),
      v.metadata({ examples: ['a string value'] }),
    ),
  ),
  apiKeyPublic: v.optional(
    v.pipe(
      v.string(),
      v.description('Mailjet public apiKey'),
      v.metadata({ examples: ['a string value'] }),
    ),
  ),
  to: v.optional(
    v.pipe(
      v.array(
        v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['admin@otoroshi.io'] })),
      ),
      v.description('Email adresses of recipents'),
    ),
  ),
  type: v.pipe(v.literal('mailjet'), v.description('Type of mailer')),
})

export type MailerMailjetExporterConfig = v.InferOutput<typeof MailerMailjetExporterConfigSchema>

export const MailerSendgridExporterConfigSchema = v.object({
  apiKeyPublic: v.optional(
    v.pipe(
      v.string(),
      v.description('Sendgrid apiKey'),
      v.metadata({ examples: ['a string value'] }),
    ),
  ),
  to: v.optional(
    v.pipe(
      v.array(
        v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['admin@otoroshi.io'] })),
      ),
      v.description('Email adresses of recipents'),
    ),
  ),
  type: v.pipe(v.literal('sendgrid'), v.description('Type of mailer')),
})

export type MailerSendgridExporterConfig = v.InferOutput<typeof MailerSendgridExporterConfigSchema>

export const FilteringSchema = v.pipe(
  v.looseObject({
    exclude: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ examples: [{ key: 'value' }] })),
        ),
        v.description('Excluding pattern'),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ examples: [{ key: 'value' }] })),
        ),
        v.description('Including pattern'),
      ),
    ),
  }),
  v.check((input) => ['include, exclude'].every((key) => key in input)),
)

export type Filtering = v.InferOutput<typeof FilteringSchema>

export const LocationSchema = v.object({
  teams: v.pipe(
    v.array(v.pipe(v.record(v.string(), v.string()), v.metadata({ examples: [{ key: 'value' }] }))),
    v.description('Team ids'),
  ),
  tenant: v.pipe(
    v.string(),
    v.description('Tenant id'),
    v.metadata({ examples: ['a string value'] }),
  ),
})

export type Location = v.InferOutput<typeof LocationSchema>

export const DataExporterConfigSchema = v.pipe(
  v.partial(
    v.object({
      bufferSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('buffer size'),
        v.metadata({ examples: [123123] }),
      ),
      config: v.pipe(
        v.union([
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
        ]),
        v.description('Data Exporter config'),
      ),
      desc: v.pipe(
        v.string(),
        v.description('Description'),
        v.metadata({ examples: ['a string value'] }),
      ),
      enabled: v.pipe(
        v.string(),
        v.description('Boolean'),
        v.metadata({ examples: ['a string value'] }),
      ),
      filtering: v.pipe(FilteringSchema, v.description('filtering')),
      groupDuration: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('duration'),
        v.metadata({ examples: [123] }),
      ),
      groupSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Group size'),
        v.metadata({ examples: [123123] }),
      ),
      id: v.pipe(v.string(), v.description('Id'), v.metadata({ examples: ['a string value'] })),
      jsonWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('nb workers'),
        v.metadata({ examples: [123123] }),
      ),
      location: v.pipe(LocationSchema, v.description('location')),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Metadata'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
      name: v.pipe(v.string(), v.description('Name'), v.metadata({ examples: ['a string value'] })),
      projection: v.pipe(
        v.record(v.string(), v.string()),
        v.description('projection'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
      sendWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('send workers'),
        v.metadata({ examples: [123123] }),
      ),
      typ: v.pipe(
        v.picklist(['kafka', 'pulsar', 'file', 'mailer', 'elastic', 'console', 'custom']),
        v.description('Type of data exporter'),
      ),
    }),
  ),
  v.description('Settings to export Otorshi events'),
)

export type DataExporterConfig = v.InferOutput<typeof DataExporterConfigSchema>

export const DeletedSchema = v.object({
  deleted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
})

export type Deleted = v.InferOutput<typeof DeletedSchema>

export const DoneSchema = v.object({ done: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })

export type Done = v.InferOutput<typeof DoneSchema>

export const ESAlgoSettingsSchema = v.pipe(
  v.object({
    privateKey: v.optional(
      v.pipe(
        v.string(),
        v.description('The private key for the RSA function'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    publicKey: v.pipe(
      v.string(),
      v.description('The public key for the RSA function'),
      v.metadata({ examples: ['a string value'] }),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Size for SHA function. can be 256, 384 or 512'),
      v.metadata({ examples: [123123] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('String with value ESAlgoSettings'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('Settings for an EC + SHA signing algorithm'),
)

export type ESAlgoSettings = v.InferOutput<typeof ESAlgoSettingsSchema>

export const EnvironmentSchema = v.pipe(
  v.string(),
  v.description('The name of the environment for service descriptors'),
  v.metadata({ examples: ['prod'] }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const ErrorTemplateSchema = v.pipe(
  v.object({
    messages: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Map for custom messages'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    serviceId: v.pipe(
      v.string(),
      v.description('The Id of the service for which the error template is enabled'),
      v.metadata({ examples: ['a string value'] }),
    ),
    template40x: v.pipe(
      v.string(),
      v.description('The html template for 40x errors'),
      v.metadata({ examples: ['a string value'] }),
    ),
    template50x: v.pipe(
      v.string(),
      v.description('The html template for 50x errors'),
      v.metadata({ examples: ['a string value'] }),
    ),
    templateBuild: v.pipe(
      v.string(),
      v.description('The html template for build page'),
      v.metadata({ examples: ['a string value'] }),
    ),
    templateMaintenance: v.pipe(
      v.string(),
      v.description('The html template for maintenance page'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('Error templates for a service descriptor'),
)

export type ErrorTemplate = v.InferOutput<typeof ErrorTemplateSchema>

export const ExposedApiSchema = v.pipe(
  v.object({
    exposeApi: v.pipe(
      v.boolean(),
      v.description('Whether or not the current service expose an API with an Open API descriptor'),
      v.metadata({ examples: [true] }),
    ),
    openApiDescriptorUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the Open API descriptor'),
        v.metadata({ examples: ['http://www.google.com'] }),
      ),
    ),
  }),
  v.description('The Open API configuration for your service (if one)'),
)

export type ExposedApi = v.InferOutput<typeof ExposedApiSchema>

export const HSAlgoSettingsSchema = v.pipe(
  v.object({
    secret: v.pipe(
      v.string(),
      v.description('The secret value for the HMAC function'),
      v.metadata({ examples: ['a string value'] }),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Size for SHA function. can be 256, 384 or 512'),
      v.metadata({ examples: [123123] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('String with value HSAlgoSettings'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('Settings for an HMAC + SHA signing algorithm'),
)

export type HSAlgoSettings = v.InferOutput<typeof HSAlgoSettingsSchema>

export const RSAlgoSettingsSchema = v.pipe(
  v.object({
    privateKey: v.optional(
      v.pipe(
        v.string(),
        v.description('The private key for the RSA function'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    publicKey: v.pipe(
      v.string(),
      v.description('The public key for the RSA function'),
      v.metadata({ examples: ['a string value'] }),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Size for SHA function. can be 256, 384 or 512'),
      v.metadata({ examples: [123123] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('String with value RSAlgoSettings'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('Settings for an HMAC + SHA signing algorithm'),
)

export type RSAlgoSettings = v.InferOutput<typeof RSAlgoSettingsSchema>

export const JWKSAlgoSettingsSchema = v.pipe(
  v.pipe(
    v.looseObject({
      headers: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('The headers for the http call'),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      kty: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of key: RSA or EC'),
          v.metadata({ examples: ['a string value'] }),
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The timeout of the http call'),
          v.metadata({ examples: [123] }),
        ),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ttl of the keyset'),
          v.metadata({ examples: [123] }),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('String with value JWKSAlgoSettings'),
        v.metadata({ examples: ['a string value'] }),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description('The url for the http call'),
          v.metadata({ examples: ['a string value'] }),
        ),
      ),
    }),
    v.check((input) => ['size', 'publicKey'].every((key) => key in input)),
  ),
  v.description('Settings for a JWK set'),
)

export type JWKSAlgoSettings = v.InferOutput<typeof JWKSAlgoSettingsSchema>

export const GenericOauth2ModuleConfigSchema = v.pipe(
  v.object({
    accessTokenField: v.pipe(
      v.string(),
      v.description('Field name to get access token'),
      v.metadata({ examples: ['a string value'] }),
    ),
    authorizeUrl: v.pipe(
      v.string(),
      v.description('OAuth authorize URL'),
      v.metadata({ examples: ['a string value'] }),
    ),
    callbackUrl: v.pipe(
      v.string(),
      v.description('Otoroshi callback URL'),
      v.metadata({ examples: ['a string value'] }),
    ),
    claims: v.optional(
      v.pipe(
        v.string(),
        v.description('The claims of the token'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    clientId: v.pipe(
      v.string(),
      v.description('OAuth Client id'),
      v.metadata({ examples: ['a string value'] }),
    ),
    clientSecret: v.pipe(
      v.string(),
      v.description('OAuth Client secret'),
      v.metadata({ examples: ['a string value'] }),
    ),
    desc: v.pipe(
      v.string(),
      v.description('Description of the config'),
      v.metadata({ examples: ['a string value'] }),
    ),
    emailField: v.pipe(
      v.string(),
      v.description('Field name to get email from user profile'),
      v.metadata({ examples: ['a string value'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Unique id of the config'),
      v.metadata({ examples: ['a string value'] }),
    ),
    jwtVerifier: v.optional(
      v.pipe(
        v.union([
          HSAlgoSettingsSchema,
          RSAlgoSettingsSchema,
          ESAlgoSettingsSchema,
          JWKSAlgoSettingsSchema,
        ]),
        v.description('Algo. settings to verify JWT token'),
      ),
    ),
    loginUrl: v.pipe(
      v.string(),
      v.description('OAuth login URL'),
      v.metadata({ examples: ['a string value'] }),
    ),
    logoutUrl: v.pipe(
      v.string(),
      v.description('OAuth logout URL'),
      v.metadata({ examples: ['a string value'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the config'),
      v.metadata({ examples: ['a string value'] }),
    ),
    nameField: v.pipe(
      v.string(),
      v.description('Field name to get name from user profile'),
      v.metadata({ examples: ['a string value'] }),
    ),
    oidConfig: v.optional(
      v.pipe(
        v.string(),
        v.description('URL of the OIDC config. file'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    otoroshiDataField: v.pipe(
      v.string(),
      v.description(
        'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
      ),
      v.metadata({ examples: ['a string value'] }),
    ),
    readProfileFromToken: v.optional(
      v.pipe(
        v.boolean(),
        v.description('The user profile will be read from the JWT token in id_token'),
        v.metadata({ examples: [true] }),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description('The scope of the token'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    sessionMaxAge: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Max age of the session'),
      v.metadata({ examples: [123123] }),
    ),
    tokenUrl: v.pipe(
      v.string(),
      v.description('OAuth token URL'),
      v.metadata({ examples: ['a string value'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type of settings. value is oauth2'),
      v.metadata({ examples: ['a string value'] }),
    ),
    useCookies: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Use for redirection to actual service'),
        v.metadata({ examples: [true] }),
      ),
    ),
    useJson: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Use JSON or URL Form Encoded as payload with the OAuth provider'),
        v.metadata({ examples: [true] }),
      ),
    ),
    userInfoUrl: v.pipe(
      v.string(),
      v.description('OAuth userinfo to get user profile'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('Settings to authenticate users using a generic OAuth2 provider'),
)

export type GenericOauth2ModuleConfig = v.InferOutput<typeof GenericOauth2ModuleConfigSchema>

export const WebhookSchema = v.pipe(
  v.object({
    headers: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Headers to authorize the call or whatever'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL where events are posted'),
      v.metadata({ examples: ['http://www.google.com'] }),
    ),
  }),
  v.description('A callback URL where events are posted'),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const IpFilteringSchema = v.pipe(
  v.object({
    blacklist: v.pipe(
      v.array(v.pipe(v.pipe(v.string(), v.ipv4()), v.metadata({ examples: ['192.192.192.192'] }))),
      v.description('Blacklisted IP addresses'),
    ),
    whitelist: v.pipe(
      v.array(v.pipe(v.pipe(v.string(), v.ipv4()), v.metadata({ examples: ['192.192.192.192'] }))),
      v.description('Whitelisted IP addresses'),
    ),
  }),
  v.description('The filtering configuration block for a service of globally.'),
)

export type IpFiltering = v.InferOutput<typeof IpFilteringSchema>

export const MailerSettingsSchema = v.pipe(
  v.object({
    apiKey: v.pipe(
      v.string(),
      v.description('Mailgun mailer api key'),
      v.metadata({ examples: ['a string value'] }),
    ),
    apiKeyPrivate: v.optional(
      v.pipe(
        v.string(),
        v.description('Mailjet mailer private api key'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    apiKeyPublic: v.optional(
      v.pipe(
        v.string(),
        v.description('Mailjet mailer public api key'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    domain: v.pipe(
      v.string(),
      v.description('Mailgun mailer domain'),
      v.metadata({ examples: ['a string value'] }),
    ),
    eu: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Mailgun mailer, use EU tenant api'),
        v.metadata({ examples: [true] }),
      ),
    ),
    header: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Generic mailer headers'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description('Type of the mailer: console, generic, mailgun, mailjet'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('Generic mailer url'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
  }),
  v.description('Configuration for mailgun api client'),
)

export type MailerSettings = v.InferOutput<typeof MailerSettingsSchema>

export const GlobalConfigSchema = v.pipe(
  v.object({
    alertsEmails: v.pipe(
      v.array(
        v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['admin@otoroshi.io'] })),
      ),
      v.description('Email addresses that will receive all Otoroshi alert events'),
    ),
    alertsWebhooks: v.pipe(
      v.array(WebhookSchema),
      v.description('Webhook that will receive all Otoroshi alert events'),
    ),
    analyticsWebhooks: v.pipe(
      v.array(WebhookSchema),
      v.description('Webhook that will receive all internal Otoroshi events'),
    ),
    apiReadOnly: v.pipe(
      v.boolean(),
      v.description("If enabled, Admin API won't be able to write/update/delete entities"),
      v.metadata({ examples: [true] }),
    ),
    autoLinkToDefaultGroup: v.pipe(
      v.boolean(),
      v.description(
        'If not defined, every new service descriptor will be added to the default group',
      ),
      v.metadata({ examples: [true] }),
    ),
    backofficeAuth0Config: v.optional(
      v.pipe(
        Auth0ConfigSchema,
        v.description('Optional configuration for the backoffice Auth0 domain'),
      ),
    ),
    cleverSettings: v.optional(
      v.pipe(CleverSettingsSchema, v.description('Optional CleverCloud configuration')),
    ),
    elasticReadsConfig: v.optional(
      v.pipe(ElasticConfigSchema, v.description('Config. for elastic reads')),
    ),
    elasticWritesConfigs: v.optional(
      v.pipe(v.array(ElasticConfigSchema), v.description('Configs. for Elastic writes')),
    ),
    endlessIpAddresses: v.pipe(
      v.array(v.pipe(v.pipe(v.string(), v.ipv4()), v.metadata({ examples: ['192.192.192.192'] }))),
      v.description(
        'IP addresses for which any request to Otoroshi will respond with 128 Gb of zeros',
      ),
    ),
    ipFiltering: IpFilteringSchema,
    limitConcurrentRequests: v.pipe(
      v.boolean(),
      v.description('If enabled, Otoroshi will reject new request if too much at the same time'),
      v.metadata({ examples: [true] }),
    ),
    lines: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
        v.description('Possibles lines for Otoroshi'),
      ),
    ),
    mailerSettings: v.optional(
      v.pipe(MailerSettingsSchema, v.description('Optional mailer configuration')),
    ),
    maxConcurrentRequests: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of authorized request processed at the same time'),
      v.metadata({ examples: [123] }),
    ),
    maxHttp10ResponseSize: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The max size in bytes of an HTTP 1.0 response'),
        v.metadata({ examples: [123] }),
      ),
    ),
    maxLogsSize: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of events kept locally'),
        v.metadata({ examples: [123123] }),
      ),
    ),
    middleFingers: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Use middle finger emoji as a response character for endless HTTP responses'),
        v.metadata({ examples: [true] }),
      ),
    ),
    perIpThrottlingQuota: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Authorized number of calls per second globally per IP address, measured on 10 seconds',
      ),
      v.metadata({ examples: [123] }),
    ),
    privateAppsAuth0Config: v.optional(
      v.pipe(
        Auth0ConfigSchema,
        v.description('Optional configuration for the private apps Auth0 domain'),
      ),
    ),
    streamEntityOnly: v.pipe(
      v.boolean(),
      v.description("HTTP will be streamed only. Doesn't work with old browsers"),
      v.metadata({ examples: [true] }),
    ),
    throttlingQuota: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Authorized number of calls per second globally, measured on 10 seconds'),
      v.metadata({ examples: [123] }),
    ),
    u2fLoginOnly: v.pipe(
      v.boolean(),
      v.description('If enabled, login to backoffice through Auth0 will be disabled'),
      v.metadata({ examples: [true] }),
    ),
    useCircuitBreakers: v.pipe(
      v.boolean(),
      v.description('If enabled, services will be authorized to use circuit breakers'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description(
    'The global config object of Otoroshi, used to customize settings of the current Otoroshi instance',
  ),
)

export type GlobalConfig = v.InferOutput<typeof GlobalConfigSchema>

export const InQueryParamSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the query param'),
      v.metadata({ examples: ['a string value'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('String with value InQueryParam'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('JWT location in a query param'),
)

export type InQueryParam = v.InferOutput<typeof InQueryParamSchema>

export const InHeaderSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the header'),
      v.metadata({ examples: ['a string value'] }),
    ),
    remove: v.pipe(
      v.string(),
      v.description("Remove regex inside the value, like 'Bearer '"),
      v.metadata({ examples: ['a string value'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('String with value InHeader'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('JWT location in a header'),
)

export type InHeader = v.InferOutput<typeof InHeaderSchema>

export const InCookieSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the cookie'),
      v.metadata({ examples: ['a string value'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('String with value InCookie'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('JWT location in a cookie'),
)

export type InCookie = v.InferOutput<typeof InCookieSchema>

export const MappingSettingsSchema = v.pipe(
  v.object({
    map: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Fields to rename'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    remove: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('Fields to remove'),
    ),
    values: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Fields to set'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
  }),
  v.description('Settings to change fields of a JWT token'),
)

export type MappingSettings = v.InferOutput<typeof MappingSettingsSchema>

export const VerificationSettingsSchema = v.pipe(
  v.object({
    fields: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Fields to verify with their values'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    mappingSettings: v.optional(MappingSettingsSchema),
  }),
  v.description('Settings to verify the value of JWT token fields'),
)

export type VerificationSettings = v.InferOutput<typeof VerificationSettingsSchema>

export const PassThroughSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('String with value PassThrough'),
      v.metadata({ examples: ['a string value'] }),
    ),
    verificationSettings: VerificationSettingsSchema,
  }),
  v.description('Strategy where only signature and field values are verified'),
)

export type PassThrough = v.InferOutput<typeof PassThroughSchema>

export const SignSchema = v.pipe(
  v.object({
    algoSettings: v.union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    type: v.pipe(
      v.string(),
      v.description('String with value Sign'),
      v.metadata({ examples: ['a string value'] }),
    ),
    verificationSettings: VerificationSettingsSchema,
  }),
  v.description(
    'Strategy where signature and field values are verified, and then token si re-signed',
  ),
)

export type Sign = v.InferOutput<typeof SignSchema>

export const TransformSettingsSchema = v.pipe(
  v.object({
    location: v.union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    mappingSettings: MappingSettingsSchema,
  }),
  v.description('Settings to transform a JWT token and its location'),
)

export type TransformSettings = v.InferOutput<typeof TransformSettingsSchema>

export const TransformSchema = v.pipe(
  v.object({
    algoSettings: v.union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    transformSettings: v.optional(TransformSettingsSchema),
    type: v.pipe(
      v.string(),
      v.description('String with value Transform'),
      v.metadata({ examples: ['a string value'] }),
    ),
    verificationSettings: VerificationSettingsSchema,
  }),
  v.description(
    'Strategy where signature and field values are verified, trasnformed and then token si re-signed',
  ),
)

export type Transform = v.InferOutput<typeof TransformSchema>

export const GlobalJwtVerifierSchema = v.pipe(
  v.pipe(
    v.looseObject({
      algoSettings: v.union([
        HSAlgoSettingsSchema,
        RSAlgoSettingsSchema,
        ESAlgoSettingsSchema,
        JWKSAlgoSettingsSchema,
      ]),
      desc: v.pipe(
        v.string(),
        v.description('Verifier description'),
        v.metadata({ examples: ['a string value'] }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Is it enabled'),
        v.metadata({ examples: [true] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Verifier id'),
        v.metadata({ examples: ['a string value'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Verifier name'),
        v.metadata({ examples: ['a string value'] }),
      ),
      source: v.union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
      strategy: v.union([PassThroughSchema, SignSchema, TransformSchema]),
      strict: v.pipe(
        v.boolean(),
        v.description('Does it fail if JWT not found'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.check((input) => ['type'].every((key) => key in input)),
  ),
  v.description('A JWT verifier used by multiple service descriptor'),
)

export type GlobalJwtVerifier = v.InferOutput<typeof GlobalJwtVerifierSchema>

export const GroupSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The descriptoin of the group'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
      ),
      v.metadata({ examples: ['a string value'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the group'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description(
    'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
  ),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GzipSchema = v.pipe(
  v.object({
    blackList: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('Blacklisted mime types. Wildcard supported'),
    ),
    bufferSize: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Size of the GZip buffer'),
      v.metadata({ examples: [123] }),
    ),
    chunkedThreshold: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Threshold for chunking data'),
      v.metadata({ examples: [123] }),
    ),
    compressionLevel: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Compression level. From 0 to 9'),
      v.metadata({ examples: [123123] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether gzip compression is enabled or not'),
      v.metadata({ examples: [true] }),
    ),
    excludedPatterns: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('Patterns that are excluded from gzipping'),
    ),
    whiteList: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('Whitelisted mime types. Wildcard supported'),
    ),
  }),
  v.description('Configuration for gzip of service responses'),
)

export type Gzip = v.InferOutput<typeof GzipSchema>

export const HealthCheckSchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether or not healthcheck is enabled on the current service descriptor'),
      v.metadata({ examples: [true] }),
    ),
    url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to check'),
        v.metadata({ examples: ['http://www.google.com'] }),
      ),
    ),
  }),
  v.description(
    'The configuration for checking health of a service. Otoroshi will perform GET call on the URL to check if the service is still alive',
  ),
)

export type HealthCheck = v.InferOutput<typeof HealthCheckSchema>

export const LocalJwtVerifierSchema = v.pipe(
  v.object({
    algoSettings: v.union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    enabled: v.pipe(v.boolean(), v.description('Is it enabled'), v.metadata({ examples: [true] })),
    source: v.union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    strategy: v.union([PassThroughSchema, SignSchema, TransformSchema]),
    strict: v.pipe(
      v.boolean(),
      v.description('Does it fail if JWT not found'),
      v.metadata({ examples: [true] }),
    ),
    type: v.pipe(
      v.string(),
      v.description("A string with value 'local'"),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('A JWT verifier used only for the current service descriptor'),
)

export type LocalJwtVerifier = v.InferOutput<typeof LocalJwtVerifierSchema>

export const RefJwtVerifierSchema = v.pipe(
  v.object({
    enabled: v.pipe(v.boolean(), v.description('Is it enabled'), v.metadata({ examples: [true] })),
    id: v.pipe(
      v.string(),
      v.description('The id of the GlobalJWTVerifier'),
      v.metadata({ examples: ['a string value'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description("A string with value 'ref'"),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('Reference to a global JWT verifier'),
)

export type RefJwtVerifier = v.InferOutput<typeof RefJwtVerifierSchema>

export const RedirectionSettingsSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The http redirect code'),
      v.metadata({ examples: [123123] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether or not redirection is enabled'),
      v.metadata({ examples: [true] }),
    ),
    to: v.pipe(
      v.string(),
      v.description('The location for redirection'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('The configuration for redirection per service'),
)

export type RedirectionSettings = v.InferOutput<typeof RedirectionSettingsSchema>

export const StatsdConfigSchema = v.pipe(
  v.object({
    datadog: v.pipe(v.boolean(), v.description('Datadog agent'), v.metadata({ examples: [true] })),
    host: v.pipe(
      v.string(),
      v.description('The host of the StatsD agent'),
      v.metadata({ examples: ['a string value'] }),
    ),
    port: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The port of the StatsD agent'),
      v.metadata({ examples: [123123] }),
    ),
  }),
  v.description('The configuration for statsd metrics push'),
)

export type StatsdConfig = v.InferOutput<typeof StatsdConfigSchema>

export const ImportExportStatsSchema = v.pipe(
  v.object({
    calls: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of calls to Otoroshi globally'),
      v.metadata({ examples: [123] }),
    ),
    dataIn: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount of data sent to Otoroshi globally'),
      v.metadata({ examples: [123] }),
    ),
    dataOut: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount of data sent from Otoroshi globally'),
      v.metadata({ examples: [123] }),
    ),
  }),
  v.description('Global stats for the current Otoroshi instances'),
)

export type ImportExportStats = v.InferOutput<typeof ImportExportStatsSchema>

export const ImportExportSchema = v.pipe(
  v.object({
    admins: v.pipe(
      v.array(
        v.pipe(
          v.object({
            createdAt: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The creation date of the user'),
              v.metadata({ examples: [123] }),
            ),
            label: v.pipe(
              v.string(),
              v.description('The label for the user'),
              v.metadata({ examples: ['a string value'] }),
            ),
            password: v.pipe(
              v.string(),
              v.description('The hashed password of the user'),
              v.metadata({ examples: ['a string value'] }),
            ),
            registration: v.pipe(
              v.record(v.string(), v.string()),
              v.description('The U2F registration slug'),
              v.metadata({ examples: [{ key: 'value' }] }),
            ),
            username: v.pipe(
              v.string(),
              v.description('The email address of the user'),
              v.metadata({ examples: ['a string value'] }),
            ),
          }),
          v.description('Administrator using FIDO U2F device to access Otoroshi'),
        ),
      ),
      v.description('Current U2F admin at the time of export'),
    ),
    apiKeys: v.pipe(
      v.array(
        v.pipe(
          v.object({
            authorizedEntities: v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
              v.description(
                'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
              ),
              v.metadata({ examples: [['a string value']] }),
            ),
            clientId: v.pipe(
              v.string(),
              v.description(
                'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
              ),
              v.metadata({ examples: ['a string value'] }),
            ),
            clientName: v.pipe(
              v.string(),
              v.description('The name of the api key, for humans ;-)'),
              v.metadata({ examples: ['a string value'] }),
            ),
            clientSecret: v.pipe(
              v.string(),
              v.description(
                'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
              ),
              v.metadata({ examples: ['a string value'] }),
            ),
            dailyQuota: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Authorized number of calls per day'),
                v.metadata({ examples: [123] }),
              ),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description(
                "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
              ),
              v.metadata({ examples: [true] }),
            ),
            metadata: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('Bunch of metadata for the key'),
                v.metadata({ examples: [{ key: 'value' }] }),
              ),
            ),
            monthlyQuota: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Authorized number of calls per month'),
                v.metadata({ examples: [123] }),
              ),
            ),
            throttlingQuota: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Authorized number of calls per second, measured on 10 seconds'),
                v.metadata({ examples: [123] }),
              ),
            ),
          }),
          v.description(
            'An Otoroshi Api Key. An Api Key is defined for a group of services to allow usage of the same Api Key for multiple services.',
          ),
        ),
      ),
      v.description('Current apik keys at the time of export'),
    ),
    appConfig: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Current env variables at the time of export'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
    ),
    config: v.pipe(
      GlobalConfigSchema,
      v.description('Current global config at the time of export'),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2017-07-21T17:32:28Z'] }),
    ),
    dateRaw: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [123] }),
    ),
    errorTemplates: v.pipe(
      v.array(
        v.pipe(
          v.object({
            messages: v.pipe(
              v.record(v.string(), v.string()),
              v.description('Map for custom messages'),
              v.metadata({ examples: [{ key: 'value' }] }),
            ),
            serviceId: v.pipe(
              v.string(),
              v.description('The Id of the service for which the error template is enabled'),
              v.metadata({ examples: ['a string value'] }),
            ),
            template40x: v.pipe(
              v.string(),
              v.description('The html template for 40x errors'),
              v.metadata({ examples: ['a string value'] }),
            ),
            template50x: v.pipe(
              v.string(),
              v.description('The html template for 50x errors'),
              v.metadata({ examples: ['a string value'] }),
            ),
            templateBuild: v.pipe(
              v.string(),
              v.description('The html template for build page'),
              v.metadata({ examples: ['a string value'] }),
            ),
            templateMaintenance: v.pipe(
              v.string(),
              v.description('The html template for maintenance page'),
              v.metadata({ examples: ['a string value'] }),
            ),
          }),
          v.description('Error templates for a service descriptor'),
        ),
      ),
      v.description('Current error templates at the time of export'),
    ),
    label: v.pipe(v.string(), v.metadata({ examples: ['a string value'] })),
    serviceDescriptors: v.pipe(
      v.array(
        v.pipe(
          v.object({
            Canary: v.optional(CanarySchema),
            additionalHeaders: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description(
                  'Specify headers that will be added to each client request. Useful to add authentication',
                ),
                v.metadata({ examples: [{ key: 'value' }] }),
              ),
            ),
            api: v.optional(ExposedApiSchema),
            authConfigRef: v.optional(
              v.pipe(
                v.string(),
                v.description('A reference to a global auth module config'),
                v.metadata({ examples: ['a string value'] }),
              ),
            ),
            buildMode: v.pipe(
              v.boolean(),
              v.description('Display a construction page when a user try to use the service'),
              v.metadata({ examples: [true] }),
            ),
            chaosConfig: v.optional(ChaosConfigSchema),
            clientConfig: v.optional(ClientConfigSchema),
            clientValidatorRef: v.optional(
              v.pipe(
                v.string(),
                v.description('A reference to validation authority'),
                v.metadata({ examples: ['a string value'] }),
              ),
            ),
            cors: v.optional(CorsSettingsSchema),
            domain: v.pipe(
              v.string(),
              v.description('The domain on which the service is available.'),
              v.metadata({ examples: ['a string value'] }),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description(
                'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
              ),
              v.metadata({ examples: [true] }),
            ),
            enforceSecureCommunication: v.pipe(
              v.boolean(),
              v.description(
                'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
              ),
              v.metadata({ examples: [true] }),
            ),
            env: v.pipe(
              v.string(),
              v.description(
                "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
              ),
              v.metadata({ examples: ['a string value'] }),
            ),
            forceHttps: v.pipe(
              v.boolean(),
              v.description('Will force redirection to https:// if not present'),
              v.metadata({ examples: [true] }),
            ),
            groups: v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
              v.description(
                'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
              ),
              v.metadata({ examples: [['a string value']] }),
            ),
            gzip: v.optional(GzipSchema),
            headersVerification: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('Specify headers that will be verified after routing.'),
                v.metadata({ examples: [{ key: 'value' }] }),
              ),
            ),
            healthCheck: v.optional(HealthCheckSchema),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('A unique random string to identify your service'),
              v.metadata({ examples: ['110e8400-e29b-11d4-a716-446655440000'] }),
            ),
            ipFiltering: v.optional(IpFilteringSchema),
            jwtVerifier: v.optional(v.union([LocalJwtVerifierSchema, RefJwtVerifierSchema])),
            localHost: v.optional(
              v.pipe(
                v.string(),
                v.description('The host used localy, mainly localhost:xxxx'),
                v.metadata({ examples: ['a string value'] }),
              ),
            ),
            localScheme: v.optional(
              v.pipe(
                v.string(),
                v.description('The scheme used localy, mainly http'),
                v.metadata({ examples: ['a string value'] }),
              ),
            ),
            maintenanceMode: v.pipe(
              v.boolean(),
              v.description('Display a maintainance page when a user try to use the service'),
              v.metadata({ examples: [true] }),
            ),
            matchingHeaders: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description(
                  'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
                ),
                v.metadata({ examples: [{ key: 'value' }] }),
              ),
            ),
            matchingRoot: v.optional(
              v.pipe(
                v.string(),
                v.description('The root path on which the service is available'),
                v.metadata({ examples: ['a string value'] }),
              ),
            ),
            metadata: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('Just a bunch of random properties'),
                v.metadata({ examples: [{ key: 'value' }] }),
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'The name of your service. Only for debug and human readability purposes',
              ),
              v.metadata({ examples: ['a string value'] }),
            ),
            overrideHost: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Host header will be overriden with Host of the target'),
                v.metadata({ examples: [true] }),
              ),
            ),
            privateApp: v.pipe(
              v.boolean(),
              v.description(
                'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
              ),
              v.metadata({ examples: [true] }),
            ),
            privatePatterns: v.optional(
              v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
                v.description(
                  'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
                ),
              ),
            ),
            publicPatterns: v.optional(
              v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
                v.description(
                  "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
                ),
              ),
            ),
            redirectToLocal: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
            redirection: v.optional(RedirectionSettingsSchema),
            root: v.pipe(
              v.string(),
              v.description(
                "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
              ),
              v.metadata({ examples: ['a string value'] }),
            ),
            secComExcludedPatterns: v.optional(
              v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
                v.description('URI patterns excluded from secured communications'),
              ),
            ),
            secComSettings: v.optional(
              v.union([
                HSAlgoSettingsSchema,
                RSAlgoSettingsSchema,
                ESAlgoSettingsSchema,
                JWKSAlgoSettingsSchema,
              ]),
            ),
            sendOtoroshiHeadersBack: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
            statsdConfig: v.optional(StatsdConfigSchema),
            subdomain: v.pipe(
              v.string(),
              v.description('The subdomain on which the service is available'),
              v.metadata({ examples: ['a string value'] }),
            ),
            targets: v.pipe(
              v.array(TargetSchema),
              v.description(
                'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
              ),
            ),
            transformerRef: v.optional(
              v.pipe(
                v.string(),
                v.description('A reference to a request transformer'),
                v.metadata({ examples: ['a string value'] }),
              ),
            ),
            userFacing: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
            xForwardedHeaders: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Send X-Forwarded-* headers'),
                v.metadata({ examples: [true] }),
              ),
            ),
          }),
          v.description(
            'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
          ),
        ),
      ),
      v.description('Current service descriptors at the time of export'),
    ),
    serviceGroups: v.pipe(
      v.array(
        v.pipe(
          v.object({
            description: v.optional(
              v.pipe(
                v.string(),
                v.description('The descriptoin of the group'),
                v.metadata({ examples: ['a string value'] }),
              ),
            ),
            id: v.pipe(
              v.string(),
              v.description(
                'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
              ),
              v.metadata({ examples: ['a string value'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the group'),
              v.metadata({ examples: ['a string value'] }),
            ),
          }),
          v.description(
            'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
          ),
        ),
      ),
      v.description('Current service groups at the time of export'),
    ),
    simpleAdmins: v.pipe(
      v.array(
        v.pipe(
          v.object({
            createdAt: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The creation date of the user'),
              v.metadata({ examples: [123] }),
            ),
            label: v.pipe(
              v.string(),
              v.description('The label for the user'),
              v.metadata({ examples: ['a string value'] }),
            ),
            password: v.pipe(
              v.string(),
              v.description('The hashed password of the user'),
              v.metadata({ examples: ['a string value'] }),
            ),
            username: v.pipe(
              v.string(),
              v.description('The email address of the user'),
              v.metadata({ examples: ['a string value'] }),
            ),
          }),
          v.description('Administrator using just login/password tuple to access Otoroshi'),
        ),
      ),
      v.description('Current simple admins at the time of export'),
    ),
    stats: v.pipe(
      ImportExportStatsSchema,
      v.description('Current global stats at the time of export'),
    ),
  }),
  v.description(
    'The structure that can be imported to or exported from Otoroshi. It represent the memory state of Otoroshi',
  ),
)

export type ImportExport = v.InferOutput<typeof ImportExportSchema>

export const InMemoryUserSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('Email of the user'),
      v.metadata({ examples: ['a string value'] }),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Metadata of the user'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the user'),
      v.metadata({ examples: ['a string value'] }),
    ),
    password: v.pipe(
      v.string(),
      v.description('Password of the user (BCrypt hash)'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('A user'),
)

export type InMemoryUser = v.InferOutput<typeof InMemoryUserSchema>

export const InMemoryAuthModuleConfigSchema = v.pipe(
  v.object({
    desc: v.pipe(
      v.string(),
      v.description('Description of the config'),
      v.metadata({ examples: ['a string value'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Unique id of the config'),
      v.metadata({ examples: ['a string value'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the config'),
      v.metadata({ examples: ['a string value'] }),
    ),
    sessionMaxAge: v.pipe(
      v.string(),
      v.description('Max age of the session'),
      v.metadata({ examples: ['a string value'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type of settings. value is basic'),
      v.metadata({ examples: ['a string value'] }),
    ),
    users: v.pipe(v.array(InMemoryUserSchema), v.description('List of users')),
  }),
  v.description('Settings to authenticate users using the in memory user store'),
)

export type InMemoryAuthModuleConfig = v.InferOutput<typeof InMemoryAuthModuleConfigSchema>

export const LdapAuthModuleConfigSchema = v.pipe(
  v.pipe(
    v.looseObject({
      adminPassword: v.pipe(
        v.string(),
        v.description('The admin password'),
        v.metadata({ examples: ['a string value'] }),
      ),
      adminUsername: v.pipe(
        v.string(),
        v.description('The admin username'),
        v.metadata({ examples: ['a string value'] }),
      ),
      desc: v.pipe(
        v.string(),
        v.description('Description of the config'),
        v.metadata({ examples: ['a string value'] }),
      ),
      emailField: v.pipe(
        v.string(),
        v.description('Field name to get email from user profile'),
        v.metadata({ examples: ['a string value'] }),
      ),
      groupFilter: v.pipe(
        v.string(),
        v.description('Filter for groups'),
        v.metadata({ examples: ['a string value'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique id of the config'),
        v.metadata({ examples: ['a string value'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the config'),
        v.metadata({ examples: ['a string value'] }),
      ),
      nameField: v.pipe(
        v.string(),
        v.description('Field name to get name from user profile'),
        v.metadata({ examples: ['a string value'] }),
      ),
      otoroshiDataField: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
          ),
          v.metadata({ examples: ['a string value'] }),
        ),
      ),
      searchBase: v.pipe(
        v.string(),
        v.description('LDAP search base'),
        v.metadata({ examples: ['a string value'] }),
      ),
      searchFilter: v.pipe(
        v.string(),
        v.description('Filter for users'),
        v.metadata({ examples: ['a string value'] }),
      ),
      serverUrl: v.pipe(
        v.string(),
        v.description('URL of the ldap server'),
        v.metadata({ examples: ['a string value'] }),
      ),
      sessionMaxAge: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max age of the session'),
        v.metadata({ examples: [123123] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of settings. value is ldap'),
        v.metadata({ examples: ['a string value'] }),
      ),
      userBase: v.pipe(
        v.string(),
        v.description('LDAP user base DN'),
        v.metadata({ examples: ['a string value'] }),
      ),
    }),
    v.check((input) => ['metadataField'].every((key) => key in input)),
  ),
  v.description('Settings to authenticate users using a generic OAuth2 provider'),
)

export type LdapAuthModuleConfig = v.InferOutput<typeof LdapAuthModuleConfigSchema>

export const LdapUserSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('Email of the user'),
      v.metadata({ examples: ['a string value'] }),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Metadata of the user'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the user'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('A user'),
)

export type LdapUser = v.InferOutput<typeof LdapUserSchema>

export const OtoroshiHealthSchema = v.pipe(
  v.pipe(
    v.looseObject({
      datastore: v.picklist(['healthy', 'unhealthy', 'unreachable']),
      otoroshi: v.picklist(['healthy', 'unhealthy', 'down']),
    }),
    v.check((input) => ['label'].every((key) => key in input)),
  ),
  v.description('The structure that represent current Otoroshi health'),
)

export type OtoroshiHealth = v.InferOutput<typeof OtoroshiHealthSchema>

export const OutageSchema = v.pipe(
  v.object({
    descriptorId: v.pipe(
      v.string(),
      v.description('The service impacted by outage'),
      v.metadata({ examples: ['a string value'] }),
    ),
    descriptorName: v.pipe(
      v.string(),
      v.description('The name of service impacted by outage'),
      v.metadata({ examples: ['a string value'] }),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The duration of the outage'),
      v.metadata({ examples: [123123] }),
    ),
    until: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
      v.description('The end of the outage'),
      v.metadata({ examples: ['17:32:28.000'] }),
    ),
  }),
  v.description('An outage by the Snow Monkey on a service'),
)

export type Outage = v.InferOutput<typeof OutageSchema>

export const OutageStrategySchema = v.picklist(['OneServicePerGroup', 'AllServicesPerGroup'])

export type OutageStrategy = v.InferOutput<typeof OutageStrategySchema>

export const PatchSchema = v.pipe(
  v.array(
    v.object({
      op: v.picklist(['add', 'replace', 'remove', 'copy', 'test']),
      path: v.pipe(v.string(), v.metadata({ examples: ['a string value'] })),
      value: v.optional(v.any()),
    }),
  ),
  v.description(
    'A set of changes described in JSON Patch format: http://jsonpatch.com/ (RFC 6902)',
  ),
)

export type Patch = v.InferOutput<typeof PatchSchema>

export const QuotasSchema = v.pipe(
  v.object({
    authorizedCallsPerDay: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of authorized calls per day'),
      v.metadata({ examples: [123] }),
    ),
    authorizedCallsPerMonth: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of authorized calls per month'),
      v.metadata({ examples: [123] }),
    ),
    authorizedCallsPerSec: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of authorized calls per second'),
      v.metadata({ examples: [123] }),
    ),
    currentCallsPerDay: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The current number of calls per day'),
      v.metadata({ examples: [123] }),
    ),
    currentCallsPerMonth: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The current number of calls per month'),
      v.metadata({ examples: [123] }),
    ),
    currentCallsPerSec: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The current number of calls per second'),
      v.metadata({ examples: [123] }),
    ),
    remainingCallsPerDay: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The remaining number of calls per day'),
      v.metadata({ examples: [123] }),
    ),
    remainingCallsPerMonth: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of authorized calls per month'),
      v.metadata({ examples: [123] }),
    ),
    remainingCallsPerSec: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The remaining number of calls per second'),
      v.metadata({ examples: [123] }),
    ),
  }),
  v.description('Quotas state for an api key on a service group'),
)

export type Quotas = v.InferOutput<typeof QuotasSchema>

export const ScriptSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.record(v.string(), v.string()),
      v.description('The code of the script'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    desc: v.pipe(
      v.record(v.string(), v.string()),
      v.description('The description of the script'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The id of the script'),
      v.metadata({ examples: ['a string value'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the script'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('A script to transformer otoroshi requests '),
)

export type Script = v.InferOutput<typeof ScriptSchema>

export const ScriptCompilationErrorSchema = v.pipe(
  v.object({
    column: v.pipe(
      v.string(),
      v.description('The column of the error'),
      v.metadata({ examples: ['a string value'] }),
    ),
    file: v.pipe(
      v.record(v.string(), v.string()),
      v.description('The file where the error is located'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    line: v.pipe(
      v.string(),
      v.description('The line of the error'),
      v.metadata({ examples: ['a string value'] }),
    ),
    message: v.pipe(
      v.record(v.string(), v.string()),
      v.description('The message to display for the error'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    rawMessage: v.pipe(
      v.record(v.string(), v.string()),
      v.description('The raw message from the compiler'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
  }),
  v.description('The error of the compilation of a Script'),
)

export type ScriptCompilationError = v.InferOutput<typeof ScriptCompilationErrorSchema>

export const ScriptCompilationResultSchema = v.pipe(
  v.object({
    done: v.pipe(
      v.boolean(),
      v.description('Is the task done or not'),
      v.metadata({ examples: [true] }),
    ),
    error: v.optional(ScriptCompilationErrorSchema),
  }),
  v.description('The result of the compilation of a Script'),
)

export type ScriptCompilationResult = v.InferOutput<typeof ScriptCompilationResultSchema>

export const ServiceSchema = v.pipe(
  v.object({
    Canary: v.optional(CanarySchema),
    additionalHeaders: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Specify headers that will be added to each client request. Useful to add authentication',
        ),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
    ),
    api: v.optional(ExposedApiSchema),
    authConfigRef: v.optional(
      v.pipe(
        v.string(),
        v.description('A reference to a global auth module config'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    buildMode: v.pipe(
      v.boolean(),
      v.description('Display a construction page when a user try to use the service'),
      v.metadata({ examples: [true] }),
    ),
    chaosConfig: v.optional(ChaosConfigSchema),
    clientConfig: v.optional(ClientConfigSchema),
    clientValidatorRef: v.optional(
      v.pipe(
        v.string(),
        v.description('A reference to validation authority'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    cors: v.optional(CorsSettingsSchema),
    domain: v.pipe(
      v.string(),
      v.description('The domain on which the service is available.'),
      v.metadata({ examples: ['a string value'] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
      ),
      v.metadata({ examples: [true] }),
    ),
    enforceSecureCommunication: v.pipe(
      v.boolean(),
      v.description(
        'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
      ),
      v.metadata({ examples: [true] }),
    ),
    env: v.pipe(
      v.string(),
      v.description(
        "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
      ),
      v.metadata({ examples: ['a string value'] }),
    ),
    forceHttps: v.pipe(
      v.boolean(),
      v.description('Will force redirection to https:// if not present'),
      v.metadata({ examples: [true] }),
    ),
    groups: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description(
        'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
      ),
      v.metadata({ examples: [['a string value']] }),
    ),
    gzip: v.optional(GzipSchema),
    headersVerification: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Specify headers that will be verified after routing.'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
    ),
    healthCheck: v.optional(HealthCheckSchema),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('A unique random string to identify your service'),
      v.metadata({ examples: ['110e8400-e29b-11d4-a716-446655440000'] }),
    ),
    ipFiltering: v.optional(IpFilteringSchema),
    jwtVerifier: v.optional(v.union([LocalJwtVerifierSchema, RefJwtVerifierSchema])),
    localHost: v.optional(
      v.pipe(
        v.string(),
        v.description('The host used localy, mainly localhost:xxxx'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    localScheme: v.optional(
      v.pipe(
        v.string(),
        v.description('The scheme used localy, mainly http'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    maintenanceMode: v.pipe(
      v.boolean(),
      v.description('Display a maintainance page when a user try to use the service'),
      v.metadata({ examples: [true] }),
    ),
    matchingHeaders: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
        ),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
    ),
    matchingRoot: v.optional(
      v.pipe(
        v.string(),
        v.description('The root path on which the service is available'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Just a bunch of random properties'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of your service. Only for debug and human readability purposes'),
      v.metadata({ examples: ['a string value'] }),
    ),
    overrideHost: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Host header will be overriden with Host of the target'),
        v.metadata({ examples: [true] }),
      ),
    ),
    privateApp: v.pipe(
      v.boolean(),
      v.description(
        'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
      ),
      v.metadata({ examples: [true] }),
    ),
    privatePatterns: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
        v.description(
          'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
        ),
      ),
    ),
    publicPatterns: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
        v.description(
          "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
        ),
      ),
    ),
    redirectToLocal: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    redirection: v.optional(RedirectionSettingsSchema),
    root: v.pipe(
      v.string(),
      v.description(
        "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
      ),
      v.metadata({ examples: ['a string value'] }),
    ),
    secComExcludedPatterns: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
        v.description('URI patterns excluded from secured communications'),
      ),
    ),
    secComSettings: v.optional(
      v.union([
        HSAlgoSettingsSchema,
        RSAlgoSettingsSchema,
        ESAlgoSettingsSchema,
        JWKSAlgoSettingsSchema,
      ]),
    ),
    sendOtoroshiHeadersBack: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    statsdConfig: v.optional(StatsdConfigSchema),
    subdomain: v.pipe(
      v.string(),
      v.description('The subdomain on which the service is available'),
      v.metadata({ examples: ['a string value'] }),
    ),
    targets: v.pipe(
      v.array(TargetSchema),
      v.description(
        'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
      ),
    ),
    transformerRef: v.optional(
      v.pipe(
        v.string(),
        v.description('A reference to a request transformer'),
        v.metadata({ examples: ['a string value'] }),
      ),
    ),
    userFacing: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    xForwardedHeaders: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Send X-Forwarded-* headers'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description(
    'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
  ),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const SimpleAdminSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The creation date of the user'),
      v.metadata({ examples: [123] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('The label for the user'),
      v.metadata({ examples: ['a string value'] }),
    ),
    password: v.pipe(
      v.string(),
      v.description('The hashed password of the user'),
      v.metadata({ examples: ['a string value'] }),
    ),
    username: v.pipe(
      v.string(),
      v.description('The email address of the user'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('Administrator using just login/password tuple to access Otoroshi'),
)

export type SimpleAdmin = v.InferOutput<typeof SimpleAdminSchema>

export const SnowMonkeyConfigSchema = v.pipe(
  v.object({
    chaosConfig: ChaosConfigSchema,
    dryRun: v.pipe(
      v.boolean(),
      v.description('Whether or not outages will actualy impact requests'),
      v.metadata({ examples: [true] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether or not this config is enabled'),
      v.metadata({ examples: [true] }),
    ),
    includeUserFacingDescriptors: v.pipe(
      v.boolean(),
      v.description('Whether or not user facing apps. will be impacted by Snow Monkey'),
      v.metadata({ examples: [true] }),
    ),
    outageDurationFrom: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Start of outage duration range'),
      v.metadata({ examples: [123123] }),
    ),
    outageDurationTo: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('End of outage duration range'),
      v.metadata({ examples: [123123] }),
    ),
    outageStrategy: v.pipe(OutageStrategySchema, v.description('')),
    startTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
      v.description('Start time of Snow Monkey each day'),
      v.metadata({ examples: ['17:32:28.000'] }),
    ),
    stopTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
      v.description('Stop time of Snow Monkey each day'),
      v.metadata({ examples: ['17:32:28.000'] }),
    ),
    targetGroups: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
      v.description('Groups impacted by Snow Monkey. If empty, all groups will be impacted'),
    ),
    timesPerDay: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of time per day each service will be outage'),
      v.metadata({ examples: [123123] }),
    ),
  }),
  v.description(
    "Configuration for the faults that can be injected in requests. The name Snow Monkey is an hommage to Netflix's Chaos Monkey 😉",
  ),
)

export type SnowMonkeyConfig = v.InferOutput<typeof SnowMonkeyConfigSchema>

export const StatsSchema = v.pipe(
  v.object({
    calls: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of calls on the specified service or globally'),
      v.metadata({ examples: [123] }),
    ),
    concurrentHandledRequests: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of concurrent request currently'),
      v.metadata({ examples: [123] }),
    ),
    dataIn: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount of data sent to the specified service or Otoroshi globally'),
      v.metadata({ examples: [123] }),
    ),
    dataInRate: v.pipe(
      v.number(),
      v.description('The rate of data sent to the specified service or Otoroshi globally'),
      v.metadata({ examples: [42.2] }),
    ),
    dataOut: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount of data sent from the specified service or Otoroshi globally'),
      v.metadata({ examples: [123] }),
    ),
    dataOutRate: v.pipe(
      v.number(),
      v.description('The rate of data sent from the specified service or Otoroshi globally'),
      v.metadata({ examples: [42.2] }),
    ),
    duration: v.pipe(
      v.number(),
      v.description('The average duration for a call'),
      v.metadata({ examples: [42.2] }),
    ),
    overhead: v.pipe(
      v.number(),
      v.description('The average overhead time induced by Otoroshi for each call'),
      v.metadata({ examples: [42.2] }),
    ),
    rate: v.pipe(
      v.number(),
      v.description('The rate of data sent from and to the specified service or Otoroshi globally'),
      v.metadata({ examples: [42.2] }),
    ),
  }),
  v.description('Live stats for a service or globally'),
)

export type Stats = v.InferOutput<typeof StatsSchema>

export const U2FAdminSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The creation date of the user'),
      v.metadata({ examples: [123] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('The label for the user'),
      v.metadata({ examples: ['a string value'] }),
    ),
    password: v.pipe(
      v.string(),
      v.description('The hashed password of the user'),
      v.metadata({ examples: ['a string value'] }),
    ),
    registration: v.pipe(
      v.record(v.string(), v.string()),
      v.description('The U2F registration slug'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    username: v.pipe(
      v.string(),
      v.description('The email address of the user'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('Administrator using FIDO U2F device to access Otoroshi'),
)

export type U2FAdmin = v.InferOutput<typeof U2FAdminSchema>

export const ValidationAuthoritySchema = v.pipe(
  v.object({
    alwaysValid: v.pipe(
      v.boolean(),
      v.description('Bypass http calls, every certificates are valids'),
      v.metadata({ examples: [true] }),
    ),
    badTtl: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The TTL for invalid access response caching'),
      v.metadata({ examples: [123] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the settings'),
      v.metadata({ examples: ['a string value'] }),
    ),
    goodTtl: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The TTL for valid access response caching'),
      v.metadata({ examples: [123] }),
    ),
    headers: v.pipe(
      v.record(v.string(), v.string()),
      v.description('HTTP call headers'),
      v.metadata({ examples: [{ key: 'value' }] }),
    ),
    host: v.pipe(
      v.string(),
      v.description('The host of the server'),
      v.metadata({ examples: ['a string value'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The id of the settings'),
      v.metadata({ examples: ['a string value'] }),
    ),
    method: v.pipe(
      v.string(),
      v.description('The HTTP method'),
      v.metadata({ examples: ['a string value'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the settings'),
      v.metadata({ examples: ['a string value'] }),
    ),
    noCache: v.pipe(
      v.boolean(),
      v.description('Avoid caching responses'),
      v.metadata({ examples: [true] }),
    ),
    path: v.pipe(
      v.string(),
      v.description('The URL path'),
      v.metadata({ examples: ['a string value'] }),
    ),
    timeout: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The call timeout'),
      v.metadata({ examples: [123] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL of the server'),
      v.metadata({ examples: ['a string value'] }),
    ),
  }),
  v.description('Settings to access a validation authority server'),
)

export type ValidationAuthority = v.InferOutput<typeof ValidationAuthoritySchema>

export const WhebhookConfigSchema = v.pipe(
  v.pipe(
    v.looseObject({
      headers: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Optional headers'),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
          v.description('URLs of the webhook'),
        ),
      ),
    }),
    v.check((input) => ['servers'].every((key) => key in input)),
  ),
  v.description('The configuration for webhook'),
)

export type WhebhookConfig = v.InferOutput<typeof WhebhookConfigSchema>

export const OtoroshiAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiApikeysHandler = defineHandler({ response: v.array(ApiKeySchema) })

export const getApiAuthsHandler = defineHandler({
  response: v.array(
    v.union([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  ),
})

export const postApiAuthsHandler = defineHandler({
  json: v.union([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
  response: v.union([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
})

export const getApiAuthsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.union([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
})

export const putApiAuthsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.union([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
  response: v.union([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
})

export const deleteApiAuthsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DeletedSchema,
})

export const patchApiAuthsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: PatchSchema,
  response: v.union([
    LdapAuthModuleConfigSchema,
    InMemoryAuthModuleConfigSchema,
    GenericOauth2ModuleConfigSchema,
  ]),
})

export const getApiCertificatesHandler = defineHandler({ response: v.array(CertificateSchema) })

export const postApiCertificatesHandler = defineHandler({
  json: CertificateSchema,
  response: CertificateSchema,
})

export const getApiCertificatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CertificateSchema,
})

export const putApiCertificatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CertificateSchema,
  response: CertificateSchema,
})

export const deleteApiCertificatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DeletedSchema,
})

export const patchApiCertificatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: PatchSchema,
  response: CertificateSchema,
})

export const getApiClientValidatorsHandler = defineHandler({
  response: v.array(ValidationAuthoritySchema),
})

export const postApiClientValidatorsHandler = defineHandler({
  json: ValidationAuthoritySchema,
  response: ValidationAuthoritySchema,
})

export const getApiClientValidatorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ValidationAuthoritySchema,
})

export const putApiClientValidatorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ValidationAuthoritySchema,
  response: ValidationAuthoritySchema,
})

export const deleteApiClientValidatorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DeletedSchema,
})

export const patchApiClientValidatorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: PatchSchema,
  response: ValidationAuthoritySchema,
})

export const getApiDataExporterConfigsHandler = defineHandler({
  response: v.array(DataExporterConfigSchema),
})

export const postApiDataExporterConfigsHandler = defineHandler({
  json: DataExporterConfigSchema,
  response: DataExporterConfigSchema,
})

export const putApiDataExporterConfigsBulkHandler = defineHandler({
  response: v.array(
    v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.boolean(),
            v.description('Data exporter id'),
            v.metadata({ examples: [true] }),
          ),
          status: v.pipe(v.literal('200'), v.description('Status')),
          updated: v.pipe(
            v.boolean(),
            v.description('Whether the action was carried out correctly or not'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      v.description('The bulk response'),
    ),
  ),
})

export const postApiDataExporterConfigsBulkHandler = defineHandler({
  response: v.array(
    v.pipe(
      v.partial(
        v.object({
          created: v.pipe(
            v.boolean(),
            v.description('Whether the action was carried out correctly or not'),
            v.metadata({ examples: [true] }),
          ),
          id: v.pipe(
            v.boolean(),
            v.description('Data exporter id'),
            v.metadata({ examples: [true] }),
          ),
          status: v.pipe(v.literal('201'), v.description('Status')),
        }),
      ),
      v.description('The bulk response'),
    ),
  ),
})

export const deleteApiDataExporterConfigsBulkHandler = defineHandler({
  response: v.array(
    v.pipe(
      v.partial(
        v.object({
          deleted: v.pipe(
            v.boolean(),
            v.description('Whether the action was carried out correctly or not'),
            v.metadata({ examples: [true] }),
          ),
          id: v.pipe(
            v.boolean(),
            v.description('Data exporter id'),
            v.metadata({ examples: [true] }),
          ),
          status: v.pipe(v.literal('200'), v.description('Status')),
        }),
      ),
      v.description('The bulk response'),
    ),
  ),
})

export const patchApiDataExporterConfigsBulkHandler = defineHandler({
  response: v.array(
    v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.boolean(),
            v.description('Data exporter id'),
            v.metadata({ examples: [true] }),
          ),
          status: v.pipe(v.literal('200'), v.description('Status')),
          updated: v.pipe(
            v.boolean(),
            v.description('Whether the action was carried out correctly or not'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      v.description('The bulk response'),
    ),
  ),
})

export const getApiDataExporterConfigsTemplateHandler = defineHandler({
  query: v.partial(v.object({ type: v.string() })),
  response: DataExporterConfigSchema,
})

export const getApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: v.object({ dataExporterConfigId: v.string() }),
  response: DataExporterConfigSchema,
})

export const putApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: v.object({ dataExporterConfigId: v.string() }),
  json: DataExporterConfigSchema,
  response: DataExporterConfigSchema,
})

export const deleteApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: v.object({ dataExporterConfigId: v.string() }),
  response: DeletedSchema,
})

export const patchApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: v.object({ dataExporterConfigId: v.string() }),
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

export const getApiGroupsHandler = defineHandler({ response: v.array(GroupSchema) })

export const postApiGroupsHandler = defineHandler({ json: GroupSchema, response: GroupSchema })

export const getApiGroupsGroupIdApikeysHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  response: v.array(ApiKeySchema),
})

export const postApiGroupsGroupIdApikeysHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  json: ApiKeySchema,
  response: ApiKeySchema,
})

export const getApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: v.object({ groupId: v.string(), clientId: v.string() }),
  response: ApiKeySchema,
})

export const putApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: v.object({ groupId: v.string(), clientId: v.string() }),
  json: ApiKeySchema,
  response: ApiKeySchema,
})

export const deleteApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: v.object({ groupId: v.string(), clientId: v.string() }),
  response: DeletedSchema,
})

export const patchApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: v.object({ groupId: v.string(), clientId: v.string() }),
  json: PatchSchema,
  response: ApiKeySchema,
})

export const getApiGroupsGroupIdApikeysClientIdQuotasHandler = defineHandler({
  param: v.object({ groupId: v.string(), clientId: v.string() }),
  response: QuotasSchema,
})

export const deleteApiGroupsGroupIdApikeysClientIdQuotasHandler = defineHandler({
  param: v.object({ groupId: v.string(), clientId: v.string() }),
  response: QuotasSchema,
})

export const getApiGroupsServiceGroupIdHandler = defineHandler({
  param: v.object({ serviceGroupId: v.string() }),
  response: GroupSchema,
})

export const putApiGroupsServiceGroupIdHandler = defineHandler({
  param: v.object({ serviceGroupId: v.string() }),
  json: GroupSchema,
  response: GroupSchema,
})

export const deleteApiGroupsServiceGroupIdHandler = defineHandler({
  param: v.object({ serviceGroupId: v.string() }),
  response: DeletedSchema,
})

export const patchApiGroupsServiceGroupIdHandler = defineHandler({
  param: v.object({ serviceGroupId: v.string() }),
  json: PatchSchema,
  response: GroupSchema,
})

export const getApiGroupsServiceGroupIdServicesHandler = defineHandler({
  param: v.object({ serviceGroupId: v.string() }),
  response: v.array(ApiKeySchema),
})

export const postApiImportHandler = defineHandler({
  json: ImportExportSchema,
  response: DoneSchema,
})

export const getApiLiveHandler = defineHandler({ response: StatsSchema })

export const getApiLiveIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatsSchema,
})

export const getApiOtoroshiJsonHandler = defineHandler({ response: ImportExportSchema })

export const postApiOtoroshiJsonHandler = defineHandler({
  json: ImportExportSchema,
  response: DoneSchema,
})

export const getApiScriptsHandler = defineHandler({ response: v.array(ScriptSchema) })

export const postApiScriptsHandler = defineHandler({ json: ScriptSchema, response: ScriptSchema })

export const postApiScriptsCompileHandler = defineHandler({
  json: ScriptSchema,
  response: ScriptCompilationResultSchema,
})

export const getApiScriptsScriptIdHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
  response: ScriptSchema,
})

export const putApiScriptsScriptIdHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
  json: ScriptSchema,
  response: ScriptSchema,
})

export const deleteApiScriptsScriptIdHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
  response: DeletedSchema,
})

export const patchApiScriptsScriptIdHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
  json: PatchSchema,
  response: ScriptSchema,
})

export const getApiServicesHandler = defineHandler({ response: v.array(ServiceSchema) })

export const postApiServicesHandler = defineHandler({
  json: ServiceSchema,
  response: ServiceSchema,
})

export const getApiServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: ServiceSchema,
})

export const putApiServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: ServiceSchema,
  response: ServiceSchema,
})

export const deleteApiServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: DeletedSchema,
})

export const patchApiServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: PatchSchema,
  response: ServiceSchema,
})

export const getApiServicesServiceIdApikeysHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: v.array(ApiKeySchema),
})

export const postApiServicesServiceIdApikeysHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: ApiKeySchema,
  response: ApiKeySchema,
})

export const getApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: v.object({ serviceId: v.string(), clientId: v.string() }),
  response: ApiKeySchema,
})

export const putApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: v.object({ serviceId: v.string(), clientId: v.string() }),
  json: ApiKeySchema,
  response: ApiKeySchema,
})

export const deleteApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: v.object({ serviceId: v.string(), clientId: v.string() }),
  response: DeletedSchema,
})

export const patchApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: v.object({ serviceId: v.string(), clientId: v.string() }),
  json: PatchSchema,
  response: ApiKeySchema,
})

export const getApiServicesServiceIdApikeysClientIdGroupHandler = defineHandler({
  param: v.object({ serviceId: v.string(), clientId: v.string() }),
  response: GroupSchema,
})

export const getApiServicesServiceIdApikeysClientIdQuotasHandler = defineHandler({
  param: v.object({ serviceId: v.string(), clientId: v.string() }),
  response: QuotasSchema,
})

export const deleteApiServicesServiceIdApikeysClientIdQuotasHandler = defineHandler({
  param: v.object({ serviceId: v.string(), clientId: v.string() }),
  response: QuotasSchema,
})

export const getApiServicesServiceIdTargetsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: v.array(TargetSchema),
})

export const postApiServicesServiceIdTargetsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: TargetSchema,
  response: v.array(TargetSchema),
})

export const deleteApiServicesServiceIdTargetsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: v.array(TargetSchema),
})

export const patchApiServicesServiceIdTargetsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: PatchSchema,
  response: v.array(TargetSchema),
})

export const getApiServicesServiceIdTemplateHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: ErrorTemplateSchema,
})

export const putApiServicesServiceIdTemplateHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: ErrorTemplateSchema,
  response: ErrorTemplateSchema,
})

export const postApiServicesServiceIdTemplateHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: ErrorTemplateSchema,
  response: ErrorTemplateSchema,
})

export const deleteApiServicesServiceIdTemplateHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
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

export const getApiSnowmonkeyOutagesHandler = defineHandler({ response: v.array(OutageSchema) })

export const deleteApiSnowmonkeyOutagesHandler = defineHandler({ response: DoneSchema })

export const getApiVerifiersHandler = defineHandler({ response: v.array(GlobalJwtVerifierSchema) })

export const postApiVerifiersHandler = defineHandler({
  json: GlobalJwtVerifierSchema,
  response: GlobalJwtVerifierSchema,
})

export const getApiVerifiersVerifierIdHandler = defineHandler({
  param: v.object({ verifierId: v.string() }),
  response: GlobalJwtVerifierSchema,
})

export const putApiVerifiersVerifierIdHandler = defineHandler({
  param: v.object({ verifierId: v.string() }),
  json: GlobalJwtVerifierSchema,
  response: GlobalJwtVerifierSchema,
})

export const deleteApiVerifiersVerifierIdHandler = defineHandler({
  param: v.object({ verifierId: v.string() }),
  response: DeletedSchema,
})

export const patchApiVerifiersVerifierIdHandler = defineHandler({
  param: v.object({ verifierId: v.string() }),
  json: PatchSchema,
  response: GlobalJwtVerifierSchema,
})

export const getHealthHandler = defineHandler({ response: OtoroshiHealthSchema })

export const getLinesHandler = defineHandler({ response: EnvironmentSchema })

export const getLinesLineServicesHandler = defineHandler({
  param: v.object({ line: v.string() }),
  response: v.array(ServiceSchema),
})

export const getNewApikeyHandler = defineHandler({ response: ApiKeySchema })

export const getNewGroupHandler = defineHandler({ response: GroupSchema })

export const getNewServiceHandler = defineHandler({ response: ServiceSchema })
