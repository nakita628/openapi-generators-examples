import { t } from 'elysia'

export const ConnectorProfileArnSchema = t.String({
  pattern: 'arn:aws:appflow:.*:[0-9]+:.*',
  maxLength: 512,
})

export const CreateConnectorProfileResponseSchema = t.Object({
  connectorProfileArn: t.Optional(t.Intersect([ConnectorProfileArnSchema, t.Unknown()])),
})

export const AmplitudeConnectorProfilePropertiesSchema = t.Object(
  {},
  { description: ' The connector-specific profile properties required when using Amplitude. ' },
)

export const InstanceUrlSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const DatadogConnectorProfilePropertiesSchema = t.Object(
  { instanceUrl: t.Intersect([InstanceUrlSchema, t.Unknown()]) },
  { description: ' The connector-specific profile properties required by Datadog. ' },
)

export const DynatraceConnectorProfilePropertiesSchema = t.Object(
  { instanceUrl: t.Intersect([InstanceUrlSchema, t.Unknown()]) },
  { description: ' The connector-specific profile properties required by Dynatrace. ' },
)

export const GoogleAnalyticsConnectorProfilePropertiesSchema = t.Object(
  {},
  { description: ' The connector-specific profile properties required by Google Analytics. ' },
)

export const HoneycodeConnectorProfilePropertiesSchema = t.Object(
  {},
  { description: ' The connector-specific properties required when using Amazon Honeycode. ' },
)

export const InforNexusConnectorProfilePropertiesSchema = t.Object(
  { instanceUrl: t.Intersect([InstanceUrlSchema, t.Unknown()]) },
  { description: ' The connector-specific profile properties required by Infor Nexus. ' },
)

export const MarketoConnectorProfilePropertiesSchema = t.Object(
  { instanceUrl: t.Intersect([InstanceUrlSchema, t.Unknown()]) },
  { description: ' The connector-specific profile properties required when using Marketo. ' },
)

export const DatabaseUrlSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const BucketNameSchema = t.String({ pattern: '\\S+', minLength: 3, maxLength: 63 })

export const BucketPrefixSchema = t.String({ pattern: '.*', maxLength: 512 })

export const RoleArnSchema = t.String({ pattern: 'arn:aws:iam:.*:[0-9]+:.*', maxLength: 512 })

export const DataApiRoleArnSchema = t.String({
  pattern: 'arn:aws:iam:.*:[0-9]+:.*',
  maxLength: 512,
})

export const BooleanSchema = t.Boolean()

export const ClusterIdentifierSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const WorkgroupNameSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const DatabaseNameSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const RedshiftConnectorProfilePropertiesSchema = t.Object(
  {
    databaseUrl: t.Optional(t.Intersect([DatabaseUrlSchema, t.Unknown()])),
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    bucketPrefix: t.Optional(t.Intersect([BucketPrefixSchema, t.Unknown()])),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    dataApiRoleArn: t.Optional(t.Intersect([DataApiRoleArnSchema, t.Unknown()])),
    isRedshiftServerless: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    clusterIdentifier: t.Optional(t.Intersect([ClusterIdentifierSchema, t.Unknown()])),
    workgroupName: t.Optional(t.Intersect([WorkgroupNameSchema, t.Unknown()])),
    databaseName: t.Optional(t.Intersect([DatabaseNameSchema, t.Unknown()])),
  },
  { description: ' The connector-specific profile properties when using Amazon Redshift. ' },
)

export const SalesforceConnectorProfilePropertiesSchema = t.Object(
  {
    instanceUrl: t.Optional(t.Intersect([InstanceUrlSchema, t.Unknown()])),
    isSandboxEnvironment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    usePrivateLinkForMetadataAndAuthorization: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
  },
  { description: ' The connector-specific profile properties required when using Salesforce. ' },
)

export const ServiceNowConnectorProfilePropertiesSchema = t.Object(
  { instanceUrl: t.Intersect([InstanceUrlSchema, t.Unknown()]) },
  { description: ' The connector-specific profile properties required when using ServiceNow. ' },
)

export const SingularConnectorProfilePropertiesSchema = t.Object(
  {},
  { description: ' The connector-specific profile properties required when using Singular. ' },
)

export const SlackConnectorProfilePropertiesSchema = t.Object(
  { instanceUrl: t.Intersect([InstanceUrlSchema, t.Unknown()]) },
  { description: ' The connector-specific profile properties required when using Slack. ' },
)

export const WarehouseSchema = t.String({ pattern: '[\\s\\w/!@#+=.-]*', maxLength: 512 })

export const StageSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const PrivateLinkServiceNameSchema = t.String({
  pattern: '^$|com.amazonaws.vpce.[\\w/!:@#.\\-]+',
  maxLength: 512,
})

export const AccountNameSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const RegionSchema = t.String({ pattern: '\\S+', maxLength: 64 })

export const SnowflakeConnectorProfilePropertiesSchema = t.Object(
  {
    warehouse: t.Intersect([WarehouseSchema, t.Unknown()]),
    stage: t.Intersect([StageSchema, t.Unknown()]),
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    bucketPrefix: t.Optional(t.Intersect([BucketPrefixSchema, t.Unknown()])),
    privateLinkServiceName: t.Optional(t.Intersect([PrivateLinkServiceNameSchema, t.Unknown()])),
    accountName: t.Optional(t.Intersect([AccountNameSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
  },
  { description: ' The connector-specific profile properties required when using Snowflake. ' },
)

export const TrendmicroConnectorProfilePropertiesSchema = t.Object(
  {},
  { description: ' The connector-specific profile properties required when using Trend Micro. ' },
)

export const VeevaConnectorProfilePropertiesSchema = t.Object(
  { instanceUrl: t.Intersect([InstanceUrlSchema, t.Unknown()]) },
  { description: ' The connector-specific profile properties required when using Veeva. ' },
)

export const ZendeskConnectorProfilePropertiesSchema = t.Object(
  { instanceUrl: t.Intersect([InstanceUrlSchema, t.Unknown()]) },
  { description: ' The connector-specific profile properties required when using Zendesk. ' },
)

export const ApplicationHostUrlSchema = t.String({
  pattern: '^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]',
  maxLength: 256,
})

export const ApplicationServicePathSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const PortNumberSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const ClientNumberSchema = t.String({ pattern: '^\\d{3}$', minLength: 3, maxLength: 3 })

export const LogonLanguageSchema = t.String({ pattern: '^[a-zA-Z0-9_]*$', maxLength: 2 })

export const TokenUrlSchema = t.String({
  pattern: '^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]',
  maxLength: 256,
})

export const AuthCodeUrlSchema = t.String({
  pattern: '^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]',
  maxLength: 256,
})

export const OAuthScopeSchema = t.String({ pattern: '\\S+', maxLength: 128 })

export const OAuthScopeListSchema = t.Array(OAuthScopeSchema)

export const OAuthPropertiesSchema = t.Object(
  {
    tokenUrl: t.Intersect([TokenUrlSchema, t.Unknown()]),
    authCodeUrl: t.Intersect([AuthCodeUrlSchema, t.Unknown()]),
    oAuthScopes: t.Intersect([OAuthScopeListSchema, t.Unknown()]),
  },
  { description: ' The OAuth properties required for OAuth type authentication. ' },
)

export const SAPODataConnectorProfilePropertiesSchema = t.Object(
  {
    applicationHostUrl: t.Intersect([ApplicationHostUrlSchema, t.Unknown()]),
    applicationServicePath: t.Intersect([ApplicationServicePathSchema, t.Unknown()]),
    portNumber: t.Intersect([PortNumberSchema, t.Unknown()]),
    clientNumber: t.Intersect([ClientNumberSchema, t.Unknown()]),
    logonLanguage: t.Optional(t.Intersect([LogonLanguageSchema, t.Unknown()])),
    privateLinkServiceName: t.Optional(t.Intersect([PrivateLinkServiceNameSchema, t.Unknown()])),
    oAuthProperties: t.Optional(t.Intersect([OAuthPropertiesSchema, t.Unknown()])),
  },
  { description: ' The connector-specific profile properties required when using SAPOData. ' },
)

export const ProfilePropertyValueSchema = t.String({ pattern: '\\S+', maxLength: 2048 })

export const ProfilePropertiesMapSchema = t.Record(t.String(), ProfilePropertyValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const OAuth2GrantTypeSchema = t.UnionEnum(['CLIENT_CREDENTIALS', 'AUTHORIZATION_CODE'], {
  default: undefined,
})

export const CustomPropertyValueSchema = t.String({ pattern: '\\S+', maxLength: 2048 })

export const TokenUrlCustomPropertiesSchema = t.Record(t.String(), CustomPropertyValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const OAuth2PropertiesSchema = t.Object(
  {
    tokenUrl: t.Intersect([TokenUrlSchema, t.Unknown()]),
    oAuth2GrantType: t.Intersect([OAuth2GrantTypeSchema, t.Unknown()]),
    tokenUrlCustomProperties: t.Optional(
      t.Intersect([TokenUrlCustomPropertiesSchema, t.Unknown()]),
    ),
  },
  { description: 'The OAuth 2.0 properties required for OAuth 2.0 authentication.' },
)

export const CustomConnectorProfilePropertiesSchema = t.Object(
  {
    profileProperties: t.Optional(t.Intersect([ProfilePropertiesMapSchema, t.Unknown()])),
    oAuth2Properties: t.Optional(OAuth2PropertiesSchema),
  },
  { description: 'The profile properties required by the custom connector.' },
)

export const BusinessUnitIdSchema = t.String({ pattern: '\\S+', maxLength: 18 })

export const PardotConnectorProfilePropertiesSchema = t.Object(
  {
    instanceUrl: t.Optional(t.Intersect([InstanceUrlSchema, t.Unknown()])),
    isSandboxEnvironment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    businessUnitId: t.Optional(t.Intersect([BusinessUnitIdSchema, t.Unknown()])),
  },
  {
    description: 'The connector-specific profile properties required when using Salesforce Pardot.',
  },
)

export const ConnectorProfilePropertiesSchema = t.Object(
  {
    Amplitude: t.Optional(t.Intersect([AmplitudeConnectorProfilePropertiesSchema, t.Unknown()])),
    Datadog: t.Optional(t.Intersect([DatadogConnectorProfilePropertiesSchema, t.Unknown()])),
    Dynatrace: t.Optional(t.Intersect([DynatraceConnectorProfilePropertiesSchema, t.Unknown()])),
    GoogleAnalytics: t.Optional(
      t.Intersect([GoogleAnalyticsConnectorProfilePropertiesSchema, t.Unknown()]),
    ),
    Honeycode: t.Optional(t.Intersect([HoneycodeConnectorProfilePropertiesSchema, t.Unknown()])),
    InforNexus: t.Optional(t.Intersect([InforNexusConnectorProfilePropertiesSchema, t.Unknown()])),
    Marketo: t.Optional(t.Intersect([MarketoConnectorProfilePropertiesSchema, t.Unknown()])),
    Redshift: t.Optional(t.Intersect([RedshiftConnectorProfilePropertiesSchema, t.Unknown()])),
    Salesforce: t.Optional(t.Intersect([SalesforceConnectorProfilePropertiesSchema, t.Unknown()])),
    ServiceNow: t.Optional(t.Intersect([ServiceNowConnectorProfilePropertiesSchema, t.Unknown()])),
    Singular: t.Optional(t.Intersect([SingularConnectorProfilePropertiesSchema, t.Unknown()])),
    Slack: t.Optional(t.Intersect([SlackConnectorProfilePropertiesSchema, t.Unknown()])),
    Snowflake: t.Optional(t.Intersect([SnowflakeConnectorProfilePropertiesSchema, t.Unknown()])),
    Trendmicro: t.Optional(t.Intersect([TrendmicroConnectorProfilePropertiesSchema, t.Unknown()])),
    Veeva: t.Optional(t.Intersect([VeevaConnectorProfilePropertiesSchema, t.Unknown()])),
    Zendesk: t.Optional(t.Intersect([ZendeskConnectorProfilePropertiesSchema, t.Unknown()])),
    SAPOData: t.Optional(SAPODataConnectorProfilePropertiesSchema),
    CustomConnector: t.Optional(t.Intersect([CustomConnectorProfilePropertiesSchema, t.Unknown()])),
    Pardot: t.Optional(t.Intersect([PardotConnectorProfilePropertiesSchema, t.Unknown()])),
  },
  { description: ' The connector-specific profile properties required by each connector. ' },
)

export const ApiKeySchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const SecretKeySchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const AmplitudeConnectorProfileCredentialsSchema = t.Object(
  {
    apiKey: t.Intersect([ApiKeySchema, t.Unknown()]),
    secretKey: t.Intersect([SecretKeySchema, t.Unknown()]),
  },
  { description: ' The connector-specific credentials required when using Amplitude. ' },
)

export const ApplicationKeySchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const DatadogConnectorProfileCredentialsSchema = t.Object(
  {
    apiKey: t.Intersect([ApiKeySchema, t.Unknown()]),
    applicationKey: t.Intersect([ApplicationKeySchema, t.Unknown()]),
  },
  { description: ' The connector-specific credentials required by Datadog. ' },
)

export const ApiTokenSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const DynatraceConnectorProfileCredentialsSchema = t.Object(
  { apiToken: t.Intersect([ApiTokenSchema, t.Unknown()]) },
  { description: ' The connector-specific profile credentials required by Dynatrace. ' },
)

export const ClientIdSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const ClientSecretSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const AccessTokenSchema = t.String({ pattern: '\\S+', maxLength: 4096 })

export const RefreshTokenSchema = t.String({ pattern: '\\S+', maxLength: 2048 })

export const AuthCodeSchema = t.String({ pattern: '\\S+', maxLength: 2048 })

export const RedirectUriSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const ConnectorOAuthRequestSchema = t.Object(
  {
    authCode: t.Optional(t.Intersect([AuthCodeSchema, t.Unknown()])),
    redirectUri: t.Optional(t.Intersect([RedirectUriSchema, t.Unknown()])),
  },
  {
    description:
      ' Used by select connectors for which the OAuth workflow is supported, such as Salesforce, Google Analytics, Marketo, Zendesk, and Slack. ',
  },
)

export const GoogleAnalyticsConnectorProfileCredentialsSchema = t.Object(
  {
    clientId: t.Intersect([ClientIdSchema, t.Unknown()]),
    clientSecret: t.Intersect([ClientSecretSchema, t.Unknown()]),
    accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
    refreshToken: t.Optional(t.Intersect([RefreshTokenSchema, t.Unknown()])),
    oAuthRequest: t.Optional(t.Intersect([ConnectorOAuthRequestSchema, t.Unknown()])),
  },
  { description: ' The connector-specific profile credentials required by Google Analytics. ' },
)

export const HoneycodeConnectorProfileCredentialsSchema = t.Object(
  {
    accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
    refreshToken: t.Optional(t.Intersect([RefreshTokenSchema, t.Unknown()])),
    oAuthRequest: t.Optional(ConnectorOAuthRequestSchema),
  },
  { description: ' The connector-specific credentials required when using Amazon Honeycode. ' },
)

export const AccessKeyIdSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const UsernameSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const KeySchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const InforNexusConnectorProfileCredentialsSchema = t.Object(
  {
    accessKeyId: t.Intersect([AccessKeyIdSchema, t.Unknown()]),
    userId: t.Intersect([UsernameSchema, t.Unknown()]),
    secretAccessKey: t.Intersect([KeySchema, t.Unknown()]),
    datakey: t.Intersect([KeySchema, t.Unknown()]),
  },
  { description: ' The connector-specific profile credentials required by Infor Nexus. ' },
)

export const MarketoConnectorProfileCredentialsSchema = t.Object(
  {
    clientId: t.Intersect([ClientIdSchema, t.Unknown()]),
    clientSecret: t.Intersect([ClientSecretSchema, t.Unknown()]),
    accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
    oAuthRequest: t.Optional(t.Intersect([ConnectorOAuthRequestSchema, t.Unknown()])),
  },
  { description: ' The connector-specific profile credentials required by Marketo. ' },
)

export const StringSchema = t.String({ pattern: '.*', maxLength: 2048 })

export const PasswordSchema = t.String({ pattern: '.*', maxLength: 512 })

export const RedshiftConnectorProfileCredentialsSchema = t.Object(
  {
    username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    password: t.Optional(t.Intersect([PasswordSchema, t.Unknown()])),
  },
  {
    description:
      ' The connector-specific profile credentials required when using Amazon Redshift. ',
  },
)

export const ClientCredentialsArnSchema = t.String({
  pattern: 'arn:aws:secretsmanager:.*:[0-9]+:.*',
  minLength: 20,
  maxLength: 2048,
})

export const SalesforceConnectorProfileCredentialsSchema = t.Object(
  {
    accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
    refreshToken: t.Optional(t.Intersect([RefreshTokenSchema, t.Unknown()])),
    oAuthRequest: t.Optional(t.Intersect([ConnectorOAuthRequestSchema, t.Unknown()])),
    clientCredentialsArn: t.Optional(t.Intersect([ClientCredentialsArnSchema, t.Unknown()])),
  },
  { description: ' The connector-specific profile credentials required when using Salesforce. ' },
)

export const ServiceNowConnectorProfileCredentialsSchema = t.Object(
  {
    username: t.Intersect([UsernameSchema, t.Unknown()]),
    password: t.Intersect([PasswordSchema, t.Unknown()]),
  },
  { description: ' The connector-specific profile credentials required when using ServiceNow. ' },
)

export const SingularConnectorProfileCredentialsSchema = t.Object(
  { apiKey: t.Intersect([ApiKeySchema, t.Unknown()]) },
  { description: ' The connector-specific profile credentials required when using Singular. ' },
)

export const SlackConnectorProfileCredentialsSchema = t.Object(
  {
    clientId: t.Intersect([ClientIdSchema, t.Unknown()]),
    clientSecret: t.Intersect([ClientSecretSchema, t.Unknown()]),
    accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
    oAuthRequest: t.Optional(t.Intersect([ConnectorOAuthRequestSchema, t.Unknown()])),
  },
  { description: ' The connector-specific profile credentials required when using Slack. ' },
)

export const SnowflakeConnectorProfileCredentialsSchema = t.Object(
  {
    username: t.Intersect([UsernameSchema, t.Unknown()]),
    password: t.Intersect([PasswordSchema, t.Unknown()]),
  },
  { description: ' The connector-specific profile credentials required when using Snowflake. ' },
)

export const ApiSecretKeySchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const TrendmicroConnectorProfileCredentialsSchema = t.Object(
  { apiSecretKey: t.Intersect([ApiSecretKeySchema, t.Unknown()]) },
  { description: ' The connector-specific profile credentials required when using Trend Micro. ' },
)

export const VeevaConnectorProfileCredentialsSchema = t.Object(
  {
    username: t.Intersect([UsernameSchema, t.Unknown()]),
    password: t.Intersect([PasswordSchema, t.Unknown()]),
  },
  { description: ' The connector-specific profile credentials required when using Veeva. ' },
)

export const ZendeskConnectorProfileCredentialsSchema = t.Object(
  {
    clientId: t.Intersect([ClientIdSchema, t.Unknown()]),
    clientSecret: t.Intersect([ClientSecretSchema, t.Unknown()]),
    accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
    oAuthRequest: t.Optional(t.Intersect([ConnectorOAuthRequestSchema, t.Unknown()])),
  },
  { description: ' The connector-specific profile credentials required when using Zendesk. ' },
)

export const BasicAuthCredentialsSchema = t.Object(
  {
    username: t.Intersect([UsernameSchema, t.Unknown()]),
    password: t.Intersect([PasswordSchema, t.Unknown()]),
  },
  { description: ' The basic auth credentials required for basic authentication. ' },
)

export const OAuthCredentialsSchema = t.Object(
  {
    clientId: t.Intersect([ClientIdSchema, t.Unknown()]),
    clientSecret: t.Intersect([ClientSecretSchema, t.Unknown()]),
    accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
    refreshToken: t.Optional(t.Intersect([RefreshTokenSchema, t.Unknown()])),
    oAuthRequest: t.Optional(t.Intersect([ConnectorOAuthRequestSchema, t.Unknown()])),
  },
  { description: ' The OAuth credentials required for OAuth type authentication. ' },
)

export const SAPODataConnectorProfileCredentialsSchema = t.Object(
  {
    basicAuthCredentials: t.Optional(t.Intersect([BasicAuthCredentialsSchema, t.Unknown()])),
    oAuthCredentials: t.Optional(t.Intersect([OAuthCredentialsSchema, t.Unknown()])),
  },
  { description: ' The connector-specific profile credentials required when using SAPOData. ' },
)

export const AuthenticationTypeSchema = t.UnionEnum(['OAUTH2', 'APIKEY', 'BASIC', 'CUSTOM'], {
  default: undefined,
})

export const OAuth2CredentialsSchema = t.Object(
  {
    clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
    clientSecret: t.Optional(t.Intersect([ClientSecretSchema, t.Unknown()])),
    accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
    refreshToken: t.Optional(t.Intersect([RefreshTokenSchema, t.Unknown()])),
    oAuthRequest: t.Optional(ConnectorOAuthRequestSchema),
  },
  { description: 'The OAuth 2.0 credentials required for OAuth 2.0 authentication.' },
)

export const ApiKeyCredentialsSchema = t.Object(
  {
    apiKey: t.Intersect([ApiKeySchema, t.Unknown()]),
    apiSecretKey: t.Optional(t.Intersect([ApiSecretKeySchema, t.Unknown()])),
  },
  { description: 'The API key credentials required for API key authentication.' },
)

export const CustomAuthenticationTypeSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const CredentialsMapValueSchema = t.String({ pattern: '\\S+', maxLength: 2048 })

export const CredentialsMapSchema = t.Record(t.String(), CredentialsMapValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const CustomAuthCredentialsSchema = t.Object(
  {
    customAuthenticationType: t.Intersect([CustomAuthenticationTypeSchema, t.Unknown()]),
    credentialsMap: t.Optional(t.Intersect([CredentialsMapSchema, t.Unknown()])),
  },
  { description: 'The custom credentials required for custom authentication.' },
)

export const CustomConnectorProfileCredentialsSchema = t.Object(
  {
    authenticationType: t.Intersect([AuthenticationTypeSchema, t.Unknown()]),
    basic: t.Optional(t.Intersect([BasicAuthCredentialsSchema, t.Unknown()])),
    oauth2: t.Optional(t.Intersect([OAuth2CredentialsSchema, t.Unknown()])),
    apiKey: t.Optional(t.Intersect([ApiKeyCredentialsSchema, t.Unknown()])),
    custom: t.Optional(t.Intersect([CustomAuthCredentialsSchema, t.Unknown()])),
  },
  {
    description:
      'The connector-specific profile credentials that are required when using the custom connector.',
  },
)

export const PardotConnectorProfileCredentialsSchema = t.Object(
  {
    accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
    refreshToken: t.Optional(t.Intersect([RefreshTokenSchema, t.Unknown()])),
    oAuthRequest: t.Optional(ConnectorOAuthRequestSchema),
    clientCredentialsArn: t.Optional(t.Intersect([ClientCredentialsArnSchema, t.Unknown()])),
  },
  {
    description:
      'The connector-specific profile credentials required when using Salesforce Pardot.',
  },
)

export const ConnectorProfileCredentialsSchema = t.Object(
  {
    Amplitude: t.Optional(t.Intersect([AmplitudeConnectorProfileCredentialsSchema, t.Unknown()])),
    Datadog: t.Optional(t.Intersect([DatadogConnectorProfileCredentialsSchema, t.Unknown()])),
    Dynatrace: t.Optional(t.Intersect([DynatraceConnectorProfileCredentialsSchema, t.Unknown()])),
    GoogleAnalytics: t.Optional(
      t.Intersect([GoogleAnalyticsConnectorProfileCredentialsSchema, t.Unknown()]),
    ),
    Honeycode: t.Optional(t.Intersect([HoneycodeConnectorProfileCredentialsSchema, t.Unknown()])),
    InforNexus: t.Optional(t.Intersect([InforNexusConnectorProfileCredentialsSchema, t.Unknown()])),
    Marketo: t.Optional(t.Intersect([MarketoConnectorProfileCredentialsSchema, t.Unknown()])),
    Redshift: t.Optional(t.Intersect([RedshiftConnectorProfileCredentialsSchema, t.Unknown()])),
    Salesforce: t.Optional(t.Intersect([SalesforceConnectorProfileCredentialsSchema, t.Unknown()])),
    ServiceNow: t.Optional(t.Intersect([ServiceNowConnectorProfileCredentialsSchema, t.Unknown()])),
    Singular: t.Optional(t.Intersect([SingularConnectorProfileCredentialsSchema, t.Unknown()])),
    Slack: t.Optional(t.Intersect([SlackConnectorProfileCredentialsSchema, t.Unknown()])),
    Snowflake: t.Optional(t.Intersect([SnowflakeConnectorProfileCredentialsSchema, t.Unknown()])),
    Trendmicro: t.Optional(t.Intersect([TrendmicroConnectorProfileCredentialsSchema, t.Unknown()])),
    Veeva: t.Optional(t.Intersect([VeevaConnectorProfileCredentialsSchema, t.Unknown()])),
    Zendesk: t.Optional(t.Intersect([ZendeskConnectorProfileCredentialsSchema, t.Unknown()])),
    SAPOData: t.Optional(SAPODataConnectorProfileCredentialsSchema),
    CustomConnector: t.Optional(CustomConnectorProfileCredentialsSchema),
    Pardot: t.Optional(t.Intersect([PardotConnectorProfileCredentialsSchema, t.Unknown()])),
  },
  { description: ' The connector-specific credentials required by a connector. ' },
)

export const ValidationExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ConnectorAuthenticationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const FlowArnSchema = t.String({ pattern: 'arn:aws:appflow:.*:[0-9]+:.*', maxLength: 512 })

export const FlowStatusSchema = t.UnionEnum(
  ['Active', 'Deprecated', 'Deleted', 'Draft', 'Errored', 'Suspended'],
  { default: undefined },
)

export const CreateFlowResponseSchema = t.Object({
  flowArn: t.Optional(t.Intersect([FlowArnSchema, t.Unknown()])),
  flowStatus: t.Optional(t.Intersect([FlowStatusSchema, t.Unknown()])),
})

export const TriggerTypeSchema = t.UnionEnum(['Scheduled', 'Event', 'OnDemand'], {
  default: undefined,
})

export const ScheduleExpressionSchema = t.String({ pattern: '.*', maxLength: 256 })

export const DataPullModeSchema = t.UnionEnum(['Incremental', 'Complete'], { default: undefined })

export const DateSchema = t.Date()

export const TimezoneSchema = t.String({ pattern: '.*', maxLength: 256 })

export const ScheduleOffsetSchema = t.Integer({ minimum: 0, maximum: 36000 })

export const FlowErrorDeactivationThresholdSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ScheduledTriggerPropertiesSchema = t.Object(
  {
    scheduleExpression: t.Intersect([ScheduleExpressionSchema, t.Unknown()]),
    dataPullMode: t.Optional(t.Intersect([DataPullModeSchema, t.Unknown()])),
    scheduleStartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    scheduleEndTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    timezone: t.Optional(t.Intersect([TimezoneSchema, t.Unknown()])),
    scheduleOffset: t.Optional(t.Intersect([ScheduleOffsetSchema, t.Unknown()])),
    firstExecutionFrom: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    flowErrorDeactivationThreshold: t.Optional(
      t.Intersect([FlowErrorDeactivationThresholdSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
  },
)

export const TriggerPropertiesSchema = t.Object(
  { Scheduled: t.Optional(t.Intersect([ScheduledTriggerPropertiesSchema, t.Unknown()])) },
  {
    description:
      ' Specifies the configuration details that control the trigger for a flow. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
  },
)

export const ConnectorTypeSchema = t.UnionEnum(
  [
    'Salesforce',
    'Singular',
    'Slack',
    'Redshift',
    'S3',
    'Marketo',
    'Googleanalytics',
    'Zendesk',
    'Servicenow',
    'Datadog',
    'Trendmicro',
    'Snowflake',
    'Dynatrace',
    'Infornexus',
    'Amplitude',
    'Veeva',
    'EventBridge',
    'LookoutMetrics',
    'Upsolver',
    'Honeycode',
    'CustomerProfiles',
    'SAPOData',
    'CustomConnector',
    'Pardot',
  ],
  { default: undefined },
)

export const ApiVersionSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const ConnectorProfileNameSchema = t.String({ pattern: '[\\w/!@#+=.-]+', maxLength: 256 })

export const ObjectSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const AmplitudeSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: ' The properties that are applied when Amplitude is being used as a source. ' },
)

export const DatadogSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: ' The properties that are applied when Datadog is being used as a source. ' },
)

export const DynatraceSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: ' The properties that are applied when Dynatrace is being used as a source. ' },
)

export const GoogleAnalyticsSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  {
    description:
      ' The properties that are applied when Google Analytics is being used as a source. ',
  },
)

export const InforNexusSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: ' The properties that are applied when Infor Nexus is being used as a source. ' },
)

export const MarketoSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: ' The properties that are applied when Marketo is being used as a source. ' },
)

export const S3InputFileTypeSchema = t.UnionEnum(['CSV', 'JSON'], { default: undefined })

export const S3InputFormatConfigSchema = t.Object(
  { s3InputFileType: t.Optional(t.Intersect([S3InputFileTypeSchema, t.Unknown()])) },
  {
    description:
      ' When you use Amazon S3 as the source, the configuration format that you provide the flow input data. ',
  },
)

export const S3SourcePropertiesSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    bucketPrefix: t.Optional(t.Intersect([BucketPrefixSchema, t.Unknown()])),
    s3InputFormatConfig: t.Optional(S3InputFormatConfigSchema),
  },
  {
    description:
      ' The properties that are applied when Amazon S3 is being used as the flow source. ',
  },
)

export const SalesforceDataTransferApiSchema = t.UnionEnum(['AUTOMATIC', 'BULKV2', 'REST_SYNC'], {
  default: undefined,
})

export const SalesforceSourcePropertiesSchema = t.Object(
  {
    object: t.Intersect([ObjectSchema, t.Unknown()]),
    enableDynamicFieldUpdate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    includeDeletedRecords: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    dataTransferApi: t.Optional(t.Intersect([SalesforceDataTransferApiSchema, t.Unknown()])),
  },
  { description: ' The properties that are applied when Salesforce is being used as a source. ' },
)

export const ServiceNowSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: ' The properties that are applied when ServiceNow is being used as a source. ' },
)

export const SingularSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: ' The properties that are applied when Singular is being used as a source. ' },
)

export const SlackSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: ' The properties that are applied when Slack is being used as a source. ' },
)

export const TrendmicroSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: ' The properties that are applied when using Trend Micro as a flow source. ' },
)

export const DocumentTypeSchema = t.String({ pattern: '[\\s\\w_-]+', maxLength: 512 })

export const VeevaSourcePropertiesSchema = t.Object(
  {
    object: t.Intersect([ObjectSchema, t.Unknown()]),
    documentType: t.Optional(t.Intersect([DocumentTypeSchema, t.Unknown()])),
    includeSourceFiles: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    includeRenditions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    includeAllVersions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: ' The properties that are applied when using Veeva as a flow source. ' },
)

export const ZendeskSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: ' The properties that are applied when using Zendesk as a flow source. ' },
)

export const SAPODataSourcePropertiesSchema = t.Object(
  { objectPath: t.Optional(t.Intersect([ObjectSchema, t.Unknown()])) },
  { description: ' The properties that are applied when using SAPOData as a flow source. ' },
)

export const EntityNameSchema = t.String({ pattern: '\\S+', maxLength: 1024 })

export const CustomPropertiesSchema = t.Record(t.String(), CustomPropertyValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const CustomConnectorSourcePropertiesSchema = t.Object(
  {
    entityName: t.Intersect([EntityNameSchema, t.Unknown()]),
    customProperties: t.Optional(t.Intersect([CustomPropertiesSchema, t.Unknown()])),
  },
  {
    description:
      'The properties that are applied when the custom connector is being used as a source.',
  },
)

export const PardotSourcePropertiesSchema = t.Object(
  { object: t.Intersect([ObjectSchema, t.Unknown()]) },
  {
    description:
      'The properties that are applied when Salesforce Pardot is being used as a source.',
  },
)

export const SourceConnectorPropertiesSchema = t.Object(
  {
    Amplitude: t.Optional(t.Intersect([AmplitudeSourcePropertiesSchema, t.Unknown()])),
    Datadog: t.Optional(t.Intersect([DatadogSourcePropertiesSchema, t.Unknown()])),
    Dynatrace: t.Optional(t.Intersect([DynatraceSourcePropertiesSchema, t.Unknown()])),
    GoogleAnalytics: t.Optional(t.Intersect([GoogleAnalyticsSourcePropertiesSchema, t.Unknown()])),
    InforNexus: t.Optional(t.Intersect([InforNexusSourcePropertiesSchema, t.Unknown()])),
    Marketo: t.Optional(t.Intersect([MarketoSourcePropertiesSchema, t.Unknown()])),
    S3: t.Optional(t.Intersect([S3SourcePropertiesSchema, t.Unknown()])),
    Salesforce: t.Optional(t.Intersect([SalesforceSourcePropertiesSchema, t.Unknown()])),
    ServiceNow: t.Optional(t.Intersect([ServiceNowSourcePropertiesSchema, t.Unknown()])),
    Singular: t.Optional(t.Intersect([SingularSourcePropertiesSchema, t.Unknown()])),
    Slack: t.Optional(t.Intersect([SlackSourcePropertiesSchema, t.Unknown()])),
    Trendmicro: t.Optional(t.Intersect([TrendmicroSourcePropertiesSchema, t.Unknown()])),
    Veeva: t.Optional(t.Intersect([VeevaSourcePropertiesSchema, t.Unknown()])),
    Zendesk: t.Optional(t.Intersect([ZendeskSourcePropertiesSchema, t.Unknown()])),
    SAPOData: t.Optional(SAPODataSourcePropertiesSchema),
    CustomConnector: t.Optional(CustomConnectorSourcePropertiesSchema),
    Pardot: t.Optional(t.Intersect([PardotSourcePropertiesSchema, t.Unknown()])),
  },
  { description: ' Specifies the information that is required to query a particular connector. ' },
)

export const DatetimeTypeFieldNameSchema = t.String({ pattern: '.*', maxLength: 256 })

export const IncrementalPullConfigSchema = t.Object(
  { datetimeTypeFieldName: t.Optional(t.Intersect([DatetimeTypeFieldNameSchema, t.Unknown()])) },
  {
    description:
      ' Specifies the configuration used when importing incremental records from the source. ',
  },
)

export const ErrorHandlingConfigSchema = t.Object(
  {
    failOnFirstDestinationError: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    bucketPrefix: t.Optional(t.Intersect([BucketPrefixSchema, t.Unknown()])),
    bucketName: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
  },
  {
    description:
      ' The settings that determine how Amazon AppFlow handles an error when placing data in the destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
  },
)

export const RedshiftDestinationPropertiesSchema = t.Object(
  {
    object: t.Intersect([ObjectSchema, t.Unknown()]),
    intermediateBucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    bucketPrefix: t.Optional(t.Intersect([BucketPrefixSchema, t.Unknown()])),
    errorHandlingConfig: t.Optional(t.Intersect([ErrorHandlingConfigSchema, t.Unknown()])),
  },
  {
    description:
      ' The properties that are applied when Amazon Redshift is being used as a destination. ',
  },
)

export const FileTypeSchema = t.UnionEnum(['CSV', 'JSON', 'PARQUET'], { default: undefined })

export const PrefixTypeSchema = t.UnionEnum(['FILENAME', 'PATH', 'PATH_AND_FILENAME'], {
  default: undefined,
})

export const PrefixFormatSchema = t.UnionEnum(['YEAR', 'MONTH', 'DAY', 'HOUR', 'MINUTE'], {
  default: undefined,
})

export const PathPrefixSchema = t.UnionEnum(['EXECUTION_ID', 'SCHEMA_VERSION'], {
  default: undefined,
})

export const PathPrefixHierarchySchema = t.Array(PathPrefixSchema)

export const PrefixConfigSchema = t.Object(
  {
    prefixType: t.Optional(t.Intersect([PrefixTypeSchema, t.Unknown()])),
    prefixFormat: t.Optional(t.Intersect([PrefixFormatSchema, t.Unknown()])),
    pathPrefixHierarchy: t.Optional(t.Intersect([PathPrefixHierarchySchema, t.Unknown()])),
  },
  {
    description:
      'Specifies elements that Amazon AppFlow includes in the file and folder names in the flow destination.',
  },
)

export const AggregationTypeSchema = t.UnionEnum(['None', 'SingleFile'], { default: undefined })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const AggregationConfigSchema = t.Object(
  {
    aggregationType: t.Optional(t.Intersect([AggregationTypeSchema, t.Unknown()])),
    targetFileSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      ' The aggregation settings that you can use to customize the output format of your flow data. ',
  },
)

export const JavaBooleanSchema = t.Boolean()

export const S3OutputFormatConfigSchema = t.Object(
  {
    fileType: t.Optional(t.Intersect([FileTypeSchema, t.Unknown()])),
    prefixConfig: t.Optional(t.Intersect([PrefixConfigSchema, t.Unknown()])),
    aggregationConfig: t.Optional(AggregationConfigSchema),
    preserveSourceDataTyping: t.Optional(t.Intersect([JavaBooleanSchema, t.Unknown()])),
  },
  {
    description:
      ' The configuration that determines how Amazon AppFlow should format the flow output data when Amazon S3 is used as the destination. ',
  },
)

export const S3DestinationPropertiesSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    bucketPrefix: t.Optional(t.Intersect([BucketPrefixSchema, t.Unknown()])),
    s3OutputFormatConfig: t.Optional(S3OutputFormatConfigSchema),
  },
  { description: ' The properties that are applied when Amazon S3 is used as a destination. ' },
)

export const NameSchema = t.String({ pattern: '\\S+', maxLength: 128 })

export const IdFieldNameListSchema = t.Array(NameSchema, {
  minItems: 0,
  description:
    ' A list of field names that can be used as an ID field when performing a write operation. ',
})

export const WriteOperationTypeSchema = t.UnionEnum(['INSERT', 'UPSERT', 'UPDATE', 'DELETE'], {
  description:
    ' The possible write operations in the destination connector. When this value is not provided, this defaults to the <code>INSERT</code> operation. ',
  default: undefined,
})

export const SalesforceDestinationPropertiesSchema = t.Object(
  {
    object: t.Intersect([ObjectSchema, t.Unknown()]),
    idFieldNames: t.Optional(t.Intersect([IdFieldNameListSchema, t.Unknown()])),
    errorHandlingConfig: t.Optional(t.Intersect([ErrorHandlingConfigSchema, t.Unknown()])),
    writeOperationType: t.Optional(t.Intersect([WriteOperationTypeSchema, t.Unknown()])),
    dataTransferApi: t.Optional(t.Intersect([SalesforceDataTransferApiSchema, t.Unknown()])),
  },
  {
    description:
      ' The properties that are applied when Salesforce is being used as a destination. ',
  },
)

export const SnowflakeDestinationPropertiesSchema = t.Object(
  {
    object: t.Intersect([ObjectSchema, t.Unknown()]),
    intermediateBucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    bucketPrefix: t.Optional(t.Intersect([BucketPrefixSchema, t.Unknown()])),
    errorHandlingConfig: t.Optional(t.Intersect([ErrorHandlingConfigSchema, t.Unknown()])),
  },
  {
    description: ' The properties that are applied when Snowflake is being used as a destination. ',
  },
)

export const EventBridgeDestinationPropertiesSchema = t.Object(
  {
    object: t.Intersect([ObjectSchema, t.Unknown()]),
    errorHandlingConfig: t.Optional(ErrorHandlingConfigSchema),
  },
  {
    description:
      ' The properties that are applied when Amazon EventBridge is being used as a destination. ',
  },
)

export const LookoutMetricsDestinationPropertiesSchema = t.Object(
  {},
  {
    description:
      ' The properties that are applied when Amazon Lookout for Metrics is used as a destination. ',
  },
)

export const UpsolverBucketNameSchema = t.String({
  pattern: '^(upsolver-appflow)\\S*',
  minLength: 16,
  maxLength: 63,
})

export const UpsolverS3OutputFormatConfigSchema = t.Object(
  {
    fileType: t.Optional(t.Intersect([FileTypeSchema, t.Unknown()])),
    prefixConfig: PrefixConfigSchema,
    aggregationConfig: t.Optional(AggregationConfigSchema),
  },
  {
    description:
      ' The configuration that determines how Amazon AppFlow formats the flow output data when Upsolver is used as the destination. ',
  },
)

export const UpsolverDestinationPropertiesSchema = t.Object(
  {
    bucketName: t.Intersect([UpsolverBucketNameSchema, t.Unknown()]),
    bucketPrefix: t.Optional(t.Intersect([BucketPrefixSchema, t.Unknown()])),
    s3OutputFormatConfig: t.Intersect([UpsolverS3OutputFormatConfigSchema, t.Unknown()]),
  },
  { description: ' The properties that are applied when Upsolver is used as a destination. ' },
)

export const HoneycodeDestinationPropertiesSchema = t.Object(
  {
    object: t.Intersect([ObjectSchema, t.Unknown()]),
    errorHandlingConfig: t.Optional(ErrorHandlingConfigSchema),
  },
  {
    description:
      ' The properties that are applied when Amazon Honeycode is used as a destination. ',
  },
)

export const DomainNameSchema = t.String({ pattern: '\\S+', maxLength: 64 })

export const ObjectTypeNameSchema = t.String({ pattern: '\\S+', maxLength: 255 })

export const CustomerProfilesDestinationPropertiesSchema = t.Object(
  {
    domainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    objectTypeName: t.Optional(t.Intersect([ObjectTypeNameSchema, t.Unknown()])),
  },
  {
    description:
      ' The properties that are applied when Amazon Connect Customer Profiles is used as a destination. ',
  },
)

export const ZendeskDestinationPropertiesSchema = t.Object(
  {
    object: t.Intersect([ObjectSchema, t.Unknown()]),
    idFieldNames: t.Optional(IdFieldNameListSchema),
    errorHandlingConfig: t.Optional(ErrorHandlingConfigSchema),
    writeOperationType: t.Optional(WriteOperationTypeSchema),
  },
  { description: 'The properties that are applied when Zendesk is used as a destination.' },
)

export const MarketoDestinationPropertiesSchema = t.Object(
  {
    object: t.Intersect([ObjectSchema, t.Unknown()]),
    errorHandlingConfig: t.Optional(ErrorHandlingConfigSchema),
  },
  {
    description:
      'The properties that Amazon AppFlow applies when you use Marketo as a flow destination.',
  },
)

export const CustomConnectorDestinationPropertiesSchema = t.Object(
  {
    entityName: t.Intersect([EntityNameSchema, t.Unknown()]),
    errorHandlingConfig: t.Optional(t.Intersect([ErrorHandlingConfigSchema, t.Unknown()])),
    writeOperationType: t.Optional(t.Intersect([WriteOperationTypeSchema, t.Unknown()])),
    idFieldNames: t.Optional(t.Intersect([IdFieldNameListSchema, t.Unknown()])),
    customProperties: t.Optional(t.Intersect([CustomPropertiesSchema, t.Unknown()])),
  },
  {
    description:
      'The properties that are applied when the custom connector is being used as a destination.',
  },
)

export const SuccessResponseHandlingConfigSchema = t.Object(
  {
    bucketPrefix: t.Optional(t.Intersect([BucketPrefixSchema, t.Unknown()])),
    bucketName: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Determines how Amazon AppFlow handles the success response that it gets from the connector after placing data.</p> <p>For example, this setting would determine where to write the response from the destination connector upon a successful insert operation.</p>',
  },
)

export const SAPODataDestinationPropertiesSchema = t.Object(
  {
    objectPath: t.Intersect([ObjectSchema, t.Unknown()]),
    successResponseHandlingConfig: t.Optional(
      t.Intersect([SuccessResponseHandlingConfigSchema, t.Unknown()]),
    ),
    idFieldNames: t.Optional(IdFieldNameListSchema),
    errorHandlingConfig: t.Optional(ErrorHandlingConfigSchema),
    writeOperationType: t.Optional(WriteOperationTypeSchema),
  },
  { description: 'The properties that are applied when using SAPOData as a flow destination' },
)

export const DestinationConnectorPropertiesSchema = t.Object(
  {
    Redshift: t.Optional(t.Intersect([RedshiftDestinationPropertiesSchema, t.Unknown()])),
    S3: t.Optional(t.Intersect([S3DestinationPropertiesSchema, t.Unknown()])),
    Salesforce: t.Optional(t.Intersect([SalesforceDestinationPropertiesSchema, t.Unknown()])),
    Snowflake: t.Optional(t.Intersect([SnowflakeDestinationPropertiesSchema, t.Unknown()])),
    EventBridge: t.Optional(t.Intersect([EventBridgeDestinationPropertiesSchema, t.Unknown()])),
    LookoutMetrics: t.Optional(
      t.Intersect([LookoutMetricsDestinationPropertiesSchema, t.Unknown()]),
    ),
    Upsolver: t.Optional(t.Intersect([UpsolverDestinationPropertiesSchema, t.Unknown()])),
    Honeycode: t.Optional(t.Intersect([HoneycodeDestinationPropertiesSchema, t.Unknown()])),
    CustomerProfiles: t.Optional(
      t.Intersect([CustomerProfilesDestinationPropertiesSchema, t.Unknown()]),
    ),
    Zendesk: t.Optional(t.Intersect([ZendeskDestinationPropertiesSchema, t.Unknown()])),
    Marketo: t.Optional(t.Intersect([MarketoDestinationPropertiesSchema, t.Unknown()])),
    CustomConnector: t.Optional(
      t.Intersect([CustomConnectorDestinationPropertiesSchema, t.Unknown()]),
    ),
    SAPOData: t.Optional(t.Intersect([SAPODataDestinationPropertiesSchema, t.Unknown()])),
  },
  {
    description: ' This stores the information that is required to query a particular connector. ',
  },
)

export const DestinationFlowConfigSchema = t.Object(
  {
    connectorType: t.Intersect([ConnectorTypeSchema, t.Unknown()]),
    apiVersion: t.Optional(t.Intersect([ApiVersionSchema, t.Unknown()])),
    connectorProfileName: t.Optional(t.Intersect([ConnectorProfileNameSchema, t.Unknown()])),
    destinationConnectorProperties: t.Intersect([
      DestinationConnectorPropertiesSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      ' Contains information about the configuration of destination connectors present in the flow. ',
  },
)

export const SourceFieldsSchema = t.Array(StringSchema)

export const AmplitudeConnectorOperatorSchema = t.Literal('BETWEEN')

export const DatadogConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'BETWEEN',
    'EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const DynatraceConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'BETWEEN',
    'EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const GoogleAnalyticsConnectorOperatorSchema = t.UnionEnum(['PROJECTION', 'BETWEEN'], {
  default: undefined,
})

export const InforNexusConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'BETWEEN',
    'EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const MarketoConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'LESS_THAN',
    'GREATER_THAN',
    'BETWEEN',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const S3ConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'LESS_THAN',
    'GREATER_THAN',
    'BETWEEN',
    'LESS_THAN_OR_EQUAL_TO',
    'GREATER_THAN_OR_EQUAL_TO',
    'EQUAL_TO',
    'NOT_EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const SalesforceConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'LESS_THAN',
    'CONTAINS',
    'GREATER_THAN',
    'BETWEEN',
    'LESS_THAN_OR_EQUAL_TO',
    'GREATER_THAN_OR_EQUAL_TO',
    'EQUAL_TO',
    'NOT_EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const ServiceNowConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'CONTAINS',
    'LESS_THAN',
    'GREATER_THAN',
    'BETWEEN',
    'LESS_THAN_OR_EQUAL_TO',
    'GREATER_THAN_OR_EQUAL_TO',
    'EQUAL_TO',
    'NOT_EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const SingularConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const SlackConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'LESS_THAN',
    'GREATER_THAN',
    'BETWEEN',
    'LESS_THAN_OR_EQUAL_TO',
    'GREATER_THAN_OR_EQUAL_TO',
    'EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const TrendmicroConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const VeevaConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'LESS_THAN',
    'GREATER_THAN',
    'CONTAINS',
    'BETWEEN',
    'LESS_THAN_OR_EQUAL_TO',
    'GREATER_THAN_OR_EQUAL_TO',
    'EQUAL_TO',
    'NOT_EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const ZendeskConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'GREATER_THAN',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const SAPODataConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'LESS_THAN',
    'CONTAINS',
    'GREATER_THAN',
    'BETWEEN',
    'LESS_THAN_OR_EQUAL_TO',
    'GREATER_THAN_OR_EQUAL_TO',
    'EQUAL_TO',
    'NOT_EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const OperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'LESS_THAN',
    'GREATER_THAN',
    'CONTAINS',
    'BETWEEN',
    'LESS_THAN_OR_EQUAL_TO',
    'GREATER_THAN_OR_EQUAL_TO',
    'EQUAL_TO',
    'NOT_EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const PardotConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'EQUAL_TO',
    'NO_OP',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
  ],
  { default: undefined },
)

export const ConnectorOperatorSchema = t.Object(
  {
    Amplitude: t.Optional(t.Intersect([AmplitudeConnectorOperatorSchema, t.Unknown()])),
    Datadog: t.Optional(t.Intersect([DatadogConnectorOperatorSchema, t.Unknown()])),
    Dynatrace: t.Optional(t.Intersect([DynatraceConnectorOperatorSchema, t.Unknown()])),
    GoogleAnalytics: t.Optional(t.Intersect([GoogleAnalyticsConnectorOperatorSchema, t.Unknown()])),
    InforNexus: t.Optional(t.Intersect([InforNexusConnectorOperatorSchema, t.Unknown()])),
    Marketo: t.Optional(t.Intersect([MarketoConnectorOperatorSchema, t.Unknown()])),
    S3: t.Optional(t.Intersect([S3ConnectorOperatorSchema, t.Unknown()])),
    Salesforce: t.Optional(t.Intersect([SalesforceConnectorOperatorSchema, t.Unknown()])),
    ServiceNow: t.Optional(t.Intersect([ServiceNowConnectorOperatorSchema, t.Unknown()])),
    Singular: t.Optional(t.Intersect([SingularConnectorOperatorSchema, t.Unknown()])),
    Slack: t.Optional(t.Intersect([SlackConnectorOperatorSchema, t.Unknown()])),
    Trendmicro: t.Optional(t.Intersect([TrendmicroConnectorOperatorSchema, t.Unknown()])),
    Veeva: t.Optional(t.Intersect([VeevaConnectorOperatorSchema, t.Unknown()])),
    Zendesk: t.Optional(t.Intersect([ZendeskConnectorOperatorSchema, t.Unknown()])),
    SAPOData: t.Optional(t.Intersect([SAPODataConnectorOperatorSchema, t.Unknown()])),
    CustomConnector: t.Optional(t.Intersect([OperatorSchema, t.Unknown()])),
    Pardot: t.Optional(t.Intersect([PardotConnectorOperatorSchema, t.Unknown()])),
  },
  { description: ' The operation to be performed on the provided source fields. ' },
)

export const DestinationFieldSchema = t.String({ pattern: '.*', maxLength: 256 })

export const TaskTypeSchema = t.UnionEnum(
  [
    'Arithmetic',
    'Filter',
    'Map',
    'Map_all',
    'Mask',
    'Merge',
    'Passthrough',
    'Truncate',
    'Validate',
    'Partition',
  ],
  { default: undefined },
)

export const PropertySchema = t.String({ pattern: '.+', maxLength: 2048 })

export const TaskPropertiesMapSchema = t.Record(t.String(), PropertySchema)

export const TaskSchema = t.Object(
  {
    sourceFields: t.Intersect([SourceFieldsSchema, t.Unknown()]),
    connectorOperator: t.Optional(t.Intersect([ConnectorOperatorSchema, t.Unknown()])),
    destinationField: t.Optional(t.Intersect([DestinationFieldSchema, t.Unknown()])),
    taskType: t.Intersect([TaskTypeSchema, t.Unknown()]),
    taskProperties: t.Optional(t.Intersect([TaskPropertiesMapSchema, t.Unknown()])),
  },
  {
    description:
      ' A class for modeling different type of tasks. Task implementation varies based on the <code>TaskType</code>. ',
  },
)

export const TagValueSchema = t.String({ pattern: '[\\s\\w+-=\\.:/@]*', maxLength: 256 })

export const GlueDataCatalogIAMRoleSchema = t.String({
  pattern: 'arn:aws:iam:.*:[0-9]+:.*',
  maxLength: 512,
})

export const GlueDataCatalogDatabaseNameSchema = t.String({ maxLength: 255 })

export const GlueDataCatalogTablePrefixSchema = t.String({ maxLength: 128 })

export const GlueDataCatalogConfigSchema = t.Object(
  {
    roleArn: t.Intersect([GlueDataCatalogIAMRoleSchema, t.Unknown()]),
    databaseName: t.Intersect([GlueDataCatalogDatabaseNameSchema, t.Unknown()]),
    tablePrefix: t.Intersect([GlueDataCatalogTablePrefixSchema, t.Unknown()]),
  },
  {
    description:
      "<p>Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog. When Amazon AppFlow catalogs your data, it stores metadata in Data Catalog tables. This metadata represents the data that's transferred by the flow that you configure with these settings.</p> <note> <p>You can configure a flow with these settings only when the flow destination is Amazon S3.</p> </note>",
  },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConnectorServerExceptionSchema = t.Unknown()

export const DeleteConnectorProfileResponseSchema = t.Object({})

export const DeleteFlowResponseSchema = t.Object({})

export const ConnectorTypeListSchema = t.Array(ConnectorTypeSchema, { minItems: 0, maxItems: 100 })

export const ScheduleFrequencyTypeSchema = t.UnionEnum(
  ['BYMINUTE', 'HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY', 'ONCE'],
  { default: undefined },
)

export const SchedulingFrequencyTypeListSchema = t.Array(ScheduleFrequencyTypeSchema)

export const TriggerTypeListSchema = t.Array(TriggerTypeSchema)

export const AmplitudeMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Amplitude. ' },
)

export const DatadogMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Datadog. ' },
)

export const DynatraceMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Dynatrace. ' },
)

export const GoogleAnalyticsMetadataSchema = t.Object(
  { oAuthScopes: t.Optional(t.Intersect([OAuthScopeListSchema, t.Unknown()])) },
  { description: ' The connector metadata specific to Google Analytics. ' },
)

export const InforNexusMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Infor Nexus. ' },
)

export const MarketoMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Marketo. ' },
)

export const RedshiftMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Amazon Redshift. ' },
)

export const S3MetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Amazon S3. ' },
)

export const SalesforceDataTransferApiListSchema = t.Array(SalesforceDataTransferApiSchema)

export const SalesforceMetadataSchema = t.Object(
  {
    oAuthScopes: t.Optional(t.Intersect([OAuthScopeListSchema, t.Unknown()])),
    dataTransferApis: t.Optional(t.Intersect([SalesforceDataTransferApiListSchema, t.Unknown()])),
  },
  { description: ' The connector metadata specific to Salesforce. ' },
)

export const ServiceNowMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to ServiceNow. ' },
)

export const SingularMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Singular. ' },
)

export const SlackMetadataSchema = t.Object(
  { oAuthScopes: t.Optional(t.Intersect([OAuthScopeListSchema, t.Unknown()])) },
  { description: ' The connector metadata specific to Slack. ' },
)

export const RegionListSchema = t.Array(RegionSchema)

export const SnowflakeMetadataSchema = t.Object(
  { supportedRegions: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])) },
  { description: ' The connector metadata specific to Snowflake. ' },
)

export const TrendmicroMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Trend Micro. ' },
)

export const VeevaMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Veeva. ' },
)

export const ZendeskMetadataSchema = t.Object(
  { oAuthScopes: t.Optional(t.Intersect([OAuthScopeListSchema, t.Unknown()])) },
  { description: ' The connector metadata specific to Zendesk. ' },
)

export const EventBridgeMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Amazon EventBridge. ' },
)

export const UpsolverMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Upsolver. ' },
)

export const CustomerProfilesMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to Amazon Connect Customer Profiles. ' },
)

export const HoneycodeMetadataSchema = t.Object(
  { oAuthScopes: t.Optional(t.Intersect([OAuthScopeListSchema, t.Unknown()])) },
  { description: ' The connector metadata specific to Amazon Honeycode. ' },
)

export const SAPODataMetadataSchema = t.Object(
  {},
  { description: ' The connector metadata specific to SAPOData. ' },
)

export const PardotMetadataSchema = t.Object(
  {},
  { description: 'The connector metadata specific to Salesforce Pardot.' },
)

export const ConnectorMetadataSchema = t.Object(
  {
    Amplitude: t.Optional(t.Intersect([AmplitudeMetadataSchema, t.Unknown()])),
    Datadog: t.Optional(t.Intersect([DatadogMetadataSchema, t.Unknown()])),
    Dynatrace: t.Optional(t.Intersect([DynatraceMetadataSchema, t.Unknown()])),
    GoogleAnalytics: t.Optional(t.Intersect([GoogleAnalyticsMetadataSchema, t.Unknown()])),
    InforNexus: t.Optional(t.Intersect([InforNexusMetadataSchema, t.Unknown()])),
    Marketo: t.Optional(t.Intersect([MarketoMetadataSchema, t.Unknown()])),
    Redshift: t.Optional(t.Intersect([RedshiftMetadataSchema, t.Unknown()])),
    S3: t.Optional(t.Intersect([S3MetadataSchema, t.Unknown()])),
    Salesforce: t.Optional(t.Intersect([SalesforceMetadataSchema, t.Unknown()])),
    ServiceNow: t.Optional(t.Intersect([ServiceNowMetadataSchema, t.Unknown()])),
    Singular: t.Optional(t.Intersect([SingularMetadataSchema, t.Unknown()])),
    Slack: t.Optional(t.Intersect([SlackMetadataSchema, t.Unknown()])),
    Snowflake: t.Optional(t.Intersect([SnowflakeMetadataSchema, t.Unknown()])),
    Trendmicro: t.Optional(t.Intersect([TrendmicroMetadataSchema, t.Unknown()])),
    Veeva: t.Optional(t.Intersect([VeevaMetadataSchema, t.Unknown()])),
    Zendesk: t.Optional(t.Intersect([ZendeskMetadataSchema, t.Unknown()])),
    EventBridge: t.Optional(t.Intersect([EventBridgeMetadataSchema, t.Unknown()])),
    Upsolver: t.Optional(t.Intersect([UpsolverMetadataSchema, t.Unknown()])),
    CustomerProfiles: t.Optional(t.Intersect([CustomerProfilesMetadataSchema, t.Unknown()])),
    Honeycode: t.Optional(t.Intersect([HoneycodeMetadataSchema, t.Unknown()])),
    SAPOData: t.Optional(SAPODataMetadataSchema),
    Pardot: t.Optional(t.Intersect([PardotMetadataSchema, t.Unknown()])),
  },
  {
    description:
      ' A structure to specify connector-specific metadata such as <code>oAuthScopes</code>, <code>supportedRegions</code>, <code>privateLinkServiceUrl</code>, and so on. ',
  },
)

export const ConnectorLabelSchema = t.String({ pattern: '[a-zA-Z0-9][\\w!@#.-]+', maxLength: 256 })

export const ConnectorDescriptionSchema = t.String({
  pattern: '[\\w!@#\\-.?,\\s]*',
  maxLength: 2048,
})

export const ConnectorOwnerSchema = t.String({ pattern: '.*', maxLength: 256 })

export const ConnectorNameSchema = t.String({ pattern: '.*', maxLength: 256 })

export const ConnectorVersionSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const ARNSchema = t.String({ pattern: 'arn:aws:.*:.*:[0-9]+:.*', maxLength: 512 })

export const ConnectorModeSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const ConnectorModeListSchema = t.Array(ConnectorModeSchema)

export const TokenUrlListSchema = t.Array(TokenUrlSchema)

export const AuthCodeUrlListSchema = t.Array(AuthCodeUrlSchema)

export const OAuth2GrantTypeSupportedListSchema = t.Array(OAuth2GrantTypeSchema)

export const LabelSchema = t.String({ pattern: '.*', maxLength: 128 })

export const DescriptionSchema = t.String({ pattern: '[\\s\\w/!@#+=.-]*', maxLength: 1024 })

export const ConnectorSuppliedValueSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const ConnectorSuppliedValueListSchema = t.Array(ConnectorSuppliedValueSchema)

export const OAuth2CustomPropTypeSchema = t.UnionEnum(['TOKEN_URL', 'AUTH_URL'], {
  default: undefined,
})

export const OAuth2CustomParameterSchema = t.Object(
  {
    key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    isRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    label: t.Optional(t.Intersect([LabelSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    isSensitiveField: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    connectorSuppliedValues: t.Optional(
      t.Intersect([ConnectorSuppliedValueListSchema, t.Unknown()]),
    ),
    type: t.Optional(t.Intersect([OAuth2CustomPropTypeSchema, t.Unknown()])),
  },
  { description: 'Custom parameter required for OAuth 2.0 authentication.' },
)

export const OAuth2CustomPropertiesListSchema = t.Array(OAuth2CustomParameterSchema)

export const OAuth2DefaultsSchema = t.Object(
  {
    oauthScopes: t.Optional(t.Intersect([OAuthScopeListSchema, t.Unknown()])),
    tokenUrls: t.Optional(t.Intersect([TokenUrlListSchema, t.Unknown()])),
    authCodeUrls: t.Optional(t.Intersect([AuthCodeUrlListSchema, t.Unknown()])),
    oauth2GrantTypesSupported: t.Optional(
      t.Intersect([OAuth2GrantTypeSupportedListSchema, t.Unknown()]),
    ),
    oauth2CustomProperties: t.Optional(
      t.Intersect([OAuth2CustomPropertiesListSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains the default values required for OAuth 2.0 authentication.' },
)

export const AuthParameterSchema = t.Object(
  {
    key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    isRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    label: t.Optional(t.Intersect([LabelSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    isSensitiveField: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    connectorSuppliedValues: t.Optional(
      t.Intersect([ConnectorSuppliedValueListSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about required authentication parameters.' },
)

export const AuthParameterListSchema = t.Array(AuthParameterSchema)

export const CustomAuthConfigSchema = t.Object(
  {
    customAuthenticationType: t.Optional(
      t.Intersect([CustomAuthenticationTypeSchema, t.Unknown()]),
    ),
    authParameters: t.Optional(t.Intersect([AuthParameterListSchema, t.Unknown()])),
  },
  { description: 'Configuration information required for custom authentication.' },
)

export const CustomAuthConfigListSchema = t.Array(CustomAuthConfigSchema)

export const AuthenticationConfigSchema = t.Object(
  {
    isBasicAuthSupported: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isApiKeyAuthSupported: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isOAuth2Supported: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isCustomAuthSupported: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    oAuth2Defaults: t.Optional(t.Intersect([OAuth2DefaultsSchema, t.Unknown()])),
    customAuthConfigs: t.Optional(t.Intersect([CustomAuthConfigListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the authentication config that the connector supports.',
  },
)

export const ConnectorRuntimeSettingDataTypeSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const ConnectorRuntimeSettingScopeSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const ConnectorSuppliedValueOptionListSchema = t.Array(ConnectorSuppliedValueSchema)

export const ConnectorRuntimeSettingSchema = t.Object(
  {
    key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    dataType: t.Optional(t.Intersect([ConnectorRuntimeSettingDataTypeSchema, t.Unknown()])),
    isRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    label: t.Optional(t.Intersect([LabelSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    scope: t.Optional(t.Intersect([ConnectorRuntimeSettingScopeSchema, t.Unknown()])),
    connectorSuppliedValueOptions: t.Optional(
      t.Intersect([ConnectorSuppliedValueOptionListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains information about the connector runtime settings that are required for flow execution.',
  },
)

export const ConnectorRuntimeSettingListSchema = t.Array(ConnectorRuntimeSettingSchema)

export const SupportedApiVersionSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const SupportedApiVersionListSchema = t.Array(SupportedApiVersionSchema)

export const OperatorsSchema = t.UnionEnum(
  [
    'PROJECTION',
    'LESS_THAN',
    'GREATER_THAN',
    'CONTAINS',
    'BETWEEN',
    'LESS_THAN_OR_EQUAL_TO',
    'GREATER_THAN_OR_EQUAL_TO',
    'EQUAL_TO',
    'NOT_EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const SupportedOperatorListSchema = t.Array(OperatorsSchema)

export const SupportedWriteOperationListSchema = t.Array(WriteOperationTypeSchema)

export const ConnectorProvisioningTypeSchema = t.Literal('LAMBDA', {
  description: 'The type of provisioning that the connector supports, such as Lambda.',
})

export const LambdaConnectorProvisioningConfigSchema = t.Object(
  { lambdaArn: t.Intersect([ARNSchema, t.Unknown()]) },
  {
    description:
      'Contains information about the configuration of the lambda which is being registered as the connector.',
  },
)

export const ConnectorProvisioningConfigSchema = t.Object(
  { lambda: t.Optional(t.Intersect([LambdaConnectorProvisioningConfigSchema, t.Unknown()])) },
  {
    description: 'Contains information about the configuration of the connector being registered.',
  },
)

export const LogoURLSchema = t.String({
  pattern: '^(https?|ftp|file)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]',
  maxLength: 256,
})

export const RegisteredBySchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const ConnectorConfigurationSchema = t.Object(
  {
    canUseAsSource: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    canUseAsDestination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    supportedDestinationConnectors: t.Optional(t.Intersect([ConnectorTypeListSchema, t.Unknown()])),
    supportedSchedulingFrequencies: t.Optional(
      t.Intersect([SchedulingFrequencyTypeListSchema, t.Unknown()]),
    ),
    isPrivateLinkEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isPrivateLinkEndpointUrlRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    supportedTriggerTypes: t.Optional(t.Intersect([TriggerTypeListSchema, t.Unknown()])),
    connectorMetadata: t.Optional(t.Intersect([ConnectorMetadataSchema, t.Unknown()])),
    connectorType: t.Optional(t.Intersect([ConnectorTypeSchema, t.Unknown()])),
    connectorLabel: t.Optional(t.Intersect([ConnectorLabelSchema, t.Unknown()])),
    connectorDescription: t.Optional(t.Intersect([ConnectorDescriptionSchema, t.Unknown()])),
    connectorOwner: t.Optional(t.Intersect([ConnectorOwnerSchema, t.Unknown()])),
    connectorName: t.Optional(t.Intersect([ConnectorNameSchema, t.Unknown()])),
    connectorVersion: t.Optional(t.Intersect([ConnectorVersionSchema, t.Unknown()])),
    connectorArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    connectorModes: t.Optional(t.Intersect([ConnectorModeListSchema, t.Unknown()])),
    authenticationConfig: t.Optional(t.Intersect([AuthenticationConfigSchema, t.Unknown()])),
    connectorRuntimeSettings: t.Optional(
      t.Intersect([ConnectorRuntimeSettingListSchema, t.Unknown()]),
    ),
    supportedApiVersions: t.Optional(t.Intersect([SupportedApiVersionListSchema, t.Unknown()])),
    supportedOperators: t.Optional(t.Intersect([SupportedOperatorListSchema, t.Unknown()])),
    supportedWriteOperations: t.Optional(
      t.Intersect([SupportedWriteOperationListSchema, t.Unknown()]),
    ),
    connectorProvisioningType: t.Optional(
      t.Intersect([ConnectorProvisioningTypeSchema, t.Unknown()]),
    ),
    connectorProvisioningConfig: t.Optional(
      t.Intersect([ConnectorProvisioningConfigSchema, t.Unknown()]),
    ),
    logoURL: t.Optional(t.Intersect([LogoURLSchema, t.Unknown()])),
    registeredAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    registeredBy: t.Optional(t.Intersect([RegisteredBySchema, t.Unknown()])),
  },
  { description: ' The configuration settings related to a given connector. ' },
)

export const DescribeConnectorResponseSchema = t.Object({
  connectorConfiguration: t.Optional(t.Intersect([ConnectorConfigurationSchema, t.Unknown()])),
})

export const IdentifierSchema = t.String({ pattern: '\\S+', maxLength: 128 })

export const FieldTypeSchema = t.String()

export const FilterOperatorListSchema = t.Array(OperatorSchema)

export const ValueSchema = t.String({ pattern: '\\S+', maxLength: 128 })

export const SupportedValueListSchema = t.Array(ValueSchema)

export const DoubleSchema = t.Number({ format: 'double' })

export const RangeSchema = t.Object(
  {
    maximum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    minimum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The range of values that the property supports.' },
)

export const FieldTypeDetailsSchema = t.Object(
  {
    fieldType: t.Intersect([FieldTypeSchema, t.Unknown()]),
    filterOperators: t.Intersect([FilterOperatorListSchema, t.Unknown()]),
    supportedValues: t.Optional(t.Intersect([SupportedValueListSchema, t.Unknown()])),
    valueRegexPattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    supportedDateFormat: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fieldValueRange: t.Optional(t.Intersect([RangeSchema, t.Unknown()])),
    fieldLengthRange: t.Optional(t.Intersect([RangeSchema, t.Unknown()])),
  },
  {
    description:
      ' Contains details regarding the supported field type and the operators that can be applied for filtering. ',
  },
)

export const SupportedFieldTypeDetailsSchema = t.Object(
  { v1: t.Intersect([FieldTypeDetailsSchema, t.Unknown()]) },
  {
    description:
      ' Contains details regarding all the supported <code>FieldTypes</code> and their corresponding <code>filterOperators</code> and <code>supportedValues</code>. ',
  },
)

export const SourceFieldPropertiesSchema = t.Object(
  {
    isRetrievable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isQueryable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isTimestampFieldForIncrementalQueries: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      ' The properties that can be applied to a field when the connector is being used as a source. ',
  },
)

export const DestinationFieldPropertiesSchema = t.Object(
  {
    isCreatable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isNullable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isUpsertable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isUpdatable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isDefaultedOnCreate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    supportedWriteOperations: t.Optional(
      t.Intersect([SupportedWriteOperationListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' The properties that can be applied to a field when connector is being used as a destination. ',
  },
)

export const ConnectorEntityFieldSchema = t.Object(
  {
    identifier: t.Intersect([IdentifierSchema, t.Unknown()]),
    parentIdentifier: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    label: t.Optional(t.Intersect([LabelSchema, t.Unknown()])),
    isPrimaryKey: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    defaultValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isDeprecated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    supportedFieldTypeDetails: t.Optional(
      t.Intersect([SupportedFieldTypeDetailsSchema, t.Unknown()]),
    ),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    sourceProperties: t.Optional(t.Intersect([SourceFieldPropertiesSchema, t.Unknown()])),
    destinationProperties: t.Optional(t.Intersect([DestinationFieldPropertiesSchema, t.Unknown()])),
    customProperties: t.Optional(t.Intersect([CustomPropertiesSchema, t.Unknown()])),
  },
  {
    description:
      ' Describes the data model of a connector field. For example, for an <i>account</i> entity, the fields would be <i>account name</i>, <i>account ID</i>, and so on. ',
  },
)

export const ConnectorEntityFieldListSchema = t.Array(ConnectorEntityFieldSchema)

export const DescribeConnectorEntityResponseSchema = t.Object({
  connectorEntityFields: t.Intersect([ConnectorEntityFieldListSchema, t.Unknown()]),
})

export const ConnectionModeSchema = t.UnionEnum(['Public', 'Private'], { default: undefined })

export const PrivateConnectionProvisioningStatusSchema = t.UnionEnum(
  ['FAILED', 'PENDING', 'CREATED'],
  { default: undefined },
)

export const PrivateConnectionProvisioningFailureMessageSchema = t.String({
  pattern: '[\\s\\w/!@#+=.-]*',
  maxLength: 2048,
})

export const PrivateConnectionProvisioningFailureCauseSchema = t.UnionEnum(
  [
    'CONNECTOR_AUTHENTICATION',
    'CONNECTOR_SERVER',
    'INTERNAL_SERVER',
    'ACCESS_DENIED',
    'VALIDATION',
  ],
  { default: undefined },
)

export const PrivateConnectionProvisioningStateSchema = t.Object(
  {
    status: t.Optional(t.Intersect([PrivateConnectionProvisioningStatusSchema, t.Unknown()])),
    failureMessage: t.Optional(
      t.Intersect([PrivateConnectionProvisioningFailureMessageSchema, t.Unknown()]),
    ),
    failureCause: t.Optional(
      t.Intersect([PrivateConnectionProvisioningFailureCauseSchema, t.Unknown()]),
    ),
  },
  { description: ' Specifies the private connection provisioning state. ' },
)

export const ConnectorProfileSchema = t.Object(
  {
    connectorProfileArn: t.Optional(t.Intersect([ConnectorProfileArnSchema, t.Unknown()])),
    connectorProfileName: t.Optional(t.Intersect([ConnectorProfileNameSchema, t.Unknown()])),
    connectorType: t.Optional(t.Intersect([ConnectorTypeSchema, t.Unknown()])),
    connectorLabel: t.Optional(t.Intersect([ConnectorLabelSchema, t.Unknown()])),
    connectionMode: t.Optional(t.Intersect([ConnectionModeSchema, t.Unknown()])),
    credentialsArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    connectorProfileProperties: t.Optional(
      t.Intersect([ConnectorProfilePropertiesSchema, t.Unknown()]),
    ),
    createdAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    privateConnectionProvisioningState: t.Optional(
      t.Intersect([PrivateConnectionProvisioningStateSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Describes an instance of a connector. This includes the provided name, credentials ARN, connection-mode, and so on. To keep the API intuitive and extensible, the fields that are common to all types of connector profiles are explicitly specified at the top level. The rest of the connector-specific properties are available via the <code>connectorProfileProperties</code> field. ',
  },
)

export const ConnectorProfileDetailListSchema = t.Array(ConnectorProfileSchema)

export const NextTokenSchema = t.String({ pattern: '\\S+', maxLength: 2048 })

export const DescribeConnectorProfilesResponseSchema = t.Object({
  connectorProfileDetails: t.Optional(t.Intersect([ConnectorProfileDetailListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ConnectorConfigurationsMapSchema = t.Record(t.String(), ConnectorConfigurationSchema)

export const ApplicationTypeSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const ConnectorDetailSchema = t.Object(
  {
    connectorDescription: t.Optional(t.Intersect([ConnectorDescriptionSchema, t.Unknown()])),
    connectorName: t.Optional(t.Intersect([ConnectorNameSchema, t.Unknown()])),
    connectorOwner: t.Optional(t.Intersect([ConnectorOwnerSchema, t.Unknown()])),
    connectorVersion: t.Optional(t.Intersect([ConnectorVersionSchema, t.Unknown()])),
    applicationType: t.Optional(t.Intersect([ApplicationTypeSchema, t.Unknown()])),
    connectorType: t.Optional(t.Intersect([ConnectorTypeSchema, t.Unknown()])),
    connectorLabel: t.Optional(t.Intersect([ConnectorLabelSchema, t.Unknown()])),
    registeredAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    registeredBy: t.Optional(t.Intersect([RegisteredBySchema, t.Unknown()])),
    connectorProvisioningType: t.Optional(
      t.Intersect([ConnectorProvisioningTypeSchema, t.Unknown()]),
    ),
    connectorModes: t.Optional(t.Intersect([ConnectorModeListSchema, t.Unknown()])),
  },
  { description: 'Information about the registered connector.' },
)

export const ConnectorListSchema = t.Array(ConnectorDetailSchema)

export const DescribeConnectorsResponseSchema = t.Object({
  connectorConfigurations: t.Optional(t.Intersect([ConnectorConfigurationsMapSchema, t.Unknown()])),
  connectors: t.Optional(t.Intersect([ConnectorListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FlowDescriptionSchema = t.String({ pattern: '[\\w!@#\\-.?,\\s]*', maxLength: 2048 })

export const FlowNameSchema = t.String({ pattern: '[a-zA-Z0-9][\\w!@#.-]+', maxLength: 256 })

export const KMSArnSchema = t.String({
  pattern: 'arn:aws:kms:.*:[0-9]+:.*',
  minLength: 20,
  maxLength: 2048,
})

export const FlowStatusMessageSchema = t.String({ pattern: '[\\s\\w/!@#+=.-]*', maxLength: 2048 })

export const SourceFlowConfigSchema = t.Object(
  {
    connectorType: t.Intersect([ConnectorTypeSchema, t.Unknown()]),
    apiVersion: t.Optional(t.Intersect([ApiVersionSchema, t.Unknown()])),
    connectorProfileName: t.Optional(t.Intersect([ConnectorProfileNameSchema, t.Unknown()])),
    sourceConnectorProperties: t.Intersect([SourceConnectorPropertiesSchema, t.Unknown()]),
    incrementalPullConfig: t.Optional(t.Intersect([IncrementalPullConfigSchema, t.Unknown()])),
  },
  {
    description:
      ' Contains information about the configuration of the source connector used in the flow. ',
  },
)

export const DestinationFlowConfigListSchema = t.Array(DestinationFlowConfigSchema)

export const MostRecentExecutionMessageSchema = t.String({
  pattern: '[\\w!@#\\-.?,\\s]*',
  maxLength: 2048,
})

export const ExecutionStatusSchema = t.UnionEnum(['InProgress', 'Successful', 'Error'], {
  default: undefined,
})

export const ExecutionDetailsSchema = t.Object(
  {
    mostRecentExecutionMessage: t.Optional(
      t.Intersect([MostRecentExecutionMessageSchema, t.Unknown()]),
    ),
    mostRecentExecutionTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    mostRecentExecutionStatus: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
  },
  {
    description:
      ' Describes the details of the flow run, including the timestamp, status, and message. ',
  },
)

export const TriggerConfigSchema = t.Object(
  {
    triggerType: t.Intersect([TriggerTypeSchema, t.Unknown()]),
    triggerProperties: t.Optional(t.Intersect([TriggerPropertiesSchema, t.Unknown()])),
  },
  {
    description:
      ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
  },
)

export const TasksSchema = t.Array(TaskSchema)

export const CreatedBySchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const UpdatedBySchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const MetadataCatalogConfigSchema = t.Object(
  { glueDataCatalog: t.Optional(t.Intersect([GlueDataCatalogConfigSchema, t.Unknown()])) },
  {
    description:
      'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
  },
)

export const CatalogTypeSchema = t.Literal('GLUE')

export const RegistrationOutputSchema = t.Object(
  {
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    result: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Describes the status of an attempt from Amazon AppFlow to register a resource.</p> <p>When you run a flow that you've configured to use a metadata catalog, Amazon AppFlow registers a metadata table and data partitions with that catalog. This operation provides the status of that registration attempt. The operation also indicates how many related resources Amazon AppFlow created or updated.</p>",
  },
)

export const MetadataCatalogDetailSchema = t.Object(
  {
    catalogType: t.Optional(t.Intersect([CatalogTypeSchema, t.Unknown()])),
    tableName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tableRegistrationOutput: t.Optional(t.Intersect([RegistrationOutputSchema, t.Unknown()])),
    partitionRegistrationOutput: t.Optional(t.Intersect([RegistrationOutputSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
  },
)

export const MetadataCatalogDetailsSchema = t.Array(MetadataCatalogDetailSchema)

export const DescribeFlowResponseSchema = t.Object({
  flowArn: t.Optional(t.Intersect([FlowArnSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([FlowDescriptionSchema, t.Unknown()])),
  flowName: t.Optional(t.Intersect([FlowNameSchema, t.Unknown()])),
  kmsArn: t.Optional(t.Intersect([KMSArnSchema, t.Unknown()])),
  flowStatus: t.Optional(t.Intersect([FlowStatusSchema, t.Unknown()])),
  flowStatusMessage: t.Optional(t.Intersect([FlowStatusMessageSchema, t.Unknown()])),
  sourceFlowConfig: t.Optional(t.Intersect([SourceFlowConfigSchema, t.Unknown()])),
  destinationFlowConfigList: t.Optional(
    t.Intersect([DestinationFlowConfigListSchema, t.Unknown()]),
  ),
  lastRunExecutionDetails: t.Optional(t.Intersect([ExecutionDetailsSchema, t.Unknown()])),
  triggerConfig: t.Optional(t.Intersect([TriggerConfigSchema, t.Unknown()])),
  tasks: t.Optional(t.Intersect([TasksSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  createdBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
  lastUpdatedBy: t.Optional(t.Intersect([UpdatedBySchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  metadataCatalogConfig: t.Optional(t.Intersect([MetadataCatalogConfigSchema, t.Unknown()])),
  lastRunMetadataCatalogDetails: t.Optional(
    t.Intersect([MetadataCatalogDetailsSchema, t.Unknown()]),
  ),
  schemaVersion: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
})

export const ExecutionIdSchema = t.String({ pattern: '\\S+', maxLength: 256 })

export const ExecutionMessageSchema = t.String({ pattern: '[\\s\\w/!@#+=.-]*', maxLength: 2048 })

export const ErrorInfoSchema = t.Object(
  {
    putFailuresCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    executionMessage: t.Optional(t.Intersect([ExecutionMessageSchema, t.Unknown()])),
  },
  {
    description:
      ' Provides details in the event of a failed flow, including the failure count and the related error messages. ',
  },
)

export const ExecutionResultSchema = t.Object(
  {
    errorInfo: t.Optional(t.Intersect([ErrorInfoSchema, t.Unknown()])),
    bytesProcessed: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    bytesWritten: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    recordsProcessed: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: ' Specifies the end result of the flow run. ' },
)

export const ExecutionRecordSchema = t.Object(
  {
    executionId: t.Optional(t.Intersect([ExecutionIdSchema, t.Unknown()])),
    executionStatus: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
    executionResult: t.Optional(t.Intersect([ExecutionResultSchema, t.Unknown()])),
    startedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    dataPullStartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    dataPullEndTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    metadataCatalogDetails: t.Optional(t.Intersect([MetadataCatalogDetailsSchema, t.Unknown()])),
  },
  { description: ' Specifies information about the past flow run instances for a given flow. ' },
)

export const FlowExecutionListSchema = t.Array(ExecutionRecordSchema)

export const DescribeFlowExecutionRecordsResponseSchema = t.Object({
  flowExecutions: t.Optional(t.Intersect([FlowExecutionListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ConnectorEntitySchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    label: t.Optional(t.Intersect([LabelSchema, t.Unknown()])),
    hasNestedEntities: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      ' The high-level entity that can be queried in Amazon AppFlow. For example, a Salesforce entity might be an <i>Account</i> or <i>Opportunity</i>, whereas a ServiceNow entity might be an <i>Incident</i>. ',
  },
)

export const ConnectorEntityListSchema = t.Array(ConnectorEntitySchema)

export const ConnectorEntityMapSchema = t.Record(t.String(), ConnectorEntityListSchema)

export const ListConnectorEntitiesResponseSchema = t.Object({
  connectorEntityMap: t.Intersect([ConnectorEntityMapSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListConnectorsResponseSchema = t.Object({
  connectors: t.Optional(t.Intersect([ConnectorListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FlowDefinitionSchema = t.Object(
  {
    flowArn: t.Optional(t.Intersect([FlowArnSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([FlowDescriptionSchema, t.Unknown()])),
    flowName: t.Optional(t.Intersect([FlowNameSchema, t.Unknown()])),
    flowStatus: t.Optional(t.Intersect([FlowStatusSchema, t.Unknown()])),
    sourceConnectorType: t.Optional(t.Intersect([ConnectorTypeSchema, t.Unknown()])),
    sourceConnectorLabel: t.Optional(t.Intersect([ConnectorLabelSchema, t.Unknown()])),
    destinationConnectorType: t.Optional(t.Intersect([ConnectorTypeSchema, t.Unknown()])),
    destinationConnectorLabel: t.Optional(t.Intersect([ConnectorLabelSchema, t.Unknown()])),
    triggerType: t.Optional(t.Intersect([TriggerTypeSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
    lastUpdatedBy: t.Optional(t.Intersect([UpdatedBySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    lastRunExecutionDetails: t.Optional(t.Intersect([ExecutionDetailsSchema, t.Unknown()])),
  },
  {
    description:
      ' The properties of the flow, such as its source, destination, trigger type, and so on. ',
  },
)

export const FlowListSchema = t.Array(FlowDefinitionSchema)

export const ListFlowsResponseSchema = t.Object({
  flows: t.Optional(t.Intersect([FlowListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const RegisterConnectorResponseSchema = t.Object({
  connectorArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const AccessDeniedExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const StartFlowResponseSchema = t.Object({
  flowArn: t.Optional(t.Intersect([FlowArnSchema, t.Unknown()])),
  flowStatus: t.Optional(t.Intersect([FlowStatusSchema, t.Unknown()])),
  executionId: t.Optional(t.Intersect([ExecutionIdSchema, t.Unknown()])),
})

export const StopFlowResponseSchema = t.Object({
  flowArn: t.Optional(t.Intersect([FlowArnSchema, t.Unknown()])),
  flowStatus: t.Optional(t.Intersect([FlowStatusSchema, t.Unknown()])),
})

export const UnsupportedOperationExceptionSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const UnregisterConnectorResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateConnectorProfileResponseSchema = t.Object({
  connectorProfileArn: t.Optional(t.Intersect([ConnectorProfileArnSchema, t.Unknown()])),
})

export const UpdateConnectorRegistrationResponseSchema = t.Object({
  connectorArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
})

export const UpdateFlowResponseSchema = t.Object({
  flowStatus: t.Optional(t.Intersect([FlowStatusSchema, t.Unknown()])),
})

export const ClientTokenSchema = t.String({ pattern: '[ -~]+', minLength: 1, maxLength: 256 })

export const ConnectorProfileConfigSchema = t.Object(
  {
    connectorProfileProperties: t.Intersect([ConnectorProfilePropertiesSchema, t.Unknown()]),
    connectorProfileCredentials: t.Optional(
      t.Intersect([ConnectorProfileCredentialsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Defines the connector-specific configuration and credentials for the connector profile. ',
  },
)

export const ConnectorProfileNameListSchema = t.Array(ConnectorProfileNameSchema, {
  minItems: 0,
  maxItems: 100,
})

export const CreateConnectorProfileRequestSchema = t.Object(
  {
    connectorProfileName: t.Intersect([ConnectorProfileNameSchema, t.Unknown()]),
    kmsArn: t.Optional(t.Intersect([KMSArnSchema, t.Unknown()])),
    connectorType: t.Intersect([ConnectorTypeSchema, t.Unknown()]),
    connectorLabel: t.Optional(t.Intersect([ConnectorLabelSchema, t.Unknown()])),
    connectionMode: t.Intersect([ConnectionModeSchema, t.Unknown()]),
    connectorProfileConfig: t.Intersect([ConnectorProfileConfigSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateConnectorProfileRequest' },
)

export const CreateFlowRequestSchema = t.Object(
  {
    flowName: t.Intersect([FlowNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([FlowDescriptionSchema, t.Unknown()])),
    kmsArn: t.Optional(t.Intersect([KMSArnSchema, t.Unknown()])),
    triggerConfig: t.Intersect([TriggerConfigSchema, t.Unknown()]),
    sourceFlowConfig: t.Intersect([SourceFlowConfigSchema, t.Unknown()]),
    destinationFlowConfigList: t.Intersect([DestinationFlowConfigListSchema, t.Unknown()]),
    tasks: t.Intersect([TasksSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    metadataCatalogConfig: t.Optional(t.Intersect([MetadataCatalogConfigSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateFlowRequest' },
)

export const CredentialsMapKeySchema = t.String({ pattern: '[\\w]+', minLength: 1, maxLength: 128 })

export const CustomPropertyKeySchema = t.String({ pattern: '[\\w]+', minLength: 1, maxLength: 128 })

export const DeleteConnectorProfileRequestSchema = t.Object(
  {
    connectorProfileName: t.Intersect([ConnectorProfileNameSchema, t.Unknown()]),
    forceDelete: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteConnectorProfileRequest' },
)

export const DeleteFlowRequestSchema = t.Object(
  {
    flowName: t.Intersect([FlowNameSchema, t.Unknown()]),
    forceDelete: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteFlowRequest' },
)

export const DescribeConnectorEntityRequestSchema = t.Object(
  {
    connectorEntityName: t.Intersect([EntityNameSchema, t.Unknown()]),
    connectorType: t.Optional(t.Intersect([ConnectorTypeSchema, t.Unknown()])),
    connectorProfileName: t.Optional(t.Intersect([ConnectorProfileNameSchema, t.Unknown()])),
    apiVersion: t.Optional(t.Intersect([ApiVersionSchema, t.Unknown()])),
  },
  { title: 'DescribeConnectorEntityRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeConnectorProfilesRequestSchema = t.Object(
  {
    connectorProfileNames: t.Optional(t.Intersect([ConnectorProfileNameListSchema, t.Unknown()])),
    connectorType: t.Optional(t.Intersect([ConnectorTypeSchema, t.Unknown()])),
    connectorLabel: t.Optional(t.Intersect([ConnectorLabelSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeConnectorProfilesRequest' },
)

export const DescribeConnectorRequestSchema = t.Object(
  {
    connectorType: t.Intersect([ConnectorTypeSchema, t.Unknown()]),
    connectorLabel: t.Optional(t.Intersect([ConnectorLabelSchema, t.Unknown()])),
  },
  { title: 'DescribeConnectorRequest' },
)

export const DescribeConnectorsRequestSchema = t.Object(
  {
    connectorTypes: t.Optional(t.Intersect([ConnectorTypeListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeConnectorsRequest' },
)

export const DescribeFlowExecutionRecordsRequestSchema = t.Object(
  {
    flowName: t.Intersect([FlowNameSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeFlowExecutionRecordsRequest' },
)

export const DescribeFlowRequestSchema = t.Object(
  { flowName: t.Intersect([FlowNameSchema, t.Unknown()]) },
  { title: 'DescribeFlowRequest' },
)

export const EntitiesPathSchema = t.String({ pattern: '[\\s\\w/!@#+=,.-]*', maxLength: 256 })

export const GroupSchema = t.String({ pattern: '\\S+', maxLength: 128 })

export const ListEntitiesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const ListConnectorEntitiesRequestSchema = t.Object(
  {
    connectorProfileName: t.Optional(t.Intersect([ConnectorProfileNameSchema, t.Unknown()])),
    connectorType: t.Optional(t.Intersect([ConnectorTypeSchema, t.Unknown()])),
    entitiesPath: t.Optional(t.Intersect([EntitiesPathSchema, t.Unknown()])),
    apiVersion: t.Optional(t.Intersect([ApiVersionSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListEntitiesMaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListConnectorEntitiesRequest' },
)

export const ListConnectorsRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListConnectorsRequest' },
)

export const ListFlowsRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListFlowsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const OperatorPropertiesKeysSchema = t.UnionEnum(
  [
    'VALUE',
    'VALUES',
    'DATA_TYPE',
    'UPPER_BOUND',
    'LOWER_BOUND',
    'SOURCE_DATA_TYPE',
    'DESTINATION_DATA_TYPE',
    'VALIDATION_ACTION',
    'MASK_VALUE',
    'MASK_LENGTH',
    'TRUNCATE_LENGTH',
    'MATH_OPERATION_FIELDS_ORDER',
    'CONCAT_FORMAT',
    'SUBFIELD_CATEGORY_MAP',
    'EXCLUDE_SOURCE_FIELDS_LIST',
    'INCLUDE_NEW_FIELDS',
    'ORDERED_PARTITION_KEYS_LIST',
  ],
  { default: undefined },
)

export const ProfilePropertyKeySchema = t.String({
  pattern: '[\\w]+',
  minLength: 1,
  maxLength: 128,
})

export const RegisterConnectorRequestSchema = t.Object(
  {
    connectorLabel: t.Optional(t.Intersect([ConnectorLabelSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    connectorProvisioningType: t.Optional(
      t.Intersect([ConnectorProvisioningTypeSchema, t.Unknown()]),
    ),
    connectorProvisioningConfig: t.Optional(
      t.Intersect([ConnectorProvisioningConfigSchema, t.Unknown()]),
    ),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'RegisterConnectorRequest' },
)

export const StartFlowRequestSchema = t.Object(
  {
    flowName: t.Intersect([FlowNameSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'StartFlowRequest' },
)

export const StopFlowRequestSchema = t.Object(
  { flowName: t.Intersect([FlowNameSchema, t.Unknown()]) },
  { title: 'StopFlowRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UnregisterConnectorRequestSchema = t.Object(
  {
    connectorLabel: t.Intersect([ConnectorLabelSchema, t.Unknown()]),
    forceDelete: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UnregisterConnectorRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateConnectorProfileRequestSchema = t.Object(
  {
    connectorProfileName: t.Intersect([ConnectorProfileNameSchema, t.Unknown()]),
    connectionMode: t.Intersect([ConnectionModeSchema, t.Unknown()]),
    connectorProfileConfig: t.Intersect([ConnectorProfileConfigSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateConnectorProfileRequest' },
)

export const UpdateConnectorRegistrationRequestSchema = t.Object(
  {
    connectorLabel: t.Intersect([ConnectorLabelSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    connectorProvisioningConfig: t.Optional(ConnectorProvisioningConfigSchema),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateConnectorRegistrationRequest' },
)

export const UpdateFlowRequestSchema = t.Object(
  {
    flowName: t.Intersect([FlowNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([FlowDescriptionSchema, t.Unknown()])),
    triggerConfig: t.Intersect([TriggerConfigSchema, t.Unknown()]),
    sourceFlowConfig: SourceFlowConfigSchema,
    destinationFlowConfigList: t.Intersect([DestinationFlowConfigListSchema, t.Unknown()]),
    tasks: t.Intersect([TasksSchema, t.Unknown()]),
    metadataCatalogConfig: t.Optional(t.Intersect([MetadataCatalogConfigSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateFlowRequest' },
)
