import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiKeySchema = type({
  authorizedEntities: type('string[]').describe(
    'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
  ),
  clientId: type('string').describe(
    'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
  ),
  clientName: type('string').describe('The name of the api key, for humans ;-)'),
  clientSecret: type('string').describe(
    'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
  ),
  'dailyQuota?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Authorized number of calls per day'),
  enabled: type('boolean').describe(
    "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
  ),
  'metadata?': type({ '[string]': 'string' }).describe('Bunch of metadata for the key'),
  'monthlyQuota?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Authorized number of calls per month'),
  'throttlingQuota?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Authorized number of calls per second, measured on 10 seconds'),
}).describe(
  'An Otoroshi Api Key. An Api Key is defined for a group of services to allow usage of the same Api Key for multiple services.',
)

export type ApiKey = typeof ApiKeySchema.infer

export const Auth0ConfigSchema = type({
  callbackUrl: type('string').describe('Auth0 callback URL'),
  clientId: type('string').describe('Auth0 client id'),
  clientSecret: type('string').describe('Auth0 client secret'),
  domain: type('string').describe('Auth0 domain'),
}).describe('Configuration for Auth0 domain')

export type Auth0Config = typeof Auth0ConfigSchema.infer

export const BadResponseSchema = type({
  body: type('string').describe('The body of the HTTP response'),
  headers: type({ '[string]': 'string' }).describe('The HTTP headers of the response'),
  status: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status for the response',
  ),
}).describe('An HTTP response that is not supposed to be returned by a service')

export type BadResponse = typeof BadResponseSchema.infer

export const BadResponsesFaultConfigSchema = type({
  ratio: type('number').describe(
    'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
  ),
  responses: type(BadResponseSchema).array().describe('The possibles responses'),
}).describe('Config for bad requests injection fault')

export type BadResponsesFaultConfig = typeof BadResponsesFaultConfigSchema.infer

export const TargetSchema = type({
  host: type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ).describe(
    'The host on which the HTTP call will be forwarded. Can be a domain name, or an IP address. Can also have a port',
  ),
  scheme: type('string').describe('The protocol used for communication. Can be http or https'),
}).describe('A Target is where an HTTP call will be forwarded in the end from a service domain')

export type Target = typeof TargetSchema.infer

export const CanarySchema = type({
  enabled: type('boolean').describe('Use canary mode for this service'),
  root: type('string').describe(
    "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
  ),
  targets: type(TargetSchema)
    .array()
    .describe(
      'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
    ),
  traffic: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Ratio of traffic that will be sent to canary targets.',
  ),
}).describe('The configuration of the canary mode for a service descriptor')

export type Canary = typeof CanarySchema.infer

export const CertificateSchema = type({
  autoRenew: type('string').describe('Allow Otoroshi to renew the certificate (if self signed)'),
  ca: type('string').describe('Certificate is a CA (read only)'),
  caRef: type('string').describe('Reference for a CA certificate in otoroshi'),
  chain: type('string').describe('Certificate chain of trust in PEM format'),
  domain: type('string').describe('Domain of the certificate (read only)'),
  from: type('string').describe('Start date of validity'),
  id: type('string').describe('Id of the certificate'),
  privateKey: type('string').describe('PKCS8 private key in PEM format'),
  selfSigned: type('string').describe('Certificate is self signed  read only)'),
  subject: type('string').describe('Subject of the certificate (read only)'),
  to: type('string').describe('End date of validity'),
  valid: type('string').describe('Certificate is valid (read only)'),
}).describe('A SSL/TLS X509 certificate')

export type Certificate = typeof CertificateSchema.infer

export const LargeRequestFaultConfigSchema = type({
  additionalRequestSize: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The size added to the request body in bytes. Added payload will be spaces only.'),
  ratio: type('number').describe(
    'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
  ),
}).describe('Config for large request injection fault')

export type LargeRequestFaultConfig = typeof LargeRequestFaultConfigSchema.infer

export const LargeResponseFaultConfigSchema = type({
  'additionalRequestSize?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The size added to the response body in bytes. Added payload will be spaces only.'),
  ratio: type('number').describe(
    'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
  ),
  additionalResponseSize: 'unknown',
}).describe('Config for large response injection fault')

export type LargeResponseFaultConfig = typeof LargeResponseFaultConfigSchema.infer

export const LatencyInjectionFaultConfigSchema = type({
  from: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The start range of latency added to the request',
  ),
  ratio: type('number').describe(
    'The percentage of requests affected by this fault. Value should be between 0.0 and 1.0',
  ),
  to: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The end range of latency added to the request',
  ),
}).describe('Config for large latency injection fault')

export type LatencyInjectionFaultConfig = typeof LatencyInjectionFaultConfigSchema.infer

export const ChaosConfigSchema = type({
  'badResponsesFaultConfig?': BadResponsesFaultConfigSchema,
  enabled: type('boolean').describe('Whether or not this config is enabled'),
  'largeRequestFaultConfig?': LargeRequestFaultConfigSchema,
  'largeResponseFaultConfig?': LargeResponseFaultConfigSchema,
  'latencyInjectionFaultConfig?': LatencyInjectionFaultConfigSchema,
}).describe('Configuration for the faults that can be injected in requests')

export type ChaosConfig = typeof ChaosConfigSchema.infer

export const CleverSettingsSchema = type({
  consumerKey: type('string').describe('CleverCloud consumer key'),
  consumerSecret: type('string').describe('CleverCloud consumer token'),
  orgaId: type('string').describe('CleverCloud organization id'),
  secret: type('string').describe('CleverCloud oauth secret'),
  token: type('string').describe('CleverCloud oauth token'),
}).describe('Configuration for CleverCloud client')

export type CleverSettings = typeof CleverSettingsSchema.infer

export const ClientConfigSchema = type({
  backoffFactor: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specify the factor to multiply the delay for each retry',
  ),
  callTimeout: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specify how long each call should last at most in milliseconds',
  ),
  globalTimeout: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specify how long the global call (with retries) should last at most in milliseconds',
  ),
  maxErrors: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specify how many errors can pass before opening the circuit breaker',
  ),
  retries: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specify how many times the client will try to fetch the result of the request after an error before giving up.',
  ),
  retryInitialDelay: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specify the delay between two retries. Each retry, the delay is multiplied by the backoff factor',
  ),
  sampleInterval: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specify the sliding window time for the circuit breaker in milliseconds, after this time, error count will be reseted',
  ),
  useCircuitBreaker: type('boolean').describe(
    'Use a circuit breaker to avoid cascading failure when calling chains of services. Highly recommended !',
  ),
}).describe('The configuration of the circuit breaker for a service descriptor')

export type ClientConfig = typeof ClientConfigSchema.infer

export const ConsoleDataExporterConfigSchema = type({})

export type ConsoleDataExporterConfig = typeof ConsoleDataExporterConfigSchema.infer

export const CorsSettingsSchema = type({
  allowCredentials: type('boolean').describe('Allow to pass credentials'),
  allowHeaders: type('string[]').describe('The cors allowed headers'),
  allowMethods: type('string[]').describe('The cors allowed methods'),
  allowOrigin: type('string').describe('The cors allowed origin'),
  enabled: type('boolean').describe('Whether or not cors is enabled'),
  excludedPatterns: type('string[]').describe('The cors excluded patterns'),
  exposeHeaders: type('string[]').describe('The cors exposed header'),
  maxAge: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Cors max age',
  ),
}).describe('The configuration for cors support')

export type CorsSettings = typeof CorsSettingsSchema.infer

export const CustomDataExporterConfigSchema = type({
  config: type({ '[string]': 'string' }).describe('Custom data exporter config'),
  ref: type('string').describe('Script Ref'),
})

export type CustomDataExporterConfig = typeof CustomDataExporterConfigSchema.infer

export const ElasticConfigSchema = type({
  clusterUri: type('string').describe('URL of the elastic cluster'),
  headers: type({ '[string]': 'string' }).describe('Additionnal http headers'),
  index: type('string').describe('Index for events. Default is otoroshi-events'),
  password: type('string').describe('Optional password'),
  type: type('string').describe('Type of events. Default is event'),
  user: type('string').describe('Optional user'),
}).describe('The configuration for elastic access')

export type ElasticConfig = typeof ElasticConfigSchema.infer

export const KafkaConfigSchema = type({
  'keyPass?': type('string').describe('Optional keypass'),
  'keyStore?': type('string').describe('Optional path to keystore'),
  servers: type('string[]').describe('URLs of the kafka servers'),
  'topic?': type('string').describe('Optional kafka topic (otoroshi-events by default)'),
  'trustore?': type('string').describe('Optional path to trustore'),
}).describe('The configuration for kafka access')

export type KafkaConfig = typeof KafkaConfigSchema.infer

export const PulsarDataExporterConfigSchema = type({
  namespace: type('string').describe('Namespace'),
  tenant: type('string').describe('Tenant'),
  topic: type('string').describe('Topic'),
  uri: type('string[]').describe('URI of the pulsar server'),
}).describe('The configuration for kafka access')

export type PulsarDataExporterConfig = typeof PulsarDataExporterConfigSchema.infer

export const FileDataExporterConfigSchema = type({ path: type('string').describe('Path to file') })

export type FileDataExporterConfig = typeof FileDataExporterConfigSchema.infer

export const MailerGenericExporterConfigSchema = type({
  'headers?': type({ '[string]': 'string' }).describe('Optional headers'),
  'to?': type('string[]').describe('Email adresses of recipents'),
  type: type("'generic'").describe('Type of mailer'),
  'url?': type('string').describe('Url of mailer'),
})

export type MailerGenericExporterConfig = typeof MailerGenericExporterConfigSchema.infer

export const MailerConsoleExporterConfigSchema = type({
  'type?': type("'generic'").describe('Type of mailer'),
})

export type MailerConsoleExporterConfig = typeof MailerConsoleExporterConfigSchema.infer

export const MailerMailgunExporterConfigSchema = type({
  'apiKey?': type('string').describe('Mailgun apiKey'),
  'domain?': type('string').describe('Mailgun domain'),
  'eu?': type('boolean').describe('Whether the mailgun server is european'),
  'to?': type('string.email[]').describe('Email adresses of recipents'),
  type: type("'mailgun'").describe('Type of mailer'),
})

export type MailerMailgunExporterConfig = typeof MailerMailgunExporterConfigSchema.infer

export const MailerMailjetExporterConfigSchema = type({
  'apiKeyPrivate?': type('string').describe('Mailjet private apiKey'),
  'apiKeyPublic?': type('string').describe('Mailjet public apiKey'),
  'to?': type('string.email[]').describe('Email adresses of recipents'),
  type: type("'mailjet'").describe('Type of mailer'),
})

export type MailerMailjetExporterConfig = typeof MailerMailjetExporterConfigSchema.infer

export const MailerSendgridExporterConfigSchema = type({
  'apiKeyPublic?': type('string').describe('Sendgrid apiKey'),
  'to?': type('string.email[]').describe('Email adresses of recipents'),
  type: type("'sendgrid'").describe('Type of mailer'),
})

export type MailerSendgridExporterConfig = typeof MailerSendgridExporterConfigSchema.infer

export const FilteringSchema = type({
  'exclude?': type(type({ '[string]': 'string' }))
    .array()
    .describe('Excluding pattern'),
  'include?': type(type({ '[string]': 'string' }))
    .array()
    .describe('Including pattern'),
  'include, exclude': 'unknown',
})

export type Filtering = typeof FilteringSchema.infer

export const LocationSchema = type({
  teams: type(type({ '[string]': 'string' }))
    .array()
    .describe('Team ids'),
  tenant: type('string').describe('Tenant id'),
})

export type Location = typeof LocationSchema.infer

export const DataExporterConfigSchema = type({
  'bufferSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'buffer size',
  ),
  'config?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(ElasticConfigSchema).or(KafkaConfigSchema)).or(
                    PulsarDataExporterConfigSchema,
                  ),
                ).or(FileDataExporterConfigSchema),
              ).or(MailerGenericExporterConfigSchema),
            ).or(MailerConsoleExporterConfigSchema),
          ).or(MailerMailgunExporterConfigSchema),
        ).or(MailerMailjetExporterConfigSchema),
      ).or(MailerSendgridExporterConfigSchema),
    ).or(ConsoleDataExporterConfigSchema),
  )
    .or(CustomDataExporterConfigSchema)
    .describe('Data Exporter config'),
  'desc?': type('string').describe('Description'),
  'enabled?': type('string').describe('Boolean'),
  'filtering?': FilteringSchema.describe('filtering'),
  'groupDuration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('duration'),
  'groupSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Group size',
  ),
  'id?': type('string').describe('Id'),
  'jsonWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'nb workers',
  ),
  'location?': LocationSchema.describe('location'),
  'metadata?': type({ '[string]': 'string' }).describe('Metadata'),
  'name?': type('string').describe('Name'),
  'projection?': type({ '[string]': 'string' }).describe('projection'),
  'sendWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'send workers',
  ),
  'typ?': type(
    "'kafka' | 'pulsar' | 'file' | 'mailer' | 'elastic' | 'console' | 'custom'",
  ).describe('Type of data exporter'),
}).describe('Settings to export Otorshi events')

export type DataExporterConfig = typeof DataExporterConfigSchema.infer

export const DeletedSchema = type({ deleted: 'boolean' })

export type Deleted = typeof DeletedSchema.infer

export const DoneSchema = type({ done: 'boolean' })

export type Done = typeof DoneSchema.infer

export const ESAlgoSettingsSchema = type({
  'privateKey?': type('string').describe('The private key for the RSA function'),
  publicKey: type('string').describe('The public key for the RSA function'),
  size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size for SHA function. can be 256, 384 or 512',
  ),
  type: type('string').describe('String with value ESAlgoSettings'),
}).describe('Settings for an EC + SHA signing algorithm')

export type ESAlgoSettings = typeof ESAlgoSettingsSchema.infer

export const EnvironmentSchema = type('string').describe(
  'The name of the environment for service descriptors',
)

export type Environment = typeof EnvironmentSchema.infer

export const ErrorTemplateSchema = type({
  messages: type({ '[string]': 'string' }).describe('Map for custom messages'),
  serviceId: type('string').describe(
    'The Id of the service for which the error template is enabled',
  ),
  template40x: type('string').describe('The html template for 40x errors'),
  template50x: type('string').describe('The html template for 50x errors'),
  templateBuild: type('string').describe('The html template for build page'),
  templateMaintenance: type('string').describe('The html template for maintenance page'),
}).describe('Error templates for a service descriptor')

export type ErrorTemplate = typeof ErrorTemplateSchema.infer

export const ExposedApiSchema = type({
  exposeApi: type('boolean').describe(
    'Whether or not the current service expose an API with an Open API descriptor',
  ),
  'openApiDescriptorUrl?': type('string.url').describe('The URL of the Open API descriptor'),
}).describe('The Open API configuration for your service (if one)')

export type ExposedApi = typeof ExposedApiSchema.infer

export const HSAlgoSettingsSchema = type({
  secret: type('string').describe('The secret value for the HMAC function'),
  size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size for SHA function. can be 256, 384 or 512',
  ),
  type: type('string').describe('String with value HSAlgoSettings'),
}).describe('Settings for an HMAC + SHA signing algorithm')

export type HSAlgoSettings = typeof HSAlgoSettingsSchema.infer

export const RSAlgoSettingsSchema = type({
  'privateKey?': type('string').describe('The private key for the RSA function'),
  publicKey: type('string').describe('The public key for the RSA function'),
  size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size for SHA function. can be 256, 384 or 512',
  ),
  type: type('string').describe('String with value RSAlgoSettings'),
}).describe('Settings for an HMAC + SHA signing algorithm')

export type RSAlgoSettings = typeof RSAlgoSettingsSchema.infer

export const JWKSAlgoSettingsSchema = type({
  'headers?': type({ '[string]': 'string' }).describe('The headers for the http call'),
  'kty?': type('string').describe('The type of key: RSA or EC'),
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timeout of the http call'),
  'ttl?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ttl of the keyset'),
  type: type('string').describe('String with value JWKSAlgoSettings'),
  'url?': type('string').describe('The url for the http call'),
  size: 'unknown',
  publicKey: 'unknown',
}).describe('Settings for a JWK set')

export type JWKSAlgoSettings = typeof JWKSAlgoSettingsSchema.infer

export const GenericOauth2ModuleConfigSchema = type({
  accessTokenField: type('string').describe('Field name to get access token'),
  authorizeUrl: type('string').describe('OAuth authorize URL'),
  callbackUrl: type('string').describe('Otoroshi callback URL'),
  'claims?': type('string').describe('The claims of the token'),
  clientId: type('string').describe('OAuth Client id'),
  clientSecret: type('string').describe('OAuth Client secret'),
  desc: type('string').describe('Description of the config'),
  emailField: type('string').describe('Field name to get email from user profile'),
  id: type('string').describe('Unique id of the config'),
  'jwtVerifier?': type(
    type(type(HSAlgoSettingsSchema).or(RSAlgoSettingsSchema)).or(ESAlgoSettingsSchema),
  )
    .or(JWKSAlgoSettingsSchema)
    .describe('Algo. settings to verify JWT token'),
  loginUrl: type('string').describe('OAuth login URL'),
  logoutUrl: type('string').describe('OAuth logout URL'),
  name: type('string').describe('Name of the config'),
  nameField: type('string').describe('Field name to get name from user profile'),
  'oidConfig?': type('string').describe('URL of the OIDC config. file'),
  otoroshiDataField: type('string').describe(
    'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
  ),
  'readProfileFromToken?': type('boolean').describe(
    'The user profile will be read from the JWT token in id_token',
  ),
  'scope?': type('string').describe('The scope of the token'),
  sessionMaxAge: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max age of the session',
  ),
  tokenUrl: type('string').describe('OAuth token URL'),
  type: type('string').describe('Type of settings. value is oauth2'),
  'useCookies?': type('boolean').describe('Use for redirection to actual service'),
  'useJson?': type('boolean').describe(
    'Use JSON or URL Form Encoded as payload with the OAuth provider',
  ),
  userInfoUrl: type('string').describe('OAuth userinfo to get user profile'),
}).describe('Settings to authenticate users using a generic OAuth2 provider')

export type GenericOauth2ModuleConfig = typeof GenericOauth2ModuleConfigSchema.infer

export const WebhookSchema = type({
  headers: type({ '[string]': 'string' }).describe('Headers to authorize the call or whatever'),
  url: type('string.url').describe('The URL where events are posted'),
}).describe('A callback URL where events are posted')

export type Webhook = typeof WebhookSchema.infer

export const IpFilteringSchema = type({
  blacklist: type('string.ip.v4[]').describe('Blacklisted IP addresses'),
  whitelist: type('string.ip.v4[]').describe('Whitelisted IP addresses'),
}).describe('The filtering configuration block for a service of globally.')

export type IpFiltering = typeof IpFilteringSchema.infer

export const MailerSettingsSchema = type({
  apiKey: type('string').describe('Mailgun mailer api key'),
  'apiKeyPrivate?': type('string').describe('Mailjet mailer private api key'),
  'apiKeyPublic?': type('string').describe('Mailjet mailer public api key'),
  domain: type('string').describe('Mailgun mailer domain'),
  'eu?': type('boolean').describe('Mailgun mailer, use EU tenant api'),
  'header?': type({ '[string]': 'string' }).describe('Generic mailer headers'),
  'type?': type('string').describe('Type of the mailer: console, generic, mailgun, mailjet'),
  'url?': type('string').describe('Generic mailer url'),
}).describe('Configuration for mailgun api client')

export type MailerSettings = typeof MailerSettingsSchema.infer

export const GlobalConfigSchema = type({
  alertsEmails: type('string.email[]').describe(
    'Email addresses that will receive all Otoroshi alert events',
  ),
  alertsWebhooks: type(WebhookSchema)
    .array()
    .describe('Webhook that will receive all Otoroshi alert events'),
  analyticsWebhooks: type(WebhookSchema)
    .array()
    .describe('Webhook that will receive all internal Otoroshi events'),
  apiReadOnly: type('boolean').describe(
    "If enabled, Admin API won't be able to write/update/delete entities",
  ),
  autoLinkToDefaultGroup: type('boolean').describe(
    'If not defined, every new service descriptor will be added to the default group',
  ),
  'backofficeAuth0Config?': Auth0ConfigSchema.describe(
    'Optional configuration for the backoffice Auth0 domain',
  ),
  'cleverSettings?': CleverSettingsSchema.describe('Optional CleverCloud configuration'),
  'elasticReadsConfig?': ElasticConfigSchema.describe('Config. for elastic reads'),
  'elasticWritesConfigs?': type(ElasticConfigSchema)
    .array()
    .describe('Configs. for Elastic writes'),
  endlessIpAddresses: type('string.ip.v4[]').describe(
    'IP addresses for which any request to Otoroshi will respond with 128 Gb of zeros',
  ),
  ipFiltering: IpFilteringSchema,
  limitConcurrentRequests: type('boolean').describe(
    'If enabled, Otoroshi will reject new request if too much at the same time',
  ),
  'lines?': type('string[]').describe('Possibles lines for Otoroshi'),
  'mailerSettings?': MailerSettingsSchema.describe('Optional mailer configuration'),
  maxConcurrentRequests: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of authorized request processed at the same time'),
  'maxHttp10ResponseSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The max size in bytes of an HTTP 1.0 response'),
  'maxLogsSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of events kept locally',
  ),
  'middleFingers?': type('boolean').describe(
    'Use middle finger emoji as a response character for endless HTTP responses',
  ),
  perIpThrottlingQuota: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Authorized number of calls per second globally per IP address, measured on 10 seconds',
    ),
  'privateAppsAuth0Config?': Auth0ConfigSchema.describe(
    'Optional configuration for the private apps Auth0 domain',
  ),
  streamEntityOnly: type('boolean').describe(
    "HTTP will be streamed only. Doesn't work with old browsers",
  ),
  throttlingQuota: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Authorized number of calls per second globally, measured on 10 seconds'),
  u2fLoginOnly: type('boolean').describe(
    'If enabled, login to backoffice through Auth0 will be disabled',
  ),
  useCircuitBreakers: type('boolean').describe(
    'If enabled, services will be authorized to use circuit breakers',
  ),
}).describe(
  'The global config object of Otoroshi, used to customize settings of the current Otoroshi instance',
)

export type GlobalConfig = typeof GlobalConfigSchema.infer

export const InQueryParamSchema = type({
  name: type('string').describe('Name of the query param'),
  type: type('string').describe('String with value InQueryParam'),
}).describe('JWT location in a query param')

export type InQueryParam = typeof InQueryParamSchema.infer

export const InHeaderSchema = type({
  name: type('string').describe('Name of the header'),
  remove: type('string').describe("Remove regex inside the value, like 'Bearer '"),
  type: type('string').describe('String with value InHeader'),
}).describe('JWT location in a header')

export type InHeader = typeof InHeaderSchema.infer

export const InCookieSchema = type({
  name: type('string').describe('Name of the cookie'),
  type: type('string').describe('String with value InCookie'),
}).describe('JWT location in a cookie')

export type InCookie = typeof InCookieSchema.infer

export const MappingSettingsSchema = type({
  map: type({ '[string]': 'string' }).describe('Fields to rename'),
  remove: type('string[]').describe('Fields to remove'),
  values: type({ '[string]': 'string' }).describe('Fields to set'),
}).describe('Settings to change fields of a JWT token')

export type MappingSettings = typeof MappingSettingsSchema.infer

export const VerificationSettingsSchema = type({
  fields: type({ '[string]': 'string' }).describe('Fields to verify with their values'),
  'mappingSettings?': MappingSettingsSchema,
}).describe('Settings to verify the value of JWT token fields')

export type VerificationSettings = typeof VerificationSettingsSchema.infer

export const PassThroughSchema = type({
  type: type('string').describe('String with value PassThrough'),
  verificationSettings: VerificationSettingsSchema,
}).describe('Strategy where only signature and field values are verified')

export type PassThrough = typeof PassThroughSchema.infer

export const SignSchema = type({
  algoSettings: type(
    type(type(HSAlgoSettingsSchema).or(RSAlgoSettingsSchema)).or(ESAlgoSettingsSchema),
  ).or(JWKSAlgoSettingsSchema),
  type: type('string').describe('String with value Sign'),
  verificationSettings: VerificationSettingsSchema,
}).describe('Strategy where signature and field values are verified, and then token si re-signed')

export type Sign = typeof SignSchema.infer

export const TransformSettingsSchema = type({
  location: type(type(InQueryParamSchema).or(InHeaderSchema)).or(InCookieSchema),
  mappingSettings: MappingSettingsSchema,
}).describe('Settings to transform a JWT token and its location')

export type TransformSettings = typeof TransformSettingsSchema.infer

export const TransformSchema = type({
  algoSettings: type(
    type(type(HSAlgoSettingsSchema).or(RSAlgoSettingsSchema)).or(ESAlgoSettingsSchema),
  ).or(JWKSAlgoSettingsSchema),
  'transformSettings?': TransformSettingsSchema,
  type: type('string').describe('String with value Transform'),
  verificationSettings: VerificationSettingsSchema,
}).describe(
  'Strategy where signature and field values are verified, trasnformed and then token si re-signed',
)

export type Transform = typeof TransformSchema.infer

export const GlobalJwtVerifierSchema = type({
  algoSettings: type(
    type(type(HSAlgoSettingsSchema).or(RSAlgoSettingsSchema)).or(ESAlgoSettingsSchema),
  ).or(JWKSAlgoSettingsSchema),
  desc: type('string').describe('Verifier description'),
  enabled: type('boolean').describe('Is it enabled'),
  id: type('string').describe('Verifier id'),
  name: type('string').describe('Verifier name'),
  source: type(type(InQueryParamSchema).or(InHeaderSchema)).or(InCookieSchema),
  strategy: type(type(PassThroughSchema).or(SignSchema)).or(TransformSchema),
  strict: type('boolean').describe('Does it fail if JWT not found'),
  type: 'unknown',
}).describe('A JWT verifier used by multiple service descriptor')

export type GlobalJwtVerifier = typeof GlobalJwtVerifierSchema.infer

export const GroupSchema = type({
  'description?': type('string').describe('The descriptoin of the group'),
  id: type('string').describe(
    'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
  ),
  name: type('string').describe('The name of the group'),
}).describe(
  'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
)

export type Group = typeof GroupSchema.infer

export const GzipSchema = type({
  blackList: type('string[]').describe('Blacklisted mime types. Wildcard supported'),
  bufferSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Size of the GZip buffer'),
  chunkedThreshold: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Threshold for chunking data'),
  compressionLevel: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Compression level. From 0 to 9',
  ),
  enabled: type('boolean').describe('Whether gzip compression is enabled or not'),
  excludedPatterns: type('string[]').describe('Patterns that are excluded from gzipping'),
  whiteList: type('string[]').describe('Whitelisted mime types. Wildcard supported'),
}).describe('Configuration for gzip of service responses')

export type Gzip = typeof GzipSchema.infer

export const HealthCheckSchema = type({
  enabled: type('boolean').describe(
    'Whether or not healthcheck is enabled on the current service descriptor',
  ),
  'url?': type('string.url').describe('The URL to check'),
}).describe(
  'The configuration for checking health of a service. Otoroshi will perform GET call on the URL to check if the service is still alive',
)

export type HealthCheck = typeof HealthCheckSchema.infer

export const LocalJwtVerifierSchema = type({
  algoSettings: type(
    type(type(HSAlgoSettingsSchema).or(RSAlgoSettingsSchema)).or(ESAlgoSettingsSchema),
  ).or(JWKSAlgoSettingsSchema),
  enabled: type('boolean').describe('Is it enabled'),
  source: type(type(InQueryParamSchema).or(InHeaderSchema)).or(InCookieSchema),
  strategy: type(type(PassThroughSchema).or(SignSchema)).or(TransformSchema),
  strict: type('boolean').describe('Does it fail if JWT not found'),
  type: type('string').describe("A string with value 'local'"),
}).describe('A JWT verifier used only for the current service descriptor')

export type LocalJwtVerifier = typeof LocalJwtVerifierSchema.infer

export const RefJwtVerifierSchema = type({
  enabled: type('boolean').describe('Is it enabled'),
  id: type('string').describe('The id of the GlobalJWTVerifier'),
  type: type('string').describe("A string with value 'ref'"),
}).describe('Reference to a global JWT verifier')

export type RefJwtVerifier = typeof RefJwtVerifierSchema.infer

export const RedirectionSettingsSchema = type({
  code: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The http redirect code',
  ),
  enabled: type('boolean').describe('Whether or not redirection is enabled'),
  to: type('string').describe('The location for redirection'),
}).describe('The configuration for redirection per service')

export type RedirectionSettings = typeof RedirectionSettingsSchema.infer

export const StatsdConfigSchema = type({
  datadog: type('boolean').describe('Datadog agent'),
  host: type('string').describe('The host of the StatsD agent'),
  port: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port of the StatsD agent',
  ),
}).describe('The configuration for statsd metrics push')

export type StatsdConfig = typeof StatsdConfigSchema.infer

export const ImportExportStatsSchema = type({
  calls: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of calls to Otoroshi globally'),
  dataIn: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of data sent to Otoroshi globally'),
  dataOut: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of data sent from Otoroshi globally'),
}).describe('Global stats for the current Otoroshi instances')

export type ImportExportStats = typeof ImportExportStatsSchema.infer

export const ImportExportSchema = type({
  admins: type(
    type({
      createdAt: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The creation date of the user'),
      label: type('string').describe('The label for the user'),
      password: type('string').describe('The hashed password of the user'),
      registration: type({ '[string]': 'string' }).describe('The U2F registration slug'),
      username: type('string').describe('The email address of the user'),
    }).describe('Administrator using FIDO U2F device to access Otoroshi'),
  )
    .array()
    .describe('Current U2F admin at the time of export'),
  apiKeys: type(
    type({
      authorizedEntities: type('string[]').describe(
        'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
      ),
      clientId: type('string').describe(
        'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
      ),
      clientName: type('string').describe('The name of the api key, for humans ;-)'),
      clientSecret: type('string').describe(
        'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
      ),
      'dailyQuota?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Authorized number of calls per day'),
      enabled: type('boolean').describe(
        "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
      ),
      'metadata?': type({ '[string]': 'string' }).describe('Bunch of metadata for the key'),
      'monthlyQuota?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Authorized number of calls per month'),
      'throttlingQuota?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Authorized number of calls per second, measured on 10 seconds'),
    }).describe(
      'An Otoroshi Api Key. An Api Key is defined for a group of services to allow usage of the same Api Key for multiple services.',
    ),
  )
    .array()
    .describe('Current apik keys at the time of export'),
  'appConfig?': type({ '[string]': 'string' }).describe(
    'Current env variables at the time of export',
  ),
  config: GlobalConfigSchema.describe('Current global config at the time of export'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateRaw: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  errorTemplates: type(
    type({
      messages: type({ '[string]': 'string' }).describe('Map for custom messages'),
      serviceId: type('string').describe(
        'The Id of the service for which the error template is enabled',
      ),
      template40x: type('string').describe('The html template for 40x errors'),
      template50x: type('string').describe('The html template for 50x errors'),
      templateBuild: type('string').describe('The html template for build page'),
      templateMaintenance: type('string').describe('The html template for maintenance page'),
    }).describe('Error templates for a service descriptor'),
  )
    .array()
    .describe('Current error templates at the time of export'),
  label: 'string',
  serviceDescriptors: type(
    type({
      'Canary?': CanarySchema,
      'additionalHeaders?': type({ '[string]': 'string' }).describe(
        'Specify headers that will be added to each client request. Useful to add authentication',
      ),
      'api?': ExposedApiSchema,
      'authConfigRef?': type('string').describe('A reference to a global auth module config'),
      buildMode: type('boolean').describe(
        'Display a construction page when a user try to use the service',
      ),
      'chaosConfig?': ChaosConfigSchema,
      'clientConfig?': ClientConfigSchema,
      'clientValidatorRef?': type('string').describe('A reference to validation authority'),
      'cors?': CorsSettingsSchema,
      domain: type('string').describe('The domain on which the service is available.'),
      enabled: type('boolean').describe(
        'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
      ),
      enforceSecureCommunication: type('boolean').describe(
        'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
      ),
      env: type('string').describe(
        "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
      ),
      forceHttps: type('boolean').describe('Will force redirection to https:// if not present'),
      groups: type('string[]').describe(
        'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
      ),
      'gzip?': GzipSchema,
      'headersVerification?': type({ '[string]': 'string' }).describe(
        'Specify headers that will be verified after routing.',
      ),
      'healthCheck?': HealthCheckSchema,
      id: type('string.uuid').describe('A unique random string to identify your service'),
      'ipFiltering?': IpFilteringSchema,
      'jwtVerifier?': type(LocalJwtVerifierSchema).or(RefJwtVerifierSchema),
      'localHost?': type('string').describe('The host used localy, mainly localhost:xxxx'),
      'localScheme?': type('string').describe('The scheme used localy, mainly http'),
      maintenanceMode: type('boolean').describe(
        'Display a maintainance page when a user try to use the service',
      ),
      'matchingHeaders?': type({ '[string]': 'string' }).describe(
        'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
      ),
      'matchingRoot?': type('string').describe('The root path on which the service is available'),
      'metadata?': type({ '[string]': 'string' }).describe('Just a bunch of random properties'),
      name: type('string').describe(
        'The name of your service. Only for debug and human readability purposes',
      ),
      'overrideHost?': type('boolean').describe(
        'Host header will be overriden with Host of the target',
      ),
      privateApp: type('boolean').describe(
        'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
      ),
      'privatePatterns?': type('string[]').describe(
        'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
      ),
      'publicPatterns?': type('string[]').describe(
        "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
      ),
      'redirectToLocal?': type('boolean').describe(
        'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
      ),
      'redirection?': RedirectionSettingsSchema,
      root: type('string').describe(
        "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
      ),
      'secComExcludedPatterns?': type('string[]').describe(
        'URI patterns excluded from secured communications',
      ),
      'secComSettings?': type(
        type(type(HSAlgoSettingsSchema).or(RSAlgoSettingsSchema)).or(ESAlgoSettingsSchema),
      ).or(JWKSAlgoSettingsSchema),
      'sendOtoroshiHeadersBack?': type('boolean').describe(
        'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
      ),
      'statsdConfig?': StatsdConfigSchema,
      subdomain: type('string').describe('The subdomain on which the service is available'),
      targets: type(TargetSchema)
        .array()
        .describe(
          'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
        ),
      'transformerRef?': type('string').describe('A reference to a request transformer'),
      'userFacing?': type('boolean').describe(
        'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
      ),
      'xForwardedHeaders?': type('boolean').describe('Send X-Forwarded-* headers'),
    }).describe(
      'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
    ),
  )
    .array()
    .describe('Current service descriptors at the time of export'),
  serviceGroups: type(
    type({
      'description?': type('string').describe('The descriptoin of the group'),
      id: type('string').describe(
        'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
      ),
      name: type('string').describe('The name of the group'),
    }).describe(
      'An Otoroshi service group is just a group of service descriptor. It is useful to be able to define Api Keys for the whole group',
    ),
  )
    .array()
    .describe('Current service groups at the time of export'),
  simpleAdmins: type(
    type({
      createdAt: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The creation date of the user'),
      label: type('string').describe('The label for the user'),
      password: type('string').describe('The hashed password of the user'),
      username: type('string').describe('The email address of the user'),
    }).describe('Administrator using just login/password tuple to access Otoroshi'),
  )
    .array()
    .describe('Current simple admins at the time of export'),
  stats: ImportExportStatsSchema.describe('Current global stats at the time of export'),
}).describe(
  'The structure that can be imported to or exported from Otoroshi. It represent the memory state of Otoroshi',
)

export type ImportExport = typeof ImportExportSchema.infer

export const InMemoryUserSchema = type({
  email: type('string').describe('Email of the user'),
  metadata: type({ '[string]': 'string' }).describe('Metadata of the user'),
  name: type('string').describe('Name of the user'),
  password: type('string').describe('Password of the user (BCrypt hash)'),
}).describe('A user')

export type InMemoryUser = typeof InMemoryUserSchema.infer

export const InMemoryAuthModuleConfigSchema = type({
  desc: type('string').describe('Description of the config'),
  id: type('string').describe('Unique id of the config'),
  name: type('string').describe('Name of the config'),
  sessionMaxAge: type('string').describe('Max age of the session'),
  type: type('string').describe('Type of settings. value is basic'),
  users: type(InMemoryUserSchema).array().describe('List of users'),
}).describe('Settings to authenticate users using the in memory user store')

export type InMemoryAuthModuleConfig = typeof InMemoryAuthModuleConfigSchema.infer

export const LdapAuthModuleConfigSchema = type({
  adminPassword: type('string').describe('The admin password'),
  adminUsername: type('string').describe('The admin username'),
  desc: type('string').describe('Description of the config'),
  emailField: type('string').describe('Field name to get email from user profile'),
  groupFilter: type('string').describe('Filter for groups'),
  id: type('string').describe('Unique id of the config'),
  name: type('string').describe('Name of the config'),
  nameField: type('string').describe('Field name to get name from user profile'),
  'otoroshiDataField?': type('string').describe(
    'Field name to get otoroshi metadata from. You can specify sub fields using | as separator',
  ),
  searchBase: type('string').describe('LDAP search base'),
  searchFilter: type('string').describe('Filter for users'),
  serverUrl: type('string').describe('URL of the ldap server'),
  sessionMaxAge: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max age of the session',
  ),
  type: type('string').describe('Type of settings. value is ldap'),
  userBase: type('string').describe('LDAP user base DN'),
  metadataField: 'unknown',
}).describe('Settings to authenticate users using a generic OAuth2 provider')

export type LdapAuthModuleConfig = typeof LdapAuthModuleConfigSchema.infer

export const LdapUserSchema = type({
  email: type('string').describe('Email of the user'),
  metadata: type({ '[string]': 'string' }).describe('Metadata of the user'),
  name: type('string').describe('Name of the user'),
}).describe('A user')

export type LdapUser = typeof LdapUserSchema.infer

export const OtoroshiHealthSchema = type({
  datastore: "'healthy' | 'unhealthy' | 'unreachable'",
  otoroshi: "'healthy' | 'unhealthy' | 'down'",
  label: 'unknown',
}).describe('The structure that represent current Otoroshi health')

export type OtoroshiHealth = typeof OtoroshiHealthSchema.infer

export const OutageSchema = type({
  descriptorId: type('string').describe('The service impacted by outage'),
  descriptorName: type('string').describe('The name of service impacted by outage'),
  duration: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The duration of the outage',
  ),
  until: type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe('The end of the outage'),
}).describe('An outage by the Snow Monkey on a service')

export type Outage = typeof OutageSchema.infer

export const OutageStrategySchema = type("'OneServicePerGroup' | 'AllServicesPerGroup'")

export type OutageStrategy = typeof OutageStrategySchema.infer

export const PatchSchema = type(
  type({
    op: "'add' | 'replace' | 'remove' | 'copy' | 'test'",
    path: 'string',
    'value?': 'unknown',
  }),
)
  .array()
  .describe('A set of changes described in JSON Patch format: http://jsonpatch.com/ (RFC 6902)')

export type Patch = typeof PatchSchema.infer

export const QuotasSchema = type({
  authorizedCallsPerDay: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of authorized calls per day'),
  authorizedCallsPerMonth: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of authorized calls per month'),
  authorizedCallsPerSec: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of authorized calls per second'),
  currentCallsPerDay: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current number of calls per day'),
  currentCallsPerMonth: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current number of calls per month'),
  currentCallsPerSec: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current number of calls per second'),
  remainingCallsPerDay: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The remaining number of calls per day'),
  remainingCallsPerMonth: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of authorized calls per month'),
  remainingCallsPerSec: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The remaining number of calls per second'),
}).describe('Quotas state for an api key on a service group')

export type Quotas = typeof QuotasSchema.infer

export const ScriptSchema = type({
  code: type({ '[string]': 'string' }).describe('The code of the script'),
  desc: type({ '[string]': 'string' }).describe('The description of the script'),
  id: type('string').describe('The id of the script'),
  name: type('string').describe('The name of the script'),
}).describe('A script to transformer otoroshi requests ')

export type Script = typeof ScriptSchema.infer

export const ScriptCompilationErrorSchema = type({
  column: type('string').describe('The column of the error'),
  file: type({ '[string]': 'string' }).describe('The file where the error is located'),
  line: type('string').describe('The line of the error'),
  message: type({ '[string]': 'string' }).describe('The message to display for the error'),
  rawMessage: type({ '[string]': 'string' }).describe('The raw message from the compiler'),
}).describe('The error of the compilation of a Script')

export type ScriptCompilationError = typeof ScriptCompilationErrorSchema.infer

export const ScriptCompilationResultSchema = type({
  done: type('boolean').describe('Is the task done or not'),
  'error?': ScriptCompilationErrorSchema,
}).describe('The result of the compilation of a Script')

export type ScriptCompilationResult = typeof ScriptCompilationResultSchema.infer

export const ServiceSchema = type({
  'Canary?': CanarySchema,
  'additionalHeaders?': type({ '[string]': 'string' }).describe(
    'Specify headers that will be added to each client request. Useful to add authentication',
  ),
  'api?': ExposedApiSchema,
  'authConfigRef?': type('string').describe('A reference to a global auth module config'),
  buildMode: type('boolean').describe(
    'Display a construction page when a user try to use the service',
  ),
  'chaosConfig?': ChaosConfigSchema,
  'clientConfig?': ClientConfigSchema,
  'clientValidatorRef?': type('string').describe('A reference to validation authority'),
  'cors?': CorsSettingsSchema,
  domain: type('string').describe('The domain on which the service is available.'),
  enabled: type('boolean').describe(
    'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
  ),
  enforceSecureCommunication: type('boolean').describe(
    'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
  ),
  env: type('string').describe(
    "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
  ),
  forceHttps: type('boolean').describe('Will force redirection to https:// if not present'),
  groups: type('string[]').describe(
    'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
  ),
  'gzip?': GzipSchema,
  'headersVerification?': type({ '[string]': 'string' }).describe(
    'Specify headers that will be verified after routing.',
  ),
  'healthCheck?': HealthCheckSchema,
  id: type('string.uuid').describe('A unique random string to identify your service'),
  'ipFiltering?': IpFilteringSchema,
  'jwtVerifier?': type(LocalJwtVerifierSchema).or(RefJwtVerifierSchema),
  'localHost?': type('string').describe('The host used localy, mainly localhost:xxxx'),
  'localScheme?': type('string').describe('The scheme used localy, mainly http'),
  maintenanceMode: type('boolean').describe(
    'Display a maintainance page when a user try to use the service',
  ),
  'matchingHeaders?': type({ '[string]': 'string' }).describe(
    'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
  ),
  'matchingRoot?': type('string').describe('The root path on which the service is available'),
  'metadata?': type({ '[string]': 'string' }).describe('Just a bunch of random properties'),
  name: type('string').describe(
    'The name of your service. Only for debug and human readability purposes',
  ),
  'overrideHost?': type('boolean').describe(
    'Host header will be overriden with Host of the target',
  ),
  privateApp: type('boolean').describe(
    'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
  ),
  'privatePatterns?': type('string[]').describe(
    'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
  ),
  'publicPatterns?': type('string[]').describe(
    "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
  ),
  'redirectToLocal?': type('boolean').describe(
    'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
  ),
  'redirection?': RedirectionSettingsSchema,
  root: type('string').describe(
    "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
  ),
  'secComExcludedPatterns?': type('string[]').describe(
    'URI patterns excluded from secured communications',
  ),
  'secComSettings?': type(
    type(type(HSAlgoSettingsSchema).or(RSAlgoSettingsSchema)).or(ESAlgoSettingsSchema),
  ).or(JWKSAlgoSettingsSchema),
  'sendOtoroshiHeadersBack?': type('boolean').describe(
    'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
  ),
  'statsdConfig?': StatsdConfigSchema,
  subdomain: type('string').describe('The subdomain on which the service is available'),
  targets: type(TargetSchema)
    .array()
    .describe(
      'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
    ),
  'transformerRef?': type('string').describe('A reference to a request transformer'),
  'userFacing?': type('boolean').describe(
    'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
  ),
  'xForwardedHeaders?': type('boolean').describe('Send X-Forwarded-* headers'),
}).describe(
  'An otoroshi service descriptor. Represent a forward HTTP call on a domain to another location with some optional api management mecanism',
)

export type Service = typeof ServiceSchema.infer

export const SimpleAdminSchema = type({
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation date of the user'),
  label: type('string').describe('The label for the user'),
  password: type('string').describe('The hashed password of the user'),
  username: type('string').describe('The email address of the user'),
}).describe('Administrator using just login/password tuple to access Otoroshi')

export type SimpleAdmin = typeof SimpleAdminSchema.infer

export const SnowMonkeyConfigSchema = type({
  chaosConfig: ChaosConfigSchema,
  dryRun: type('boolean').describe('Whether or not outages will actualy impact requests'),
  enabled: type('boolean').describe('Whether or not this config is enabled'),
  includeUserFacingDescriptors: type('boolean').describe(
    'Whether or not user facing apps. will be impacted by Snow Monkey',
  ),
  outageDurationFrom: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Start of outage duration range',
  ),
  outageDurationTo: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'End of outage duration range',
  ),
  outageStrategy: OutageStrategySchema.describe(''),
  startTime: type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe('Start time of Snow Monkey each day'),
  stopTime: type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe('Stop time of Snow Monkey each day'),
  targetGroups: type('string[]').describe(
    'Groups impacted by Snow Monkey. If empty, all groups will be impacted',
  ),
  timesPerDay: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of time per day each service will be outage',
  ),
}).describe(
  "Configuration for the faults that can be injected in requests. The name Snow Monkey is an hommage to Netflix's Chaos Monkey 😉",
)

export type SnowMonkeyConfig = typeof SnowMonkeyConfigSchema.infer

export const StatsSchema = type({
  calls: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of calls on the specified service or globally'),
  concurrentHandledRequests: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of concurrent request currently'),
  dataIn: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of data sent to the specified service or Otoroshi globally'),
  dataInRate: type('number').describe(
    'The rate of data sent to the specified service or Otoroshi globally',
  ),
  dataOut: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of data sent from the specified service or Otoroshi globally'),
  dataOutRate: type('number').describe(
    'The rate of data sent from the specified service or Otoroshi globally',
  ),
  duration: type('number').describe('The average duration for a call'),
  overhead: type('number').describe('The average overhead time induced by Otoroshi for each call'),
  rate: type('number').describe(
    'The rate of data sent from and to the specified service or Otoroshi globally',
  ),
}).describe('Live stats for a service or globally')

export type Stats = typeof StatsSchema.infer

export const U2FAdminSchema = type({
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation date of the user'),
  label: type('string').describe('The label for the user'),
  password: type('string').describe('The hashed password of the user'),
  registration: type({ '[string]': 'string' }).describe('The U2F registration slug'),
  username: type('string').describe('The email address of the user'),
}).describe('Administrator using FIDO U2F device to access Otoroshi')

export type U2FAdmin = typeof U2FAdminSchema.infer

export const ValidationAuthoritySchema = type({
  alwaysValid: type('boolean').describe('Bypass http calls, every certificates are valids'),
  badTtl: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The TTL for invalid access response caching'),
  description: type('string').describe('The description of the settings'),
  goodTtl: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The TTL for valid access response caching'),
  headers: type({ '[string]': 'string' }).describe('HTTP call headers'),
  host: type('string').describe('The host of the server'),
  id: type('string').describe('The id of the settings'),
  method: type('string').describe('The HTTP method'),
  name: type('string').describe('The name of the settings'),
  noCache: type('boolean').describe('Avoid caching responses'),
  path: type('string').describe('The URL path'),
  timeout: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The call timeout'),
  url: type('string').describe('The URL of the server'),
}).describe('Settings to access a validation authority server')

export type ValidationAuthority = typeof ValidationAuthoritySchema.infer

export const WhebhookConfigSchema = type({
  'headers?': type({ '[string]': 'string' }).describe('Optional headers'),
  'url?': type('string[]').describe('URLs of the webhook'),
  servers: 'unknown',
}).describe('The configuration for webhook')

export type WhebhookConfig = typeof WhebhookConfigSchema.infer

export const OtoroshiAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiApikeysHandler = defineHandler({
  response: { '~standard': type(ApiKeySchema).array()['~standard'] },
})

export const getApiAuthsHandler = defineHandler({
  response: {
    '~standard': type(
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    ).array()['~standard'],
  },
})

export const postApiAuthsHandler = defineHandler({
  json: {
    '~standard': type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
      GenericOauth2ModuleConfigSchema,
    )['~standard'],
  },
  response: {
    '~standard': type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
      GenericOauth2ModuleConfigSchema,
    )['~standard'],
  },
})

export const getApiAuthsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
      GenericOauth2ModuleConfigSchema,
    )['~standard'],
  },
})

export const putApiAuthsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
      GenericOauth2ModuleConfigSchema,
    )['~standard'],
  },
  response: {
    '~standard': type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
      GenericOauth2ModuleConfigSchema,
    )['~standard'],
  },
})

export const deleteApiAuthsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DeletedSchema['~standard'] },
})

export const patchApiAuthsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PatchSchema['~standard'] },
  response: {
    '~standard': type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
      GenericOauth2ModuleConfigSchema,
    )['~standard'],
  },
})

export const getApiCertificatesHandler = defineHandler({
  response: { '~standard': type(CertificateSchema).array()['~standard'] },
})

export const postApiCertificatesHandler = defineHandler({
  json: { '~standard': CertificateSchema['~standard'] },
  response: { '~standard': CertificateSchema['~standard'] },
})

export const getApiCertificatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CertificateSchema['~standard'] },
})

export const putApiCertificatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CertificateSchema['~standard'] },
  response: { '~standard': CertificateSchema['~standard'] },
})

export const deleteApiCertificatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DeletedSchema['~standard'] },
})

export const patchApiCertificatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': CertificateSchema['~standard'] },
})

export const getApiClientValidatorsHandler = defineHandler({
  response: { '~standard': type(ValidationAuthoritySchema).array()['~standard'] },
})

export const postApiClientValidatorsHandler = defineHandler({
  json: { '~standard': ValidationAuthoritySchema['~standard'] },
  response: { '~standard': ValidationAuthoritySchema['~standard'] },
})

export const getApiClientValidatorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ValidationAuthoritySchema['~standard'] },
})

export const putApiClientValidatorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ValidationAuthoritySchema['~standard'] },
  response: { '~standard': ValidationAuthoritySchema['~standard'] },
})

export const deleteApiClientValidatorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DeletedSchema['~standard'] },
})

export const patchApiClientValidatorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': ValidationAuthoritySchema['~standard'] },
})

export const getApiDataExporterConfigsHandler = defineHandler({
  response: { '~standard': type(DataExporterConfigSchema).array()['~standard'] },
})

export const postApiDataExporterConfigsHandler = defineHandler({
  json: { '~standard': DataExporterConfigSchema['~standard'] },
  response: { '~standard': DataExporterConfigSchema['~standard'] },
})

export const putApiDataExporterConfigsBulkHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'id?': type('boolean').describe('Data exporter id'),
        'status?': type("'200'").describe('Status'),
        'updated?': type('boolean').describe('Whether the action was carried out correctly or not'),
      }).describe('The bulk response'),
    ).array()['~standard'],
  },
})

export const postApiDataExporterConfigsBulkHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'created?': type('boolean').describe('Whether the action was carried out correctly or not'),
        'id?': type('boolean').describe('Data exporter id'),
        'status?': type("'201'").describe('Status'),
      }).describe('The bulk response'),
    ).array()['~standard'],
  },
})

export const deleteApiDataExporterConfigsBulkHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'deleted?': type('boolean').describe('Whether the action was carried out correctly or not'),
        'id?': type('boolean').describe('Data exporter id'),
        'status?': type("'200'").describe('Status'),
      }).describe('The bulk response'),
    ).array()['~standard'],
  },
})

export const patchApiDataExporterConfigsBulkHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'id?': type('boolean').describe('Data exporter id'),
        'status?': type("'200'").describe('Status'),
        'updated?': type('boolean').describe('Whether the action was carried out correctly or not'),
      }).describe('The bulk response'),
    ).array()['~standard'],
  },
})

export const getApiDataExporterConfigsTemplateHandler = defineHandler({
  query: { '~standard': type({ 'type?': 'string' })['~standard'] },
  response: { '~standard': DataExporterConfigSchema['~standard'] },
})

export const getApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: { '~standard': type({ dataExporterConfigId: 'string' })['~standard'] },
  response: { '~standard': DataExporterConfigSchema['~standard'] },
})

export const putApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: { '~standard': type({ dataExporterConfigId: 'string' })['~standard'] },
  json: { '~standard': DataExporterConfigSchema['~standard'] },
  response: { '~standard': DataExporterConfigSchema['~standard'] },
})

export const deleteApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: { '~standard': type({ dataExporterConfigId: 'string' })['~standard'] },
  response: { '~standard': DeletedSchema['~standard'] },
})

export const patchApiDataExporterConfigsDataExporterConfigIdHandler = defineHandler({
  param: { '~standard': type({ dataExporterConfigId: 'string' })['~standard'] },
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': DataExporterConfigSchema['~standard'] },
})

export const getApiGlobalconfigHandler = defineHandler({
  response: { '~standard': GlobalConfigSchema['~standard'] },
})

export const putApiGlobalconfigHandler = defineHandler({
  json: { '~standard': GlobalConfigSchema['~standard'] },
  response: { '~standard': GlobalConfigSchema['~standard'] },
})

export const patchApiGlobalconfigHandler = defineHandler({
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': GlobalConfigSchema['~standard'] },
})

export const getApiGroupsHandler = defineHandler({
  response: { '~standard': type(GroupSchema).array()['~standard'] },
})

export const postApiGroupsHandler = defineHandler({
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getApiGroupsGroupIdApikeysHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  response: { '~standard': type(ApiKeySchema).array()['~standard'] },
})

export const postApiGroupsGroupIdApikeysHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string' })['~standard'] },
  json: { '~standard': ApiKeySchema['~standard'] },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const getApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const putApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string', clientId: 'string' })['~standard'] },
  json: { '~standard': ApiKeySchema['~standard'] },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const deleteApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': DeletedSchema['~standard'] },
})

export const patchApiGroupsGroupIdApikeysClientIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string', clientId: 'string' })['~standard'] },
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const getApiGroupsGroupIdApikeysClientIdQuotasHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': QuotasSchema['~standard'] },
})

export const deleteApiGroupsGroupIdApikeysClientIdQuotasHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': QuotasSchema['~standard'] },
})

export const getApiGroupsServiceGroupIdHandler = defineHandler({
  param: { '~standard': type({ serviceGroupId: 'string' })['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const putApiGroupsServiceGroupIdHandler = defineHandler({
  param: { '~standard': type({ serviceGroupId: 'string' })['~standard'] },
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const deleteApiGroupsServiceGroupIdHandler = defineHandler({
  param: { '~standard': type({ serviceGroupId: 'string' })['~standard'] },
  response: { '~standard': DeletedSchema['~standard'] },
})

export const patchApiGroupsServiceGroupIdHandler = defineHandler({
  param: { '~standard': type({ serviceGroupId: 'string' })['~standard'] },
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getApiGroupsServiceGroupIdServicesHandler = defineHandler({
  param: { '~standard': type({ serviceGroupId: 'string' })['~standard'] },
  response: { '~standard': type(ApiKeySchema).array()['~standard'] },
})

export const postApiImportHandler = defineHandler({
  json: { '~standard': ImportExportSchema['~standard'] },
  response: { '~standard': DoneSchema['~standard'] },
})

export const getApiLiveHandler = defineHandler({
  response: { '~standard': StatsSchema['~standard'] },
})

export const getApiLiveIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatsSchema['~standard'] },
})

export const getApiOtoroshiJsonHandler = defineHandler({
  response: { '~standard': ImportExportSchema['~standard'] },
})

export const postApiOtoroshiJsonHandler = defineHandler({
  json: { '~standard': ImportExportSchema['~standard'] },
  response: { '~standard': DoneSchema['~standard'] },
})

export const getApiScriptsHandler = defineHandler({
  response: { '~standard': type(ScriptSchema).array()['~standard'] },
})

export const postApiScriptsHandler = defineHandler({
  json: { '~standard': ScriptSchema['~standard'] },
  response: { '~standard': ScriptSchema['~standard'] },
})

export const postApiScriptsCompileHandler = defineHandler({
  json: { '~standard': ScriptSchema['~standard'] },
  response: { '~standard': ScriptCompilationResultSchema['~standard'] },
})

export const getApiScriptsScriptIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
  response: { '~standard': ScriptSchema['~standard'] },
})

export const putApiScriptsScriptIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
  json: { '~standard': ScriptSchema['~standard'] },
  response: { '~standard': ScriptSchema['~standard'] },
})

export const deleteApiScriptsScriptIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
  response: { '~standard': DeletedSchema['~standard'] },
})

export const patchApiScriptsScriptIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': ScriptSchema['~standard'] },
})

export const getApiServicesHandler = defineHandler({
  response: { '~standard': type(ServiceSchema).array()['~standard'] },
})

export const postApiServicesHandler = defineHandler({
  json: { '~standard': ServiceSchema['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const getApiServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const putApiServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': ServiceSchema['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const deleteApiServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': DeletedSchema['~standard'] },
})

export const patchApiServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const getApiServicesServiceIdApikeysHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': type(ApiKeySchema).array()['~standard'] },
})

export const postApiServicesServiceIdApikeysHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': ApiKeySchema['~standard'] },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const getApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const putApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', clientId: 'string' })['~standard'] },
  json: { '~standard': ApiKeySchema['~standard'] },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const deleteApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': DeletedSchema['~standard'] },
})

export const patchApiServicesServiceIdApikeysClientIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', clientId: 'string' })['~standard'] },
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const getApiServicesServiceIdApikeysClientIdGroupHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getApiServicesServiceIdApikeysClientIdQuotasHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': QuotasSchema['~standard'] },
})

export const deleteApiServicesServiceIdApikeysClientIdQuotasHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', clientId: 'string' })['~standard'] },
  response: { '~standard': QuotasSchema['~standard'] },
})

export const getApiServicesServiceIdTargetsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': type(TargetSchema).array()['~standard'] },
})

export const postApiServicesServiceIdTargetsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': TargetSchema['~standard'] },
  response: { '~standard': type(TargetSchema).array()['~standard'] },
})

export const deleteApiServicesServiceIdTargetsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': type(TargetSchema).array()['~standard'] },
})

export const patchApiServicesServiceIdTargetsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': type(TargetSchema).array()['~standard'] },
})

export const getApiServicesServiceIdTemplateHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': ErrorTemplateSchema['~standard'] },
})

export const putApiServicesServiceIdTemplateHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': ErrorTemplateSchema['~standard'] },
  response: { '~standard': ErrorTemplateSchema['~standard'] },
})

export const postApiServicesServiceIdTemplateHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': ErrorTemplateSchema['~standard'] },
  response: { '~standard': ErrorTemplateSchema['~standard'] },
})

export const deleteApiServicesServiceIdTemplateHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': DeletedSchema['~standard'] },
})

export const postApiSnowmonkeyStartHandler = defineHandler({
  response: { '~standard': DoneSchema['~standard'] },
})

export const postApiSnowmonkeyStopHandler = defineHandler({
  response: { '~standard': DoneSchema['~standard'] },
})

export const getApiSnowmonkeyConfigHandler = defineHandler({
  response: { '~standard': SnowMonkeyConfigSchema['~standard'] },
})

export const putApiSnowmonkeyConfigHandler = defineHandler({
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': SnowMonkeyConfigSchema['~standard'] },
})

export const patchApiSnowmonkeyConfigHandler = defineHandler({
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': SnowMonkeyConfigSchema['~standard'] },
})

export const getApiSnowmonkeyOutagesHandler = defineHandler({
  response: { '~standard': type(OutageSchema).array()['~standard'] },
})

export const deleteApiSnowmonkeyOutagesHandler = defineHandler({
  response: { '~standard': DoneSchema['~standard'] },
})

export const getApiVerifiersHandler = defineHandler({
  response: { '~standard': type(GlobalJwtVerifierSchema).array()['~standard'] },
})

export const postApiVerifiersHandler = defineHandler({
  json: { '~standard': GlobalJwtVerifierSchema['~standard'] },
  response: { '~standard': GlobalJwtVerifierSchema['~standard'] },
})

export const getApiVerifiersVerifierIdHandler = defineHandler({
  param: { '~standard': type({ verifierId: 'string' })['~standard'] },
  response: { '~standard': GlobalJwtVerifierSchema['~standard'] },
})

export const putApiVerifiersVerifierIdHandler = defineHandler({
  param: { '~standard': type({ verifierId: 'string' })['~standard'] },
  json: { '~standard': GlobalJwtVerifierSchema['~standard'] },
  response: { '~standard': GlobalJwtVerifierSchema['~standard'] },
})

export const deleteApiVerifiersVerifierIdHandler = defineHandler({
  param: { '~standard': type({ verifierId: 'string' })['~standard'] },
  response: { '~standard': DeletedSchema['~standard'] },
})

export const patchApiVerifiersVerifierIdHandler = defineHandler({
  param: { '~standard': type({ verifierId: 'string' })['~standard'] },
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': GlobalJwtVerifierSchema['~standard'] },
})

export const getHealthHandler = defineHandler({
  response: { '~standard': OtoroshiHealthSchema['~standard'] },
})

export const getLinesHandler = defineHandler({
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const getLinesLineServicesHandler = defineHandler({
  param: { '~standard': type({ line: 'string' })['~standard'] },
  response: { '~standard': type(ServiceSchema).array()['~standard'] },
})

export const getNewApikeyHandler = defineHandler({
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const getNewGroupHandler = defineHandler({
  response: { '~standard': GroupSchema['~standard'] },
})

export const getNewServiceHandler = defineHandler({
  response: { '~standard': ServiceSchema['~standard'] },
})
