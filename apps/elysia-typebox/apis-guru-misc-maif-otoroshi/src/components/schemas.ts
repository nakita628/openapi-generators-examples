import { t } from 'elysia'

export const ApiKeySchema = t.Object(
  {
    authorizedEntities: t.Array(t.String({ example: 'a string value' }), {
      example: ['a string value'],
      description:
        'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
    }),
    clientId: t.String({
      example: 'a string value',
      description:
        'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
    }),
    clientName: t.String({
      example: 'a string value',
      description: 'The name of the api key, for humans ;-)',
    }),
    clientSecret: t.String({
      example: 'a string value',
      description:
        'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
    }),
    dailyQuota: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 123,
        description: 'Authorized number of calls per day',
      }),
    ),
    enabled: t.Boolean({
      example: true,
      description:
        "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
    }),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { key: 'value' },
        description: 'Bunch of metadata for the key',
      }),
    ),
    monthlyQuota: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 123,
        description: 'Authorized number of calls per month',
      }),
    ),
    throttlingQuota: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 123,
        description: 'Authorized number of calls per second, measured on 10 seconds',
      }),
    ),
  },
  {
    description:
      'An Otoroshi Api Key. An Api Key is defined for a group of services to allow usage of the same Api Key for multiple services.',
  },
)

export const Auth0ConfigSchema = t.Object(
  {
    callbackUrl: t.String({ example: 'a string value', description: 'Auth0 callback URL' }),
    clientId: t.String({ example: 'a string value', description: 'Auth0 client id' }),
    clientSecret: t.String({ example: 'a string value', description: 'Auth0 client secret' }),
    domain: t.String({ example: 'a string value', description: 'Auth0 domain' }),
  },
  { description: 'Configuration for Auth0 domain' },
)

export const BadResponseSchema = t.Object(
  {
    body: t.String({ example: 'a string value', description: 'The body of the HTTP response' }),
    headers: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'The HTTP headers of the response',
    }),
    status: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'The HTTP status for the response',
    }),
  },
  { description: 'An HTTP response that is not supposed to be returned by a service' },
)

export const BadResponsesFaultConfigSchema = t.Object(
  {
    ratio: t.Number({
      format: 'double',
      example: 42.2,
      description:
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
    }),
    responses: t.Array(BadResponseSchema, { description: 'The possibles responses' }),
  },
  { description: 'Config for bad requests injection fault' },
)

export const TargetSchema = t.Object(
  {
    host: t.String({
      format: 'hostname',
      example: 'www.google.com',
      description:
        'The host on which the HTTP call will be forwarded. Can be a domain name, or an IP address. Can also have a port',
    }),
    scheme: t.String({
      example: 'a string value',
      description: 'The protocol used for communication. Can be http or https',
    }),
  },
  {
    description:
      'A Target is where an HTTP call will be forwarded in the end from a service domain',
  },
)

export const CanarySchema = t.Object(
  {
    enabled: t.Boolean({ example: true, description: 'Use canary mode for this service' }),
    root: t.String({
      example: 'a string value',
      description:
        "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
    }),
    targets: t.Array(TargetSchema, {
      description:
        'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
    }),
    traffic: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Ratio of traffic that will be sent to canary targets.',
    }),
  },
  { description: 'The configuration of the canary mode for a service descriptor' },
)

export const CertificateSchema = t.Object(
  {
    autoRenew: t.String({
      example: 'a string value',
      description: 'Allow Otoroshi to renew the certificate (if self signed)',
    }),
    ca: t.String({ example: 'a string value', description: 'Certificate is a CA (read only)' }),
    caRef: t.String({
      example: 'a string value',
      description: 'Reference for a CA certificate in otoroshi',
    }),
    chain: t.String({
      example: 'a string value',
      description: 'Certificate chain of trust in PEM format',
    }),
    domain: t.String({
      example: 'a string value',
      description: 'Domain of the certificate (read only)',
    }),
    from: t.String({ example: 'a string value', description: 'Start date of validity' }),
    id: t.String({ example: 'a string value', description: 'Id of the certificate' }),
    privateKey: t.String({
      example: 'a string value',
      description: 'PKCS8 private key in PEM format',
    }),
    selfSigned: t.String({
      example: 'a string value',
      description: 'Certificate is self signed  read only)',
    }),
    subject: t.String({
      example: 'a string value',
      description: 'Subject of the certificate (read only)',
    }),
    to: t.String({ example: 'a string value', description: 'End date of validity' }),
    valid: t.String({ example: 'a string value', description: 'Certificate is valid (read only)' }),
  },
  { description: 'A SSL/TLS X509 certificate' },
)

export const LargeRequestFaultConfigSchema = t.Object(
  {
    additionalRequestSize: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description:
        'The size added to the request body in bytes. Added payload will be spaces only.',
    }),
    ratio: t.Number({
      format: 'double',
      example: 42.2,
      description:
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
    }),
  },
  { description: 'Config for large request injection fault' },
)

export const LargeResponseFaultConfigSchema = t.Object(
  {
    additionalRequestSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 123123,
        description:
          'The size added to the response body in bytes. Added payload will be spaces only.',
      }),
    ),
    ratio: t.Number({
      format: 'double',
      example: 42.2,
      description:
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
    }),
  },
  { description: 'Config for large response injection fault' },
)

export const LatencyInjectionFaultConfigSchema = t.Object(
  {
    from: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'The start range of latency added to the request',
    }),
    ratio: t.Number({
      format: 'double',
      example: 42.2,
      description:
        'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
    }),
    to: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'The end range of latency added to the request',
    }),
  },
  { description: 'Config for large latency injection fault' },
)

export const ChaosConfigSchema = t.Object(
  {
    badResponsesFaultConfig: t.Optional(BadResponsesFaultConfigSchema),
    enabled: t.Boolean({ example: true, description: 'Whether or not this config is enabled' }),
    largeRequestFaultConfig: t.Optional(LargeRequestFaultConfigSchema),
    largeResponseFaultConfig: t.Optional(LargeResponseFaultConfigSchema),
    latencyInjectionFaultConfig: t.Optional(LatencyInjectionFaultConfigSchema),
  },
  { description: 'Configuration for the faults that can be injected in requests' },
)

export const CleverSettingsSchema = t.Object(
  {
    consumerKey: t.String({ example: 'a string value', description: 'CleverCloud consumer key' }),
    consumerSecret: t.String({
      example: 'a string value',
      description: 'CleverCloud consumer token',
    }),
    orgaId: t.String({ example: 'a string value', description: 'CleverCloud organization id' }),
    secret: t.String({ example: 'a string value', description: 'CleverCloud oauth secret' }),
    token: t.String({ example: 'a string value', description: 'CleverCloud oauth token' }),
  },
  { description: 'Configuration for CleverCloud client' },
)

export const ClientConfigSchema = t.Object(
  {
    backoffFactor: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Specify the factor to multiply the delay for each retry',
    }),
    callTimeout: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Specify how long each call should last at most in milliseconds',
    }),
    globalTimeout: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description:
        'Specify how long the global call (with retries) should last at most in milliseconds',
    }),
    maxErrors: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Specify how many errors can pass before opening the circuit breaker',
    }),
    retries: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description:
        'Specify how many times the client will try to fetch the result of the request after an error before giving up.',
    }),
    retryInitialDelay: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description:
        'Specify the delay between two retries. Each retry, the delay is multiplied by the backoff factor',
    }),
    sampleInterval: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description:
        'Specify the sliding window time for the circuit breaker in milliseconds, after this time, error count will be reseted',
    }),
    useCircuitBreaker: t.Boolean({
      example: true,
      description:
        'Use a circuit breaker to avoid cascading failure when calling chains of services. Highly recommended !',
    }),
  },
  { description: 'The configuration of the circuit breaker for a service descriptor' },
)

export const ConsoleDataExporterConfigSchema = t.Object({})

export const CorsSettingsSchema = t.Object(
  {
    allowCredentials: t.Boolean({ example: true, description: 'Allow to pass credentials' }),
    allowHeaders: t.Array(t.String({ example: 'a string value' }), {
      description: 'The cors allowed headers',
    }),
    allowMethods: t.Array(t.String({ example: 'a string value' }), {
      description: 'The cors allowed methods',
    }),
    allowOrigin: t.String({ example: 'a string value', description: 'The cors allowed origin' }),
    enabled: t.Boolean({ example: true, description: 'Whether or not cors is enabled' }),
    excludedPatterns: t.Array(t.String({ example: 'a string value' }), {
      description: 'The cors excluded patterns',
    }),
    exposeHeaders: t.Array(t.String({ example: 'a string value' }), {
      description: 'The cors exposed header',
    }),
    maxAge: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Cors max age',
    }),
  },
  { description: 'The configuration for cors support' },
)

export const CustomDataExporterConfigSchema = t.Object({
  config: t.Record(t.String(), t.String(), {
    example: { key: 'value' },
    description: 'Custom data exporter config',
  }),
  ref: t.String({ example: 'a string value', description: 'Script Ref' }),
})

export const ElasticConfigSchema = t.Object(
  {
    clusterUri: t.String({ example: 'a string value', description: 'URL of the elastic cluster' }),
    headers: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'Additionnal http headers',
    }),
    index: t.String({
      example: 'a string value',
      description: 'Index for events. Default is otoroshi-events',
    }),
    password: t.String({ example: 'a string value', description: 'Optional password' }),
    type: t.String({ example: 'a string value', description: 'Type of events. Default is event' }),
    user: t.String({ example: 'a string value', description: 'Optional user' }),
  },
  { description: 'The configuration for elastic access' },
)

export const KafkaConfigSchema = t.Object(
  {
    keyPass: t.Optional(t.String({ example: 'a string value', description: 'Optional keypass' })),
    keyStore: t.Optional(
      t.String({ example: 'a string value', description: 'Optional path to keystore' }),
    ),
    servers: t.Array(t.String({ example: 'a string value' }), {
      description: 'URLs of the kafka servers',
    }),
    topic: t.Optional(
      t.String({
        example: 'a string value',
        description: 'Optional kafka topic (otoroshi-events by default)',
      }),
    ),
    trustore: t.Optional(
      t.String({ example: 'a string value', description: 'Optional path to trustore' }),
    ),
  },
  { description: 'The configuration for kafka access' },
)

export const PulsarDataExporterConfigSchema = t.Object(
  {
    namespace: t.String({ example: 'a string value', description: 'Namespace' }),
    tenant: t.String({ example: 'a string value', description: 'Tenant' }),
    topic: t.String({ example: 'a string value', description: 'Topic' }),
    uri: t.Array(t.String({ example: 'a string value' }), {
      description: 'URI of the pulsar server',
    }),
  },
  { description: 'The configuration for kafka access' },
)

export const FileDataExporterConfigSchema = t.Object({
  path: t.String({ example: 'a string value', description: 'Path to file' }),
})

export const MailerGenericExporterConfigSchema = t.Object({
  headers: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'Optional headers',
    }),
  ),
  to: t.Optional(
    t.Array(t.String({ example: 'a string value' }), {
      description: 'Email adresses of recipents',
    }),
  ),
  type: t.Literal('generic', { description: 'Type of mailer' }),
  url: t.Optional(t.String({ example: 'a string value', description: 'Url of mailer' })),
})

export const MailerConsoleExporterConfigSchema = t.Object({
  type: t.Optional(t.Literal('generic', { description: 'Type of mailer' })),
})

export const MailerMailgunExporterConfigSchema = t.Object({
  apiKey: t.Optional(t.String({ example: 'a string value', description: 'Mailgun apiKey' })),
  domain: t.Optional(t.String({ example: 'a string value', description: 'Mailgun domain' })),
  eu: t.Optional(
    t.Boolean({ example: true, description: 'Whether the mailgun server is european' }),
  ),
  to: t.Optional(
    t.Array(t.String({ format: 'email', example: 'admin@otoroshi.io' }), {
      description: 'Email adresses of recipents',
    }),
  ),
  type: t.Literal('mailgun', { description: 'Type of mailer' }),
})

export const MailerMailjetExporterConfigSchema = t.Object({
  apiKeyPrivate: t.Optional(
    t.String({ example: 'a string value', description: 'Mailjet private apiKey' }),
  ),
  apiKeyPublic: t.Optional(
    t.String({ example: 'a string value', description: 'Mailjet public apiKey' }),
  ),
  to: t.Optional(
    t.Array(t.String({ format: 'email', example: 'admin@otoroshi.io' }), {
      description: 'Email adresses of recipents',
    }),
  ),
  type: t.Literal('mailjet', { description: 'Type of mailer' }),
})

export const MailerSendgridExporterConfigSchema = t.Object({
  apiKeyPublic: t.Optional(t.String({ example: 'a string value', description: 'Sendgrid apiKey' })),
  to: t.Optional(
    t.Array(t.String({ format: 'email', example: 'admin@otoroshi.io' }), {
      description: 'Email adresses of recipents',
    }),
  ),
  type: t.Literal('sendgrid', { description: 'Type of mailer' }),
})

export const FilteringSchema = t.Object({
  exclude: t.Optional(
    t.Array(t.Record(t.String(), t.String(), { example: { key: 'value' } }), {
      description: 'Excluding pattern',
    }),
  ),
  include: t.Optional(
    t.Array(t.Record(t.String(), t.String(), { example: { key: 'value' } }), {
      description: 'Including pattern',
    }),
  ),
})

export const LocationSchema = t.Object({
  teams: t.Array(t.Record(t.String(), t.String(), { example: { key: 'value' } }), {
    description: 'Team ids',
  }),
  tenant: t.String({ example: 'a string value', description: 'Tenant id' }),
})

export const DataExporterConfigSchema = t.Object(
  {
    bufferSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 123123,
        description: 'buffer size',
      }),
    ),
    config: t.Optional(
      t.Union(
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
    desc: t.Optional(t.String({ example: 'a string value', description: 'Description' })),
    enabled: t.Optional(t.String({ example: 'a string value', description: 'Boolean' })),
    filtering: t.Optional(FilteringSchema),
    groupDuration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 123,
        description: 'duration',
      }),
    ),
    groupSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 123123,
        description: 'Group size',
      }),
    ),
    id: t.Optional(t.String({ example: 'a string value', description: 'Id' })),
    jsonWorkers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 123123,
        description: 'nb workers',
      }),
    ),
    location: t.Optional(LocationSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), { example: { key: 'value' }, description: 'Metadata' }),
    ),
    name: t.Optional(t.String({ example: 'a string value', description: 'Name' })),
    projection: t.Optional(
      t.Record(t.String(), t.String(), { example: { key: 'value' }, description: 'projection' }),
    ),
    sendWorkers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 123123,
        description: 'send workers',
      }),
    ),
    typ: t.Optional(
      t.UnionEnum(['kafka', 'pulsar', 'file', 'mailer', 'elastic', 'console', 'custom'], {
        description: 'Type of data exporter',
        default: undefined,
      }),
    ),
  },
  { description: 'Settings to export Otorshi events' },
)

export const DeletedSchema = t.Object({ deleted: t.Boolean({ example: true }) })

export const DoneSchema = t.Object({ done: t.Boolean({ example: true }) })

export const ESAlgoSettingsSchema = t.Object(
  {
    privateKey: t.Optional(
      t.String({ example: 'a string value', description: 'The private key for the RSA function' }),
    ),
    publicKey: t.String({
      example: 'a string value',
      description: 'The public key for the RSA function',
    }),
    size: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Size for SHA function. can be 256, 384 or 512',
    }),
    type: t.String({ example: 'a string value', description: 'String with value ESAlgoSettings' }),
  },
  { description: 'Settings for an EC + SHA signing algorithm' },
)

export const EnvironmentSchema = t.String({
  example: 'prod',
  description: 'The name of the environment for service descriptors',
})

export const ErrorTemplateSchema = t.Object(
  {
    messages: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'Map for custom messages',
    }),
    serviceId: t.String({
      example: 'a string value',
      description: 'The Id of the service for which the error template is enabled',
    }),
    template40x: t.String({
      example: 'a string value',
      description: 'The html template for 40x errors',
    }),
    template50x: t.String({
      example: 'a string value',
      description: 'The html template for 50x errors',
    }),
    templateBuild: t.String({
      example: 'a string value',
      description: 'The html template for build page',
    }),
    templateMaintenance: t.String({
      example: 'a string value',
      description: 'The html template for maintenance page',
    }),
  },
  { description: 'Error templates for a service descriptor' },
)

export const ExposedApiSchema = t.Object(
  {
    exposeApi: t.Boolean({
      example: true,
      description: 'Whether or not the current service expose an API with an Open API descriptor',
    }),
    openApiDescriptorUrl: t.Optional(
      t.String({
        format: 'uri',
        example: 'http://www.google.com',
        description: 'The URL of the Open API descriptor',
      }),
    ),
  },
  { description: 'The Open API configuration for your service (if one)' },
)

export const HSAlgoSettingsSchema = t.Object(
  {
    secret: t.String({
      example: 'a string value',
      description: 'The secret value for the HMAC function',
    }),
    size: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Size for SHA function. can be 256, 384 or 512',
    }),
    type: t.String({ example: 'a string value', description: 'String with value HSAlgoSettings' }),
  },
  { description: 'Settings for an HMAC + SHA signing algorithm' },
)

export const RSAlgoSettingsSchema = t.Object(
  {
    privateKey: t.Optional(
      t.String({ example: 'a string value', description: 'The private key for the RSA function' }),
    ),
    publicKey: t.String({
      example: 'a string value',
      description: 'The public key for the RSA function',
    }),
    size: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Size for SHA function. can be 256, 384 or 512',
    }),
    type: t.String({ example: 'a string value', description: 'String with value RSAlgoSettings' }),
  },
  { description: 'Settings for an HMAC + SHA signing algorithm' },
)

export const JWKSAlgoSettingsSchema = t.Object(
  {
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { key: 'value' },
        description: 'The headers for the http call',
      }),
    ),
    kty: t.Optional(
      t.String({ example: 'a string value', description: 'The type of key: RSA or EC' }),
    ),
    timeout: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 123,
        description: 'The timeout of the http call',
      }),
    ),
    ttl: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 123,
        description: 'The ttl of the keyset',
      }),
    ),
    type: t.String({
      example: 'a string value',
      description: 'String with value JWKSAlgoSettings',
    }),
    url: t.Optional(
      t.String({ example: 'a string value', description: 'The url for the http call' }),
    ),
  },
  { description: 'Settings for a JWK set' },
)

export const GenericOauth2ModuleConfigSchema = t.Object(
  {
    accessTokenField: t.String({
      example: 'a string value',
      description: 'Field name to get access token',
    }),
    authorizeUrl: t.String({ example: 'a string value', description: 'OAuth authorize URL' }),
    callbackUrl: t.String({ example: 'a string value', description: 'Otoroshi callback URL' }),
    claims: t.Optional(
      t.String({ example: 'a string value', description: 'The claims of the token' }),
    ),
    clientId: t.String({ example: 'a string value', description: 'OAuth Client id' }),
    clientSecret: t.String({ example: 'a string value', description: 'OAuth Client secret' }),
    desc: t.String({ example: 'a string value', description: 'Description of the config' }),
    emailField: t.String({
      example: 'a string value',
      description: 'Field name to get email from user profile',
    }),
    id: t.String({ example: 'a string value', description: 'Unique id of the config' }),
    jwtVerifier: t.Optional(
      t.Union(
        [HSAlgoSettingsSchema, RSAlgoSettingsSchema, ESAlgoSettingsSchema, JWKSAlgoSettingsSchema],
        { description: 'Algo. settings to verify JWT token' },
      ),
    ),
    loginUrl: t.String({ example: 'a string value', description: 'OAuth login URL' }),
    logoutUrl: t.String({ example: 'a string value', description: 'OAuth logout URL' }),
    name: t.String({ example: 'a string value', description: 'Name of the config' }),
    nameField: t.String({
      example: 'a string value',
      description: 'Field name to get name from user profile',
    }),
    oidConfig: t.Optional(
      t.String({ example: 'a string value', description: 'URL of the OIDC config. file' }),
    ),
    otoroshiDataField: t.String({
      example: 'a string value',
      description:
        'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
    }),
    readProfileFromToken: t.Optional(
      t.Boolean({
        example: true,
        description: 'The user profile will be read from the JWT token in id_token',
      }),
    ),
    scope: t.Optional(
      t.String({ example: 'a string value', description: 'The scope of the token' }),
    ),
    sessionMaxAge: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Max age of the session',
    }),
    tokenUrl: t.String({ example: 'a string value', description: 'OAuth token URL' }),
    type: t.String({ example: 'a string value', description: 'Type of settings. value is oauth2' }),
    useCookies: t.Optional(
      t.Boolean({ example: true, description: 'Use for redirection to actual service' }),
    ),
    useJson: t.Optional(
      t.Boolean({
        example: true,
        description: 'Use JSON or URL Form Encoded as payload with the OAuth provider',
      }),
    ),
    userInfoUrl: t.String({
      example: 'a string value',
      description: 'OAuth userinfo to get user profile',
    }),
  },
  { description: 'Settings to authenticate users using a generic OAuth2 provider' },
)

export const WebhookSchema = t.Object(
  {
    headers: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'Headers to authorize the call or whatever',
    }),
    url: t.String({
      format: 'uri',
      example: 'http://www.google.com',
      description: 'The URL where events are posted',
    }),
  },
  { description: 'A callback URL where events are posted' },
)

export const IpFilteringSchema = t.Object(
  {
    blacklist: t.Array(t.String({ format: 'ipv4', example: '192.192.192.192' }), {
      description: 'Blacklisted IP addresses',
    }),
    whitelist: t.Array(t.String({ format: 'ipv4', example: '192.192.192.192' }), {
      description: 'Whitelisted IP addresses',
    }),
  },
  { description: 'The filtering configuration block for a service of globally.' },
)

export const MailerSettingsSchema = t.Object(
  {
    apiKey: t.String({ example: 'a string value', description: 'Mailgun mailer api key' }),
    apiKeyPrivate: t.Optional(
      t.String({ example: 'a string value', description: 'Mailjet mailer private api key' }),
    ),
    apiKeyPublic: t.Optional(
      t.String({ example: 'a string value', description: 'Mailjet mailer public api key' }),
    ),
    domain: t.String({ example: 'a string value', description: 'Mailgun mailer domain' }),
    eu: t.Optional(t.Boolean({ example: true, description: 'Mailgun mailer, use EU tenant api' })),
    header: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { key: 'value' },
        description: 'Generic mailer headers',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'a string value',
        description: 'Type of the mailer: console, generic, mailgun, mailjet',
      }),
    ),
    url: t.Optional(t.String({ example: 'a string value', description: 'Generic mailer url' })),
  },
  { description: 'Configuration for mailgun api client' },
)

export const GlobalConfigSchema = t.Object(
  {
    alertsEmails: t.Array(t.String({ format: 'email', example: 'admin@otoroshi.io' }), {
      description: 'Email addresses that will receive all Otoroshi alert events',
    }),
    alertsWebhooks: t.Array(WebhookSchema, {
      description: 'Webhook that will receive all Otoroshi alert events',
    }),
    analyticsWebhooks: t.Array(WebhookSchema, {
      description: 'Webhook that will receive all internal Otoroshi events',
    }),
    apiReadOnly: t.Boolean({
      example: true,
      description: "If enabled, Admin API won't be able to write/update/delete entities",
    }),
    autoLinkToDefaultGroup: t.Boolean({
      example: true,
      description:
        'If not defined, every new service descriptor will be added to the default group',
    }),
    backofficeAuth0Config: t.Optional(Auth0ConfigSchema),
    cleverSettings: t.Optional(CleverSettingsSchema),
    elasticReadsConfig: t.Optional(ElasticConfigSchema),
    elasticWritesConfigs: t.Optional(
      t.Array(ElasticConfigSchema, { description: 'Configs. for Elastic writes' }),
    ),
    endlessIpAddresses: t.Array(t.String({ format: 'ipv4', example: '192.192.192.192' }), {
      description:
        'IP addresses for which any request to Otoroshi will respond with 128 Gb of zeros',
    }),
    ipFiltering: IpFilteringSchema,
    limitConcurrentRequests: t.Boolean({
      example: true,
      description: 'If enabled, Otoroshi will reject new request if too much at the same time',
    }),
    lines: t.Optional(
      t.Array(t.String({ example: 'a string value' }), {
        description: 'Possibles lines for Otoroshi',
      }),
    ),
    mailerSettings: t.Optional(MailerSettingsSchema),
    maxConcurrentRequests: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The number of authorized request processed at the same time',
    }),
    maxHttp10ResponseSize: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 123,
        description: 'The max size in bytes of an HTTP 1.0 response',
      }),
    ),
    maxLogsSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 123123,
        description: 'Number of events kept locally',
      }),
    ),
    middleFingers: t.Optional(
      t.Boolean({
        example: true,
        description: 'Use middle finger emoji as a response character for endless HTTP responses',
      }),
    ),
    perIpThrottlingQuota: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description:
        'Authorized number of calls per second globally per IP address, measured on 10 seconds',
    }),
    privateAppsAuth0Config: t.Optional(Auth0ConfigSchema),
    streamEntityOnly: t.Boolean({
      example: true,
      description: "HTTP will be streamed only. Doesn't work with old browsers",
    }),
    throttlingQuota: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'Authorized number of calls per second globally, measured on 10 seconds',
    }),
    u2fLoginOnly: t.Boolean({
      example: true,
      description: 'If enabled, login to backoffice through Auth0 will be disabled',
    }),
    useCircuitBreakers: t.Boolean({
      example: true,
      description: 'If enabled, services will be authorized to use circuit breakers',
    }),
  },
  {
    description:
      'The global config object of Otoroshi, used to customize settings of the current Otoroshi instance',
  },
)

export const InQueryParamSchema = t.Object(
  {
    name: t.String({ example: 'a string value', description: 'Name of the query param' }),
    type: t.String({ example: 'a string value', description: 'String with value InQueryParam' }),
  },
  { description: 'JWT location in a query param' },
)

export const InHeaderSchema = t.Object(
  {
    name: t.String({ example: 'a string value', description: 'Name of the header' }),
    remove: t.String({
      example: 'a string value',
      description: "Remove regex inside the value, like 'Bearer '",
    }),
    type: t.String({ example: 'a string value', description: 'String with value InHeader' }),
  },
  { description: 'JWT location in a header' },
)

export const InCookieSchema = t.Object(
  {
    name: t.String({ example: 'a string value', description: 'Name of the cookie' }),
    type: t.String({ example: 'a string value', description: 'String with value InCookie' }),
  },
  { description: 'JWT location in a cookie' },
)

export const MappingSettingsSchema = t.Object(
  {
    map: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'Fields to rename',
    }),
    remove: t.Array(t.String({ example: 'a string value' }), { description: 'Fields to remove' }),
    values: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'Fields to set',
    }),
  },
  { description: 'Settings to change fields of a JWT token' },
)

export const VerificationSettingsSchema = t.Object(
  {
    fields: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'Fields to verify with their values',
    }),
    mappingSettings: t.Optional(MappingSettingsSchema),
  },
  { description: 'Settings to verify the value of JWT token fields' },
)

export const PassThroughSchema = t.Object(
  {
    type: t.String({ example: 'a string value', description: 'String with value PassThrough' }),
    verificationSettings: VerificationSettingsSchema,
  },
  { description: 'Strategy where only signature and field values are verified' },
)

export const SignSchema = t.Object(
  {
    algoSettings: t.Union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    type: t.String({ example: 'a string value', description: 'String with value Sign' }),
    verificationSettings: VerificationSettingsSchema,
  },
  {
    description:
      'Strategy where signature and field values are verified, and then token si re-signed',
  },
)

export const TransformSettingsSchema = t.Object(
  {
    location: t.Union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    mappingSettings: MappingSettingsSchema,
  },
  { description: 'Settings to transform a JWT token and its location' },
)

export const TransformSchema = t.Object(
  {
    algoSettings: t.Union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    transformSettings: t.Optional(TransformSettingsSchema),
    type: t.String({ example: 'a string value', description: 'String with value Transform' }),
    verificationSettings: VerificationSettingsSchema,
  },
  {
    description:
      'Strategy where signature and field values are verified, trasnformed and then token si re-signed',
  },
)

export const GlobalJwtVerifierSchema = t.Object(
  {
    algoSettings: t.Union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    desc: t.String({ example: 'a string value', description: 'Verifier description' }),
    enabled: t.Boolean({ example: true, description: 'Is it enabled' }),
    id: t.String({ example: 'a string value', description: 'Verifier id' }),
    name: t.String({ example: 'a string value', description: 'Verifier name' }),
    source: t.Union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    strategy: t.Union([PassThroughSchema, SignSchema, TransformSchema]),
    strict: t.Boolean({ example: true, description: 'Does it fail if JWT not found' }),
  },
  { description: 'A JWT verifier used by multiple service descriptor' },
)

export const GroupSchema = t.Object(
  {
    description: t.Optional(
      t.String({ example: 'a string value', description: 'The descriptoin of the group' }),
    ),
    id: t.String({
      example: 'a string value',
      description:
        'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
    }),
    name: t.String({ example: 'a string value', description: 'The name of the group' }),
  },
  {
    description:
      'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
  },
)

export const GzipSchema = t.Object(
  {
    blackList: t.Array(t.String({ example: 'a string value' }), {
      description: 'Blacklisted mime types. Wildcard supported',
    }),
    bufferSize: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'Size of the GZip buffer',
    }),
    chunkedThreshold: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'Threshold for chunking data',
    }),
    compressionLevel: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Compression level. From 0 to 9',
    }),
    enabled: t.Boolean({
      example: true,
      description: 'Whether gzip compression is enabled or not',
    }),
    excludedPatterns: t.Array(t.String({ example: 'a string value' }), {
      description: 'Patterns that are excluded from gzipping',
    }),
    whiteList: t.Array(t.String({ example: 'a string value' }), {
      description: 'Whitelisted mime types. Wildcard supported',
    }),
  },
  { description: 'Configuration for gzip of service responses' },
)

export const HealthCheckSchema = t.Object(
  {
    enabled: t.Boolean({
      example: true,
      description: 'Whether or not healthcheck is enabled on the current service descriptor',
    }),
    url: t.Optional(
      t.String({
        format: 'uri',
        example: 'http://www.google.com',
        description: 'The URL to check',
      }),
    ),
  },
  {
    description:
      'The configuration for checking health of a service. Otoroshi will perform GET call on the URL to check if the service is still alive',
  },
)

export const LocalJwtVerifierSchema = t.Object(
  {
    algoSettings: t.Union([
      HSAlgoSettingsSchema,
      RSAlgoSettingsSchema,
      ESAlgoSettingsSchema,
      JWKSAlgoSettingsSchema,
    ]),
    enabled: t.Boolean({ example: true, description: 'Is it enabled' }),
    source: t.Union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
    strategy: t.Union([PassThroughSchema, SignSchema, TransformSchema]),
    strict: t.Boolean({ example: true, description: 'Does it fail if JWT not found' }),
    type: t.String({ example: 'a string value', description: "A string with value 'local'" }),
  },
  { description: 'A JWT verifier used only for the current service descriptor' },
)

export const RefJwtVerifierSchema = t.Object(
  {
    enabled: t.Boolean({ example: true, description: 'Is it enabled' }),
    id: t.String({ example: 'a string value', description: 'The id of the GlobalJWTVerifier' }),
    type: t.String({ example: 'a string value', description: "A string with value 'ref'" }),
  },
  { description: 'Reference to a global JWT verifier' },
)

export const RedirectionSettingsSchema = t.Object(
  {
    code: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'The http redirect code',
    }),
    enabled: t.Boolean({ example: true, description: 'Whether or not redirection is enabled' }),
    to: t.String({ example: 'a string value', description: 'The location for redirection' }),
  },
  { description: 'The configuration for redirection per service' },
)

export const StatsdConfigSchema = t.Object(
  {
    datadog: t.Boolean({ example: true, description: 'Datadog agent' }),
    host: t.String({ example: 'a string value', description: 'The host of the StatsD agent' }),
    port: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'The port of the StatsD agent',
    }),
  },
  { description: 'The configuration for statsd metrics push' },
)

export const ImportExportStatsSchema = t.Object(
  {
    calls: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'Number of calls to Otoroshi globally',
    }),
    dataIn: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The amount of data sent to Otoroshi globally',
    }),
    dataOut: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The amount of data sent from Otoroshi globally',
    }),
  },
  { description: 'Global stats for the current Otoroshi instances' },
)

export const ImportExportSchema = t.Object(
  {
    admins: t.Array(
      t.Object(
        {
          createdAt: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 123,
            description: 'The creation date of the user',
          }),
          label: t.String({ example: 'a string value', description: 'The label for the user' }),
          password: t.String({
            example: 'a string value',
            description: 'The hashed password of the user',
          }),
          registration: t.Record(t.String(), t.String(), {
            example: { key: 'value' },
            description: 'The U2F registration slug',
          }),
          username: t.String({
            example: 'a string value',
            description: 'The email address of the user',
          }),
        },
        { description: 'Administrator using FIDO U2F device to access Otoroshi' },
      ),
      { description: 'Current U2F admin at the time of export' },
    ),
    apiKeys: t.Array(
      t.Object(
        {
          authorizedEntities: t.Array(t.String({ example: 'a string value' }), {
            example: ['a string value'],
            description:
              'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
          }),
          clientId: t.String({
            example: 'a string value',
            description:
              'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
          }),
          clientName: t.String({
            example: 'a string value',
            description: 'The name of the api key, for humans ;-)',
          }),
          clientSecret: t.String({
            example: 'a string value',
            description:
              'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
          }),
          dailyQuota: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 123,
              description: 'Authorized number of calls per day',
            }),
          ),
          enabled: t.Boolean({
            example: true,
            description:
              "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
          }),
          metadata: t.Optional(
            t.Record(t.String(), t.String(), {
              example: { key: 'value' },
              description: 'Bunch of metadata for the key',
            }),
          ),
          monthlyQuota: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 123,
              description: 'Authorized number of calls per month',
            }),
          ),
          throttlingQuota: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 123,
              description: 'Authorized number of calls per second, measured on 10 seconds',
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
    appConfig: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { key: 'value' },
        description: 'Current env variables at the time of export',
      }),
    ),
    config: GlobalConfigSchema,
    date: t.Date({ example: '2017-07-21T17:32:28Z' }),
    dateRaw: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123 }),
    errorTemplates: t.Array(
      t.Object(
        {
          messages: t.Record(t.String(), t.String(), {
            example: { key: 'value' },
            description: 'Map for custom messages',
          }),
          serviceId: t.String({
            example: 'a string value',
            description: 'The Id of the service for which the error template is enabled',
          }),
          template40x: t.String({
            example: 'a string value',
            description: 'The html template for 40x errors',
          }),
          template50x: t.String({
            example: 'a string value',
            description: 'The html template for 50x errors',
          }),
          templateBuild: t.String({
            example: 'a string value',
            description: 'The html template for build page',
          }),
          templateMaintenance: t.String({
            example: 'a string value',
            description: 'The html template for maintenance page',
          }),
        },
        { description: 'Error templates for a service descriptor' },
      ),
      { description: 'Current error templates at the time of export' },
    ),
    label: t.String({ example: 'a string value' }),
    serviceDescriptors: t.Array(
      t.Object(
        {
          Canary: t.Optional(CanarySchema),
          additionalHeaders: t.Optional(
            t.Record(t.String(), t.String(), {
              example: { key: 'value' },
              description:
                'Specify headers that will be added to each client request. Useful to add authentication',
            }),
          ),
          api: t.Optional(ExposedApiSchema),
          authConfigRef: t.Optional(
            t.String({
              example: 'a string value',
              description: 'A reference to a global auth module config',
            }),
          ),
          buildMode: t.Boolean({
            example: true,
            description: 'Display a construction page when a user try to use the service',
          }),
          chaosConfig: t.Optional(ChaosConfigSchema),
          clientConfig: t.Optional(ClientConfigSchema),
          clientValidatorRef: t.Optional(
            t.String({
              example: 'a string value',
              description: 'A reference to validation authority',
            }),
          ),
          cors: t.Optional(CorsSettingsSchema),
          domain: t.String({
            example: 'a string value',
            description: 'The domain on which the service is available.',
          }),
          enabled: t.Boolean({
            example: true,
            description:
              'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
          }),
          enforceSecureCommunication: t.Boolean({
            example: true,
            description:
              'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
          }),
          env: t.String({
            example: 'a string value',
            description:
              "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
          }),
          forceHttps: t.Boolean({
            example: true,
            description: 'Will force redirection to https:// if not present',
          }),
          groups: t.Array(t.String({ example: 'a string value' }), {
            example: ['a string value'],
            description:
              'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
          }),
          gzip: t.Optional(GzipSchema),
          headersVerification: t.Optional(
            t.Record(t.String(), t.String(), {
              example: { key: 'value' },
              description: 'Specify headers that will be verified after routing.',
            }),
          ),
          healthCheck: t.Optional(HealthCheckSchema),
          id: t.String({
            format: 'uuid',
            example: '110e8400-e29b-11d4-a716-446655440000',
            description: 'A unique random string to identify your service',
          }),
          ipFiltering: t.Optional(IpFilteringSchema),
          jwtVerifier: t.Optional(t.Union([LocalJwtVerifierSchema, RefJwtVerifierSchema])),
          localHost: t.Optional(
            t.String({
              example: 'a string value',
              description: 'The host used localy, mainly localhost:xxxx',
            }),
          ),
          localScheme: t.Optional(
            t.String({
              example: 'a string value',
              description: 'The scheme used localy, mainly http',
            }),
          ),
          maintenanceMode: t.Boolean({
            example: true,
            description: 'Display a maintainance page when a user try to use the service',
          }),
          matchingHeaders: t.Optional(
            t.Record(t.String(), t.String(), {
              example: { key: 'value' },
              description:
                'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
            }),
          ),
          matchingRoot: t.Optional(
            t.String({
              example: 'a string value',
              description: 'The root path on which the service is available',
            }),
          ),
          metadata: t.Optional(
            t.Record(t.String(), t.String(), {
              example: { key: 'value' },
              description: 'Just a bunch of random properties',
            }),
          ),
          name: t.String({
            example: 'a string value',
            description: 'The name of your service. Only for debug and human readability purposes',
          }),
          overrideHost: t.Optional(
            t.Boolean({
              example: true,
              description: 'Host header will be overriden with Host of the target',
            }),
          ),
          privateApp: t.Boolean({
            example: true,
            description:
              'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
          }),
          privatePatterns: t.Optional(
            t.Array(t.String({ example: 'a string value' }), {
              description:
                'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
            }),
          ),
          publicPatterns: t.Optional(
            t.Array(t.String({ example: 'a string value' }), {
              description:
                "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
            }),
          ),
          redirectToLocal: t.Optional(
            t.Boolean({
              example: true,
              description:
                'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
            }),
          ),
          redirection: t.Optional(RedirectionSettingsSchema),
          root: t.String({
            example: 'a string value',
            description:
              "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
          }),
          secComExcludedPatterns: t.Optional(
            t.Array(t.String({ example: 'a string value' }), {
              description: 'URI patterns excluded from secured communications',
            }),
          ),
          secComSettings: t.Optional(
            t.Union([
              HSAlgoSettingsSchema,
              RSAlgoSettingsSchema,
              ESAlgoSettingsSchema,
              JWKSAlgoSettingsSchema,
            ]),
          ),
          sendOtoroshiHeadersBack: t.Optional(
            t.Boolean({
              example: true,
              description:
                'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
            }),
          ),
          statsdConfig: t.Optional(StatsdConfigSchema),
          subdomain: t.String({
            example: 'a string value',
            description: 'The subdomain on which the service is available',
          }),
          targets: t.Array(TargetSchema, {
            description:
              'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
          }),
          transformerRef: t.Optional(
            t.String({
              example: 'a string value',
              description: 'A reference to a request transformer',
            }),
          ),
          userFacing: t.Optional(
            t.Boolean({
              example: true,
              description:
                'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
            }),
          ),
          xForwardedHeaders: t.Optional(
            t.Boolean({ example: true, description: 'Send X-Forwarded-* headers' }),
          ),
        },
        {
          description:
            'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
        },
      ),
      { description: 'Current service descriptors at the time of export' },
    ),
    serviceGroups: t.Array(
      t.Object(
        {
          description: t.Optional(
            t.String({ example: 'a string value', description: 'The descriptoin of the group' }),
          ),
          id: t.String({
            example: 'a string value',
            description:
              'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
          }),
          name: t.String({ example: 'a string value', description: 'The name of the group' }),
        },
        {
          description:
            'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
        },
      ),
      { description: 'Current service groups at the time of export' },
    ),
    simpleAdmins: t.Array(
      t.Object(
        {
          createdAt: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 123,
            description: 'The creation date of the user',
          }),
          label: t.String({ example: 'a string value', description: 'The label for the user' }),
          password: t.String({
            example: 'a string value',
            description: 'The hashed password of the user',
          }),
          username: t.String({
            example: 'a string value',
            description: 'The email address of the user',
          }),
        },
        { description: 'Administrator using just login/password tuple to access Otoroshi' },
      ),
      { description: 'Current simple admins at the time of export' },
    ),
    stats: ImportExportStatsSchema,
  },
  {
    description:
      'The structure that can be imported to or exported from Otoroshi. It represent the memory state of Otoroshi',
  },
)

export const InMemoryUserSchema = t.Object(
  {
    email: t.String({ example: 'a string value', description: 'Email of the user' }),
    metadata: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'Metadata of the user',
    }),
    name: t.String({ example: 'a string value', description: 'Name of the user' }),
    password: t.String({
      example: 'a string value',
      description: 'Password of the user (BCrypt hash)',
    }),
  },
  { description: 'A user' },
)

export const InMemoryAuthModuleConfigSchema = t.Object(
  {
    desc: t.String({ example: 'a string value', description: 'Description of the config' }),
    id: t.String({ example: 'a string value', description: 'Unique id of the config' }),
    name: t.String({ example: 'a string value', description: 'Name of the config' }),
    sessionMaxAge: t.String({ example: 'a string value', description: 'Max age of the session' }),
    type: t.String({ example: 'a string value', description: 'Type of settings. value is basic' }),
    users: t.Array(InMemoryUserSchema, { description: 'List of users' }),
  },
  { description: 'Settings to authenticate users using the in memory user store' },
)

export const LdapAuthModuleConfigSchema = t.Object(
  {
    adminPassword: t.String({ example: 'a string value', description: 'The admin password' }),
    adminUsername: t.String({ example: 'a string value', description: 'The admin username' }),
    desc: t.String({ example: 'a string value', description: 'Description of the config' }),
    emailField: t.String({
      example: 'a string value',
      description: 'Field name to get email from user profile',
    }),
    groupFilter: t.String({ example: 'a string value', description: 'Filter for groups' }),
    id: t.String({ example: 'a string value', description: 'Unique id of the config' }),
    name: t.String({ example: 'a string value', description: 'Name of the config' }),
    nameField: t.String({
      example: 'a string value',
      description: 'Field name to get name from user profile',
    }),
    otoroshiDataField: t.Optional(
      t.String({
        example: 'a string value',
        description:
          'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
      }),
    ),
    searchBase: t.String({ example: 'a string value', description: 'LDAP search base' }),
    searchFilter: t.String({ example: 'a string value', description: 'Filter for users' }),
    serverUrl: t.String({ example: 'a string value', description: 'URL of the ldap server' }),
    sessionMaxAge: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Max age of the session',
    }),
    type: t.String({ example: 'a string value', description: 'Type of settings. value is ldap' }),
    userBase: t.String({ example: 'a string value', description: 'LDAP user base DN' }),
  },
  { description: 'Settings to authenticate users using a generic OAuth2 provider' },
)

export const LdapUserSchema = t.Object(
  {
    email: t.String({ example: 'a string value', description: 'Email of the user' }),
    metadata: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'Metadata of the user',
    }),
    name: t.String({ example: 'a string value', description: 'Name of the user' }),
  },
  { description: 'A user' },
)

export const OtoroshiHealthSchema = t.Object(
  {
    datastore: t.UnionEnum(['healthy', 'unhealthy', 'unreachable'], { default: undefined }),
    otoroshi: t.UnionEnum(['healthy', 'unhealthy', 'down'], { default: undefined }),
  },
  { description: 'The structure that represent current Otoroshi health' },
)

export const OutageSchema = t.Object(
  {
    descriptorId: t.String({
      example: 'a string value',
      description: 'The service impacted by outage',
    }),
    descriptorName: t.String({
      example: 'a string value',
      description: 'The name of service impacted by outage',
    }),
    duration: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'The duration of the outage',
    }),
    until: t.String({
      format: 'time',
      example: '17:32:28.000',
      description: 'The end of the outage',
    }),
  },
  { description: 'An outage by the Snow Monkey on a service' },
)

export const OutageStrategySchema = t.UnionEnum(['OneServicePerGroup', 'AllServicesPerGroup'], {
  default: undefined,
})

export const PatchSchema = t.Array(
  t.Object({
    op: t.UnionEnum(['add', 'replace', 'remove', 'copy', 'test'], { default: undefined }),
    path: t.String({ example: 'a string value' }),
    value: t.Optional(t.Unknown()),
  }),
  {
    description:
      'A set of changes described in JSON Patch format: http://jsonpatch.com/ (RFC 6902)',
  },
)

export const QuotasSchema = t.Object(
  {
    authorizedCallsPerDay: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The number of authorized calls per day',
    }),
    authorizedCallsPerMonth: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The number of authorized calls per month',
    }),
    authorizedCallsPerSec: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The number of authorized calls per second',
    }),
    currentCallsPerDay: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The current number of calls per day',
    }),
    currentCallsPerMonth: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The current number of calls per month',
    }),
    currentCallsPerSec: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The current number of calls per second',
    }),
    remainingCallsPerDay: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The remaining number of calls per day',
    }),
    remainingCallsPerMonth: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The number of authorized calls per month',
    }),
    remainingCallsPerSec: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The remaining number of calls per second',
    }),
  },
  { description: 'Quotas state for an api key on a service group' },
)

export const ScriptSchema = t.Object(
  {
    code: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'The code of the script',
    }),
    desc: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'The description of the script',
    }),
    id: t.String({ example: 'a string value', description: 'The id of the script' }),
    name: t.String({ example: 'a string value', description: 'The name of the script' }),
  },
  { description: 'A script to transformer otoroshi requests ' },
)

export const ScriptCompilationErrorSchema = t.Object(
  {
    column: t.String({ example: 'a string value', description: 'The column of the error' }),
    file: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'The file where the error is located',
    }),
    line: t.String({ example: 'a string value', description: 'The line of the error' }),
    message: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'The message to display for the error',
    }),
    rawMessage: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'The raw message from the compiler',
    }),
  },
  { description: 'The error of the compilation of a Script' },
)

export const ScriptCompilationResultSchema = t.Object(
  {
    done: t.Boolean({ example: true, description: 'Is the task done or not' }),
    error: t.Optional(ScriptCompilationErrorSchema),
  },
  { description: 'The result of the compilation of a Script' },
)

export const ServiceSchema = t.Object(
  {
    Canary: t.Optional(CanarySchema),
    additionalHeaders: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { key: 'value' },
        description:
          'Specify headers that will be added to each client request. Useful to add authentication',
      }),
    ),
    api: t.Optional(ExposedApiSchema),
    authConfigRef: t.Optional(
      t.String({
        example: 'a string value',
        description: 'A reference to a global auth module config',
      }),
    ),
    buildMode: t.Boolean({
      example: true,
      description: 'Display a construction page when a user try to use the service',
    }),
    chaosConfig: t.Optional(ChaosConfigSchema),
    clientConfig: t.Optional(ClientConfigSchema),
    clientValidatorRef: t.Optional(
      t.String({ example: 'a string value', description: 'A reference to validation authority' }),
    ),
    cors: t.Optional(CorsSettingsSchema),
    domain: t.String({
      example: 'a string value',
      description: 'The domain on which the service is available.',
    }),
    enabled: t.Boolean({
      example: true,
      description:
        'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
    }),
    enforceSecureCommunication: t.Boolean({
      example: true,
      description:
        'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
    }),
    env: t.String({
      example: 'a string value',
      description:
        "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
    }),
    forceHttps: t.Boolean({
      example: true,
      description: 'Will force redirection to https:// if not present',
    }),
    groups: t.Array(t.String({ example: 'a string value' }), {
      example: ['a string value'],
      description:
        'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
    }),
    gzip: t.Optional(GzipSchema),
    headersVerification: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { key: 'value' },
        description: 'Specify headers that will be verified after routing.',
      }),
    ),
    healthCheck: t.Optional(HealthCheckSchema),
    id: t.String({
      format: 'uuid',
      example: '110e8400-e29b-11d4-a716-446655440000',
      description: 'A unique random string to identify your service',
    }),
    ipFiltering: t.Optional(IpFilteringSchema),
    jwtVerifier: t.Optional(t.Union([LocalJwtVerifierSchema, RefJwtVerifierSchema])),
    localHost: t.Optional(
      t.String({
        example: 'a string value',
        description: 'The host used localy, mainly localhost:xxxx',
      }),
    ),
    localScheme: t.Optional(
      t.String({ example: 'a string value', description: 'The scheme used localy, mainly http' }),
    ),
    maintenanceMode: t.Boolean({
      example: true,
      description: 'Display a maintainance page when a user try to use the service',
    }),
    matchingHeaders: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { key: 'value' },
        description:
          'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
      }),
    ),
    matchingRoot: t.Optional(
      t.String({
        example: 'a string value',
        description: 'The root path on which the service is available',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { key: 'value' },
        description: 'Just a bunch of random properties',
      }),
    ),
    name: t.String({
      example: 'a string value',
      description: 'The name of your service. Only for debug and human readability purposes',
    }),
    overrideHost: t.Optional(
      t.Boolean({
        example: true,
        description: 'Host header will be overriden with Host of the target',
      }),
    ),
    privateApp: t.Boolean({
      example: true,
      description:
        'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
    }),
    privatePatterns: t.Optional(
      t.Array(t.String({ example: 'a string value' }), {
        description:
          'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
      }),
    ),
    publicPatterns: t.Optional(
      t.Array(t.String({ example: 'a string value' }), {
        description:
          "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
      }),
    ),
    redirectToLocal: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
      }),
    ),
    redirection: t.Optional(RedirectionSettingsSchema),
    root: t.String({
      example: 'a string value',
      description:
        "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
    }),
    secComExcludedPatterns: t.Optional(
      t.Array(t.String({ example: 'a string value' }), {
        description: 'URI patterns excluded from secured communications',
      }),
    ),
    secComSettings: t.Optional(
      t.Union([
        HSAlgoSettingsSchema,
        RSAlgoSettingsSchema,
        ESAlgoSettingsSchema,
        JWKSAlgoSettingsSchema,
      ]),
    ),
    sendOtoroshiHeadersBack: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
      }),
    ),
    statsdConfig: t.Optional(StatsdConfigSchema),
    subdomain: t.String({
      example: 'a string value',
      description: 'The subdomain on which the service is available',
    }),
    targets: t.Array(TargetSchema, {
      description:
        'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
    }),
    transformerRef: t.Optional(
      t.String({ example: 'a string value', description: 'A reference to a request transformer' }),
    ),
    userFacing: t.Optional(
      t.Boolean({
        example: true,
        description:
          'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
      }),
    ),
    xForwardedHeaders: t.Optional(
      t.Boolean({ example: true, description: 'Send X-Forwarded-* headers' }),
    ),
  },
  {
    description:
      'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
  },
)

export const SimpleAdminSchema = t.Object(
  {
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The creation date of the user',
    }),
    label: t.String({ example: 'a string value', description: 'The label for the user' }),
    password: t.String({
      example: 'a string value',
      description: 'The hashed password of the user',
    }),
    username: t.String({ example: 'a string value', description: 'The email address of the user' }),
  },
  { description: 'Administrator using just login/password tuple to access Otoroshi' },
)

export const SnowMonkeyConfigSchema = t.Object(
  {
    chaosConfig: ChaosConfigSchema,
    dryRun: t.Boolean({
      example: true,
      description: 'Whether or not outages will actualy impact requests',
    }),
    enabled: t.Boolean({ example: true, description: 'Whether or not this config is enabled' }),
    includeUserFacingDescriptors: t.Boolean({
      example: true,
      description: 'Whether or not user facing apps. will be impacted by Snow Monkey',
    }),
    outageDurationFrom: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Start of outage duration range',
    }),
    outageDurationTo: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'End of outage duration range',
    }),
    outageStrategy: OutageStrategySchema,
    startTime: t.String({
      format: 'time',
      example: '17:32:28.000',
      description: 'Start time of Snow Monkey each day',
    }),
    stopTime: t.String({
      format: 'time',
      example: '17:32:28.000',
      description: 'Stop time of Snow Monkey each day',
    }),
    targetGroups: t.Array(t.String({ example: 'a string value' }), {
      description: 'Groups impacted by Snow Monkey. If empty, all groups will be impacted',
    }),
    timesPerDay: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 123123,
      description: 'Number of time per day each service will be outage',
    }),
  },
  {
    description:
      "Configuration for the faults that can be injected in requests. The name Snow Monkey is an hommage to Netflix's Chaos Monkey 😉",
  },
)

export const StatsSchema = t.Object(
  {
    calls: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'Number of calls on the specified service or globally',
    }),
    concurrentHandledRequests: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The number of concurrent request currently',
    }),
    dataIn: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The amount of data sent to the specified service or Otoroshi globally',
    }),
    dataInRate: t.Number({
      format: 'double',
      example: 42.2,
      description: 'The rate of data sent to the specified service or Otoroshi globally',
    }),
    dataOut: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The amount of data sent from the specified service or Otoroshi globally',
    }),
    dataOutRate: t.Number({
      format: 'double',
      example: 42.2,
      description: 'The rate of data sent from the specified service or Otoroshi globally',
    }),
    duration: t.Number({
      format: 'double',
      example: 42.2,
      description: 'The average duration for a call',
    }),
    overhead: t.Number({
      format: 'double',
      example: 42.2,
      description: 'The average overhead time induced by Otoroshi for each call',
    }),
    rate: t.Number({
      format: 'double',
      example: 42.2,
      description: 'The rate of data sent from and to the specified service or Otoroshi globally',
    }),
  },
  { description: 'Live stats for a service or globally' },
)

export const U2FAdminSchema = t.Object(
  {
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The creation date of the user',
    }),
    label: t.String({ example: 'a string value', description: 'The label for the user' }),
    password: t.String({
      example: 'a string value',
      description: 'The hashed password of the user',
    }),
    registration: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'The U2F registration slug',
    }),
    username: t.String({ example: 'a string value', description: 'The email address of the user' }),
  },
  { description: 'Administrator using FIDO U2F device to access Otoroshi' },
)

export const ValidationAuthoritySchema = t.Object(
  {
    alwaysValid: t.Boolean({
      example: true,
      description: 'Bypass http calls, every certificates are valids',
    }),
    badTtl: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The TTL for invalid access response caching',
    }),
    description: t.String({
      example: 'a string value',
      description: 'The description of the settings',
    }),
    goodTtl: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The TTL for valid access response caching',
    }),
    headers: t.Record(t.String(), t.String(), {
      example: { key: 'value' },
      description: 'HTTP call headers',
    }),
    host: t.String({ example: 'a string value', description: 'The host of the server' }),
    id: t.String({ example: 'a string value', description: 'The id of the settings' }),
    method: t.String({ example: 'a string value', description: 'The HTTP method' }),
    name: t.String({ example: 'a string value', description: 'The name of the settings' }),
    noCache: t.Boolean({ example: true, description: 'Avoid caching responses' }),
    path: t.String({ example: 'a string value', description: 'The URL path' }),
    timeout: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123,
      description: 'The call timeout',
    }),
    url: t.String({ example: 'a string value', description: 'The URL of the server' }),
  },
  { description: 'Settings to access a validation authority server' },
)

export const WhebhookConfigSchema = t.Object(
  {
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { key: 'value' },
        description: 'Optional headers',
      }),
    ),
    url: t.Optional(
      t.Array(t.String({ example: 'a string value' }), { description: 'URLs of the webhook' }),
    ),
  },
  { description: 'The configuration for webhook' },
)
