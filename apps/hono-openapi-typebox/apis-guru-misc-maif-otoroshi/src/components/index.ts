import { Type, type Static } from 'typebox'

export const ApiKeySchema = Type.Object(
  {
    authorizedEntities: Type.Array(Type.String({ examples: ['a string value'] }), {
      description:
        'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
      examples: [['a string value']],
    }),
    clientId: Type.String({
      description:
        'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
      examples: ['a string value'],
    }),
    clientName: Type.String({
      description: 'The name of the api key, for humans ;-)',
      examples: ['a string value'],
    }),
    clientSecret: Type.String({
      description:
        'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
      examples: ['a string value'],
    }),
    dailyQuota: Type.Optional(
      Type.Integer({ description: 'Authorized number of calls per day', examples: [123] }),
    ),
    enabled: Type.Boolean({
      description:
        "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
      examples: [true],
    }),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Bunch of metadata for the key',
        examples: [{ key: 'value' }],
      }),
    ),
    monthlyQuota: Type.Optional(
      Type.Integer({ description: 'Authorized number of calls per month', examples: [123] }),
    ),
    throttlingQuota: Type.Optional(
      Type.Integer({
        description: 'Authorized number of calls per second, measured on 10 seconds',
        examples: [123],
      }),
    ),
  },
  {
    ref: 'ApiKey',
    description:
      'An Otoroshi Api Key. An Api Key is defined for a group of services to allow usage of the same Api Key for multiple services.',
  },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const Auth0ConfigSchema = Type.Object(
  {
    callbackUrl: Type.String({ description: 'Auth0 callback URL', examples: ['a string value'] }),
    clientId: Type.String({ description: 'Auth0 client id', examples: ['a string value'] }),
    clientSecret: Type.String({ description: 'Auth0 client secret', examples: ['a string value'] }),
    domain: Type.String({ description: 'Auth0 domain', examples: ['a string value'] }),
  },
  { ref: 'Auth0Config', description: 'Configuration for Auth0 domain' },
)

export type Auth0Config = Static<typeof Auth0ConfigSchema>

export const BadResponseSchema = Type.Object(
  {
    body: Type.String({
      description: 'The body of the HTTP response',
      examples: ['a string value'],
    }),
    headers: Type.Record(Type.String(), Type.String(), {
      description: 'The HTTP headers of the response',
      examples: [{ key: 'value' }],
    }),
    status: Type.Integer({ description: 'The HTTP status for the response', examples: [123123] }),
  },
  {
    ref: 'BadResponse',
    description: 'An HTTP response that is not supposed to be returned by a service',
  },
)

export type BadResponse = Static<typeof BadResponseSchema>

export const BadResponsesFaultConfigSchema = Type.Object(
  {
    ratio: Type.Number({
      description:
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
      examples: [42.2],
    }),
    responses: Type.Array(BadResponseSchema, { description: 'The possibles responses' }),
  },
  { ref: 'BadResponsesFaultConfig', description: 'Config for bad requests injection fault' },
)

export type BadResponsesFaultConfig = Static<typeof BadResponsesFaultConfigSchema>

export const TargetSchema = Type.Object(
  {
    host: Type.String({
      description:
        'The host on which the HTTP call will be forwarded. Can be a domain name, or an IP address. Can also have a port',
      examples: ['www.google.com'],
    }),
    scheme: Type.String({
      description: 'The protocol used for communication. Can be http or https',
      examples: ['a string value'],
    }),
  },
  {
    ref: 'Target',
    description:
      'A Target is where an HTTP call will be forwarded in the end from a service domain',
  },
)

export type Target = Static<typeof TargetSchema>

export const CanarySchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Use canary mode for this service', examples: [true] }),
    root: Type.String({
      description:
        "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
      examples: ['a string value'],
    }),
    targets: Type.Array(TargetSchema, {
      description:
        'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
    }),
    traffic: Type.Integer({
      description: 'Ratio of traffic that will be sent to canary targets.',
      examples: [123123],
    }),
  },
  { ref: 'Canary', description: 'The configuration of the canary mode for a service descriptor' },
)

export type Canary = Static<typeof CanarySchema>

export const CertificateSchema = Type.Object(
  {
    autoRenew: Type.String({
      description: 'Allow Otoroshi to renew the certificate (if self signed)',
      examples: ['a string value'],
    }),
    ca: Type.String({
      description: 'Certificate is a CA (read only)',
      examples: ['a string value'],
    }),
    caRef: Type.String({
      description: 'Reference for a CA certificate in otoroshi',
      examples: ['a string value'],
    }),
    chain: Type.String({
      description: 'Certificate chain of trust in PEM format',
      examples: ['a string value'],
    }),
    domain: Type.String({
      description: 'Domain of the certificate (read only)',
      examples: ['a string value'],
    }),
    from: Type.String({ description: 'Start date of validity', examples: ['a string value'] }),
    id: Type.String({ description: 'Id of the certificate', examples: ['a string value'] }),
    privateKey: Type.String({
      description: 'PKCS8 private key in PEM format',
      examples: ['a string value'],
    }),
    selfSigned: Type.String({
      description: 'Certificate is self signed  read only)',
      examples: ['a string value'],
    }),
    subject: Type.String({
      description: 'Subject of the certificate (read only)',
      examples: ['a string value'],
    }),
    to: Type.String({ description: 'End date of validity', examples: ['a string value'] }),
    valid: Type.String({
      description: 'Certificate is valid (read only)',
      examples: ['a string value'],
    }),
  },
  { ref: 'Certificate', description: 'A SSL/TLS X509 certificate' },
)

export type Certificate = Static<typeof CertificateSchema>

export const LargeRequestFaultConfigSchema = Type.Object(
  {
    additionalRequestSize: Type.Integer({
      description:
        'The size added to the request body in bytes. Added payload will be spaces only.',
      examples: [123123],
    }),
    ratio: Type.Number({
      description:
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
      examples: [42.2],
    }),
  },
  { ref: 'LargeRequestFaultConfig', description: 'Config for large request injection fault' },
)

export type LargeRequestFaultConfig = Static<typeof LargeRequestFaultConfigSchema>

export const LargeResponseFaultConfigSchema = Type.Object(
  {
    additionalRequestSize: Type.Optional(
      Type.Integer({
        description:
          'The size added to the response body in bytes. Added payload will be spaces only.',
        examples: [123123],
      }),
    ),
    ratio: Type.Number({
      description:
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
      examples: [42.2],
    }),
    additionalResponseSize: Type.Unknown(),
  },
  { ref: 'LargeResponseFaultConfig', description: 'Config for large response injection fault' },
)

export type LargeResponseFaultConfig = Static<typeof LargeResponseFaultConfigSchema>

export const LatencyInjectionFaultConfigSchema = Type.Object(
  {
    from: Type.Integer({
      description: 'The start range of latency added to the request',
      examples: [123123],
    }),
    ratio: Type.Number({
      description:
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
      examples: [42.2],
    }),
    to: Type.Integer({
      description: 'The end range of latency added to the request',
      examples: [123123],
    }),
  },
  { ref: 'LatencyInjectionFaultConfig', description: 'Config for large latency injection fault' },
)

export type LatencyInjectionFaultConfig = Static<typeof LatencyInjectionFaultConfigSchema>

export const ChaosConfigSchema = Type.Object(
  {
    badResponsesFaultConfig: Type.Optional(BadResponsesFaultConfigSchema),
    enabled: Type.Boolean({
      description: 'Whether or not this config is enabled',
      examples: [true],
    }),
    largeRequestFaultConfig: Type.Optional(LargeRequestFaultConfigSchema),
    largeResponseFaultConfig: Type.Optional(LargeResponseFaultConfigSchema),
    latencyInjectionFaultConfig: Type.Optional(LatencyInjectionFaultConfigSchema),
  },
  {
    ref: 'ChaosConfig',
    description: 'Configuration for the faults that can be injected in requests',
  },
)

export type ChaosConfig = Static<typeof ChaosConfigSchema>

export const CleverSettingsSchema = Type.Object(
  {
    consumerKey: Type.String({
      description: 'CleverCloud consumer key',
      examples: ['a string value'],
    }),
    consumerSecret: Type.String({
      description: 'CleverCloud consumer token',
      examples: ['a string value'],
    }),
    orgaId: Type.String({
      description: 'CleverCloud organization id',
      examples: ['a string value'],
    }),
    secret: Type.String({ description: 'CleverCloud oauth secret', examples: ['a string value'] }),
    token: Type.String({ description: 'CleverCloud oauth token', examples: ['a string value'] }),
  },
  { ref: 'CleverSettings', description: 'Configuration for CleverCloud client' },
)

export type CleverSettings = Static<typeof CleverSettingsSchema>

export const ClientConfigSchema = Type.Object(
  {
    backoffFactor: Type.Integer({
      description: 'Specify the factor to multiply the delay for each retry',
      examples: [123123],
    }),
    callTimeout: Type.Integer({
      description: 'Specify how long each call should last at most in milliseconds',
      examples: [123123],
    }),
    globalTimeout: Type.Integer({
      description:
        'Specify how long the global call (with retries) should last at most in milliseconds',
      examples: [123123],
    }),
    maxErrors: Type.Integer({
      description: 'Specify how many errors can pass before opening the circuit breaker',
      examples: [123123],
    }),
    retries: Type.Integer({
      description:
        'Specify how many times the client will try to fetch the result of the request after an error before giving up.',
      examples: [123123],
    }),
    retryInitialDelay: Type.Integer({
      description:
        'Specify the delay between two retries. Each retry, the delay is multiplied by the backoff factor',
      examples: [123123],
    }),
    sampleInterval: Type.Integer({
      description:
        'Specify the sliding window time for the circuit breaker in milliseconds, after this time, error count will be reseted',
      examples: [123123],
    }),
    useCircuitBreaker: Type.Boolean({
      description:
        'Use a circuit breaker to avoid cascading failure when calling chains of services. Highly recommended !',
      examples: [true],
    }),
  },
  {
    ref: 'ClientConfig',
    description: 'The configuration of the circuit breaker for a service descriptor',
  },
)

export type ClientConfig = Static<typeof ClientConfigSchema>

export const ConsoleDataExporterConfigSchema = Type.Object({}, { ref: 'ConsoleDataExporterConfig' })

export type ConsoleDataExporterConfig = Static<typeof ConsoleDataExporterConfigSchema>

export const CorsSettingsSchema = Type.Object(
  {
    allowCredentials: Type.Boolean({ description: 'Allow to pass credentials', examples: [true] }),
    allowHeaders: Type.Array(Type.String({ examples: ['a string value'] }), {
      description: 'The cors allowed headers',
    }),
    allowMethods: Type.Array(Type.String({ examples: ['a string value'] }), {
      description: 'The cors allowed methods',
    }),
    allowOrigin: Type.String({
      description: 'The cors allowed origin',
      examples: ['a string value'],
    }),
    enabled: Type.Boolean({ description: 'Whether or not cors is enabled', examples: [true] }),
    excludedPatterns: Type.Array(Type.String({ examples: ['a string value'] }), {
      description: 'The cors excluded patterns',
    }),
    exposeHeaders: Type.Array(Type.String({ examples: ['a string value'] }), {
      description: 'The cors exposed header',
    }),
    maxAge: Type.Integer({ description: 'Cors max age', examples: [123123] }),
  },
  { ref: 'CorsSettings', description: 'The configuration for cors support' },
)

export type CorsSettings = Static<typeof CorsSettingsSchema>

export const CustomDataExporterConfigSchema = Type.Object(
  {
    config: Type.Record(Type.String(), Type.String(), {
      description: 'Custom data exporter config',
      examples: [{ key: 'value' }],
    }),
    ref: Type.String({ description: 'Script Ref', examples: ['a string value'] }),
  },
  { ref: 'CustomDataExporterConfig' },
)

export type CustomDataExporterConfig = Static<typeof CustomDataExporterConfigSchema>

export const ElasticConfigSchema = Type.Object(
  {
    clusterUri: Type.String({
      description: 'URL of the elastic cluster',
      examples: ['a string value'],
    }),
    headers: Type.Record(Type.String(), Type.String(), {
      description: 'Additionnal http headers',
      examples: [{ key: 'value' }],
    }),
    index: Type.String({
      description: 'Index for events. Default is otoroshi-events',
      examples: ['a string value'],
    }),
    password: Type.String({ description: 'Optional password', examples: ['a string value'] }),
    type: Type.String({
      description: 'Type of events. Default is event',
      examples: ['a string value'],
    }),
    user: Type.String({ description: 'Optional user', examples: ['a string value'] }),
  },
  { ref: 'ElasticConfig', description: 'The configuration for elastic access' },
)

export type ElasticConfig = Static<typeof ElasticConfigSchema>

export const KafkaConfigSchema = Type.Object(
  {
    keyPass: Type.Optional(
      Type.String({ description: 'Optional keypass', examples: ['a string value'] }),
    ),
    keyStore: Type.Optional(
      Type.String({ description: 'Optional path to keystore', examples: ['a string value'] }),
    ),
    servers: Type.Array(Type.String({ examples: ['a string value'] }), {
      description: 'URLs of the kafka servers',
    }),
    topic: Type.Optional(
      Type.String({
        description: 'Optional kafka topic (otoroshi-events by default)',
        examples: ['a string value'],
      }),
    ),
    trustore: Type.Optional(
      Type.String({ description: 'Optional path to trustore', examples: ['a string value'] }),
    ),
  },
  { ref: 'KafkaConfig', description: 'The configuration for kafka access' },
)

export type KafkaConfig = Static<typeof KafkaConfigSchema>

export const PulsarDataExporterConfigSchema = Type.Object(
  {
    namespace: Type.String({ description: 'Namespace', examples: ['a string value'] }),
    tenant: Type.String({ description: 'Tenant', examples: ['a string value'] }),
    topic: Type.String({ description: 'Topic', examples: ['a string value'] }),
    uri: Type.Array(Type.String({ examples: ['a string value'] }), {
      description: 'URI of the pulsar server',
    }),
  },
  { ref: 'PulsarDataExporterConfig', description: 'The configuration for kafka access' },
)

export type PulsarDataExporterConfig = Static<typeof PulsarDataExporterConfigSchema>

export const FileDataExporterConfigSchema = Type.Object(
  { path: Type.String({ description: 'Path to file', examples: ['a string value'] }) },
  { ref: 'FileDataExporterConfig' },
)

export type FileDataExporterConfig = Static<typeof FileDataExporterConfigSchema>

export const MailerGenericExporterConfigSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional headers',
        examples: [{ key: 'value' }],
      }),
    ),
    to: Type.Optional(
      Type.Array(Type.String({ examples: ['a string value'] }), {
        description: 'Email adresses of recipents',
      }),
    ),
    type: Type.Literal('generic', { description: 'Type of mailer' }),
    url: Type.Optional(Type.String({ description: 'Url of mailer', examples: ['a string value'] })),
  },
  { ref: 'MailerGenericExporterConfig' },
)

export type MailerGenericExporterConfig = Static<typeof MailerGenericExporterConfigSchema>

export const MailerConsoleExporterConfigSchema = Type.Object(
  { type: Type.Optional(Type.Literal('generic', { description: 'Type of mailer' })) },
  { ref: 'MailerConsoleExporterConfig' },
)

export type MailerConsoleExporterConfig = Static<typeof MailerConsoleExporterConfigSchema>

export const MailerMailgunExporterConfigSchema = Type.Object(
  {
    apiKey: Type.Optional(
      Type.String({ description: 'Mailgun apiKey', examples: ['a string value'] }),
    ),
    domain: Type.Optional(
      Type.String({ description: 'Mailgun domain', examples: ['a string value'] }),
    ),
    eu: Type.Optional(
      Type.Boolean({ description: 'Whether the mailgun server is european', examples: [true] }),
    ),
    to: Type.Optional(
      Type.Array(Type.String({ format: 'email', examples: ['admin@otoroshi.io'] }), {
        description: 'Email adresses of recipents',
      }),
    ),
    type: Type.Literal('mailgun', { description: 'Type of mailer' }),
  },
  { ref: 'MailerMailgunExporterConfig' },
)

export type MailerMailgunExporterConfig = Static<typeof MailerMailgunExporterConfigSchema>

export const MailerMailjetExporterConfigSchema = Type.Object(
  {
    apiKeyPrivate: Type.Optional(
      Type.String({ description: 'Mailjet private apiKey', examples: ['a string value'] }),
    ),
    apiKeyPublic: Type.Optional(
      Type.String({ description: 'Mailjet public apiKey', examples: ['a string value'] }),
    ),
    to: Type.Optional(
      Type.Array(Type.String({ format: 'email', examples: ['admin@otoroshi.io'] }), {
        description: 'Email adresses of recipents',
      }),
    ),
    type: Type.Literal('mailjet', { description: 'Type of mailer' }),
  },
  { ref: 'MailerMailjetExporterConfig' },
)

export type MailerMailjetExporterConfig = Static<typeof MailerMailjetExporterConfigSchema>

export const MailerSendgridExporterConfigSchema = Type.Object(
  {
    apiKeyPublic: Type.Optional(
      Type.String({ description: 'Sendgrid apiKey', examples: ['a string value'] }),
    ),
    to: Type.Optional(
      Type.Array(Type.String({ format: 'email', examples: ['admin@otoroshi.io'] }), {
        description: 'Email adresses of recipents',
      }),
    ),
    type: Type.Literal('sendgrid', { description: 'Type of mailer' }),
  },
  { ref: 'MailerSendgridExporterConfig' },
)

export type MailerSendgridExporterConfig = Static<typeof MailerSendgridExporterConfigSchema>

export const FilteringSchema = Type.Object(
  {
    exclude: Type.Optional(
      Type.Array(Type.Record(Type.String(), Type.String(), { examples: [{ key: 'value' }] }), {
        description: 'Excluding pattern',
      }),
    ),
    include: Type.Optional(
      Type.Array(Type.Record(Type.String(), Type.String(), { examples: [{ key: 'value' }] }), {
        description: 'Including pattern',
      }),
    ),
    'include, exclude': Type.Unknown(),
  },
  { ref: 'Filtering' },
)

export type Filtering = Static<typeof FilteringSchema>

export const LocationSchema = Type.Object(
  {
    teams: Type.Array(Type.Record(Type.String(), Type.String(), { examples: [{ key: 'value' }] }), {
      description: 'Team ids',
    }),
    tenant: Type.String({ description: 'Tenant id', examples: ['a string value'] }),
  },
  { ref: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const DataExporterConfigSchema = Type.Object(
  {
    bufferSize: Type.Optional(Type.Integer({ description: 'buffer size', examples: [123123] })),
    config: Type.Optional(
      Type.Union(
        [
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
        ],
        { description: 'Data Exporter config' },
      ),
    ),
    desc: Type.Optional(Type.String({ description: 'Description', examples: ['a string value'] })),
    enabled: Type.Optional(Type.String({ description: 'Boolean', examples: ['a string value'] })),
    filtering: Type.Optional(FilteringSchema),
    groupDuration: Type.Optional(Type.Integer({ description: 'duration', examples: [123] })),
    groupSize: Type.Optional(Type.Integer({ description: 'Group size', examples: [123123] })),
    id: Type.Optional(Type.String({ description: 'Id', examples: ['a string value'] })),
    jsonWorkers: Type.Optional(Type.Integer({ description: 'nb workers', examples: [123123] })),
    location: Type.Optional(LocationSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Metadata',
        examples: [{ key: 'value' }],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name', examples: ['a string value'] })),
    projection: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'projection',
        examples: [{ key: 'value' }],
      }),
    ),
    sendWorkers: Type.Optional(Type.Integer({ description: 'send workers', examples: [123123] })),
    typ: Type.Optional(
      Type.Union(
        [
          Type.Literal('kafka'),
          Type.Literal('pulsar'),
          Type.Literal('file'),
          Type.Literal('mailer'),
          Type.Literal('elastic'),
          Type.Literal('console'),
          Type.Literal('custom'),
        ],
        { description: 'Type of data exporter' },
      ),
    ),
  },
  { ref: 'DataExporterConfig', description: 'Settings to export Otorshi events' },
)

export type DataExporterConfig = Static<typeof DataExporterConfigSchema>

export const DeletedSchema = Type.Object(
  { deleted: Type.Boolean({ examples: [true] }) },
  { ref: 'Deleted' },
)

export type Deleted = Static<typeof DeletedSchema>

export const DoneSchema = Type.Object({ done: Type.Boolean({ examples: [true] }) }, { ref: 'Done' })

export type Done = Static<typeof DoneSchema>

export const ESAlgoSettingsSchema = Type.Object(
  {
    privateKey: Type.Optional(
      Type.String({
        description: 'The private key for the RSA function',
        examples: ['a string value'],
      }),
    ),
    publicKey: Type.String({
      description: 'The public key for the RSA function',
      examples: ['a string value'],
    }),
    size: Type.Integer({
      description: 'Size for SHA function. can be 256, 384 or 512',
      examples: [123123],
    }),
    type: Type.String({
      description: 'String with value ESAlgoSettings',
      examples: ['a string value'],
    }),
  },
  { ref: 'ESAlgoSettings', description: 'Settings for an EC + SHA signing algorithm' },
)

export type ESAlgoSettings = Static<typeof ESAlgoSettingsSchema>

export const EnvironmentSchema = Type.String({
  ref: 'Environment',
  description: 'The name of the environment for service descriptors',
  examples: ['prod'],
})

export type Environment = Static<typeof EnvironmentSchema>

export const ErrorTemplateSchema = Type.Object(
  {
    messages: Type.Record(Type.String(), Type.String(), {
      description: 'Map for custom messages',
      examples: [{ key: 'value' }],
    }),
    serviceId: Type.String({
      description: 'The Id of the service for which the error template is enabled',
      examples: ['a string value'],
    }),
    template40x: Type.String({
      description: 'The html template for 40x errors',
      examples: ['a string value'],
    }),
    template50x: Type.String({
      description: 'The html template for 50x errors',
      examples: ['a string value'],
    }),
    templateBuild: Type.String({
      description: 'The html template for build page',
      examples: ['a string value'],
    }),
    templateMaintenance: Type.String({
      description: 'The html template for maintenance page',
      examples: ['a string value'],
    }),
  },
  { ref: 'ErrorTemplate', description: 'Error templates for a service descriptor' },
)

export type ErrorTemplate = Static<typeof ErrorTemplateSchema>

export const ExposedApiSchema = Type.Object(
  {
    exposeApi: Type.Boolean({
      description: 'Whether or not the current service expose an API with an Open API descriptor',
      examples: [true],
    }),
    openApiDescriptorUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of the Open API descriptor',
        examples: ['http://www.google.com'],
      }),
    ),
  },
  { ref: 'ExposedApi', description: 'The Open API configuration for your service (if one)' },
)

export type ExposedApi = Static<typeof ExposedApiSchema>

export const HSAlgoSettingsSchema = Type.Object(
  {
    secret: Type.String({
      description: 'The secret value for the HMAC function',
      examples: ['a string value'],
    }),
    size: Type.Integer({
      description: 'Size for SHA function. can be 256, 384 or 512',
      examples: [123123],
    }),
    type: Type.String({
      description: 'String with value HSAlgoSettings',
      examples: ['a string value'],
    }),
  },
  { ref: 'HSAlgoSettings', description: 'Settings for an HMAC + SHA signing algorithm' },
)

export type HSAlgoSettings = Static<typeof HSAlgoSettingsSchema>

export const RSAlgoSettingsSchema = Type.Object(
  {
    privateKey: Type.Optional(
      Type.String({
        description: 'The private key for the RSA function',
        examples: ['a string value'],
      }),
    ),
    publicKey: Type.String({
      description: 'The public key for the RSA function',
      examples: ['a string value'],
    }),
    size: Type.Integer({
      description: 'Size for SHA function. can be 256, 384 or 512',
      examples: [123123],
    }),
    type: Type.String({
      description: 'String with value RSAlgoSettings',
      examples: ['a string value'],
    }),
  },
  { ref: 'RSAlgoSettings', description: 'Settings for an HMAC + SHA signing algorithm' },
)

export type RSAlgoSettings = Static<typeof RSAlgoSettingsSchema>

export const JWKSAlgoSettingsSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The headers for the http call',
        examples: [{ key: 'value' }],
      }),
    ),
    kty: Type.Optional(
      Type.String({ description: 'The type of key: RSA or EC', examples: ['a string value'] }),
    ),
    timeout: Type.Optional(
      Type.Integer({ description: 'The timeout of the http call', examples: [123] }),
    ),
    ttl: Type.Optional(Type.Integer({ description: 'The ttl of the keyset', examples: [123] })),
    type: Type.String({
      description: 'String with value JWKSAlgoSettings',
      examples: ['a string value'],
    }),
    url: Type.Optional(
      Type.String({ description: 'The url for the http call', examples: ['a string value'] }),
    ),
    size: Type.Unknown(),
    publicKey: Type.Unknown(),
  },
  { ref: 'JWKSAlgoSettings', description: 'Settings for a JWK set' },
)

export type JWKSAlgoSettings = Static<typeof JWKSAlgoSettingsSchema>

export const GenericOauth2ModuleConfigSchema = Type.Object(
  {
    accessTokenField: Type.String({
      description: 'Field name to get access token',
      examples: ['a string value'],
    }),
    authorizeUrl: Type.String({ description: 'OAuth authorize URL', examples: ['a string value'] }),
    callbackUrl: Type.String({
      description: 'Otoroshi callback URL',
      examples: ['a string value'],
    }),
    claims: Type.Optional(
      Type.String({ description: 'The claims of the token', examples: ['a string value'] }),
    ),
    clientId: Type.String({ description: 'OAuth Client id', examples: ['a string value'] }),
    clientSecret: Type.String({ description: 'OAuth Client secret', examples: ['a string value'] }),
    desc: Type.String({ description: 'Description of the config', examples: ['a string value'] }),
    emailField: Type.String({
      description: 'Field name to get email from user profile',
      examples: ['a string value'],
    }),
    id: Type.String({ description: 'Unique id of the config', examples: ['a string value'] }),
    jwtVerifier: Type.Optional(
      Type.Union(
        [HSAlgoSettingsSchema, RSAlgoSettingsSchema, ESAlgoSettingsSchema, JWKSAlgoSettingsSchema],
        { description: 'Algo. settings to verify JWT token' },
      ),
    ),
    loginUrl: Type.String({ description: 'OAuth login URL', examples: ['a string value'] }),
    logoutUrl: Type.String({ description: 'OAuth logout URL', examples: ['a string value'] }),
    name: Type.String({ description: 'Name of the config', examples: ['a string value'] }),
    nameField: Type.String({
      description: 'Field name to get name from user profile',
      examples: ['a string value'],
    }),
    oidConfig: Type.Optional(
      Type.String({ description: 'URL of the OIDC config. file', examples: ['a string value'] }),
    ),
    otoroshiDataField: Type.String({
      description:
        'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
      examples: ['a string value'],
    }),
    readProfileFromToken: Type.Optional(
      Type.Boolean({
        description: 'The user profile will be read from the JWT token in id_token',
        examples: [true],
      }),
    ),
    scope: Type.Optional(
      Type.String({ description: 'The scope of the token', examples: ['a string value'] }),
    ),
    sessionMaxAge: Type.Integer({ description: 'Max age of the session', examples: [123123] }),
    tokenUrl: Type.String({ description: 'OAuth token URL', examples: ['a string value'] }),
    type: Type.String({
      description: 'Type of settings. value is oauth2',
      examples: ['a string value'],
    }),
    useCookies: Type.Optional(
      Type.Boolean({ description: 'Use for redirection to actual service', examples: [true] }),
    ),
    useJson: Type.Optional(
      Type.Boolean({
        description: 'Use JSON or URL Form Encoded as payload with the OAuth provider',
        examples: [true],
      }),
    ),
    userInfoUrl: Type.String({
      description: 'OAuth userinfo to get user profile',
      examples: ['a string value'],
    }),
  },
  {
    ref: 'GenericOauth2ModuleConfig',
    description: 'Settings to authenticate users using a generic OAuth2 provider',
  },
)

export type GenericOauth2ModuleConfig = Static<typeof GenericOauth2ModuleConfigSchema>

export const WebhookSchema = Type.Object(
  {
    headers: Type.Record(Type.String(), Type.String(), {
      description: 'Headers to authorize the call or whatever',
      examples: [{ key: 'value' }],
    }),
    url: Type.String({
      format: 'uri',
      description: 'The URL where events are posted',
      examples: ['http://www.google.com'],
    }),
  },
  { ref: 'Webhook', description: 'A callback URL where events are posted' },
)

export type Webhook = Static<typeof WebhookSchema>

export const IpFilteringSchema = Type.Object(
  {
    blacklist: Type.Array(Type.String({ format: 'ipv4', examples: ['192.192.192.192'] }), {
      description: 'Blacklisted IP addresses',
    }),
    whitelist: Type.Array(Type.String({ format: 'ipv4', examples: ['192.192.192.192'] }), {
      description: 'Whitelisted IP addresses',
    }),
  },
  {
    ref: 'IpFiltering',
    description: 'The filtering configuration block for a service of globally.',
  },
)

export type IpFiltering = Static<typeof IpFilteringSchema>

export const MailerSettingsSchema = Type.Object(
  {
    apiKey: Type.String({ description: 'Mailgun mailer api key', examples: ['a string value'] }),
    apiKeyPrivate: Type.Optional(
      Type.String({ description: 'Mailjet mailer private api key', examples: ['a string value'] }),
    ),
    apiKeyPublic: Type.Optional(
      Type.String({ description: 'Mailjet mailer public api key', examples: ['a string value'] }),
    ),
    domain: Type.String({ description: 'Mailgun mailer domain', examples: ['a string value'] }),
    eu: Type.Optional(
      Type.Boolean({ description: 'Mailgun mailer, use EU tenant api', examples: [true] }),
    ),
    header: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Generic mailer headers',
        examples: [{ key: 'value' }],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'Type of the mailer: console, generic, mailgun, mailjet',
        examples: ['a string value'],
      }),
    ),
    url: Type.Optional(
      Type.String({ description: 'Generic mailer url', examples: ['a string value'] }),
    ),
  },
  { ref: 'MailerSettings', description: 'Configuration for mailgun api client' },
)

export type MailerSettings = Static<typeof MailerSettingsSchema>

export const GlobalConfigSchema = Type.Object(
  {
    alertsEmails: Type.Array(Type.String({ format: 'email', examples: ['admin@otoroshi.io'] }), {
      description: 'Email addresses that will receive all Otoroshi alert events',
    }),
    alertsWebhooks: Type.Array(WebhookSchema, {
      description: 'Webhook that will receive all Otoroshi alert events',
    }),
    analyticsWebhooks: Type.Array(WebhookSchema, {
      description: 'Webhook that will receive all internal Otoroshi events',
    }),
    apiReadOnly: Type.Boolean({
      description: "If enabled, Admin API won't be able to write/update/delete entities",
      examples: [true],
    }),
    autoLinkToDefaultGroup: Type.Boolean({
      description:
        'If not defined, every new service descriptor will be added to the default group',
      examples: [true],
    }),
    backofficeAuth0Config: Type.Optional(Auth0ConfigSchema),
    cleverSettings: Type.Optional(CleverSettingsSchema),
    elasticReadsConfig: Type.Optional(ElasticConfigSchema),
    elasticWritesConfigs: Type.Optional(
      Type.Array(ElasticConfigSchema, { description: 'Configs. for Elastic writes' }),
    ),
    endlessIpAddresses: Type.Array(Type.String({ format: 'ipv4', examples: ['192.192.192.192'] }), {
      description:
        'IP addresses for which any request to Otoroshi will respond with 128 Gb of zeros',
    }),
    ipFiltering: IpFilteringSchema,
    limitConcurrentRequests: Type.Boolean({
      description: 'If enabled, Otoroshi will reject new request if too much at the same time',
      examples: [true],
    }),
    lines: Type.Optional(
      Type.Array(Type.String({ examples: ['a string value'] }), {
        description: 'Possibles lines for Otoroshi',
      }),
    ),
    mailerSettings: Type.Optional(MailerSettingsSchema),
    maxConcurrentRequests: Type.Integer({
      description: 'The number of authorized request processed at the same time',
      examples: [123],
    }),
    maxHttp10ResponseSize: Type.Optional(
      Type.Integer({
        description: 'The max size in bytes of an HTTP 1.0 response',
        examples: [123],
      }),
    ),
    maxLogsSize: Type.Optional(
      Type.Integer({ description: 'Number of events kept locally', examples: [123123] }),
    ),
    middleFingers: Type.Optional(
      Type.Boolean({
        description: 'Use middle finger emoji as a response character for endless HTTP responses',
        examples: [true],
      }),
    ),
    perIpThrottlingQuota: Type.Integer({
      description:
        'Authorized number of calls per second globally per IP address, measured on 10 seconds',
      examples: [123],
    }),
    privateAppsAuth0Config: Type.Optional(Auth0ConfigSchema),
    streamEntityOnly: Type.Boolean({
      description: "HTTP will be streamed only. Doesn't work with old browsers",
      examples: [true],
    }),
    throttlingQuota: Type.Integer({
      description: 'Authorized number of calls per second globally, measured on 10 seconds',
      examples: [123],
    }),
    u2fLoginOnly: Type.Boolean({
      description: 'If enabled, login to backoffice through Auth0 will be disabled',
      examples: [true],
    }),
    useCircuitBreakers: Type.Boolean({
      description: 'If enabled, services will be authorized to use circuit breakers',
      examples: [true],
    }),
  },
  {
    ref: 'GlobalConfig',
    description:
      'The global config object of Otoroshi, used to customize settings of the current Otoroshi instance',
  },
)

export type GlobalConfig = Static<typeof GlobalConfigSchema>

export const InQueryParamSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the query param', examples: ['a string value'] }),
    type: Type.String({
      description: 'String with value InQueryParam',
      examples: ['a string value'],
    }),
  },
  { ref: 'InQueryParam', description: 'JWT location in a query param' },
)

export type InQueryParam = Static<typeof InQueryParamSchema>

export const InHeaderSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the header', examples: ['a string value'] }),
    remove: Type.String({
      description: "Remove regex inside the value, like 'Bearer '",
      examples: ['a string value'],
    }),
    type: Type.String({ description: 'String with value InHeader', examples: ['a string value'] }),
  },
  { ref: 'InHeader', description: 'JWT location in a header' },
)

export type InHeader = Static<typeof InHeaderSchema>

export const InCookieSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the cookie', examples: ['a string value'] }),
    type: Type.String({ description: 'String with value InCookie', examples: ['a string value'] }),
  },
  { ref: 'InCookie', description: 'JWT location in a cookie' },
)

export type InCookie = Static<typeof InCookieSchema>

export const MappingSettingsSchema = Type.Object(
  {
    map: Type.Record(Type.String(), Type.String(), {
      description: 'Fields to rename',
      examples: [{ key: 'value' }],
    }),
    remove: Type.Array(Type.String({ examples: ['a string value'] }), {
      description: 'Fields to remove',
    }),
    values: Type.Record(Type.String(), Type.String(), {
      description: 'Fields to set',
      examples: [{ key: 'value' }],
    }),
  },
  { ref: 'MappingSettings', description: 'Settings to change fields of a JWT token' },
)

export type MappingSettings = Static<typeof MappingSettingsSchema>

export const VerificationSettingsSchema = Type.Object(
  {
    fields: Type.Record(Type.String(), Type.String(), {
      description: 'Fields to verify with their values',
      examples: [{ key: 'value' }],
    }),
    mappingSettings: Type.Optional(MappingSettingsSchema),
  },
  { ref: 'VerificationSettings', description: 'Settings to verify the value of JWT token fields' },
)

export type VerificationSettings = Static<typeof VerificationSettingsSchema>

export const PassThroughSchema = Type.Object(
  {
    type: Type.String({
      description: 'String with value PassThrough',
      examples: ['a string value'],
    }),
    verificationSettings: VerificationSettingsSchema,
  },
  {
    ref: 'PassThrough',
    description: 'Strategy where only signature and field values are verified',
  },
)

export type PassThrough = Static<typeof PassThroughSchema>

export const SignSchema = Type.Object(
  {
    algoSettings: Type.Union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    type: Type.String({ description: 'String with value Sign', examples: ['a string value'] }),
    verificationSettings: VerificationSettingsSchema,
  },
  {
    ref: 'Sign',
    description:
      'Strategy where signature and field values are verified, and then token si re-signed',
  },
)

export type Sign = Static<typeof SignSchema>

export const TransformSettingsSchema = Type.Object(
  {
    location: Type.Union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    mappingSettings: MappingSettingsSchema,
  },
  { ref: 'TransformSettings', description: 'Settings to transform a JWT token and its location' },
)

export type TransformSettings = Static<typeof TransformSettingsSchema>

export const TransformSchema = Type.Object(
  {
    algoSettings: Type.Union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    transformSettings: Type.Optional(TransformSettingsSchema),
    type: Type.String({ description: 'String with value Transform', examples: ['a string value'] }),
    verificationSettings: VerificationSettingsSchema,
  },
  {
    ref: 'Transform',
    description:
      'Strategy where signature and field values are verified, trasnformed and then token si re-signed',
  },
)

export type Transform = Static<typeof TransformSchema>

export const GlobalJwtVerifierSchema = Type.Object(
  {
    algoSettings: Type.Union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    desc: Type.String({ description: 'Verifier description', examples: ['a string value'] }),
    enabled: Type.Boolean({ description: 'Is it enabled', examples: [true] }),
    id: Type.String({ description: 'Verifier id', examples: ['a string value'] }),
    name: Type.String({ description: 'Verifier name', examples: ['a string value'] }),
    source: Type.Union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    strategy: Type.Union([PassThroughSchema, SignSchema, TransformSchema]),
    strict: Type.Boolean({ description: 'Does it fail if JWT not found', examples: [true] }),
    type: Type.Unknown(),
  },
  { ref: 'GlobalJwtVerifier', description: 'A JWT verifier used by multiple service descriptor' },
)

export type GlobalJwtVerifier = Static<typeof GlobalJwtVerifierSchema>

export const GroupSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The descriptoin of the group', examples: ['a string value'] }),
    ),
    id: Type.String({
      description:
        'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
      examples: ['a string value'],
    }),
    name: Type.String({ description: 'The name of the group', examples: ['a string value'] }),
  },
  {
    ref: 'Group',
    description:
      'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
  },
)

export type Group = Static<typeof GroupSchema>

export const GzipSchema = Type.Object(
  {
    blackList: Type.Array(Type.String({ examples: ['a string value'] }), {
      description: 'Blacklisted mime types. Wildcard supported',
    }),
    bufferSize: Type.Integer({ description: 'Size of the GZip buffer', examples: [123] }),
    chunkedThreshold: Type.Integer({ description: 'Threshold for chunking data', examples: [123] }),
    compressionLevel: Type.Integer({
      description: 'Compression level. From 0 to 9',
      examples: [123123],
    }),
    enabled: Type.Boolean({
      description: 'Whether gzip compression is enabled or not',
      examples: [true],
    }),
    excludedPatterns: Type.Array(Type.String({ examples: ['a string value'] }), {
      description: 'Patterns that are excluded from gzipping',
    }),
    whiteList: Type.Array(Type.String({ examples: ['a string value'] }), {
      description: 'Whitelisted mime types. Wildcard supported',
    }),
  },
  { ref: 'Gzip', description: 'Configuration for gzip of service responses' },
)

export type Gzip = Static<typeof GzipSchema>

export const HealthCheckSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description: 'Whether or not healthcheck is enabled on the current service descriptor',
      examples: [true],
    }),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL to check',
        examples: ['http://www.google.com'],
      }),
    ),
  },
  {
    ref: 'HealthCheck',
    description:
      'The configuration for checking health of a service. Otoroshi will perform GET call on the URL to check if the service is still alive',
  },
)

export type HealthCheck = Static<typeof HealthCheckSchema>

export const LocalJwtVerifierSchema = Type.Object(
  {
    algoSettings: Type.Union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    enabled: Type.Boolean({ description: 'Is it enabled', examples: [true] }),
    source: Type.Union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    strategy: Type.Union([PassThroughSchema, SignSchema, TransformSchema]),
    strict: Type.Boolean({ description: 'Does it fail if JWT not found', examples: [true] }),
    type: Type.String({ description: "A string with value 'local'", examples: ['a string value'] }),
  },
  {
    ref: 'LocalJwtVerifier',
    description: 'A JWT verifier used only for the current service descriptor',
  },
)

export type LocalJwtVerifier = Static<typeof LocalJwtVerifierSchema>

export const RefJwtVerifierSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Is it enabled', examples: [true] }),
    id: Type.String({
      description: 'The id of the GlobalJWTVerifier',
      examples: ['a string value'],
    }),
    type: Type.String({ description: "A string with value 'ref'", examples: ['a string value'] }),
  },
  { ref: 'RefJwtVerifier', description: 'Reference to a global JWT verifier' },
)

export type RefJwtVerifier = Static<typeof RefJwtVerifierSchema>

export const RedirectionSettingsSchema = Type.Object(
  {
    code: Type.Integer({ description: 'The http redirect code', examples: [123123] }),
    enabled: Type.Boolean({
      description: 'Whether or not redirection is enabled',
      examples: [true],
    }),
    to: Type.String({ description: 'The location for redirection', examples: ['a string value'] }),
  },
  { ref: 'RedirectionSettings', description: 'The configuration for redirection per service' },
)

export type RedirectionSettings = Static<typeof RedirectionSettingsSchema>

export const StatsdConfigSchema = Type.Object(
  {
    datadog: Type.Boolean({ description: 'Datadog agent', examples: [true] }),
    host: Type.String({
      description: 'The host of the StatsD agent',
      examples: ['a string value'],
    }),
    port: Type.Integer({ description: 'The port of the StatsD agent', examples: [123123] }),
  },
  { ref: 'StatsdConfig', description: 'The configuration for statsd metrics push' },
)

export type StatsdConfig = Static<typeof StatsdConfigSchema>

export const ImportExportStatsSchema = Type.Object(
  {
    calls: Type.Integer({ description: 'Number of calls to Otoroshi globally', examples: [123] }),
    dataIn: Type.Integer({
      description: 'The amount of data sent to Otoroshi globally',
      examples: [123],
    }),
    dataOut: Type.Integer({
      description: 'The amount of data sent from Otoroshi globally',
      examples: [123],
    }),
  },
  { ref: 'ImportExportStats', description: 'Global stats for the current Otoroshi instances' },
)

export type ImportExportStats = Static<typeof ImportExportStatsSchema>

export const ImportExportSchema = Type.Object(
  {
    admins: Type.Array(
      Type.Object(
        {
          createdAt: Type.Integer({
            description: 'The creation date of the user',
            examples: [123],
          }),
          label: Type.String({
            description: 'The label for the user',
            examples: ['a string value'],
          }),
          password: Type.String({
            description: 'The hashed password of the user',
            examples: ['a string value'],
          }),
          registration: Type.Record(Type.String(), Type.String(), {
            description: 'The U2F registration slug',
            examples: [{ key: 'value' }],
          }),
          username: Type.String({
            description: 'The email address of the user',
            examples: ['a string value'],
          }),
        },
        { description: 'Administrator using FIDO U2F device to access Otoroshi' },
      ),
      { description: 'Current U2F admin at the time of export' },
    ),
    apiKeys: Type.Array(
      Type.Object(
        {
          authorizedEntities: Type.Array(Type.String({ examples: ['a string value'] }), {
            description:
              'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
            examples: [['a string value']],
          }),
          clientId: Type.String({
            description:
              'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
            examples: ['a string value'],
          }),
          clientName: Type.String({
            description: 'The name of the api key, for humans ;-)',
            examples: ['a string value'],
          }),
          clientSecret: Type.String({
            description:
              'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
            examples: ['a string value'],
          }),
          dailyQuota: Type.Optional(
            Type.Integer({ description: 'Authorized number of calls per day', examples: [123] }),
          ),
          enabled: Type.Boolean({
            description:
              "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
            examples: [true],
          }),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Bunch of metadata for the key',
              examples: [{ key: 'value' }],
            }),
          ),
          monthlyQuota: Type.Optional(
            Type.Integer({ description: 'Authorized number of calls per month', examples: [123] }),
          ),
          throttlingQuota: Type.Optional(
            Type.Integer({
              description: 'Authorized number of calls per second, measured on 10 seconds',
              examples: [123],
            }),
          ),
        },
        {
          description:
            'An Otoroshi Api Key. An Api Key is defined for a group of services to allow usage of the same Api Key for multiple services.',
        },
      ),
      { description: 'Current apik keys at the time of export' },
    ),
    appConfig: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Current env variables at the time of export',
        examples: [{ key: 'value' }],
      }),
    ),
    config: GlobalConfigSchema,
    date: Type.String({ format: 'date-time', examples: ['2017-07-21T17:32:28Z'] }),
    dateRaw: Type.Integer({ examples: [123] }),
    errorTemplates: Type.Array(
      Type.Object(
        {
          messages: Type.Record(Type.String(), Type.String(), {
            description: 'Map for custom messages',
            examples: [{ key: 'value' }],
          }),
          serviceId: Type.String({
            description: 'The Id of the service for which the error template is enabled',
            examples: ['a string value'],
          }),
          template40x: Type.String({
            description: 'The html template for 40x errors',
            examples: ['a string value'],
          }),
          template50x: Type.String({
            description: 'The html template for 50x errors',
            examples: ['a string value'],
          }),
          templateBuild: Type.String({
            description: 'The html template for build page',
            examples: ['a string value'],
          }),
          templateMaintenance: Type.String({
            description: 'The html template for maintenance page',
            examples: ['a string value'],
          }),
        },
        { description: 'Error templates for a service descriptor' },
      ),
      { description: 'Current error templates at the time of export' },
    ),
    label: Type.String({ examples: ['a string value'] }),
    serviceDescriptors: Type.Array(
      Type.Object(
        {
          Canary: Type.Optional(CanarySchema),
          additionalHeaders: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Specify headers that will be added to each client request. Useful to add authentication',
              examples: [{ key: 'value' }],
            }),
          ),
          api: Type.Optional(ExposedApiSchema),
          authConfigRef: Type.Optional(
            Type.String({
              description: 'A reference to a global auth module config',
              examples: ['a string value'],
            }),
          ),
          buildMode: Type.Boolean({
            description: 'Display a construction page when a user try to use the service',
            examples: [true],
          }),
          chaosConfig: Type.Optional(ChaosConfigSchema),
          clientConfig: Type.Optional(ClientConfigSchema),
          clientValidatorRef: Type.Optional(
            Type.String({
              description: 'A reference to validation authority',
              examples: ['a string value'],
            }),
          ),
          cors: Type.Optional(CorsSettingsSchema),
          domain: Type.String({
            description: 'The domain on which the service is available.',
            examples: ['a string value'],
          }),
          enabled: Type.Boolean({
            description:
              'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
            examples: [true],
          }),
          enforceSecureCommunication: Type.Boolean({
            description:
              'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
            examples: [true],
          }),
          env: Type.String({
            description:
              "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
            examples: ['a string value'],
          }),
          forceHttps: Type.Boolean({
            description: 'Will force redirection to https:// if not present',
            examples: [true],
          }),
          groups: Type.Array(Type.String({ examples: ['a string value'] }), {
            description:
              'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
            examples: [['a string value']],
          }),
          gzip: Type.Optional(GzipSchema),
          headersVerification: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Specify headers that will be verified after routing.',
              examples: [{ key: 'value' }],
            }),
          ),
          healthCheck: Type.Optional(HealthCheckSchema),
          id: Type.String({
            format: 'uuid',
            description: 'A unique random string to identify your service',
            examples: ['110e8400-e29b-11d4-a716-446655440000'],
          }),
          ipFiltering: Type.Optional(IpFilteringSchema),
          jwtVerifier: Type.Optional(Type.Union([LocalJwtVerifierSchema, RefJwtVerifierSchema])),
          localHost: Type.Optional(
            Type.String({
              description: 'The host used localy, mainly localhost:xxxx',
              examples: ['a string value'],
            }),
          ),
          localScheme: Type.Optional(
            Type.String({
              description: 'The scheme used localy, mainly http',
              examples: ['a string value'],
            }),
          ),
          maintenanceMode: Type.Boolean({
            description: 'Display a maintainance page when a user try to use the service',
            examples: [true],
          }),
          matchingHeaders: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
              examples: [{ key: 'value' }],
            }),
          ),
          matchingRoot: Type.Optional(
            Type.String({
              description: 'The root path on which the service is available',
              examples: ['a string value'],
            }),
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Just a bunch of random properties',
              examples: [{ key: 'value' }],
            }),
          ),
          name: Type.String({
            description: 'The name of your service. Only for debug and human readability purposes',
            examples: ['a string value'],
          }),
          overrideHost: Type.Optional(
            Type.Boolean({
              description: 'Host header will be overriden with Host of the target',
              examples: [true],
            }),
          ),
          privateApp: Type.Boolean({
            description:
              'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
            examples: [true],
          }),
          privatePatterns: Type.Optional(
            Type.Array(Type.String({ examples: ['a string value'] }), {
              description:
                'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
            }),
          ),
          publicPatterns: Type.Optional(
            Type.Array(Type.String({ examples: ['a string value'] }), {
              description:
                "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
            }),
          ),
          redirectToLocal: Type.Optional(
            Type.Boolean({
              description:
                'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
              examples: [true],
            }),
          ),
          redirection: Type.Optional(RedirectionSettingsSchema),
          root: Type.String({
            description:
              "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
            examples: ['a string value'],
          }),
          secComExcludedPatterns: Type.Optional(
            Type.Array(Type.String({ examples: ['a string value'] }), {
              description: 'URI patterns excluded from secured communications',
            }),
          ),
          secComSettings: Type.Optional(
            Type.Union([
              HSAlgoSettingsSchema,
              RSAlgoSettingsSchema,
              ESAlgoSettingsSchema,
              JWKSAlgoSettingsSchema,
            ]),
          ),
          sendOtoroshiHeadersBack: Type.Optional(
            Type.Boolean({
              description:
                'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
              examples: [true],
            }),
          ),
          statsdConfig: Type.Optional(StatsdConfigSchema),
          subdomain: Type.String({
            description: 'The subdomain on which the service is available',
            examples: ['a string value'],
          }),
          targets: Type.Array(TargetSchema, {
            description:
              'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
          }),
          transformerRef: Type.Optional(
            Type.String({
              description: 'A reference to a request transformer',
              examples: ['a string value'],
            }),
          ),
          userFacing: Type.Optional(
            Type.Boolean({
              description:
                'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
              examples: [true],
            }),
          ),
          xForwardedHeaders: Type.Optional(
            Type.Boolean({ description: 'Send X-Forwarded-* headers', examples: [true] }),
          ),
        },
        {
          description:
            'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
        },
      ),
      { description: 'Current service descriptors at the time of export' },
    ),
    serviceGroups: Type.Array(
      Type.Object(
        {
          description: Type.Optional(
            Type.String({
              description: 'The descriptoin of the group',
              examples: ['a string value'],
            }),
          ),
          id: Type.String({
            description:
              'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
            examples: ['a string value'],
          }),
          name: Type.String({ description: 'The name of the group', examples: ['a string value'] }),
        },
        {
          description:
            'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
        },
      ),
      { description: 'Current service groups at the time of export' },
    ),
    simpleAdmins: Type.Array(
      Type.Object(
        {
          createdAt: Type.Integer({
            description: 'The creation date of the user',
            examples: [123],
          }),
          label: Type.String({
            description: 'The label for the user',
            examples: ['a string value'],
          }),
          password: Type.String({
            description: 'The hashed password of the user',
            examples: ['a string value'],
          }),
          username: Type.String({
            description: 'The email address of the user',
            examples: ['a string value'],
          }),
        },
        { description: 'Administrator using just login/password tuple to access Otoroshi' },
      ),
      { description: 'Current simple admins at the time of export' },
    ),
    stats: ImportExportStatsSchema,
  },
  {
    ref: 'ImportExport',
    description:
      'The structure that can be imported to or exported from Otoroshi. It represent the memory state of Otoroshi',
  },
)

export type ImportExport = Static<typeof ImportExportSchema>

export const InMemoryUserSchema = Type.Object(
  {
    email: Type.String({ description: 'Email of the user', examples: ['a string value'] }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description: 'Metadata of the user',
      examples: [{ key: 'value' }],
    }),
    name: Type.String({ description: 'Name of the user', examples: ['a string value'] }),
    password: Type.String({
      description: 'Password of the user (BCrypt hash)',
      examples: ['a string value'],
    }),
  },
  { ref: 'InMemoryUser', description: 'A user' },
)

export type InMemoryUser = Static<typeof InMemoryUserSchema>

export const InMemoryAuthModuleConfigSchema = Type.Object(
  {
    desc: Type.String({ description: 'Description of the config', examples: ['a string value'] }),
    id: Type.String({ description: 'Unique id of the config', examples: ['a string value'] }),
    name: Type.String({ description: 'Name of the config', examples: ['a string value'] }),
    sessionMaxAge: Type.String({
      description: 'Max age of the session',
      examples: ['a string value'],
    }),
    type: Type.String({
      description: 'Type of settings. value is basic',
      examples: ['a string value'],
    }),
    users: Type.Array(InMemoryUserSchema, { description: 'List of users' }),
  },
  {
    ref: 'InMemoryAuthModuleConfig',
    description: 'Settings to authenticate users using the in memory user store',
  },
)

export type InMemoryAuthModuleConfig = Static<typeof InMemoryAuthModuleConfigSchema>

export const LdapAuthModuleConfigSchema = Type.Object(
  {
    adminPassword: Type.String({ description: 'The admin password', examples: ['a string value'] }),
    adminUsername: Type.String({ description: 'The admin username', examples: ['a string value'] }),
    desc: Type.String({ description: 'Description of the config', examples: ['a string value'] }),
    emailField: Type.String({
      description: 'Field name to get email from user profile',
      examples: ['a string value'],
    }),
    groupFilter: Type.String({ description: 'Filter for groups', examples: ['a string value'] }),
    id: Type.String({ description: 'Unique id of the config', examples: ['a string value'] }),
    name: Type.String({ description: 'Name of the config', examples: ['a string value'] }),
    nameField: Type.String({
      description: 'Field name to get name from user profile',
      examples: ['a string value'],
    }),
    otoroshiDataField: Type.Optional(
      Type.String({
        description:
          'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
        examples: ['a string value'],
      }),
    ),
    searchBase: Type.String({ description: 'LDAP search base', examples: ['a string value'] }),
    searchFilter: Type.String({ description: 'Filter for users', examples: ['a string value'] }),
    serverUrl: Type.String({ description: 'URL of the ldap server', examples: ['a string value'] }),
    sessionMaxAge: Type.Integer({ description: 'Max age of the session', examples: [123123] }),
    type: Type.String({
      description: 'Type of settings. value is ldap',
      examples: ['a string value'],
    }),
    userBase: Type.String({ description: 'LDAP user base DN', examples: ['a string value'] }),
    metadataField: Type.Unknown(),
  },
  {
    ref: 'LdapAuthModuleConfig',
    description: 'Settings to authenticate users using a generic OAuth2 provider',
  },
)

export type LdapAuthModuleConfig = Static<typeof LdapAuthModuleConfigSchema>

export const LdapUserSchema = Type.Object(
  {
    email: Type.String({ description: 'Email of the user', examples: ['a string value'] }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description: 'Metadata of the user',
      examples: [{ key: 'value' }],
    }),
    name: Type.String({ description: 'Name of the user', examples: ['a string value'] }),
  },
  { ref: 'LdapUser', description: 'A user' },
)

export type LdapUser = Static<typeof LdapUserSchema>

export const OtoroshiHealthSchema = Type.Object(
  {
    datastore: Type.Union([
      Type.Literal('healthy'),
      Type.Literal('unhealthy'),
      Type.Literal('unreachable'),
    ]),
    otoroshi: Type.Union([
      Type.Literal('healthy'),
      Type.Literal('unhealthy'),
      Type.Literal('down'),
    ]),
    label: Type.Unknown(),
  },
  { ref: 'OtoroshiHealth', description: 'The structure that represent current Otoroshi health' },
)

export type OtoroshiHealth = Static<typeof OtoroshiHealthSchema>

export const OutageSchema = Type.Object(
  {
    descriptorId: Type.String({
      description: 'The service impacted by outage',
      examples: ['a string value'],
    }),
    descriptorName: Type.String({
      description: 'The name of service impacted by outage',
      examples: ['a string value'],
    }),
    duration: Type.Integer({ description: 'The duration of the outage', examples: [123123] }),
    until: Type.String({
      format: 'time',
      description: 'The end of the outage',
      examples: ['17:32:28.000'],
    }),
  },
  { ref: 'Outage', description: 'An outage by the Snow Monkey on a service' },
)

export type Outage = Static<typeof OutageSchema>

export const OutageStrategySchema = Type.Union(
  [Type.Literal('OneServicePerGroup'), Type.Literal('AllServicesPerGroup')],
  { ref: 'OutageStrategy' },
)

export type OutageStrategy = Static<typeof OutageStrategySchema>

export const PatchSchema = Type.Array(
  Type.Object({
    op: Type.Union([
      Type.Literal('add'),
      Type.Literal('replace'),
      Type.Literal('remove'),
      Type.Literal('copy'),
      Type.Literal('test'),
    ]),
    path: Type.String({ examples: ['a string value'] }),
    value: Type.Optional(Type.Any()),
  }),
  {
    ref: 'Patch',
    description:
      'A set of changes described in JSON Patch format: http://jsonpatch.com/ (RFC 6902)',
  },
)

export type Patch = Static<typeof PatchSchema>

export const QuotasSchema = Type.Object(
  {
    authorizedCallsPerDay: Type.Integer({
      description: 'The number of authorized calls per day',
      examples: [123],
    }),
    authorizedCallsPerMonth: Type.Integer({
      description: 'The number of authorized calls per month',
      examples: [123],
    }),
    authorizedCallsPerSec: Type.Integer({
      description: 'The number of authorized calls per second',
      examples: [123],
    }),
    currentCallsPerDay: Type.Integer({
      description: 'The current number of calls per day',
      examples: [123],
    }),
    currentCallsPerMonth: Type.Integer({
      description: 'The current number of calls per month',
      examples: [123],
    }),
    currentCallsPerSec: Type.Integer({
      description: 'The current number of calls per second',
      examples: [123],
    }),
    remainingCallsPerDay: Type.Integer({
      description: 'The remaining number of calls per day',
      examples: [123],
    }),
    remainingCallsPerMonth: Type.Integer({
      description: 'The number of authorized calls per month',
      examples: [123],
    }),
    remainingCallsPerSec: Type.Integer({
      description: 'The remaining number of calls per second',
      examples: [123],
    }),
  },
  { ref: 'Quotas', description: 'Quotas state for an api key on a service group' },
)

export type Quotas = Static<typeof QuotasSchema>

export const ScriptSchema = Type.Object(
  {
    code: Type.Record(Type.String(), Type.String(), {
      description: 'The code of the script',
      examples: [{ key: 'value' }],
    }),
    desc: Type.Record(Type.String(), Type.String(), {
      description: 'The description of the script',
      examples: [{ key: 'value' }],
    }),
    id: Type.String({ description: 'The id of the script', examples: ['a string value'] }),
    name: Type.String({ description: 'The name of the script', examples: ['a string value'] }),
  },
  { ref: 'Script', description: 'A script to transformer otoroshi requests ' },
)

export type Script = Static<typeof ScriptSchema>

export const ScriptCompilationErrorSchema = Type.Object(
  {
    column: Type.String({ description: 'The column of the error', examples: ['a string value'] }),
    file: Type.Record(Type.String(), Type.String(), {
      description: 'The file where the error is located',
      examples: [{ key: 'value' }],
    }),
    line: Type.String({ description: 'The line of the error', examples: ['a string value'] }),
    message: Type.Record(Type.String(), Type.String(), {
      description: 'The message to display for the error',
      examples: [{ key: 'value' }],
    }),
    rawMessage: Type.Record(Type.String(), Type.String(), {
      description: 'The raw message from the compiler',
      examples: [{ key: 'value' }],
    }),
  },
  { ref: 'ScriptCompilationError', description: 'The error of the compilation of a Script' },
)

export type ScriptCompilationError = Static<typeof ScriptCompilationErrorSchema>

export const ScriptCompilationResultSchema = Type.Object(
  {
    done: Type.Boolean({ description: 'Is the task done or not', examples: [true] }),
    error: Type.Optional(ScriptCompilationErrorSchema),
  },
  { ref: 'ScriptCompilationResult', description: 'The result of the compilation of a Script' },
)

export type ScriptCompilationResult = Static<typeof ScriptCompilationResultSchema>

export const ServiceSchema = Type.Object(
  {
    Canary: Type.Optional(CanarySchema),
    additionalHeaders: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Specify headers that will be added to each client request. Useful to add authentication',
        examples: [{ key: 'value' }],
      }),
    ),
    api: Type.Optional(ExposedApiSchema),
    authConfigRef: Type.Optional(
      Type.String({
        description: 'A reference to a global auth module config',
        examples: ['a string value'],
      }),
    ),
    buildMode: Type.Boolean({
      description: 'Display a construction page when a user try to use the service',
      examples: [true],
    }),
    chaosConfig: Type.Optional(ChaosConfigSchema),
    clientConfig: Type.Optional(ClientConfigSchema),
    clientValidatorRef: Type.Optional(
      Type.String({
        description: 'A reference to validation authority',
        examples: ['a string value'],
      }),
    ),
    cors: Type.Optional(CorsSettingsSchema),
    domain: Type.String({
      description: 'The domain on which the service is available.',
      examples: ['a string value'],
    }),
    enabled: Type.Boolean({
      description:
        'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
      examples: [true],
    }),
    enforceSecureCommunication: Type.Boolean({
      description:
        'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
      examples: [true],
    }),
    env: Type.String({
      description:
        "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
      examples: ['a string value'],
    }),
    forceHttps: Type.Boolean({
      description: 'Will force redirection to https:// if not present',
      examples: [true],
    }),
    groups: Type.Array(Type.String({ examples: ['a string value'] }), {
      description:
        'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
      examples: [['a string value']],
    }),
    gzip: Type.Optional(GzipSchema),
    headersVerification: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Specify headers that will be verified after routing.',
        examples: [{ key: 'value' }],
      }),
    ),
    healthCheck: Type.Optional(HealthCheckSchema),
    id: Type.String({
      format: 'uuid',
      description: 'A unique random string to identify your service',
      examples: ['110e8400-e29b-11d4-a716-446655440000'],
    }),
    ipFiltering: Type.Optional(IpFilteringSchema),
    jwtVerifier: Type.Optional(Type.Union([LocalJwtVerifierSchema, RefJwtVerifierSchema])),
    localHost: Type.Optional(
      Type.String({
        description: 'The host used localy, mainly localhost:xxxx',
        examples: ['a string value'],
      }),
    ),
    localScheme: Type.Optional(
      Type.String({
        description: 'The scheme used localy, mainly http',
        examples: ['a string value'],
      }),
    ),
    maintenanceMode: Type.Boolean({
      description: 'Display a maintainance page when a user try to use the service',
      examples: [true],
    }),
    matchingHeaders: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
        examples: [{ key: 'value' }],
      }),
    ),
    matchingRoot: Type.Optional(
      Type.String({
        description: 'The root path on which the service is available',
        examples: ['a string value'],
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Just a bunch of random properties',
        examples: [{ key: 'value' }],
      }),
    ),
    name: Type.String({
      description: 'The name of your service. Only for debug and human readability purposes',
      examples: ['a string value'],
    }),
    overrideHost: Type.Optional(
      Type.Boolean({
        description: 'Host header will be overriden with Host of the target',
        examples: [true],
      }),
    ),
    privateApp: Type.Boolean({
      description:
        'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
      examples: [true],
    }),
    privatePatterns: Type.Optional(
      Type.Array(Type.String({ examples: ['a string value'] }), {
        description:
          'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
      }),
    ),
    publicPatterns: Type.Optional(
      Type.Array(Type.String({ examples: ['a string value'] }), {
        description:
          "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
      }),
    ),
    redirectToLocal: Type.Optional(
      Type.Boolean({
        description:
          'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
        examples: [true],
      }),
    ),
    redirection: Type.Optional(RedirectionSettingsSchema),
    root: Type.String({
      description:
        "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
      examples: ['a string value'],
    }),
    secComExcludedPatterns: Type.Optional(
      Type.Array(Type.String({ examples: ['a string value'] }), {
        description: 'URI patterns excluded from secured communications',
      }),
    ),
    secComSettings: Type.Optional(
      Type.Union([
        HSAlgoSettingsSchema,
        RSAlgoSettingsSchema,
        ESAlgoSettingsSchema,
        JWKSAlgoSettingsSchema,
      ]),
    ),
    sendOtoroshiHeadersBack: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
        examples: [true],
      }),
    ),
    statsdConfig: Type.Optional(StatsdConfigSchema),
    subdomain: Type.String({
      description: 'The subdomain on which the service is available',
      examples: ['a string value'],
    }),
    targets: Type.Array(TargetSchema, {
      description:
        'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
    }),
    transformerRef: Type.Optional(
      Type.String({
        description: 'A reference to a request transformer',
        examples: ['a string value'],
      }),
    ),
    userFacing: Type.Optional(
      Type.Boolean({
        description:
          'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
        examples: [true],
      }),
    ),
    xForwardedHeaders: Type.Optional(
      Type.Boolean({ description: 'Send X-Forwarded-* headers', examples: [true] }),
    ),
  },
  {
    ref: 'Service',
    description:
      'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
  },
)

export type Service = Static<typeof ServiceSchema>

export const SimpleAdminSchema = Type.Object(
  {
    createdAt: Type.Integer({ description: 'The creation date of the user', examples: [123] }),
    label: Type.String({ description: 'The label for the user', examples: ['a string value'] }),
    password: Type.String({
      description: 'The hashed password of the user',
      examples: ['a string value'],
    }),
    username: Type.String({
      description: 'The email address of the user',
      examples: ['a string value'],
    }),
  },
  {
    ref: 'SimpleAdmin',
    description: 'Administrator using just login/password tuple to access Otoroshi',
  },
)

export type SimpleAdmin = Static<typeof SimpleAdminSchema>

export const SnowMonkeyConfigSchema = Type.Object(
  {
    chaosConfig: ChaosConfigSchema,
    dryRun: Type.Boolean({
      description: 'Whether or not outages will actualy impact requests',
      examples: [true],
    }),
    enabled: Type.Boolean({
      description: 'Whether or not this config is enabled',
      examples: [true],
    }),
    includeUserFacingDescriptors: Type.Boolean({
      description: 'Whether or not user facing apps. will be impacted by Snow Monkey',
      examples: [true],
    }),
    outageDurationFrom: Type.Integer({
      description: 'Start of outage duration range',
      examples: [123123],
    }),
    outageDurationTo: Type.Integer({
      description: 'End of outage duration range',
      examples: [123123],
    }),
    outageStrategy: OutageStrategySchema,
    startTime: Type.String({
      format: 'time',
      description: 'Start time of Snow Monkey each day',
      examples: ['17:32:28.000'],
    }),
    stopTime: Type.String({
      format: 'time',
      description: 'Stop time of Snow Monkey each day',
      examples: ['17:32:28.000'],
    }),
    targetGroups: Type.Array(Type.String({ examples: ['a string value'] }), {
      description: 'Groups impacted by Snow Monkey. If empty, all groups will be impacted',
    }),
    timesPerDay: Type.Integer({
      description: 'Number of time per day each service will be outage',
      examples: [123123],
    }),
  },
  {
    ref: 'SnowMonkeyConfig',
    description:
      "Configuration for the faults that can be injected in requests. The name Snow Monkey is an hommage to Netflix's Chaos Monkey 😉",
  },
)

export type SnowMonkeyConfig = Static<typeof SnowMonkeyConfigSchema>

export const StatsSchema = Type.Object(
  {
    calls: Type.Integer({
      description: 'Number of calls on the specified service or globally',
      examples: [123],
    }),
    concurrentHandledRequests: Type.Integer({
      description: 'The number of concurrent request currently',
      examples: [123],
    }),
    dataIn: Type.Integer({
      description: 'The amount of data sent to the specified service or Otoroshi globally',
      examples: [123],
    }),
    dataInRate: Type.Number({
      description: 'The rate of data sent to the specified service or Otoroshi globally',
      examples: [42.2],
    }),
    dataOut: Type.Integer({
      description: 'The amount of data sent from the specified service or Otoroshi globally',
      examples: [123],
    }),
    dataOutRate: Type.Number({
      description: 'The rate of data sent from the specified service or Otoroshi globally',
      examples: [42.2],
    }),
    duration: Type.Number({ description: 'The average duration for a call', examples: [42.2] }),
    overhead: Type.Number({
      description: 'The average overhead time induced by Otoroshi for each call',
      examples: [42.2],
    }),
    rate: Type.Number({
      description: 'The rate of data sent from and to the specified service or Otoroshi globally',
      examples: [42.2],
    }),
  },
  { ref: 'Stats', description: 'Live stats for a service or globally' },
)

export type Stats = Static<typeof StatsSchema>

export const U2FAdminSchema = Type.Object(
  {
    createdAt: Type.Integer({ description: 'The creation date of the user', examples: [123] }),
    label: Type.String({ description: 'The label for the user', examples: ['a string value'] }),
    password: Type.String({
      description: 'The hashed password of the user',
      examples: ['a string value'],
    }),
    registration: Type.Record(Type.String(), Type.String(), {
      description: 'The U2F registration slug',
      examples: [{ key: 'value' }],
    }),
    username: Type.String({
      description: 'The email address of the user',
      examples: ['a string value'],
    }),
  },
  { ref: 'U2FAdmin', description: 'Administrator using FIDO U2F device to access Otoroshi' },
)

export type U2FAdmin = Static<typeof U2FAdminSchema>

export const ValidationAuthoritySchema = Type.Object(
  {
    alwaysValid: Type.Boolean({
      description: 'Bypass http calls, every certificates are valids',
      examples: [true],
    }),
    badTtl: Type.Integer({
      description: 'The TTL for invalid access response caching',
      examples: [123],
    }),
    description: Type.String({
      description: 'The description of the settings',
      examples: ['a string value'],
    }),
    goodTtl: Type.Integer({
      description: 'The TTL for valid access response caching',
      examples: [123],
    }),
    headers: Type.Record(Type.String(), Type.String(), {
      description: 'HTTP call headers',
      examples: [{ key: 'value' }],
    }),
    host: Type.String({ description: 'The host of the server', examples: ['a string value'] }),
    id: Type.String({ description: 'The id of the settings', examples: ['a string value'] }),
    method: Type.String({ description: 'The HTTP method', examples: ['a string value'] }),
    name: Type.String({ description: 'The name of the settings', examples: ['a string value'] }),
    noCache: Type.Boolean({ description: 'Avoid caching responses', examples: [true] }),
    path: Type.String({ description: 'The URL path', examples: ['a string value'] }),
    timeout: Type.Integer({ description: 'The call timeout', examples: [123] }),
    url: Type.String({ description: 'The URL of the server', examples: ['a string value'] }),
  },
  { ref: 'ValidationAuthority', description: 'Settings to access a validation authority server' },
)

export type ValidationAuthority = Static<typeof ValidationAuthoritySchema>

export const WhebhookConfigSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional headers',
        examples: [{ key: 'value' }],
      }),
    ),
    url: Type.Optional(
      Type.Array(Type.String({ examples: ['a string value'] }), {
        description: 'URLs of the webhook',
      }),
    ),
    servers: Type.Unknown(),
  },
  { ref: 'whebhookConfig', description: 'The configuration for webhook' },
)

export type WhebhookConfig = Static<typeof WhebhookConfigSchema>

export const OtoroshiAuthSecurityScheme = { scheme: 'basic', type: 'http' }
