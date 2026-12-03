import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConnectorProfileArnSchema = type('string')
  .and(/arn:aws:appflow:.*:[0-9]+:.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ConnectorProfileArn = typeof ConnectorProfileArnSchema.infer

export const CreateConnectorProfileResponseSchema = type({
  'connectorProfileArn?': type(ConnectorProfileArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the connector profile. '),
  ),
})

export type CreateConnectorProfileResponse = typeof CreateConnectorProfileResponseSchema.infer

export const AmplitudeConnectorProfilePropertiesSchema = type({}).describe(
  ' The connector-specific profile properties required when using Amplitude. ',
)

export type AmplitudeConnectorProfileProperties =
  typeof AmplitudeConnectorProfilePropertiesSchema.infer

export const InstanceUrlSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type InstanceUrl = typeof InstanceUrlSchema.infer

export const DatadogConnectorProfilePropertiesSchema = type({
  instanceUrl: type(InstanceUrlSchema).and(
    type('unknown').describe(' The location of the Datadog resource. '),
  ),
}).describe(' The connector-specific profile properties required by Datadog. ')

export type DatadogConnectorProfileProperties = typeof DatadogConnectorProfilePropertiesSchema.infer

export const DynatraceConnectorProfilePropertiesSchema = type({
  instanceUrl: type(InstanceUrlSchema).and(
    type('unknown').describe(' The location of the Dynatrace resource. '),
  ),
}).describe(' The connector-specific profile properties required by Dynatrace. ')

export type DynatraceConnectorProfileProperties =
  typeof DynatraceConnectorProfilePropertiesSchema.infer

export const GoogleAnalyticsConnectorProfilePropertiesSchema = type({}).describe(
  ' The connector-specific profile properties required by Google Analytics. ',
)

export type GoogleAnalyticsConnectorProfileProperties =
  typeof GoogleAnalyticsConnectorProfilePropertiesSchema.infer

export const HoneycodeConnectorProfilePropertiesSchema = type({}).describe(
  ' The connector-specific properties required when using Amazon Honeycode. ',
)

export type HoneycodeConnectorProfileProperties =
  typeof HoneycodeConnectorProfilePropertiesSchema.infer

export const InforNexusConnectorProfilePropertiesSchema = type({
  instanceUrl: type(InstanceUrlSchema).and(
    type('unknown').describe(' The location of the Infor Nexus resource. '),
  ),
}).describe(' The connector-specific profile properties required by Infor Nexus. ')

export type InforNexusConnectorProfileProperties =
  typeof InforNexusConnectorProfilePropertiesSchema.infer

export const MarketoConnectorProfilePropertiesSchema = type({
  instanceUrl: type(InstanceUrlSchema).and(
    type('unknown').describe(' The location of the Marketo resource. '),
  ),
}).describe(' The connector-specific profile properties required when using Marketo. ')

export type MarketoConnectorProfileProperties = typeof MarketoConnectorProfilePropertiesSchema.infer

export const DatabaseUrlSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type DatabaseUrl = typeof DatabaseUrlSchema.infer

export const BucketNameSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type BucketName = typeof BucketNameSchema.infer

export const BucketPrefixSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type BucketPrefix = typeof BucketPrefixSchema.infer

export const RoleArnSchema = type('string')
  .and(/arn:aws:iam:.*:[0-9]+:.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const DataApiRoleArnSchema = type('string')
  .and(/arn:aws:iam:.*:[0-9]+:.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type DataApiRoleArn = typeof DataApiRoleArnSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ClusterIdentifierSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ClusterIdentifier = typeof ClusterIdentifierSchema.infer

export const WorkgroupNameSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type WorkgroupName = typeof WorkgroupNameSchema.infer

export const DatabaseNameSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type DatabaseName = typeof DatabaseNameSchema.infer

export const RedshiftConnectorProfilePropertiesSchema = type({
  'databaseUrl?': type(DatabaseUrlSchema).and(
    type('unknown').describe(' The JDBC URL of the Amazon Redshift cluster. '),
  ),
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe(' A name for the associated Amazon S3 bucket. '),
  ),
  'bucketPrefix?': type(BucketPrefixSchema).and(
    type('unknown').describe(
      ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of IAM role that grants Amazon Redshift read-only access to Amazon S3. For more information, and for the polices that you attach to this role, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_service-role-policies.html#redshift-access-s3">Allow Amazon Redshift to access your Amazon AppFlow data in Amazon S3</a>.',
    ),
  ),
  'dataApiRoleArn?': type(DataApiRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that permits Amazon AppFlow to access your Amazon Redshift database through the Data API. For more information, and for the polices that you attach to this role, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_service-role-policies.html#access-redshift">Allow Amazon AppFlow to access Amazon Redshift databases with the Data API</a>.',
    ),
  ),
  'isRedshiftServerless?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the connector profile defines a connection to an Amazon Redshift Serverless data warehouse.',
    ),
  ),
  'clusterIdentifier?': type(ClusterIdentifierSchema).and(
    type('unknown').describe("The unique ID that's assigned to an Amazon Redshift cluster."),
  ),
  'workgroupName?': type(WorkgroupNameSchema).and(
    type('unknown').describe('The name of an Amazon Redshift workgroup.'),
  ),
  'databaseName?': type(DatabaseNameSchema).and(
    type('unknown').describe('The name of an Amazon Redshift database.'),
  ),
}).describe(' The connector-specific profile properties when using Amazon Redshift. ')

export type RedshiftConnectorProfileProperties =
  typeof RedshiftConnectorProfilePropertiesSchema.infer

export const SalesforceConnectorProfilePropertiesSchema = type({
  'instanceUrl?': type(InstanceUrlSchema).and(
    type('unknown').describe(' The location of the Salesforce resource. '),
  ),
  'isSandboxEnvironment?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether the connector profile applies to a sandbox or production environment. ',
    ),
  ),
  'usePrivateLinkForMetadataAndAuthorization?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>If the connection mode for the connector profile is private, this parameter sets whether Amazon AppFlow uses the private network to send metadata and authorization calls to Salesforce. Amazon AppFlow sends private calls through Amazon Web Services PrivateLink. These calls travel through Amazon Web Services infrastructure without being exposed to the public internet.</p> <p>Set either of the following values:</p> <dl> <dt>true</dt> <dd> <p>Amazon AppFlow sends all calls to Salesforce over the private network.</p> <p>These private calls are:</p> <ul> <li> <p>Calls to get metadata about your Salesforce records. This metadata describes your Salesforce objects and their fields.</p> </li> <li> <p>Calls to get or refresh access tokens that allow Amazon AppFlow to access your Salesforce records.</p> </li> <li> <p>Calls to transfer your Salesforce records as part of a flow run.</p> </li> </ul> </dd> <dt>false</dt> <dd> <p>The default value. Amazon AppFlow sends some calls to Salesforce privately and other calls over the public internet.</p> <p>The public calls are: </p> <ul> <li> <p>Calls to get metadata about your Salesforce records.</p> </li> <li> <p>Calls to get or refresh access tokens.</p> </li> </ul> <p>The private calls are:</p> <ul> <li> <p>Calls to transfer your Salesforce records as part of a flow run.</p> </li> </ul> </dd> </dl>',
    ),
  ),
}).describe(' The connector-specific profile properties required when using Salesforce. ')

export type SalesforceConnectorProfileProperties =
  typeof SalesforceConnectorProfilePropertiesSchema.infer

export const ServiceNowConnectorProfilePropertiesSchema = type({
  instanceUrl: type(InstanceUrlSchema).and(
    type('unknown').describe(' The location of the ServiceNow resource. '),
  ),
}).describe(' The connector-specific profile properties required when using ServiceNow. ')

export type ServiceNowConnectorProfileProperties =
  typeof ServiceNowConnectorProfilePropertiesSchema.infer

export const SingularConnectorProfilePropertiesSchema = type({}).describe(
  ' The connector-specific profile properties required when using Singular. ',
)

export type SingularConnectorProfileProperties =
  typeof SingularConnectorProfilePropertiesSchema.infer

export const SlackConnectorProfilePropertiesSchema = type({
  instanceUrl: type(InstanceUrlSchema).and(
    type('unknown').describe(' The location of the Slack resource. '),
  ),
}).describe(' The connector-specific profile properties required when using Slack. ')

export type SlackConnectorProfileProperties = typeof SlackConnectorProfilePropertiesSchema.infer

export const WarehouseSchema = type('string')
  .and(/[\s\w\/!@#+=.-]*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Warehouse = typeof WarehouseSchema.infer

export const StageSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Stage = typeof StageSchema.infer

export const PrivateLinkServiceNameSchema = type('string')
  .and(/^$|com.amazonaws.vpce.[\w\/!:@#.\-]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PrivateLinkServiceName = typeof PrivateLinkServiceNameSchema.infer

export const AccountNameSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type AccountName = typeof AccountNameSchema.infer

export const RegionSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Region = typeof RegionSchema.infer

export const SnowflakeConnectorProfilePropertiesSchema = type({
  warehouse: type(WarehouseSchema).and(
    type('unknown').describe(' The name of the Snowflake warehouse. '),
  ),
  stage: type(StageSchema).and(
    type('unknown').describe(
      ' The name of the Amazon S3 stage that was created while setting up an Amazon S3 stage in the Snowflake account. This is written in the following format: &lt; Database&gt;&lt; Schema&gt;&lt;Stage Name&gt;. ',
    ),
  ),
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe(' The name of the Amazon S3 bucket associated with Snowflake. '),
  ),
  'bucketPrefix?': type(BucketPrefixSchema).and(
    type('unknown').describe(
      ' The bucket path that refers to the Amazon S3 bucket associated with Snowflake. ',
    ),
  ),
  'privateLinkServiceName?': type(PrivateLinkServiceNameSchema).and(
    type('unknown').describe(
      ' The Snowflake Private Link service name to be used for private data transfers. ',
    ),
  ),
  'accountName?': type(AccountNameSchema).and(
    type('unknown').describe(' The name of the account. '),
  ),
  'region?': type(RegionSchema).and(
    type('unknown').describe(' The Amazon Web Services Region of the Snowflake account. '),
  ),
}).describe(' The connector-specific profile properties required when using Snowflake. ')

export type SnowflakeConnectorProfileProperties =
  typeof SnowflakeConnectorProfilePropertiesSchema.infer

export const TrendmicroConnectorProfilePropertiesSchema = type({}).describe(
  ' The connector-specific profile properties required when using Trend Micro. ',
)

export type TrendmicroConnectorProfileProperties =
  typeof TrendmicroConnectorProfilePropertiesSchema.infer

export const VeevaConnectorProfilePropertiesSchema = type({
  instanceUrl: type(InstanceUrlSchema).and(
    type('unknown').describe(' The location of the Veeva resource. '),
  ),
}).describe(' The connector-specific profile properties required when using Veeva. ')

export type VeevaConnectorProfileProperties = typeof VeevaConnectorProfilePropertiesSchema.infer

export const ZendeskConnectorProfilePropertiesSchema = type({
  instanceUrl: type(InstanceUrlSchema).and(
    type('unknown').describe(' The location of the Zendesk resource. '),
  ),
}).describe(' The connector-specific profile properties required when using Zendesk. ')

export type ZendeskConnectorProfileProperties = typeof ZendeskConnectorProfilePropertiesSchema.infer

export const ApplicationHostUrlSchema = type('string')
  .and(/^(https?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ApplicationHostUrl = typeof ApplicationHostUrlSchema.infer

export const ApplicationServicePathSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ApplicationServicePath = typeof ApplicationServicePathSchema.infer

export const PortNumberSchema = type('number.integer >= 1 & number.integer <= 65535')

export type PortNumber = typeof PortNumberSchema.infer

export const ClientNumberSchema = type('string')
  .and(/^\d{3}$/)
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))

export type ClientNumber = typeof ClientNumberSchema.infer

export const LogonLanguageSchema = type('string')
  .and(/^[a-zA-Z0-9_]*$/)
  .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))

export type LogonLanguage = typeof LogonLanguageSchema.infer

export const TokenUrlSchema = type('string')
  .and(/^(https?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TokenUrl = typeof TokenUrlSchema.infer

export const AuthCodeUrlSchema = type('string')
  .and(/^(https?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AuthCodeUrl = typeof AuthCodeUrlSchema.infer

export const OAuthScopeSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OAuthScope = typeof OAuthScopeSchema.infer

export const OAuthScopeListSchema = type(OAuthScopeSchema).array()

export type OAuthScopeList = typeof OAuthScopeListSchema.infer

export const OAuthPropertiesSchema = type({
  tokenUrl: type(TokenUrlSchema).and(
    type('unknown').describe(
      ' The token url required to fetch access/refresh tokens using authorization code and also to refresh expired access token using refresh token.',
    ),
  ),
  authCodeUrl: type(AuthCodeUrlSchema).and(
    type('unknown').describe(
      ' The authorization code url required to redirect to SAP Login Page to fetch authorization code for OAuth type authentication. ',
    ),
  ),
  oAuthScopes: type(OAuthScopeListSchema).and(
    type('unknown').describe(' The OAuth scopes required for OAuth type authentication. '),
  ),
}).describe(' The OAuth properties required for OAuth type authentication. ')

export type OAuthProperties = typeof OAuthPropertiesSchema.infer

export const SAPODataConnectorProfilePropertiesSchema = type({
  applicationHostUrl: type(ApplicationHostUrlSchema).and(
    type('unknown').describe(' The location of the SAPOData resource. '),
  ),
  applicationServicePath: type(ApplicationServicePathSchema).and(
    type('unknown').describe(' The application path to catalog service. '),
  ),
  portNumber: type(PortNumberSchema).and(
    type('unknown').describe(' The port number of the SAPOData instance. '),
  ),
  clientNumber: type(ClientNumberSchema).and(
    type('unknown').describe(' The client number for the client creating the connection. '),
  ),
  'logonLanguage?': type(LogonLanguageSchema).and(
    type('unknown').describe(' The logon language of SAPOData instance. '),
  ),
  'privateLinkServiceName?': type(PrivateLinkServiceNameSchema).and(
    type('unknown').describe(
      ' The SAPOData Private Link service name to be used for private data transfers. ',
    ),
  ),
  'oAuthProperties?': type(OAuthPropertiesSchema).and(
    type('unknown').describe(
      ' The SAPOData OAuth properties required for OAuth type authentication. ',
    ),
  ),
}).describe(' The connector-specific profile properties required when using SAPOData. ')

export type SAPODataConnectorProfileProperties =
  typeof SAPODataConnectorProfilePropertiesSchema.infer

export const ProfilePropertyValueSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ProfilePropertyValue = typeof ProfilePropertyValueSchema.infer

export const ProfilePropertiesMapSchema = type({ '[string]': ProfilePropertyValueSchema })

export type ProfilePropertiesMap = typeof ProfilePropertiesMapSchema.infer

export const OAuth2GrantTypeSchema = type("'CLIENT_CREDENTIALS' | 'AUTHORIZATION_CODE'")

export type OAuth2GrantType = typeof OAuth2GrantTypeSchema.infer

export const CustomPropertyValueSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type CustomPropertyValue = typeof CustomPropertyValueSchema.infer

export const TokenUrlCustomPropertiesSchema = type({ '[string]': CustomPropertyValueSchema })

export type TokenUrlCustomProperties = typeof TokenUrlCustomPropertiesSchema.infer

export const OAuth2PropertiesSchema = type({
  tokenUrl: type(TokenUrlSchema).and(
    type('unknown').describe('The token URL required for OAuth 2.0 authentication.'),
  ),
  oAuth2GrantType: type(OAuth2GrantTypeSchema).and(
    type('unknown').describe(
      'The OAuth 2.0 grant type used by connector for OAuth 2.0 authentication.',
    ),
  ),
  'tokenUrlCustomProperties?': type(TokenUrlCustomPropertiesSchema).and(
    type('unknown').describe(
      'Associates your token URL with a map of properties that you define. Use this parameter to provide any additional details that the connector requires to authenticate your request.',
    ),
  ),
}).describe('The OAuth 2.0 properties required for OAuth 2.0 authentication.')

export type OAuth2Properties = typeof OAuth2PropertiesSchema.infer

export const CustomConnectorProfilePropertiesSchema = type({
  'profileProperties?': type(ProfilePropertiesMapSchema).and(
    type('unknown').describe(
      'A map of properties that are required to create a profile for the custom connector.',
    ),
  ),
  'oAuth2Properties?': OAuth2PropertiesSchema,
}).describe('The profile properties required by the custom connector.')

export type CustomConnectorProfileProperties = typeof CustomConnectorProfilePropertiesSchema.infer

export const BusinessUnitIdSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))

export type BusinessUnitId = typeof BusinessUnitIdSchema.infer

export const PardotConnectorProfilePropertiesSchema = type({
  'instanceUrl?': type(InstanceUrlSchema).and(
    type('unknown').describe('The location of the Salesforce Pardot resource.'),
  ),
  'isSandboxEnvironment?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the connector profile applies to a sandbox or production environment.',
    ),
  ),
  'businessUnitId?': type(BusinessUnitIdSchema).and(
    type('unknown').describe('The business unit id of Salesforce Pardot instance.'),
  ),
}).describe('The connector-specific profile properties required when using Salesforce Pardot.')

export type PardotConnectorProfileProperties = typeof PardotConnectorProfilePropertiesSchema.infer

export const ConnectorProfilePropertiesSchema = type({
  'Amplitude?': type(AmplitudeConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Amplitude. '),
  ),
  'Datadog?': type(DatadogConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Datadog. '),
  ),
  'Dynatrace?': type(DynatraceConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Dynatrace. '),
  ),
  'GoogleAnalytics?': type(GoogleAnalyticsConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required Google Analytics. '),
  ),
  'Honeycode?': type(HoneycodeConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Amazon Honeycode. '),
  ),
  'InforNexus?': type(InforNexusConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Infor Nexus. '),
  ),
  'Marketo?': type(MarketoConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Marketo. '),
  ),
  'Redshift?': type(RedshiftConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Amazon Redshift. '),
  ),
  'Salesforce?': type(SalesforceConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Salesforce. '),
  ),
  'ServiceNow?': type(ServiceNowConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by serviceNow. '),
  ),
  'Singular?': type(SingularConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Singular. '),
  ),
  'Slack?': type(SlackConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Slack. '),
  ),
  'Snowflake?': type(SnowflakeConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Snowflake. '),
  ),
  'Trendmicro?': type(TrendmicroConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Trend Micro. '),
  ),
  'Veeva?': type(VeevaConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Veeva. '),
  ),
  'Zendesk?': type(ZendeskConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties required by Zendesk. '),
  ),
  'SAPOData?': SAPODataConnectorProfilePropertiesSchema,
  'CustomConnector?': type(CustomConnectorProfilePropertiesSchema).and(
    type('unknown').describe('The properties required by the custom connector.'),
  ),
  'Pardot?': type(PardotConnectorProfilePropertiesSchema).and(
    type('unknown').describe('The connector-specific properties required by Salesforce Pardot.'),
  ),
}).describe(' The connector-specific profile properties required by each connector. ')

export type ConnectorProfileProperties = typeof ConnectorProfilePropertiesSchema.infer

export const ApiKeySchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ApiKey = typeof ApiKeySchema.infer

export const SecretKeySchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SecretKey = typeof SecretKeySchema.infer

export const AmplitudeConnectorProfileCredentialsSchema = type({
  apiKey: type(ApiKeySchema).and(
    type('unknown').describe(
      ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
    ),
  ),
  secretKey: type(SecretKeySchema).and(
    type('unknown').describe(' The Secret Access Key portion of the credentials. '),
  ),
}).describe(' The connector-specific credentials required when using Amplitude. ')

export type AmplitudeConnectorProfileCredentials =
  typeof AmplitudeConnectorProfileCredentialsSchema.infer

export const ApplicationKeySchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ApplicationKey = typeof ApplicationKeySchema.infer

export const DatadogConnectorProfileCredentialsSchema = type({
  apiKey: type(ApiKeySchema).and(
    type('unknown').describe(
      ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
    ),
  ),
  applicationKey: type(ApplicationKeySchema).and(
    type('unknown').describe(
      ' Application keys, in conjunction with your API key, give you full access to Datadog’s programmatic API. Application keys are associated with the user account that created them. The application key is used to log all requests made to the API. ',
    ),
  ),
}).describe(' The connector-specific credentials required by Datadog. ')

export type DatadogConnectorProfileCredentials =
  typeof DatadogConnectorProfileCredentialsSchema.infer

export const ApiTokenSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ApiToken = typeof ApiTokenSchema.infer

export const DynatraceConnectorProfileCredentialsSchema = type({
  apiToken: type(ApiTokenSchema).and(
    type('unknown').describe(
      ' The API tokens used by Dynatrace API to authenticate various API calls. ',
    ),
  ),
}).describe(' The connector-specific profile credentials required by Dynatrace. ')

export type DynatraceConnectorProfileCredentials =
  typeof DynatraceConnectorProfileCredentialsSchema.infer

export const ClientIdSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ClientId = typeof ClientIdSchema.infer

export const ClientSecretSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ClientSecret = typeof ClientSecretSchema.infer

export const AccessTokenSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type AccessToken = typeof AccessTokenSchema.infer

export const RefreshTokenSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RefreshToken = typeof RefreshTokenSchema.infer

export const AuthCodeSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AuthCode = typeof AuthCodeSchema.infer

export const RedirectUriSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type RedirectUri = typeof RedirectUriSchema.infer

export const ConnectorOAuthRequestSchema = type({
  'authCode?': type(AuthCodeSchema).and(
    type('unknown').describe(
      ' The code provided by the connector when it has been authenticated via the connected app. ',
    ),
  ),
  'redirectUri?': type(RedirectUriSchema).and(
    type('unknown').describe(
      ' The URL to which the authentication server redirects the browser after authorization has been granted. ',
    ),
  ),
}).describe(
  ' Used by select connectors for which the OAuth workflow is supported, such as Salesforce, Google Analytics, Marketo, Zendesk, and Slack. ',
)

export type ConnectorOAuthRequest = typeof ConnectorOAuthRequestSchema.infer

export const GoogleAnalyticsConnectorProfileCredentialsSchema = type({
  clientId: type(ClientIdSchema).and(
    type('unknown').describe(' The identifier for the desired client. '),
  ),
  clientSecret: type(ClientSecretSchema).and(
    type('unknown').describe(
      ' The client secret used by the OAuth client to authenticate to the authorization server. ',
    ),
  ),
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe(
      ' The credentials used to access protected Google Analytics resources. ',
    ),
  ),
  'refreshToken?': type(RefreshTokenSchema).and(
    type('unknown').describe(
      ' The credentials used to acquire new access tokens. This is required only for OAuth2 access tokens, and is not required for OAuth1 access tokens. ',
    ),
  ),
  'oAuthRequest?': type(ConnectorOAuthRequestSchema).and(
    type('unknown').describe(
      ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
    ),
  ),
}).describe(' The connector-specific profile credentials required by Google Analytics. ')

export type GoogleAnalyticsConnectorProfileCredentials =
  typeof GoogleAnalyticsConnectorProfileCredentialsSchema.infer

export const HoneycodeConnectorProfileCredentialsSchema = type({
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe(
      ' The credentials used to access protected Amazon Honeycode resources. ',
    ),
  ),
  'refreshToken?': type(RefreshTokenSchema).and(
    type('unknown').describe(' The credentials used to acquire new access tokens. '),
  ),
  'oAuthRequest?': ConnectorOAuthRequestSchema,
}).describe(' The connector-specific credentials required when using Amazon Honeycode. ')

export type HoneycodeConnectorProfileCredentials =
  typeof HoneycodeConnectorProfileCredentialsSchema.infer

export const AccessKeyIdSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AccessKeyId = typeof AccessKeyIdSchema.infer

export const UsernameSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Username = typeof UsernameSchema.infer

export const KeySchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Key = typeof KeySchema.infer

export const InforNexusConnectorProfileCredentialsSchema = type({
  accessKeyId: type(AccessKeyIdSchema).and(
    type('unknown').describe(' The Access Key portion of the credentials. '),
  ),
  userId: type(UsernameSchema).and(type('unknown').describe(' The identifier for the user. ')),
  secretAccessKey: type(KeySchema).and(
    type('unknown').describe(' The secret key used to sign requests. '),
  ),
  datakey: type(KeySchema).and(
    type('unknown').describe(' The encryption keys used to encrypt data. '),
  ),
}).describe(' The connector-specific profile credentials required by Infor Nexus. ')

export type InforNexusConnectorProfileCredentials =
  typeof InforNexusConnectorProfileCredentialsSchema.infer

export const MarketoConnectorProfileCredentialsSchema = type({
  clientId: type(ClientIdSchema).and(
    type('unknown').describe(' The identifier for the desired client. '),
  ),
  clientSecret: type(ClientSecretSchema).and(
    type('unknown').describe(
      ' The client secret used by the OAuth client to authenticate to the authorization server. ',
    ),
  ),
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe(' The credentials used to access protected Marketo resources. '),
  ),
  'oAuthRequest?': type(ConnectorOAuthRequestSchema).and(
    type('unknown').describe(
      ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
    ),
  ),
}).describe(' The connector-specific profile credentials required by Marketo. ')

export type MarketoConnectorProfileCredentials =
  typeof MarketoConnectorProfileCredentialsSchema.infer

export const StringSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type String = typeof StringSchema.infer

export const PasswordSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Password = typeof PasswordSchema.infer

export const RedshiftConnectorProfileCredentialsSchema = type({
  'username?': type(StringSchema).and(type('unknown').describe(' The name of the user. ')),
  'password?': type(PasswordSchema).and(
    type('unknown').describe(' The password that corresponds to the user name. '),
  ),
}).describe(' The connector-specific profile credentials required when using Amazon Redshift. ')

export type RedshiftConnectorProfileCredentials =
  typeof RedshiftConnectorProfileCredentialsSchema.infer

export const ClientCredentialsArnSchema = type('string')
  .and(/arn:aws:secretsmanager:.*:[0-9]+:.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ClientCredentialsArn = typeof ClientCredentialsArnSchema.infer

export const SalesforceConnectorProfileCredentialsSchema = type({
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe(' The credentials used to access protected Salesforce resources. '),
  ),
  'refreshToken?': type(RefreshTokenSchema).and(
    type('unknown').describe(' The credentials used to acquire new access tokens. '),
  ),
  'oAuthRequest?': type(ConnectorOAuthRequestSchema).and(
    type('unknown').describe(
      ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
    ),
  ),
  'clientCredentialsArn?': type(ClientCredentialsArnSchema).and(
    type('unknown').describe(
      ' The secret manager ARN, which contains the client ID and client secret of the connected app. ',
    ),
  ),
}).describe(' The connector-specific profile credentials required when using Salesforce. ')

export type SalesforceConnectorProfileCredentials =
  typeof SalesforceConnectorProfileCredentialsSchema.infer

export const ServiceNowConnectorProfileCredentialsSchema = type({
  username: type(UsernameSchema).and(type('unknown').describe(' The name of the user. ')),
  password: type(PasswordSchema).and(
    type('unknown').describe(' The password that corresponds to the user name. '),
  ),
}).describe(' The connector-specific profile credentials required when using ServiceNow. ')

export type ServiceNowConnectorProfileCredentials =
  typeof ServiceNowConnectorProfileCredentialsSchema.infer

export const SingularConnectorProfileCredentialsSchema = type({
  apiKey: type(ApiKeySchema).and(
    type('unknown').describe(
      ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
    ),
  ),
}).describe(' The connector-specific profile credentials required when using Singular. ')

export type SingularConnectorProfileCredentials =
  typeof SingularConnectorProfileCredentialsSchema.infer

export const SlackConnectorProfileCredentialsSchema = type({
  clientId: type(ClientIdSchema).and(type('unknown').describe(' The identifier for the client. ')),
  clientSecret: type(ClientSecretSchema).and(
    type('unknown').describe(
      ' The client secret used by the OAuth client to authenticate to the authorization server. ',
    ),
  ),
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe(' The credentials used to access protected Slack resources. '),
  ),
  'oAuthRequest?': type(ConnectorOAuthRequestSchema).and(
    type('unknown').describe(
      ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
    ),
  ),
}).describe(' The connector-specific profile credentials required when using Slack. ')

export type SlackConnectorProfileCredentials = typeof SlackConnectorProfileCredentialsSchema.infer

export const SnowflakeConnectorProfileCredentialsSchema = type({
  username: type(UsernameSchema).and(type('unknown').describe(' The name of the user. ')),
  password: type(PasswordSchema).and(
    type('unknown').describe(' The password that corresponds to the user name. '),
  ),
}).describe(' The connector-specific profile credentials required when using Snowflake. ')

export type SnowflakeConnectorProfileCredentials =
  typeof SnowflakeConnectorProfileCredentialsSchema.infer

export const ApiSecretKeySchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ApiSecretKey = typeof ApiSecretKeySchema.infer

export const TrendmicroConnectorProfileCredentialsSchema = type({
  apiSecretKey: type(ApiSecretKeySchema).and(
    type('unknown').describe(' The Secret Access Key portion of the credentials. '),
  ),
}).describe(' The connector-specific profile credentials required when using Trend Micro. ')

export type TrendmicroConnectorProfileCredentials =
  typeof TrendmicroConnectorProfileCredentialsSchema.infer

export const VeevaConnectorProfileCredentialsSchema = type({
  username: type(UsernameSchema).and(type('unknown').describe(' The name of the user. ')),
  password: type(PasswordSchema).and(
    type('unknown').describe(' The password that corresponds to the user name. '),
  ),
}).describe(' The connector-specific profile credentials required when using Veeva. ')

export type VeevaConnectorProfileCredentials = typeof VeevaConnectorProfileCredentialsSchema.infer

export const ZendeskConnectorProfileCredentialsSchema = type({
  clientId: type(ClientIdSchema).and(
    type('unknown').describe(' The identifier for the desired client. '),
  ),
  clientSecret: type(ClientSecretSchema).and(
    type('unknown').describe(
      ' The client secret used by the OAuth client to authenticate to the authorization server. ',
    ),
  ),
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe(' The credentials used to access protected Zendesk resources. '),
  ),
  'oAuthRequest?': type(ConnectorOAuthRequestSchema).and(
    type('unknown').describe(
      ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
    ),
  ),
}).describe(' The connector-specific profile credentials required when using Zendesk. ')

export type ZendeskConnectorProfileCredentials =
  typeof ZendeskConnectorProfileCredentialsSchema.infer

export const BasicAuthCredentialsSchema = type({
  username: type(UsernameSchema).and(
    type('unknown').describe(' The username to use to connect to a resource. '),
  ),
  password: type(PasswordSchema).and(
    type('unknown').describe(' The password to use to connect to a resource.'),
  ),
}).describe(' The basic auth credentials required for basic authentication. ')

export type BasicAuthCredentials = typeof BasicAuthCredentialsSchema.infer

export const OAuthCredentialsSchema = type({
  clientId: type(ClientIdSchema).and(
    type('unknown').describe(' The identifier for the desired client. '),
  ),
  clientSecret: type(ClientSecretSchema).and(
    type('unknown').describe(
      ' The client secret used by the OAuth client to authenticate to the authorization server. ',
    ),
  ),
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe(' The access token used to access protected SAPOData resources. '),
  ),
  'refreshToken?': type(RefreshTokenSchema).and(
    type('unknown').describe(' The refresh token used to refresh expired access token. '),
  ),
  'oAuthRequest?': type(ConnectorOAuthRequestSchema).and(
    type('unknown').describe(
      ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
    ),
  ),
}).describe(' The OAuth credentials required for OAuth type authentication. ')

export type OAuthCredentials = typeof OAuthCredentialsSchema.infer

export const SAPODataConnectorProfileCredentialsSchema = type({
  'basicAuthCredentials?': type(BasicAuthCredentialsSchema).and(
    type('unknown').describe(' The SAPOData basic authentication credentials. '),
  ),
  'oAuthCredentials?': type(OAuthCredentialsSchema).and(
    type('unknown').describe(' The SAPOData OAuth type authentication credentials. '),
  ),
}).describe(' The connector-specific profile credentials required when using SAPOData. ')

export type SAPODataConnectorProfileCredentials =
  typeof SAPODataConnectorProfileCredentialsSchema.infer

export const AuthenticationTypeSchema = type("'OAUTH2' | 'APIKEY' | 'BASIC' | 'CUSTOM'")

export type AuthenticationType = typeof AuthenticationTypeSchema.infer

export const OAuth2CredentialsSchema = type({
  'clientId?': type(ClientIdSchema).and(
    type('unknown').describe('The identifier for the desired client.'),
  ),
  'clientSecret?': type(ClientSecretSchema).and(
    type('unknown').describe(
      'The client secret used by the OAuth client to authenticate to the authorization server.',
    ),
  ),
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe('The access token used to access the connector on your behalf.'),
  ),
  'refreshToken?': type(RefreshTokenSchema).and(
    type('unknown').describe('The refresh token used to refresh an expired access token.'),
  ),
  'oAuthRequest?': ConnectorOAuthRequestSchema,
}).describe('The OAuth 2.0 credentials required for OAuth 2.0 authentication.')

export type OAuth2Credentials = typeof OAuth2CredentialsSchema.infer

export const ApiKeyCredentialsSchema = type({
  apiKey: type(ApiKeySchema).and(
    type('unknown').describe('The API key required for API key authentication.'),
  ),
  'apiSecretKey?': type(ApiSecretKeySchema).and(
    type('unknown').describe('The API secret key required for API key authentication.'),
  ),
}).describe('The API key credentials required for API key authentication.')

export type ApiKeyCredentials = typeof ApiKeyCredentialsSchema.infer

export const CustomAuthenticationTypeSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type CustomAuthenticationType = typeof CustomAuthenticationTypeSchema.infer

export const CredentialsMapValueSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type CredentialsMapValue = typeof CredentialsMapValueSchema.infer

export const CredentialsMapSchema = type({ '[string]': CredentialsMapValueSchema })

export type CredentialsMap = typeof CredentialsMapSchema.infer

export const CustomAuthCredentialsSchema = type({
  customAuthenticationType: type(CustomAuthenticationTypeSchema).and(
    type('unknown').describe('The custom authentication type that the connector uses.'),
  ),
  'credentialsMap?': type(CredentialsMapSchema).and(
    type('unknown').describe('A map that holds custom authentication credentials.'),
  ),
}).describe('The custom credentials required for custom authentication.')

export type CustomAuthCredentials = typeof CustomAuthCredentialsSchema.infer

export const CustomConnectorProfileCredentialsSchema = type({
  authenticationType: type(AuthenticationTypeSchema).and(
    type('unknown').describe(
      'The authentication type that the custom connector uses for authenticating while creating a connector profile.',
    ),
  ),
  'basic?': type(BasicAuthCredentialsSchema).and(
    type('unknown').describe(
      'The basic credentials that are required for the authentication of the user.',
    ),
  ),
  'oauth2?': type(OAuth2CredentialsSchema).and(
    type('unknown').describe(
      'The OAuth 2.0 credentials required for the authentication of the user.',
    ),
  ),
  'apiKey?': type(ApiKeyCredentialsSchema).and(
    type('unknown').describe('The API keys required for the authentication of the user.'),
  ),
  'custom?': type(CustomAuthCredentialsSchema).and(
    type('unknown').describe(
      'If the connector uses the custom authentication mechanism, this holds the required credentials.',
    ),
  ),
}).describe(
  'The connector-specific profile credentials that are required when using the custom connector.',
)

export type CustomConnectorProfileCredentials = typeof CustomConnectorProfileCredentialsSchema.infer

export const PardotConnectorProfileCredentialsSchema = type({
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe(
      'The credentials used to access protected Salesforce Pardot resources.',
    ),
  ),
  'refreshToken?': type(RefreshTokenSchema).and(
    type('unknown').describe('The credentials used to acquire new access tokens.'),
  ),
  'oAuthRequest?': ConnectorOAuthRequestSchema,
  'clientCredentialsArn?': type(ClientCredentialsArnSchema).and(
    type('unknown').describe(
      'The secret manager ARN, which contains the client ID and client secret of the connected app.',
    ),
  ),
}).describe('The connector-specific profile credentials required when using Salesforce Pardot.')

export type PardotConnectorProfileCredentials = typeof PardotConnectorProfileCredentialsSchema.infer

export const ConnectorProfileCredentialsSchema = type({
  'Amplitude?': type(AmplitudeConnectorProfileCredentialsSchema).and(
    type('unknown').describe(' The connector-specific credentials required when using Amplitude. '),
  ),
  'Datadog?': type(DatadogConnectorProfileCredentialsSchema).and(
    type('unknown').describe(' The connector-specific credentials required when using Datadog. '),
  ),
  'Dynatrace?': type(DynatraceConnectorProfileCredentialsSchema).and(
    type('unknown').describe(' The connector-specific credentials required when using Dynatrace. '),
  ),
  'GoogleAnalytics?': type(GoogleAnalyticsConnectorProfileCredentialsSchema).and(
    type('unknown').describe(
      ' The connector-specific credentials required when using Google Analytics. ',
    ),
  ),
  'Honeycode?': type(HoneycodeConnectorProfileCredentialsSchema).and(
    type('unknown').describe(
      ' The connector-specific credentials required when using Amazon Honeycode. ',
    ),
  ),
  'InforNexus?': type(InforNexusConnectorProfileCredentialsSchema).and(
    type('unknown').describe(
      ' The connector-specific credentials required when using Infor Nexus. ',
    ),
  ),
  'Marketo?': type(MarketoConnectorProfileCredentialsSchema).and(
    type('unknown').describe(' The connector-specific credentials required when using Marketo. '),
  ),
  'Redshift?': type(RedshiftConnectorProfileCredentialsSchema).and(
    type('unknown').describe(
      ' The connector-specific credentials required when using Amazon Redshift. ',
    ),
  ),
  'Salesforce?': type(SalesforceConnectorProfileCredentialsSchema).and(
    type('unknown').describe(
      ' The connector-specific credentials required when using Salesforce. ',
    ),
  ),
  'ServiceNow?': type(ServiceNowConnectorProfileCredentialsSchema).and(
    type('unknown').describe(
      ' The connector-specific credentials required when using ServiceNow. ',
    ),
  ),
  'Singular?': type(SingularConnectorProfileCredentialsSchema).and(
    type('unknown').describe(' The connector-specific credentials required when using Singular. '),
  ),
  'Slack?': type(SlackConnectorProfileCredentialsSchema).and(
    type('unknown').describe(' The connector-specific credentials required when using Slack. '),
  ),
  'Snowflake?': type(SnowflakeConnectorProfileCredentialsSchema).and(
    type('unknown').describe(' The connector-specific credentials required when using Snowflake. '),
  ),
  'Trendmicro?': type(TrendmicroConnectorProfileCredentialsSchema).and(
    type('unknown').describe(
      ' The connector-specific credentials required when using Trend Micro. ',
    ),
  ),
  'Veeva?': type(VeevaConnectorProfileCredentialsSchema).and(
    type('unknown').describe(' The connector-specific credentials required when using Veeva. '),
  ),
  'Zendesk?': type(ZendeskConnectorProfileCredentialsSchema).and(
    type('unknown').describe(' The connector-specific credentials required when using Zendesk. '),
  ),
  'SAPOData?': SAPODataConnectorProfileCredentialsSchema,
  'CustomConnector?': CustomConnectorProfileCredentialsSchema,
  'Pardot?': type(PardotConnectorProfileCredentialsSchema).and(
    type('unknown').describe(
      'The connector-specific credentials required when using Salesforce Pardot.',
    ),
  ),
}).describe(' The connector-specific credentials required by a connector. ')

export type ConnectorProfileCredentials = typeof ConnectorProfileCredentialsSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ConnectorAuthenticationExceptionSchema = type('unknown')

export type ConnectorAuthenticationException = typeof ConnectorAuthenticationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const FlowArnSchema = type('string')
  .and(/arn:aws:appflow:.*:[0-9]+:.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type FlowArn = typeof FlowArnSchema.infer

export const FlowStatusSchema = type(
  "'Active' | 'Deprecated' | 'Deleted' | 'Draft' | 'Errored' | 'Suspended'",
)

export type FlowStatus = typeof FlowStatusSchema.infer

export const CreateFlowResponseSchema = type({
  'flowArn?': type(FlowArnSchema).and(
    type('unknown').describe(" The flow's Amazon Resource Name (ARN). "),
  ),
  'flowStatus?': type(FlowStatusSchema).and(
    type('unknown').describe(' Indicates the current status of the flow. '),
  ),
})

export type CreateFlowResponse = typeof CreateFlowResponseSchema.infer

export const TriggerTypeSchema = type("'Scheduled' | 'Event' | 'OnDemand'")

export type TriggerType = typeof TriggerTypeSchema.infer

export const ScheduleExpressionSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ScheduleExpression = typeof ScheduleExpressionSchema.infer

export const DataPullModeSchema = type("'Incremental' | 'Complete'")

export type DataPullMode = typeof DataPullModeSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Date = typeof DateSchema.infer

export const TimezoneSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Timezone = typeof TimezoneSchema.infer

export const ScheduleOffsetSchema = type('number.integer >= 0 & number.integer <= 36000')

export type ScheduleOffset = typeof ScheduleOffsetSchema.infer

export const FlowErrorDeactivationThresholdSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type FlowErrorDeactivationThreshold = typeof FlowErrorDeactivationThresholdSchema.infer

export const ScheduledTriggerPropertiesSchema = type({
  scheduleExpression: type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      ' The scheduling expression that determines the rate at which the schedule will run, for example <code>rate(5minutes)</code>. ',
    ),
  ),
  'dataPullMode?': type(DataPullModeSchema).and(
    type('unknown').describe(
      ' Specifies whether a scheduled flow has an incremental data transfer or a complete data transfer for each flow run. ',
    ),
  ),
  'scheduleStartTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time at which the scheduled flow starts. The time is formatted as a timestamp that follows the ISO 8601 standard, such as <code>2022-04-26T13:00:00-07:00</code>.',
    ),
  ),
  'scheduleEndTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time at which the scheduled flow ends. The time is formatted as a timestamp that follows the ISO 8601 standard, such as <code>2022-04-27T13:00:00-07:00</code>.',
    ),
  ),
  'timezone?': type(TimezoneSchema).and(
    type('unknown').describe(
      "<p>Specifies the time zone used when referring to the dates and times of a scheduled flow, such as <code>America/New_York</code>. This time zone is only a descriptive label. It doesn't affect how Amazon AppFlow interprets the timestamps that you specify to schedule the flow.</p> <p>If you want to schedule a flow by using times in a particular time zone, indicate the time zone as a UTC offset in your timestamps. For example, the UTC offsets for the <code>America/New_York</code> timezone are <code>-04:00</code> EDT and <code>-05:00 EST</code>.</p>",
    ),
  ),
  'scheduleOffset?': type(ScheduleOffsetSchema).and(
    type('unknown').describe(
      ' Specifies the optional offset that is added to the time interval for a schedule-triggered flow. ',
    ),
  ),
  'firstExecutionFrom?': type(DateSchema).and(
    type('unknown').describe(
      ' Specifies the date range for the records to import from the connector in the first flow run. ',
    ),
  ),
  'flowErrorDeactivationThreshold?': type(FlowErrorDeactivationThresholdSchema).and(
    type('unknown').describe(
      'Defines how many times a scheduled flow fails consecutively before Amazon AppFlow deactivates it.',
    ),
  ),
}).describe(
  ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
)

export type ScheduledTriggerProperties = typeof ScheduledTriggerPropertiesSchema.infer

export const TriggerPropertiesSchema = type({
  'Scheduled?': type(ScheduledTriggerPropertiesSchema).and(
    type('unknown').describe(
      ' Specifies the configuration details of a schedule-triggered flow as defined by the user. ',
    ),
  ),
}).describe(
  ' Specifies the configuration details that control the trigger for a flow. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
)

export type TriggerProperties = typeof TriggerPropertiesSchema.infer

export const ConnectorTypeSchema = type.enumerated(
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
)

export type ConnectorType = typeof ConnectorTypeSchema.infer

export const ApiVersionSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ApiVersion = typeof ApiVersionSchema.infer

export const ConnectorProfileNameSchema = type('string')
  .and(/[\w\/!@#+=.-]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectorProfileName = typeof ConnectorProfileNameSchema.infer

export const ObjectSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Object = typeof ObjectSchema.infer

export const AmplitudeSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Amplitude flow source. '),
  ),
}).describe(' The properties that are applied when Amplitude is being used as a source. ')

export type AmplitudeSourceProperties = typeof AmplitudeSourcePropertiesSchema.infer

export const DatadogSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Datadog flow source. '),
  ),
}).describe(' The properties that are applied when Datadog is being used as a source. ')

export type DatadogSourceProperties = typeof DatadogSourcePropertiesSchema.infer

export const DynatraceSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Dynatrace flow source. '),
  ),
}).describe(' The properties that are applied when Dynatrace is being used as a source. ')

export type DynatraceSourceProperties = typeof DynatraceSourcePropertiesSchema.infer

export const GoogleAnalyticsSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Google Analytics flow source. '),
  ),
}).describe(' The properties that are applied when Google Analytics is being used as a source. ')

export type GoogleAnalyticsSourceProperties = typeof GoogleAnalyticsSourcePropertiesSchema.infer

export const InforNexusSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Infor Nexus flow source. '),
  ),
}).describe(' The properties that are applied when Infor Nexus is being used as a source. ')

export type InforNexusSourceProperties = typeof InforNexusSourcePropertiesSchema.infer

export const MarketoSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Marketo flow source. '),
  ),
}).describe(' The properties that are applied when Marketo is being used as a source. ')

export type MarketoSourceProperties = typeof MarketoSourcePropertiesSchema.infer

export const S3InputFileTypeSchema = type("'CSV' | 'JSON'")

export type S3InputFileType = typeof S3InputFileTypeSchema.infer

export const S3InputFormatConfigSchema = type({
  's3InputFileType?': type(S3InputFileTypeSchema).and(
    type('unknown').describe(
      ' The file type that Amazon AppFlow gets from your Amazon S3 bucket. ',
    ),
  ),
}).describe(
  ' When you use Amazon S3 as the source, the configuration format that you provide the flow input data. ',
)

export type S3InputFormatConfig = typeof S3InputFormatConfigSchema.infer

export const S3SourcePropertiesSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe(' The Amazon S3 bucket name where the source files are stored. '),
  ),
  'bucketPrefix?': type(BucketPrefixSchema).and(
    type('unknown').describe(
      ' The object key for the Amazon S3 bucket in which the source files are stored. ',
    ),
  ),
  's3InputFormatConfig?': S3InputFormatConfigSchema,
}).describe(' The properties that are applied when Amazon S3 is being used as the flow source. ')

export type S3SourceProperties = typeof S3SourcePropertiesSchema.infer

export const SalesforceDataTransferApiSchema = type("'AUTOMATIC' | 'BULKV2' | 'REST_SYNC'")

export type SalesforceDataTransferApi = typeof SalesforceDataTransferApiSchema.infer

export const SalesforceSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Salesforce flow source. '),
  ),
  'enableDynamicFieldUpdate?': type(BooleanSchema).and(
    type('unknown').describe(
      ' The flag that enables dynamic fetching of new (recently added) fields in the Salesforce objects while running a flow. ',
    ),
  ),
  'includeDeletedRecords?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether Amazon AppFlow includes deleted files in the flow run. ',
    ),
  ),
  'dataTransferApi?': type(SalesforceDataTransferApiSchema).and(
    type('unknown').describe(
      "<p>Specifies which Salesforce API is used by Amazon AppFlow when your flow transfers data from Salesforce.</p> <dl> <dt>AUTOMATIC</dt> <dd> <p>The default. Amazon AppFlow selects which API to use based on the number of records that your flow transfers from Salesforce. If your flow transfers fewer than 1,000,000 records, Amazon AppFlow uses Salesforce REST API. If your flow transfers 1,000,000 records or more, Amazon AppFlow uses Salesforce Bulk API 2.0.</p> <p>Each of these Salesforce APIs structures data differently. If Amazon AppFlow selects the API automatically, be aware that, for recurring flows, the data output might vary from one flow run to the next. For example, if a flow runs daily, it might use REST API on one day to transfer 900,000 records, and it might use Bulk API 2.0 on the next day to transfer 1,100,000 records. For each of these flow runs, the respective Salesforce API formats the data differently. Some of the differences include how dates are formatted and null values are represented. Also, Bulk API 2.0 doesn't transfer Salesforce compound fields.</p> <p>By choosing this option, you optimize flow performance for both small and large data transfers, but the tradeoff is inconsistent formatting in the output.</p> </dd> <dt>BULKV2</dt> <dd> <p>Amazon AppFlow uses only Salesforce Bulk API 2.0. This API runs asynchronous data transfers, and it's optimal for large sets of data. By choosing this option, you ensure that your flow writes consistent output, but you optimize performance only for large data transfers.</p> <p>Note that Bulk API 2.0 does not transfer Salesforce compound fields.</p> </dd> <dt>REST_SYNC</dt> <dd> <p>Amazon AppFlow uses only Salesforce REST API. By choosing this option, you ensure that your flow writes consistent output, but you decrease performance for large data transfers that are better suited for Bulk API 2.0. In some cases, if your flow attempts to transfer a vary large set of data, it might fail wituh a timed out error.</p> </dd> </dl>",
    ),
  ),
}).describe(' The properties that are applied when Salesforce is being used as a source. ')

export type SalesforceSourceProperties = typeof SalesforceSourcePropertiesSchema.infer

export const ServiceNowSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the ServiceNow flow source. '),
  ),
}).describe(' The properties that are applied when ServiceNow is being used as a source. ')

export type ServiceNowSourceProperties = typeof ServiceNowSourcePropertiesSchema.infer

export const SingularSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Singular flow source. '),
  ),
}).describe(' The properties that are applied when Singular is being used as a source. ')

export type SingularSourceProperties = typeof SingularSourcePropertiesSchema.infer

export const SlackSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Slack flow source. '),
  ),
}).describe(' The properties that are applied when Slack is being used as a source. ')

export type SlackSourceProperties = typeof SlackSourcePropertiesSchema.infer

export const TrendmicroSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Trend Micro flow source. '),
  ),
}).describe(' The properties that are applied when using Trend Micro as a flow source. ')

export type TrendmicroSourceProperties = typeof TrendmicroSourcePropertiesSchema.infer

export const DocumentTypeSchema = type('string')
  .and(/[\s\w_-]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type DocumentType = typeof DocumentTypeSchema.infer

export const VeevaSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Veeva flow source. '),
  ),
  'documentType?': type(DocumentTypeSchema).and(
    type('unknown').describe('The document type specified in the Veeva document extract flow.'),
  ),
  'includeSourceFiles?': type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean value to include source files in Veeva document extract flow.',
    ),
  ),
  'includeRenditions?': type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean value to include file renditions in Veeva document extract flow.',
    ),
  ),
  'includeAllVersions?': type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean value to include All Versions of files in Veeva document extract flow.',
    ),
  ),
}).describe(' The properties that are applied when using Veeva as a flow source. ')

export type VeevaSourceProperties = typeof VeevaSourcePropertiesSchema.infer

export const ZendeskSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Zendesk flow source. '),
  ),
}).describe(' The properties that are applied when using Zendesk as a flow source. ')

export type ZendeskSourceProperties = typeof ZendeskSourcePropertiesSchema.infer

export const SAPODataSourcePropertiesSchema = type({
  'objectPath?': type(ObjectSchema).and(
    type('unknown').describe(' The object path specified in the SAPOData flow source. '),
  ),
}).describe(' The properties that are applied when using SAPOData as a flow source. ')

export type SAPODataSourceProperties = typeof SAPODataSourcePropertiesSchema.infer

export const EntityNameSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type EntityName = typeof EntityNameSchema.infer

export const CustomPropertiesSchema = type({ '[string]': CustomPropertyValueSchema })

export type CustomProperties = typeof CustomPropertiesSchema.infer

export const CustomConnectorSourcePropertiesSchema = type({
  entityName: type(EntityNameSchema).and(
    type('unknown').describe(
      'The entity specified in the custom connector as a source in the flow.',
    ),
  ),
  'customProperties?': type(CustomPropertiesSchema).and(
    type('unknown').describe(
      'Custom properties that are required to use the custom connector as a source.',
    ),
  ),
}).describe('The properties that are applied when the custom connector is being used as a source.')

export type CustomConnectorSourceProperties = typeof CustomConnectorSourcePropertiesSchema.infer

export const PardotSourcePropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe('The object specified in the Salesforce Pardot flow source.'),
  ),
}).describe('The properties that are applied when Salesforce Pardot is being used as a source.')

export type PardotSourceProperties = typeof PardotSourcePropertiesSchema.infer

export const SourceConnectorPropertiesSchema = type({
  'Amplitude?': type(AmplitudeSourcePropertiesSchema).and(
    type('unknown').describe(
      ' Specifies the information that is required for querying Amplitude. ',
    ),
  ),
  'Datadog?': type(DatadogSourcePropertiesSchema).and(
    type('unknown').describe(' Specifies the information that is required for querying Datadog. '),
  ),
  'Dynatrace?': type(DynatraceSourcePropertiesSchema).and(
    type('unknown').describe(
      ' Specifies the information that is required for querying Dynatrace. ',
    ),
  ),
  'GoogleAnalytics?': type(GoogleAnalyticsSourcePropertiesSchema).and(
    type('unknown').describe(
      ' Specifies the information that is required for querying Google Analytics. ',
    ),
  ),
  'InforNexus?': type(InforNexusSourcePropertiesSchema).and(
    type('unknown').describe(
      ' Specifies the information that is required for querying Infor Nexus. ',
    ),
  ),
  'Marketo?': type(MarketoSourcePropertiesSchema).and(
    type('unknown').describe(' Specifies the information that is required for querying Marketo. '),
  ),
  'S3?': type(S3SourcePropertiesSchema).and(
    type('unknown').describe(
      ' Specifies the information that is required for querying Amazon S3. ',
    ),
  ),
  'Salesforce?': type(SalesforceSourcePropertiesSchema).and(
    type('unknown').describe(
      ' Specifies the information that is required for querying Salesforce. ',
    ),
  ),
  'ServiceNow?': type(ServiceNowSourcePropertiesSchema).and(
    type('unknown').describe(
      ' Specifies the information that is required for querying ServiceNow. ',
    ),
  ),
  'Singular?': type(SingularSourcePropertiesSchema).and(
    type('unknown').describe(' Specifies the information that is required for querying Singular. '),
  ),
  'Slack?': type(SlackSourcePropertiesSchema).and(
    type('unknown').describe(' Specifies the information that is required for querying Slack. '),
  ),
  'Trendmicro?': type(TrendmicroSourcePropertiesSchema).and(
    type('unknown').describe(
      ' Specifies the information that is required for querying Trend Micro. ',
    ),
  ),
  'Veeva?': type(VeevaSourcePropertiesSchema).and(
    type('unknown').describe(' Specifies the information that is required for querying Veeva. '),
  ),
  'Zendesk?': type(ZendeskSourcePropertiesSchema).and(
    type('unknown').describe(' Specifies the information that is required for querying Zendesk. '),
  ),
  'SAPOData?': SAPODataSourcePropertiesSchema,
  'CustomConnector?': CustomConnectorSourcePropertiesSchema,
  'Pardot?': type(PardotSourcePropertiesSchema).and(
    type('unknown').describe(
      'Specifies the information that is required for querying Salesforce Pardot.',
    ),
  ),
}).describe(' Specifies the information that is required to query a particular connector. ')

export type SourceConnectorProperties = typeof SourceConnectorPropertiesSchema.infer

export const DatetimeTypeFieldNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DatetimeTypeFieldName = typeof DatetimeTypeFieldNameSchema.infer

export const IncrementalPullConfigSchema = type({
  'datetimeTypeFieldName?': type(DatetimeTypeFieldNameSchema).and(
    type('unknown').describe(
      ' A field that specifies the date time or timestamp field as the criteria to use when importing incremental records from the source. ',
    ),
  ),
}).describe(
  ' Specifies the configuration used when importing incremental records from the source. ',
)

export type IncrementalPullConfig = typeof IncrementalPullConfigSchema.infer

export const ErrorHandlingConfigSchema = type({
  'failOnFirstDestinationError?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies if the flow should fail after the first instance of a failure when attempting to place data in the destination. ',
    ),
  ),
  'bucketPrefix?': type(BucketPrefixSchema).and(
    type('unknown').describe(' Specifies the Amazon S3 bucket prefix. '),
  ),
  'bucketName?': type(BucketNameSchema).and(
    type('unknown').describe(' Specifies the name of the Amazon S3 bucket. '),
  ),
}).describe(
  ' The settings that determine how Amazon AppFlow handles an error when placing data in the destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
)

export type ErrorHandlingConfig = typeof ErrorHandlingConfigSchema.infer

export const RedshiftDestinationPropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Amazon Redshift flow destination. '),
  ),
  intermediateBucketName: type(BucketNameSchema).and(
    type('unknown').describe(
      ' The intermediate bucket that Amazon AppFlow uses when moving data into Amazon Redshift. ',
    ),
  ),
  'bucketPrefix?': type(BucketPrefixSchema).and(
    type('unknown').describe(
      ' The object key for the bucket in which Amazon AppFlow places the destination files. ',
    ),
  ),
  'errorHandlingConfig?': type(ErrorHandlingConfigSchema).and(
    type('unknown').describe(
      ' The settings that determine how Amazon AppFlow handles an error when placing data in the Amazon Redshift destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
    ),
  ),
}).describe(
  ' The properties that are applied when Amazon Redshift is being used as a destination. ',
)

export type RedshiftDestinationProperties = typeof RedshiftDestinationPropertiesSchema.infer

export const FileTypeSchema = type("'CSV' | 'JSON' | 'PARQUET'")

export type FileType = typeof FileTypeSchema.infer

export const PrefixTypeSchema = type("'FILENAME' | 'PATH' | 'PATH_AND_FILENAME'")

export type PrefixType = typeof PrefixTypeSchema.infer

export const PrefixFormatSchema = type("'YEAR' | 'MONTH' | 'DAY' | 'HOUR' | 'MINUTE'")

export type PrefixFormat = typeof PrefixFormatSchema.infer

export const PathPrefixSchema = type("'EXECUTION_ID' | 'SCHEMA_VERSION'")

export type PathPrefix = typeof PathPrefixSchema.infer

export const PathPrefixHierarchySchema = type(PathPrefixSchema).array()

export type PathPrefixHierarchy = typeof PathPrefixHierarchySchema.infer

export const PrefixConfigSchema = type({
  'prefixType?': type(PrefixTypeSchema).and(
    type('unknown').describe(
      'Determines the format of the prefix, and whether it applies to the file name, file path, or both. ',
    ),
  ),
  'prefixFormat?': type(PrefixFormatSchema).and(
    type('unknown').describe(
      "Determines the level of granularity for the date and time that's included in the prefix. ",
    ),
  ),
  'pathPrefixHierarchy?': type(PathPrefixHierarchySchema).and(
    type('unknown').describe(
      '<p>Specifies whether the destination file path includes either or both of the following elements:</p> <dl> <dt>EXECUTION_ID</dt> <dd> <p>The ID that Amazon AppFlow assigns to the flow run.</p> </dd> <dt>SCHEMA_VERSION</dt> <dd> <p>The version number of your data schema. Amazon AppFlow assigns this version number. The version number increases by one when you change any of the following settings in your flow configuration:</p> <ul> <li> <p>Source-to-destination field mappings</p> </li> <li> <p>Field data types</p> </li> <li> <p>Partition keys</p> </li> </ul> </dd> </dl>',
    ),
  ),
}).describe(
  'Specifies elements that Amazon AppFlow includes in the file and folder names in the flow destination.',
)

export type PrefixConfig = typeof PrefixConfigSchema.infer

export const AggregationTypeSchema = type("'None' | 'SingleFile'")

export type AggregationType = typeof AggregationTypeSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const AggregationConfigSchema = type({
  'aggregationType?': type(AggregationTypeSchema).and(
    type('unknown').describe(
      ' Specifies whether Amazon AppFlow aggregates the flow records into a single file, or leave them unaggregated. ',
    ),
  ),
  'targetFileSize?': type(LongSchema).and(
    type('unknown').describe(
      'The desired file size, in MB, for each output file that Amazon AppFlow writes to the flow destination. For each file, Amazon AppFlow attempts to achieve the size that you specify. The actual file sizes might differ from this target based on the number and size of the records that each file contains.',
    ),
  ),
}).describe(
  ' The aggregation settings that you can use to customize the output format of your flow data. ',
)

export type AggregationConfig = typeof AggregationConfigSchema.infer

export const JavaBooleanSchema = type('boolean')

export type JavaBoolean = typeof JavaBooleanSchema.infer

export const S3OutputFormatConfigSchema = type({
  'fileType?': type(FileTypeSchema).and(
    type('unknown').describe(
      ' Indicates the file type that Amazon AppFlow places in the Amazon S3 bucket. ',
    ),
  ),
  'prefixConfig?': type(PrefixConfigSchema).and(
    type('unknown').describe(
      ' Determines the prefix that Amazon AppFlow applies to the folder name in the Amazon S3 bucket. You can name folders according to the flow frequency and date. ',
    ),
  ),
  'aggregationConfig?': AggregationConfigSchema,
  'preserveSourceDataTyping?': type(JavaBooleanSchema).and(
    type('unknown').describe(
      '<p>If your file output format is Parquet, use this parameter to set whether Amazon AppFlow preserves the data types in your source data when it writes the output to Amazon S3. </p> <ul> <li> <p> <code>true</code>: Amazon AppFlow preserves the data types when it writes to Amazon S3. For example, an integer or <code>1</code> in your source data is still an integer in your output.</p> </li> <li> <p> <code>false</code>: Amazon AppFlow converts all of the source data into strings when it writes to Amazon S3. For example, an integer of <code>1</code> in your source data becomes the string <code>"1"</code> in the output.</p> </li> </ul>',
    ),
  ),
}).describe(
  ' The configuration that determines how Amazon AppFlow should format the flow output data when Amazon S3 is used as the destination. ',
)

export type S3OutputFormatConfig = typeof S3OutputFormatConfigSchema.infer

export const S3DestinationPropertiesSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe(
      ' The Amazon S3 bucket name in which Amazon AppFlow places the transferred data. ',
    ),
  ),
  'bucketPrefix?': type(BucketPrefixSchema).and(
    type('unknown').describe(
      ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
    ),
  ),
  's3OutputFormatConfig?': S3OutputFormatConfigSchema,
}).describe(' The properties that are applied when Amazon S3 is used as a destination. ')

export type S3DestinationProperties = typeof S3DestinationPropertiesSchema.infer

export const NameSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Name = typeof NameSchema.infer

export const IdFieldNameListSchema = type(type(NameSchema).array())
  .and(type('unknown[] >= 0'))
  .describe(
    ' A list of field names that can be used as an ID field when performing a write operation. ',
  )

export type IdFieldNameList = typeof IdFieldNameListSchema.infer

export const WriteOperationTypeSchema = type("'INSERT' | 'UPSERT' | 'UPDATE' | 'DELETE'").describe(
  ' The possible write operations in the destination connector. When this value is not provided, this defaults to the <code>INSERT</code> operation. ',
)

export type WriteOperationType = typeof WriteOperationTypeSchema.infer

export const SalesforceDestinationPropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Salesforce flow destination. '),
  ),
  'idFieldNames?': type(IdFieldNameListSchema).and(
    type('unknown').describe(
      ' The name of the field that Amazon AppFlow uses as an ID when performing a write operation such as update or delete. ',
    ),
  ),
  'errorHandlingConfig?': type(ErrorHandlingConfigSchema).and(
    type('unknown').describe(
      ' The settings that determine how Amazon AppFlow handles an error when placing data in the Salesforce destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
    ),
  ),
  'writeOperationType?': type(WriteOperationTypeSchema).and(
    type('unknown').describe(
      ' This specifies the type of write operation to be performed in Salesforce. When the value is <code>UPSERT</code>, then <code>idFieldNames</code> is required. ',
    ),
  ),
  'dataTransferApi?': type(SalesforceDataTransferApiSchema).and(
    type('unknown').describe(
      "<p>Specifies which Salesforce API is used by Amazon AppFlow when your flow transfers data to Salesforce.</p> <dl> <dt>AUTOMATIC</dt> <dd> <p>The default. Amazon AppFlow selects which API to use based on the number of records that your flow transfers to Salesforce. If your flow transfers fewer than 1,000 records, Amazon AppFlow uses Salesforce REST API. If your flow transfers 1,000 records or more, Amazon AppFlow uses Salesforce Bulk API 2.0.</p> <p>Each of these Salesforce APIs structures data differently. If Amazon AppFlow selects the API automatically, be aware that, for recurring flows, the data output might vary from one flow run to the next. For example, if a flow runs daily, it might use REST API on one day to transfer 900 records, and it might use Bulk API 2.0 on the next day to transfer 1,100 records. For each of these flow runs, the respective Salesforce API formats the data differently. Some of the differences include how dates are formatted and null values are represented. Also, Bulk API 2.0 doesn't transfer Salesforce compound fields.</p> <p>By choosing this option, you optimize flow performance for both small and large data transfers, but the tradeoff is inconsistent formatting in the output.</p> </dd> <dt>BULKV2</dt> <dd> <p>Amazon AppFlow uses only Salesforce Bulk API 2.0. This API runs asynchronous data transfers, and it's optimal for large sets of data. By choosing this option, you ensure that your flow writes consistent output, but you optimize performance only for large data transfers.</p> <p>Note that Bulk API 2.0 does not transfer Salesforce compound fields.</p> </dd> <dt>REST_SYNC</dt> <dd> <p>Amazon AppFlow uses only Salesforce REST API. By choosing this option, you ensure that your flow writes consistent output, but you decrease performance for large data transfers that are better suited for Bulk API 2.0. In some cases, if your flow attempts to transfer a vary large set of data, it might fail with a timed out error.</p> </dd> </dl>",
    ),
  ),
}).describe(' The properties that are applied when Salesforce is being used as a destination. ')

export type SalesforceDestinationProperties = typeof SalesforceDestinationPropertiesSchema.infer

export const SnowflakeDestinationPropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Snowflake flow destination. '),
  ),
  intermediateBucketName: type(BucketNameSchema).and(
    type('unknown').describe(
      ' The intermediate bucket that Amazon AppFlow uses when moving data into Snowflake. ',
    ),
  ),
  'bucketPrefix?': type(BucketPrefixSchema).and(
    type('unknown').describe(
      ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
    ),
  ),
  'errorHandlingConfig?': type(ErrorHandlingConfigSchema).and(
    type('unknown').describe(
      ' The settings that determine how Amazon AppFlow handles an error when placing data in the Snowflake destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
    ),
  ),
}).describe(' The properties that are applied when Snowflake is being used as a destination. ')

export type SnowflakeDestinationProperties = typeof SnowflakeDestinationPropertiesSchema.infer

export const EventBridgeDestinationPropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Amazon EventBridge flow destination. '),
  ),
  'errorHandlingConfig?': ErrorHandlingConfigSchema,
}).describe(
  ' The properties that are applied when Amazon EventBridge is being used as a destination. ',
)

export type EventBridgeDestinationProperties = typeof EventBridgeDestinationPropertiesSchema.infer

export const LookoutMetricsDestinationPropertiesSchema = type({}).describe(
  ' The properties that are applied when Amazon Lookout for Metrics is used as a destination. ',
)

export type LookoutMetricsDestinationProperties =
  typeof LookoutMetricsDestinationPropertiesSchema.infer

export const UpsolverBucketNameSchema = type('string')
  .and(/^(upsolver-appflow)\S*/)
  .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type UpsolverBucketName = typeof UpsolverBucketNameSchema.infer

export const UpsolverS3OutputFormatConfigSchema = type({
  'fileType?': type(FileTypeSchema).and(
    type('unknown').describe(
      ' Indicates the file type that Amazon AppFlow places in the Upsolver Amazon S3 bucket. ',
    ),
  ),
  prefixConfig: PrefixConfigSchema,
  'aggregationConfig?': AggregationConfigSchema,
}).describe(
  ' The configuration that determines how Amazon AppFlow formats the flow output data when Upsolver is used as the destination. ',
)

export type UpsolverS3OutputFormatConfig = typeof UpsolverS3OutputFormatConfigSchema.infer

export const UpsolverDestinationPropertiesSchema = type({
  bucketName: type(UpsolverBucketNameSchema).and(
    type('unknown').describe(
      ' The Upsolver Amazon S3 bucket name in which Amazon AppFlow places the transferred data. ',
    ),
  ),
  'bucketPrefix?': type(BucketPrefixSchema).and(
    type('unknown').describe(
      ' The object key for the destination Upsolver Amazon S3 bucket in which Amazon AppFlow places the files. ',
    ),
  ),
  s3OutputFormatConfig: type(UpsolverS3OutputFormatConfigSchema).and(
    type('unknown').describe(
      ' The configuration that determines how data is formatted when Upsolver is used as the flow destination. ',
    ),
  ),
}).describe(' The properties that are applied when Upsolver is used as a destination. ')

export type UpsolverDestinationProperties = typeof UpsolverDestinationPropertiesSchema.infer

export const HoneycodeDestinationPropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe(' The object specified in the Amazon Honeycode flow destination. '),
  ),
  'errorHandlingConfig?': ErrorHandlingConfigSchema,
}).describe(' The properties that are applied when Amazon Honeycode is used as a destination. ')

export type HoneycodeDestinationProperties = typeof HoneycodeDestinationPropertiesSchema.infer

export const DomainNameSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DomainName = typeof DomainNameSchema.infer

export const ObjectTypeNameSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ObjectTypeName = typeof ObjectTypeNameSchema.infer

export const CustomerProfilesDestinationPropertiesSchema = type({
  domainName: type(DomainNameSchema).and(
    type('unknown').describe(' The unique name of the Amazon Connect Customer Profiles domain. '),
  ),
  'objectTypeName?': type(ObjectTypeNameSchema).and(
    type('unknown').describe(
      ' The object specified in the Amazon Connect Customer Profiles flow destination. ',
    ),
  ),
}).describe(
  ' The properties that are applied when Amazon Connect Customer Profiles is used as a destination. ',
)

export type CustomerProfilesDestinationProperties =
  typeof CustomerProfilesDestinationPropertiesSchema.infer

export const ZendeskDestinationPropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe('The object specified in the Zendesk flow destination.'),
  ),
  'idFieldNames?': IdFieldNameListSchema,
  'errorHandlingConfig?': ErrorHandlingConfigSchema,
  'writeOperationType?': WriteOperationTypeSchema,
}).describe('The properties that are applied when Zendesk is used as a destination.')

export type ZendeskDestinationProperties = typeof ZendeskDestinationPropertiesSchema.infer

export const MarketoDestinationPropertiesSchema = type({
  object: type(ObjectSchema).and(
    type('unknown').describe('The object specified in the Marketo flow destination.'),
  ),
  'errorHandlingConfig?': ErrorHandlingConfigSchema,
}).describe(
  'The properties that Amazon AppFlow applies when you use Marketo as a flow destination.',
)

export type MarketoDestinationProperties = typeof MarketoDestinationPropertiesSchema.infer

export const CustomConnectorDestinationPropertiesSchema = type({
  entityName: type(EntityNameSchema).and(
    type('unknown').describe(
      'The entity specified in the custom connector as a destination in the flow.',
    ),
  ),
  'errorHandlingConfig?': type(ErrorHandlingConfigSchema).and(
    type('unknown').describe(
      'The settings that determine how Amazon AppFlow handles an error when placing data in the custom connector as destination.',
    ),
  ),
  'writeOperationType?': type(WriteOperationTypeSchema).and(
    type('unknown').describe(
      "Specifies the type of write operation to be performed in the custom connector when it's used as destination.",
    ),
  ),
  'idFieldNames?': type(IdFieldNameListSchema).and(
    type('unknown').describe(
      'The name of the field that Amazon AppFlow uses as an ID when performing a write operation such as update, delete, or upsert.',
    ),
  ),
  'customProperties?': type(CustomPropertiesSchema).and(
    type('unknown').describe(
      "The custom properties that are specific to the connector when it's used as a destination in the flow.",
    ),
  ),
}).describe(
  'The properties that are applied when the custom connector is being used as a destination.',
)

export type CustomConnectorDestinationProperties =
  typeof CustomConnectorDestinationPropertiesSchema.infer

export const SuccessResponseHandlingConfigSchema = type({
  'bucketPrefix?': type(BucketPrefixSchema).and(
    type('unknown').describe('The Amazon S3 bucket prefix.'),
  ),
  'bucketName?': type(BucketNameSchema).and(
    type('unknown').describe('The name of the Amazon S3 bucket.'),
  ),
}).describe(
  '<p>Determines how Amazon AppFlow handles the success response that it gets from the connector after placing data.</p> <p>For example, this setting would determine where to write the response from the destination connector upon a successful insert operation.</p>',
)

export type SuccessResponseHandlingConfig = typeof SuccessResponseHandlingConfigSchema.infer

export const SAPODataDestinationPropertiesSchema = type({
  objectPath: type(ObjectSchema).and(
    type('unknown').describe('The object path specified in the SAPOData flow destination.'),
  ),
  'successResponseHandlingConfig?': type(SuccessResponseHandlingConfigSchema).and(
    type('unknown').describe(
      '<p>Determines how Amazon AppFlow handles the success response that it gets from the connector after placing data.</p> <p>For example, this setting would determine where to write the response from a destination connector upon a successful insert operation.</p>',
    ),
  ),
  'idFieldNames?': IdFieldNameListSchema,
  'errorHandlingConfig?': ErrorHandlingConfigSchema,
  'writeOperationType?': WriteOperationTypeSchema,
}).describe('The properties that are applied when using SAPOData as a flow destination')

export type SAPODataDestinationProperties = typeof SAPODataDestinationPropertiesSchema.infer

export const DestinationConnectorPropertiesSchema = type({
  'Redshift?': type(RedshiftDestinationPropertiesSchema).and(
    type('unknown').describe(' The properties required to query Amazon Redshift. '),
  ),
  'S3?': type(S3DestinationPropertiesSchema).and(
    type('unknown').describe(' The properties required to query Amazon S3. '),
  ),
  'Salesforce?': type(SalesforceDestinationPropertiesSchema).and(
    type('unknown').describe(' The properties required to query Salesforce. '),
  ),
  'Snowflake?': type(SnowflakeDestinationPropertiesSchema).and(
    type('unknown').describe(' The properties required to query Snowflake. '),
  ),
  'EventBridge?': type(EventBridgeDestinationPropertiesSchema).and(
    type('unknown').describe(' The properties required to query Amazon EventBridge. '),
  ),
  'LookoutMetrics?': type(LookoutMetricsDestinationPropertiesSchema).and(
    type('unknown').describe(' The properties required to query Amazon Lookout for Metrics. '),
  ),
  'Upsolver?': type(UpsolverDestinationPropertiesSchema).and(
    type('unknown').describe(' The properties required to query Upsolver. '),
  ),
  'Honeycode?': type(HoneycodeDestinationPropertiesSchema).and(
    type('unknown').describe(' The properties required to query Amazon Honeycode. '),
  ),
  'CustomerProfiles?': type(CustomerProfilesDestinationPropertiesSchema).and(
    type('unknown').describe(
      ' The properties required to query Amazon Connect Customer Profiles. ',
    ),
  ),
  'Zendesk?': type(ZendeskDestinationPropertiesSchema).and(
    type('unknown').describe('The properties required to query Zendesk.'),
  ),
  'Marketo?': type(MarketoDestinationPropertiesSchema).and(
    type('unknown').describe('The properties required to query Marketo.'),
  ),
  'CustomConnector?': type(CustomConnectorDestinationPropertiesSchema).and(
    type('unknown').describe('The properties that are required to query the custom Connector.'),
  ),
  'SAPOData?': type(SAPODataDestinationPropertiesSchema).and(
    type('unknown').describe('The properties required to query SAPOData.'),
  ),
}).describe(' This stores the information that is required to query a particular connector. ')

export type DestinationConnectorProperties = typeof DestinationConnectorPropertiesSchema.infer

export const DestinationFlowConfigSchema = type({
  connectorType: type(ConnectorTypeSchema).and(
    type('unknown').describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
  ),
  'apiVersion?': type(ApiVersionSchema).and(
    type('unknown').describe('The API version that the destination connector uses.'),
  ),
  'connectorProfileName?': type(ConnectorProfileNameSchema).and(
    type('unknown').describe(
      ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
    ),
  ),
  destinationConnectorProperties: type(DestinationConnectorPropertiesSchema).and(
    type('unknown').describe(
      ' This stores the information that is required to query a particular connector. ',
    ),
  ),
}).describe(
  ' Contains information about the configuration of destination connectors present in the flow. ',
)

export type DestinationFlowConfig = typeof DestinationFlowConfigSchema.infer

export const SourceFieldsSchema = type(StringSchema).array()

export type SourceFields = typeof SourceFieldsSchema.infer

export const AmplitudeConnectorOperatorSchema = type("'BETWEEN'")

export type AmplitudeConnectorOperator = typeof AmplitudeConnectorOperatorSchema.infer

export const DatadogConnectorOperatorSchema = type(
  "'PROJECTION' | 'BETWEEN' | 'EQUAL_TO' | 'ADDITION' | 'MULTIPLICATION' | 'DIVISION' | 'SUBTRACTION' | 'MASK_ALL' | 'MASK_FIRST_N' | 'MASK_LAST_N' | 'VALIDATE_NON_NULL' | 'VALIDATE_NON_ZERO' | 'VALIDATE_NON_NEGATIVE' | 'VALIDATE_NUMERIC' | 'NO_OP'",
)

export type DatadogConnectorOperator = typeof DatadogConnectorOperatorSchema.infer

export const DynatraceConnectorOperatorSchema = type(
  "'PROJECTION' | 'BETWEEN' | 'EQUAL_TO' | 'ADDITION' | 'MULTIPLICATION' | 'DIVISION' | 'SUBTRACTION' | 'MASK_ALL' | 'MASK_FIRST_N' | 'MASK_LAST_N' | 'VALIDATE_NON_NULL' | 'VALIDATE_NON_ZERO' | 'VALIDATE_NON_NEGATIVE' | 'VALIDATE_NUMERIC' | 'NO_OP'",
)

export type DynatraceConnectorOperator = typeof DynatraceConnectorOperatorSchema.infer

export const GoogleAnalyticsConnectorOperatorSchema = type("'PROJECTION' | 'BETWEEN'")

export type GoogleAnalyticsConnectorOperator = typeof GoogleAnalyticsConnectorOperatorSchema.infer

export const InforNexusConnectorOperatorSchema = type(
  "'PROJECTION' | 'BETWEEN' | 'EQUAL_TO' | 'ADDITION' | 'MULTIPLICATION' | 'DIVISION' | 'SUBTRACTION' | 'MASK_ALL' | 'MASK_FIRST_N' | 'MASK_LAST_N' | 'VALIDATE_NON_NULL' | 'VALIDATE_NON_ZERO' | 'VALIDATE_NON_NEGATIVE' | 'VALIDATE_NUMERIC' | 'NO_OP'",
)

export type InforNexusConnectorOperator = typeof InforNexusConnectorOperatorSchema.infer

export const MarketoConnectorOperatorSchema = type(
  "'PROJECTION' | 'LESS_THAN' | 'GREATER_THAN' | 'BETWEEN' | 'ADDITION' | 'MULTIPLICATION' | 'DIVISION' | 'SUBTRACTION' | 'MASK_ALL' | 'MASK_FIRST_N' | 'MASK_LAST_N' | 'VALIDATE_NON_NULL' | 'VALIDATE_NON_ZERO' | 'VALIDATE_NON_NEGATIVE' | 'VALIDATE_NUMERIC' | 'NO_OP'",
)

export type MarketoConnectorOperator = typeof MarketoConnectorOperatorSchema.infer

export const S3ConnectorOperatorSchema = type.enumerated(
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
)

export type S3ConnectorOperator = typeof S3ConnectorOperatorSchema.infer

export const SalesforceConnectorOperatorSchema = type.enumerated(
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
)

export type SalesforceConnectorOperator = typeof SalesforceConnectorOperatorSchema.infer

export const ServiceNowConnectorOperatorSchema = type.enumerated(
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
)

export type ServiceNowConnectorOperator = typeof ServiceNowConnectorOperatorSchema.infer

export const SingularConnectorOperatorSchema = type(
  "'PROJECTION' | 'EQUAL_TO' | 'ADDITION' | 'MULTIPLICATION' | 'DIVISION' | 'SUBTRACTION' | 'MASK_ALL' | 'MASK_FIRST_N' | 'MASK_LAST_N' | 'VALIDATE_NON_NULL' | 'VALIDATE_NON_ZERO' | 'VALIDATE_NON_NEGATIVE' | 'VALIDATE_NUMERIC' | 'NO_OP'",
)

export type SingularConnectorOperator = typeof SingularConnectorOperatorSchema.infer

export const SlackConnectorOperatorSchema = type.enumerated(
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
)

export type SlackConnectorOperator = typeof SlackConnectorOperatorSchema.infer

export const TrendmicroConnectorOperatorSchema = type(
  "'PROJECTION' | 'EQUAL_TO' | 'ADDITION' | 'MULTIPLICATION' | 'DIVISION' | 'SUBTRACTION' | 'MASK_ALL' | 'MASK_FIRST_N' | 'MASK_LAST_N' | 'VALIDATE_NON_NULL' | 'VALIDATE_NON_ZERO' | 'VALIDATE_NON_NEGATIVE' | 'VALIDATE_NUMERIC' | 'NO_OP'",
)

export type TrendmicroConnectorOperator = typeof TrendmicroConnectorOperatorSchema.infer

export const VeevaConnectorOperatorSchema = type.enumerated(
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
)

export type VeevaConnectorOperator = typeof VeevaConnectorOperatorSchema.infer

export const ZendeskConnectorOperatorSchema = type(
  "'PROJECTION' | 'GREATER_THAN' | 'ADDITION' | 'MULTIPLICATION' | 'DIVISION' | 'SUBTRACTION' | 'MASK_ALL' | 'MASK_FIRST_N' | 'MASK_LAST_N' | 'VALIDATE_NON_NULL' | 'VALIDATE_NON_ZERO' | 'VALIDATE_NON_NEGATIVE' | 'VALIDATE_NUMERIC' | 'NO_OP'",
)

export type ZendeskConnectorOperator = typeof ZendeskConnectorOperatorSchema.infer

export const SAPODataConnectorOperatorSchema = type.enumerated(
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
)

export type SAPODataConnectorOperator = typeof SAPODataConnectorOperatorSchema.infer

export const OperatorSchema = type.enumerated(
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
)

export type Operator = typeof OperatorSchema.infer

export const PardotConnectorOperatorSchema = type(
  "'PROJECTION' | 'EQUAL_TO' | 'NO_OP' | 'ADDITION' | 'MULTIPLICATION' | 'DIVISION' | 'SUBTRACTION' | 'MASK_ALL' | 'MASK_FIRST_N' | 'MASK_LAST_N' | 'VALIDATE_NON_NULL' | 'VALIDATE_NON_ZERO' | 'VALIDATE_NON_NEGATIVE' | 'VALIDATE_NUMERIC'",
)

export type PardotConnectorOperator = typeof PardotConnectorOperatorSchema.infer

export const ConnectorOperatorSchema = type({
  'Amplitude?': type(AmplitudeConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Amplitude source fields. ',
    ),
  ),
  'Datadog?': type(DatadogConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Datadog source fields. ',
    ),
  ),
  'Dynatrace?': type(DynatraceConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Dynatrace source fields. ',
    ),
  ),
  'GoogleAnalytics?': type(GoogleAnalyticsConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Google Analytics source fields. ',
    ),
  ),
  'InforNexus?': type(InforNexusConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Infor Nexus source fields. ',
    ),
  ),
  'Marketo?': type(MarketoConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Marketo source fields. ',
    ),
  ),
  'S3?': type(S3ConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Amazon S3 source fields. ',
    ),
  ),
  'Salesforce?': type(SalesforceConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Salesforce source fields. ',
    ),
  ),
  'ServiceNow?': type(ServiceNowConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided ServiceNow source fields. ',
    ),
  ),
  'Singular?': type(SingularConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Singular source fields. ',
    ),
  ),
  'Slack?': type(SlackConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Slack source fields. ',
    ),
  ),
  'Trendmicro?': type(TrendmicroConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Trend Micro source fields. ',
    ),
  ),
  'Veeva?': type(VeevaConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Veeva source fields. ',
    ),
  ),
  'Zendesk?': type(ZendeskConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided Zendesk source fields. ',
    ),
  ),
  'SAPOData?': type(SAPODataConnectorOperatorSchema).and(
    type('unknown').describe(
      ' The operation to be performed on the provided SAPOData source fields. ',
    ),
  ),
  'CustomConnector?': type(OperatorSchema).and(
    type('unknown').describe('Operators supported by the custom connector.'),
  ),
  'Pardot?': type(PardotConnectorOperatorSchema).and(
    type('unknown').describe(
      'The operation to be performed on the provided Salesforce Pardot source fields.',
    ),
  ),
}).describe(' The operation to be performed on the provided source fields. ')

export type ConnectorOperator = typeof ConnectorOperatorSchema.infer

export const DestinationFieldSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DestinationField = typeof DestinationFieldSchema.infer

export const TaskTypeSchema = type(
  "'Arithmetic' | 'Filter' | 'Map' | 'Map_all' | 'Mask' | 'Merge' | 'Passthrough' | 'Truncate' | 'Validate' | 'Partition'",
)

export type TaskType = typeof TaskTypeSchema.infer

export const PropertySchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Property = typeof PropertySchema.infer

export const TaskPropertiesMapSchema = type({ '[string]': PropertySchema })

export type TaskPropertiesMap = typeof TaskPropertiesMapSchema.infer

export const TaskSchema = type({
  sourceFields: type(SourceFieldsSchema).and(
    type('unknown').describe(' The source fields to which a particular task is applied. '),
  ),
  'connectorOperator?': type(ConnectorOperatorSchema).and(
    type('unknown').describe(' The operation to be performed on the provided source fields. '),
  ),
  'destinationField?': type(DestinationFieldSchema).and(
    type('unknown').describe(
      ' A field in a destination connector, or a field value against which Amazon AppFlow validates a source field. ',
    ),
  ),
  taskType: type(TaskTypeSchema).and(
    type('unknown').describe(
      ' Specifies the particular task implementation that Amazon AppFlow performs. ',
    ),
  ),
  'taskProperties?': type(TaskPropertiesMapSchema).and(
    type('unknown').describe(
      ' A map used to store task-related information. The execution service looks for particular information based on the <code>TaskType</code>. ',
    ),
  ),
}).describe(
  ' A class for modeling different type of tasks. Task implementation varies based on the <code>TaskType</code>. ',
)

export type Task = typeof TaskSchema.infer

export const TagValueSchema = type('string')
  .and(/[\s\w+-=\.:\/@]*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const GlueDataCatalogIAMRoleSchema = type('string')
  .and(/arn:aws:iam:.*:[0-9]+:.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type GlueDataCatalogIAMRole = typeof GlueDataCatalogIAMRoleSchema.infer

export const GlueDataCatalogDatabaseNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type GlueDataCatalogDatabaseName = typeof GlueDataCatalogDatabaseNameSchema.infer

export const GlueDataCatalogTablePrefixSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type GlueDataCatalogTablePrefix = typeof GlueDataCatalogTablePrefixSchema.infer

export const GlueDataCatalogConfigSchema = type({
  roleArn: type(GlueDataCatalogIAMRoleSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an IAM role that grants Amazon AppFlow the permissions it needs to create Data Catalog tables, databases, and partitions.</p> <p>For an example IAM policy that has the required permissions, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_id-based-policy-examples.html">Identity-based policy examples for Amazon AppFlow</a>.</p>',
    ),
  ),
  databaseName: type(GlueDataCatalogDatabaseNameSchema).and(
    type('unknown').describe(
      "<p>The name of the Data Catalog database that stores the metadata tables that Amazon AppFlow creates in your Amazon Web Services account. These tables contain metadata for the data that's transferred by the flow that you configure with this parameter.</p> <note> <p>When you configure a new flow with this parameter, you must specify an existing database.</p> </note>",
    ),
  ),
  tablePrefix: type(GlueDataCatalogTablePrefixSchema).and(
    type('unknown').describe(
      'A naming prefix for each Data Catalog table that Amazon AppFlow creates for the flow that you configure with this setting. Amazon AppFlow adds the prefix to the beginning of the each table name.',
    ),
  ),
}).describe(
  "<p>Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog. When Amazon AppFlow catalogs your data, it stores metadata in Data Catalog tables. This metadata represents the data that's transferred by the flow that you configure with these settings.</p> <note> <p>You can configure a flow with these settings only when the flow destination is Amazon S3.</p> </note>",
)

export type GlueDataCatalogConfig = typeof GlueDataCatalogConfigSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConnectorServerExceptionSchema = type('unknown')

export type ConnectorServerException = typeof ConnectorServerExceptionSchema.infer

export const DeleteConnectorProfileResponseSchema = type({})

export type DeleteConnectorProfileResponse = typeof DeleteConnectorProfileResponseSchema.infer

export const DeleteFlowResponseSchema = type({})

export type DeleteFlowResponse = typeof DeleteFlowResponseSchema.infer

export const ConnectorTypeListSchema = type(type(ConnectorTypeSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ConnectorTypeList = typeof ConnectorTypeListSchema.infer

export const ScheduleFrequencyTypeSchema = type(
  "'BYMINUTE' | 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'ONCE'",
)

export type ScheduleFrequencyType = typeof ScheduleFrequencyTypeSchema.infer

export const SchedulingFrequencyTypeListSchema = type(ScheduleFrequencyTypeSchema).array()

export type SchedulingFrequencyTypeList = typeof SchedulingFrequencyTypeListSchema.infer

export const TriggerTypeListSchema = type(TriggerTypeSchema).array()

export type TriggerTypeList = typeof TriggerTypeListSchema.infer

export const AmplitudeMetadataSchema = type({}).describe(
  ' The connector metadata specific to Amplitude. ',
)

export type AmplitudeMetadata = typeof AmplitudeMetadataSchema.infer

export const DatadogMetadataSchema = type({}).describe(
  ' The connector metadata specific to Datadog. ',
)

export type DatadogMetadata = typeof DatadogMetadataSchema.infer

export const DynatraceMetadataSchema = type({}).describe(
  ' The connector metadata specific to Dynatrace. ',
)

export type DynatraceMetadata = typeof DynatraceMetadataSchema.infer

export const GoogleAnalyticsMetadataSchema = type({
  'oAuthScopes?': type(OAuthScopeListSchema).and(
    type('unknown').describe(' The desired authorization scope for the Google Analytics account. '),
  ),
}).describe(' The connector metadata specific to Google Analytics. ')

export type GoogleAnalyticsMetadata = typeof GoogleAnalyticsMetadataSchema.infer

export const InforNexusMetadataSchema = type({}).describe(
  ' The connector metadata specific to Infor Nexus. ',
)

export type InforNexusMetadata = typeof InforNexusMetadataSchema.infer

export const MarketoMetadataSchema = type({}).describe(
  ' The connector metadata specific to Marketo. ',
)

export type MarketoMetadata = typeof MarketoMetadataSchema.infer

export const RedshiftMetadataSchema = type({}).describe(
  ' The connector metadata specific to Amazon Redshift. ',
)

export type RedshiftMetadata = typeof RedshiftMetadataSchema.infer

export const S3MetadataSchema = type({}).describe(' The connector metadata specific to Amazon S3. ')

export type S3Metadata = typeof S3MetadataSchema.infer

export const SalesforceDataTransferApiListSchema = type(SalesforceDataTransferApiSchema).array()

export type SalesforceDataTransferApiList = typeof SalesforceDataTransferApiListSchema.infer

export const SalesforceMetadataSchema = type({
  'oAuthScopes?': type(OAuthScopeListSchema).and(
    type('unknown').describe(' The desired authorization scope for the Salesforce account. '),
  ),
  'dataTransferApis?': type(SalesforceDataTransferApiListSchema).and(
    type('unknown').describe(
      'The Salesforce APIs that you can have Amazon AppFlow use when your flows transfers data to or from Salesforce.',
    ),
  ),
}).describe(' The connector metadata specific to Salesforce. ')

export type SalesforceMetadata = typeof SalesforceMetadataSchema.infer

export const ServiceNowMetadataSchema = type({}).describe(
  ' The connector metadata specific to ServiceNow. ',
)

export type ServiceNowMetadata = typeof ServiceNowMetadataSchema.infer

export const SingularMetadataSchema = type({}).describe(
  ' The connector metadata specific to Singular. ',
)

export type SingularMetadata = typeof SingularMetadataSchema.infer

export const SlackMetadataSchema = type({
  'oAuthScopes?': type(OAuthScopeListSchema).and(
    type('unknown').describe(' The desired authorization scope for the Slack account. '),
  ),
}).describe(' The connector metadata specific to Slack. ')

export type SlackMetadata = typeof SlackMetadataSchema.infer

export const RegionListSchema = type(RegionSchema).array()

export type RegionList = typeof RegionListSchema.infer

export const SnowflakeMetadataSchema = type({
  'supportedRegions?': type(RegionListSchema).and(
    type('unknown').describe(
      ' Specifies the supported Amazon Web Services Regions when using Snowflake. ',
    ),
  ),
}).describe(' The connector metadata specific to Snowflake. ')

export type SnowflakeMetadata = typeof SnowflakeMetadataSchema.infer

export const TrendmicroMetadataSchema = type({}).describe(
  ' The connector metadata specific to Trend Micro. ',
)

export type TrendmicroMetadata = typeof TrendmicroMetadataSchema.infer

export const VeevaMetadataSchema = type({}).describe(' The connector metadata specific to Veeva. ')

export type VeevaMetadata = typeof VeevaMetadataSchema.infer

export const ZendeskMetadataSchema = type({
  'oAuthScopes?': type(OAuthScopeListSchema).and(
    type('unknown').describe(' The desired authorization scope for the Zendesk account. '),
  ),
}).describe(' The connector metadata specific to Zendesk. ')

export type ZendeskMetadata = typeof ZendeskMetadataSchema.infer

export const EventBridgeMetadataSchema = type({}).describe(
  ' The connector metadata specific to Amazon EventBridge. ',
)

export type EventBridgeMetadata = typeof EventBridgeMetadataSchema.infer

export const UpsolverMetadataSchema = type({}).describe(
  ' The connector metadata specific to Upsolver. ',
)

export type UpsolverMetadata = typeof UpsolverMetadataSchema.infer

export const CustomerProfilesMetadataSchema = type({}).describe(
  ' The connector metadata specific to Amazon Connect Customer Profiles. ',
)

export type CustomerProfilesMetadata = typeof CustomerProfilesMetadataSchema.infer

export const HoneycodeMetadataSchema = type({
  'oAuthScopes?': type(OAuthScopeListSchema).and(
    type('unknown').describe(' The desired authorization scope for the Amazon Honeycode account. '),
  ),
}).describe(' The connector metadata specific to Amazon Honeycode. ')

export type HoneycodeMetadata = typeof HoneycodeMetadataSchema.infer

export const SAPODataMetadataSchema = type({}).describe(
  ' The connector metadata specific to SAPOData. ',
)

export type SAPODataMetadata = typeof SAPODataMetadataSchema.infer

export const PardotMetadataSchema = type({}).describe(
  'The connector metadata specific to Salesforce Pardot.',
)

export type PardotMetadata = typeof PardotMetadataSchema.infer

export const ConnectorMetadataSchema = type({
  'Amplitude?': type(AmplitudeMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Amplitude. '),
  ),
  'Datadog?': type(DatadogMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Datadog. '),
  ),
  'Dynatrace?': type(DynatraceMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Dynatrace. '),
  ),
  'GoogleAnalytics?': type(GoogleAnalyticsMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Google Analytics. '),
  ),
  'InforNexus?': type(InforNexusMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Infor Nexus. '),
  ),
  'Marketo?': type(MarketoMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Marketo. '),
  ),
  'Redshift?': type(RedshiftMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Amazon Redshift. '),
  ),
  'S3?': type(S3MetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Amazon S3. '),
  ),
  'Salesforce?': type(SalesforceMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Salesforce. '),
  ),
  'ServiceNow?': type(ServiceNowMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to ServiceNow. '),
  ),
  'Singular?': type(SingularMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Singular. '),
  ),
  'Slack?': type(SlackMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Slack. '),
  ),
  'Snowflake?': type(SnowflakeMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Snowflake. '),
  ),
  'Trendmicro?': type(TrendmicroMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Trend Micro. '),
  ),
  'Veeva?': type(VeevaMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Veeva. '),
  ),
  'Zendesk?': type(ZendeskMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Zendesk. '),
  ),
  'EventBridge?': type(EventBridgeMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Amazon EventBridge. '),
  ),
  'Upsolver?': type(UpsolverMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Upsolver. '),
  ),
  'CustomerProfiles?': type(CustomerProfilesMetadataSchema).and(
    type('unknown').describe(
      ' The connector metadata specific to Amazon Connect Customer Profiles. ',
    ),
  ),
  'Honeycode?': type(HoneycodeMetadataSchema).and(
    type('unknown').describe(' The connector metadata specific to Amazon Honeycode. '),
  ),
  'SAPOData?': SAPODataMetadataSchema,
  'Pardot?': type(PardotMetadataSchema).and(
    type('unknown').describe('The connector metadata specific to Salesforce Pardot.'),
  ),
}).describe(
  ' A structure to specify connector-specific metadata such as <code>oAuthScopes</code>, <code>supportedRegions</code>, <code>privateLinkServiceUrl</code>, and so on. ',
)

export type ConnectorMetadata = typeof ConnectorMetadataSchema.infer

export const ConnectorLabelSchema = type('string')
  .and(/[a-zA-Z0-9][\w!@#.-]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectorLabel = typeof ConnectorLabelSchema.infer

export const ConnectorDescriptionSchema = type('string')
  .and(/[\w!@#\-.?,\s]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ConnectorDescription = typeof ConnectorDescriptionSchema.infer

export const ConnectorOwnerSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectorOwner = typeof ConnectorOwnerSchema.infer

export const ConnectorNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectorName = typeof ConnectorNameSchema.infer

export const ConnectorVersionSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectorVersion = typeof ConnectorVersionSchema.infer

export const ARNSchema = type('string')
  .and(/arn:aws:.*:.*:[0-9]+:.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ARN = typeof ARNSchema.infer

export const ConnectorModeSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectorMode = typeof ConnectorModeSchema.infer

export const ConnectorModeListSchema = type(ConnectorModeSchema).array()

export type ConnectorModeList = typeof ConnectorModeListSchema.infer

export const TokenUrlListSchema = type(TokenUrlSchema).array()

export type TokenUrlList = typeof TokenUrlListSchema.infer

export const AuthCodeUrlListSchema = type(AuthCodeUrlSchema).array()

export type AuthCodeUrlList = typeof AuthCodeUrlListSchema.infer

export const OAuth2GrantTypeSupportedListSchema = type(OAuth2GrantTypeSchema).array()

export type OAuth2GrantTypeSupportedList = typeof OAuth2GrantTypeSupportedListSchema.infer

export const LabelSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Label = typeof LabelSchema.infer

export const DescriptionSchema = type('string')
  .and(/[\s\w\/!@#+=.-]*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Description = typeof DescriptionSchema.infer

export const ConnectorSuppliedValueSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectorSuppliedValue = typeof ConnectorSuppliedValueSchema.infer

export const ConnectorSuppliedValueListSchema = type(ConnectorSuppliedValueSchema).array()

export type ConnectorSuppliedValueList = typeof ConnectorSuppliedValueListSchema.infer

export const OAuth2CustomPropTypeSchema = type("'TOKEN_URL' | 'AUTH_URL'")

export type OAuth2CustomPropType = typeof OAuth2CustomPropTypeSchema.infer

export const OAuth2CustomParameterSchema = type({
  'key?': type(KeySchema).and(
    type('unknown').describe(
      'The key of the custom parameter required for OAuth 2.0 authentication.',
    ),
  ),
  'isRequired?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the custom parameter for OAuth 2.0 authentication is required.',
    ),
  ),
  'label?': type(LabelSchema).and(
    type('unknown').describe(
      'The label of the custom parameter used for OAuth 2.0 authentication.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description about the custom parameter used for OAuth 2.0 authentication.',
    ),
  ),
  'isSensitiveField?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether this authentication custom parameter is a sensitive field.',
    ),
  ),
  'connectorSuppliedValues?': type(ConnectorSuppliedValueListSchema).and(
    type('unknown').describe(
      'Contains default values for this authentication parameter that are supplied by the connector.',
    ),
  ),
  'type?': type(OAuth2CustomPropTypeSchema).and(
    type('unknown').describe(
      'Indicates whether custom parameter is used with TokenUrl or AuthUrl.',
    ),
  ),
}).describe('Custom parameter required for OAuth 2.0 authentication.')

export type OAuth2CustomParameter = typeof OAuth2CustomParameterSchema.infer

export const OAuth2CustomPropertiesListSchema = type(OAuth2CustomParameterSchema).array()

export type OAuth2CustomPropertiesList = typeof OAuth2CustomPropertiesListSchema.infer

export const OAuth2DefaultsSchema = type({
  'oauthScopes?': type(OAuthScopeListSchema).and(
    type('unknown').describe('OAuth 2.0 scopes that the connector supports.'),
  ),
  'tokenUrls?': type(TokenUrlListSchema).and(
    type('unknown').describe('Token URLs that can be used for OAuth 2.0 authentication.'),
  ),
  'authCodeUrls?': type(AuthCodeUrlListSchema).and(
    type('unknown').describe('Auth code URLs that can be used for OAuth 2.0 authentication.'),
  ),
  'oauth2GrantTypesSupported?': type(OAuth2GrantTypeSupportedListSchema).and(
    type('unknown').describe('OAuth 2.0 grant types supported by the connector.'),
  ),
  'oauth2CustomProperties?': type(OAuth2CustomPropertiesListSchema).and(
    type('unknown').describe('List of custom parameters required for OAuth 2.0 authentication.'),
  ),
}).describe('Contains the default values required for OAuth 2.0 authentication.')

export type OAuth2Defaults = typeof OAuth2DefaultsSchema.infer

export const AuthParameterSchema = type({
  'key?': type(KeySchema).and(
    type('unknown').describe('The authentication key required to authenticate with the connector.'),
  ),
  'isRequired?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether this authentication parameter is required.'),
  ),
  'label?': type(LabelSchema).and(
    type('unknown').describe('Label used for authentication parameter.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description about the authentication parameter.'),
  ),
  'isSensitiveField?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether this authentication parameter is a sensitive field.',
    ),
  ),
  'connectorSuppliedValues?': type(ConnectorSuppliedValueListSchema).and(
    type('unknown').describe(
      'Contains default values for this authentication parameter that are supplied by the connector.',
    ),
  ),
}).describe('Information about required authentication parameters.')

export type AuthParameter = typeof AuthParameterSchema.infer

export const AuthParameterListSchema = type(AuthParameterSchema).array()

export type AuthParameterList = typeof AuthParameterListSchema.infer

export const CustomAuthConfigSchema = type({
  'customAuthenticationType?': type(CustomAuthenticationTypeSchema).and(
    type('unknown').describe('The authentication type that the custom connector uses.'),
  ),
  'authParameters?': type(AuthParameterListSchema).and(
    type('unknown').describe(
      'Information about authentication parameters required for authentication.',
    ),
  ),
}).describe('Configuration information required for custom authentication.')

export type CustomAuthConfig = typeof CustomAuthConfigSchema.infer

export const CustomAuthConfigListSchema = type(CustomAuthConfigSchema).array()

export type CustomAuthConfigList = typeof CustomAuthConfigListSchema.infer

export const AuthenticationConfigSchema = type({
  'isBasicAuthSupported?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether basic authentication is supported by the connector.',
    ),
  ),
  'isApiKeyAuthSupported?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether API key authentication is supported by the connector',
    ),
  ),
  'isOAuth2Supported?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether OAuth 2.0 authentication is supported by the connector.',
    ),
  ),
  'isCustomAuthSupported?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether custom authentication is supported by the connector',
    ),
  ),
  'oAuth2Defaults?': type(OAuth2DefaultsSchema).and(
    type('unknown').describe('Contains the default values required for OAuth 2.0 authentication.'),
  ),
  'customAuthConfigs?': type(CustomAuthConfigListSchema).and(
    type('unknown').describe('Contains information required for custom authentication.'),
  ),
}).describe('Contains information about the authentication config that the connector supports.')

export type AuthenticationConfig = typeof AuthenticationConfigSchema.infer

export const ConnectorRuntimeSettingDataTypeSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectorRuntimeSettingDataType = typeof ConnectorRuntimeSettingDataTypeSchema.infer

export const ConnectorRuntimeSettingScopeSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectorRuntimeSettingScope = typeof ConnectorRuntimeSettingScopeSchema.infer

export const ConnectorSuppliedValueOptionListSchema = type(ConnectorSuppliedValueSchema).array()

export type ConnectorSuppliedValueOptionList = typeof ConnectorSuppliedValueOptionListSchema.infer

export const ConnectorRuntimeSettingSchema = type({
  'key?': type(KeySchema).and(
    type('unknown').describe('Contains value information about the connector runtime setting.'),
  ),
  'dataType?': type(ConnectorRuntimeSettingDataTypeSchema).and(
    type('unknown').describe('Data type of the connector runtime setting.'),
  ),
  'isRequired?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether this connector runtime setting is required.'),
  ),
  'label?': type(LabelSchema).and(
    type('unknown').describe('A label used for connector runtime setting.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description about the connector runtime setting.'),
  ),
  'scope?': type(ConnectorRuntimeSettingScopeSchema).and(
    type('unknown').describe('Indicates the scope of the connector runtime setting.'),
  ),
  'connectorSuppliedValueOptions?': type(ConnectorSuppliedValueOptionListSchema).and(
    type('unknown').describe(
      'Contains default values for the connector runtime setting that are supplied by the connector.',
    ),
  ),
}).describe(
  'Contains information about the connector runtime settings that are required for flow execution.',
)

export type ConnectorRuntimeSetting = typeof ConnectorRuntimeSettingSchema.infer

export const ConnectorRuntimeSettingListSchema = type(ConnectorRuntimeSettingSchema).array()

export type ConnectorRuntimeSettingList = typeof ConnectorRuntimeSettingListSchema.infer

export const SupportedApiVersionSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SupportedApiVersion = typeof SupportedApiVersionSchema.infer

export const SupportedApiVersionListSchema = type(SupportedApiVersionSchema).array()

export type SupportedApiVersionList = typeof SupportedApiVersionListSchema.infer

export const OperatorsSchema = type.enumerated(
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
)

export type Operators = typeof OperatorsSchema.infer

export const SupportedOperatorListSchema = type(OperatorsSchema).array()

export type SupportedOperatorList = typeof SupportedOperatorListSchema.infer

export const SupportedWriteOperationListSchema = type(WriteOperationTypeSchema).array()

export type SupportedWriteOperationList = typeof SupportedWriteOperationListSchema.infer

export const ConnectorProvisioningTypeSchema = type("'LAMBDA'").describe(
  'The type of provisioning that the connector supports, such as Lambda.',
)

export type ConnectorProvisioningType = typeof ConnectorProvisioningTypeSchema.infer

export const LambdaConnectorProvisioningConfigSchema = type({
  lambdaArn: type(ARNSchema).and(
    type('unknown').describe('Lambda ARN of the connector being registered.'),
  ),
}).describe(
  'Contains information about the configuration of the lambda which is being registered as the connector.',
)

export type LambdaConnectorProvisioningConfig = typeof LambdaConnectorProvisioningConfigSchema.infer

export const ConnectorProvisioningConfigSchema = type({
  'lambda?': type(LambdaConnectorProvisioningConfigSchema).and(
    type('unknown').describe(
      'Contains information about the configuration of the lambda which is being registered as the connector.',
    ),
  ),
}).describe('Contains information about the configuration of the connector being registered.')

export type ConnectorProvisioningConfig = typeof ConnectorProvisioningConfigSchema.infer

export const LogoURLSchema = type('string')
  .and(/^(https?|ftp|file):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type LogoURL = typeof LogoURLSchema.infer

export const RegisteredBySchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type RegisteredBy = typeof RegisteredBySchema.infer

export const ConnectorConfigurationSchema = type({
  'canUseAsSource?': type(BooleanSchema).and(
    type('unknown').describe(' Specifies whether the connector can be used as a source. '),
  ),
  'canUseAsDestination?': type(BooleanSchema).and(
    type('unknown').describe(' Specifies whether the connector can be used as a destination. '),
  ),
  'supportedDestinationConnectors?': type(ConnectorTypeListSchema).and(
    type('unknown').describe(' Lists the connectors that are available for use as destinations. '),
  ),
  'supportedSchedulingFrequencies?': type(SchedulingFrequencyTypeListSchema).and(
    type('unknown').describe(' Specifies the supported flow frequency for that connector. '),
  ),
  'isPrivateLinkEnabled?': type(BooleanSchema).and(
    type('unknown').describe(' Specifies if PrivateLink is enabled for that connector. '),
  ),
  'isPrivateLinkEndpointUrlRequired?': type(BooleanSchema).and(
    type('unknown').describe(' Specifies if a PrivateLink endpoint URL is required. '),
  ),
  'supportedTriggerTypes?': type(TriggerTypeListSchema).and(
    type('unknown').describe(' Specifies the supported trigger types for the flow. '),
  ),
  'connectorMetadata?': type(ConnectorMetadataSchema).and(
    type('unknown').describe(
      ' Specifies connector-specific metadata such as <code>oAuthScopes</code>, <code>supportedRegions</code>, <code>privateLinkServiceUrl</code>, and so on. ',
    ),
  ),
  'connectorType?': type(ConnectorTypeSchema).and(type('unknown').describe('The connector type.')),
  'connectorLabel?': type(ConnectorLabelSchema).and(
    type('unknown').describe('The label used for registering the connector.'),
  ),
  'connectorDescription?': type(ConnectorDescriptionSchema).and(
    type('unknown').describe('A description about the connector.'),
  ),
  'connectorOwner?': type(ConnectorOwnerSchema).and(
    type('unknown').describe('The owner who developed the connector.'),
  ),
  'connectorName?': type(ConnectorNameSchema).and(type('unknown').describe('The connector name.')),
  'connectorVersion?': type(ConnectorVersionSchema).and(
    type('unknown').describe('The connector version.'),
  ),
  'connectorArn?': type(ARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the registered connector.'),
  ),
  'connectorModes?': type(ConnectorModeListSchema).and(
    type('unknown').describe('The connection modes that the connector supports.'),
  ),
  'authenticationConfig?': type(AuthenticationConfigSchema).and(
    type('unknown').describe('The authentication config required for the connector.'),
  ),
  'connectorRuntimeSettings?': type(ConnectorRuntimeSettingListSchema).and(
    type('unknown').describe('The required connector runtime settings.'),
  ),
  'supportedApiVersions?': type(SupportedApiVersionListSchema).and(
    type('unknown').describe('A list of API versions that are supported by the connector.'),
  ),
  'supportedOperators?': type(SupportedOperatorListSchema).and(
    type('unknown').describe('A list of operators supported by the connector.'),
  ),
  'supportedWriteOperations?': type(SupportedWriteOperationListSchema).and(
    type('unknown').describe('A list of write operations supported by the connector.'),
  ),
  'connectorProvisioningType?': type(ConnectorProvisioningTypeSchema).and(
    type('unknown').describe('The provisioning type used to register the connector.'),
  ),
  'connectorProvisioningConfig?': type(ConnectorProvisioningConfigSchema).and(
    type('unknown').describe('The configuration required for registering the connector.'),
  ),
  'logoURL?': type(LogoURLSchema).and(type('unknown').describe('Logo URL of the connector.')),
  'registeredAt?': type(DateSchema).and(
    type('unknown').describe('The date on which the connector was registered.'),
  ),
  'registeredBy?': type(RegisteredBySchema).and(
    type('unknown').describe('Information about who registered the connector.'),
  ),
}).describe(' The configuration settings related to a given connector. ')

export type ConnectorConfiguration = typeof ConnectorConfigurationSchema.infer

export const DescribeConnectorResponseSchema = type({
  'connectorConfiguration?': type(ConnectorConfigurationSchema).and(
    type('unknown').describe('Configuration info of all the connectors that the user requested.'),
  ),
})

export type DescribeConnectorResponse = typeof DescribeConnectorResponseSchema.infer

export const IdentifierSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Identifier = typeof IdentifierSchema.infer

export const FieldTypeSchema = type('string')

export type FieldType = typeof FieldTypeSchema.infer

export const FilterOperatorListSchema = type(OperatorSchema).array()

export type FilterOperatorList = typeof FilterOperatorListSchema.infer

export const ValueSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Value = typeof ValueSchema.infer

export const SupportedValueListSchema = type(ValueSchema).array()

export type SupportedValueList = typeof SupportedValueListSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const RangeSchema = type({
  'maximum?': type(DoubleSchema).and(
    type('unknown').describe('Maximum value supported by the field.'),
  ),
  'minimum?': type(DoubleSchema).and(
    type('unknown').describe('Minimum value supported by the field.'),
  ),
}).describe('The range of values that the property supports.')

export type Range = typeof RangeSchema.infer

export const FieldTypeDetailsSchema = type({
  fieldType: type(FieldTypeSchema).and(
    type('unknown').describe(' The type of field, such as string, integer, date, and so on. '),
  ),
  filterOperators: type(FilterOperatorListSchema).and(
    type('unknown').describe(' The list of operators supported by a field. '),
  ),
  'supportedValues?': type(SupportedValueListSchema).and(
    type('unknown').describe(
      ' The list of values that a field can contain. For example, a Boolean <code>fieldType</code> can have two values: "true" and "false". ',
    ),
  ),
  'valueRegexPattern?': type(StringSchema).and(
    type('unknown').describe('The regular expression pattern for the field name.'),
  ),
  'supportedDateFormat?': type(StringSchema).and(
    type('unknown').describe('The date format that the field supports.'),
  ),
  'fieldValueRange?': type(RangeSchema).and(
    type('unknown').describe('The range of values this field can hold.'),
  ),
  'fieldLengthRange?': type(RangeSchema).and(
    type('unknown').describe("This is the allowable length range for this field's value."),
  ),
}).describe(
  ' Contains details regarding the supported field type and the operators that can be applied for filtering. ',
)

export type FieldTypeDetails = typeof FieldTypeDetailsSchema.infer

export const SupportedFieldTypeDetailsSchema = type({
  v1: type(FieldTypeDetailsSchema).and(
    type('unknown').describe(
      ' The initial supported version for <code>fieldType</code>. If this is later changed to a different version, v2 will be introduced. ',
    ),
  ),
}).describe(
  ' Contains details regarding all the supported <code>FieldTypes</code> and their corresponding <code>filterOperators</code> and <code>supportedValues</code>. ',
)

export type SupportedFieldTypeDetails = typeof SupportedFieldTypeDetailsSchema.infer

export const SourceFieldPropertiesSchema = type({
  'isRetrievable?': type(BooleanSchema).and(
    type('unknown').describe(' Indicates whether the field can be returned in a search result. '),
  ),
  'isQueryable?': type(BooleanSchema).and(
    type('unknown').describe(' Indicates if the field can be queried. '),
  ),
  'isTimestampFieldForIncrementalQueries?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if this timestamp field can be used for incremental queries.',
    ),
  ),
}).describe(
  ' The properties that can be applied to a field when the connector is being used as a source. ',
)

export type SourceFieldProperties = typeof SourceFieldPropertiesSchema.infer

export const DestinationFieldPropertiesSchema = type({
  'isCreatable?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies if the destination field can be created by the current user. ',
    ),
  ),
  'isNullable?': type(BooleanSchema).and(
    type('unknown').describe(' Specifies if the destination field can have a null value. '),
  ),
  'isUpsertable?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies if the flow run can either insert new rows in the destination field if they do not already exist, or update them if they do. ',
    ),
  ),
  'isUpdatable?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies whether the field can be updated during an <code>UPDATE</code> or <code>UPSERT</code> write operation. ',
    ),
  ),
  'isDefaultedOnCreate?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the field can use the default value during a Create operation.',
    ),
  ),
  'supportedWriteOperations?': type(SupportedWriteOperationListSchema).and(
    type('unknown').describe(
      ' A list of supported write operations. For each write operation listed, this field can be used in <code>idFieldNames</code> when that write operation is present as a destination option. ',
    ),
  ),
}).describe(
  ' The properties that can be applied to a field when connector is being used as a destination. ',
)

export type DestinationFieldProperties = typeof DestinationFieldPropertiesSchema.infer

export const ConnectorEntityFieldSchema = type({
  identifier: type(IdentifierSchema).and(
    type('unknown').describe(' The unique identifier of the connector field. '),
  ),
  'parentIdentifier?': type(IdentifierSchema).and(
    type('unknown').describe('The parent identifier of the connector field.'),
  ),
  'label?': type(LabelSchema).and(
    type('unknown').describe(' The label applied to a connector entity field. '),
  ),
  'isPrimaryKey?': type(BooleanSchema).and(
    type('unknown').describe(
      'Booelan value that indicates whether this field can be used as a primary key.',
    ),
  ),
  'defaultValue?': type(StringSchema).and(
    type('unknown').describe('Default value that can be assigned to this field.'),
  ),
  'isDeprecated?': type(BooleanSchema).and(
    type('unknown').describe(
      'Booelan value that indicates whether this field is deprecated or not.',
    ),
  ),
  'supportedFieldTypeDetails?': type(SupportedFieldTypeDetailsSchema).and(
    type('unknown').describe(
      ' Contains details regarding the supported <code>FieldType</code>, including the corresponding <code>filterOperators</code> and <code>supportedValues</code>. ',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' A description of the connector entity field. '),
  ),
  'sourceProperties?': type(SourceFieldPropertiesSchema).and(
    type('unknown').describe(
      ' The properties that can be applied to a field when the connector is being used as a source. ',
    ),
  ),
  'destinationProperties?': type(DestinationFieldPropertiesSchema).and(
    type('unknown').describe(
      ' The properties applied to a field when the connector is being used as a destination. ',
    ),
  ),
  'customProperties?': type(CustomPropertiesSchema).and(
    type('unknown').describe(
      'A map that has specific properties related to the ConnectorEntityField.',
    ),
  ),
}).describe(
  ' Describes the data model of a connector field. For example, for an <i>account</i> entity, the fields would be <i>account name</i>, <i>account ID</i>, and so on. ',
)

export type ConnectorEntityField = typeof ConnectorEntityFieldSchema.infer

export const ConnectorEntityFieldListSchema = type(ConnectorEntityFieldSchema).array()

export type ConnectorEntityFieldList = typeof ConnectorEntityFieldListSchema.infer

export const DescribeConnectorEntityResponseSchema = type({
  connectorEntityFields: type(ConnectorEntityFieldListSchema).and(
    type('unknown').describe(
      ' Describes the fields for that connector entity. For example, for an <i>account</i> entity, the fields would be <i>account name</i>, <i>account ID</i>, and so on. ',
    ),
  ),
})

export type DescribeConnectorEntityResponse = typeof DescribeConnectorEntityResponseSchema.infer

export const ConnectionModeSchema = type("'Public' | 'Private'")

export type ConnectionMode = typeof ConnectionModeSchema.infer

export const PrivateConnectionProvisioningStatusSchema = type("'FAILED' | 'PENDING' | 'CREATED'")

export type PrivateConnectionProvisioningStatus =
  typeof PrivateConnectionProvisioningStatusSchema.infer

export const PrivateConnectionProvisioningFailureMessageSchema = type('string')
  .and(/[\s\w\/!@#+=.-]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PrivateConnectionProvisioningFailureMessage =
  typeof PrivateConnectionProvisioningFailureMessageSchema.infer

export const PrivateConnectionProvisioningFailureCauseSchema = type(
  "'CONNECTOR_AUTHENTICATION' | 'CONNECTOR_SERVER' | 'INTERNAL_SERVER' | 'ACCESS_DENIED' | 'VALIDATION'",
)

export type PrivateConnectionProvisioningFailureCause =
  typeof PrivateConnectionProvisioningFailureCauseSchema.infer

export const PrivateConnectionProvisioningStateSchema = type({
  'status?': type(PrivateConnectionProvisioningStatusSchema).and(
    type('unknown').describe(' Specifies the private connection provisioning status. '),
  ),
  'failureMessage?': type(PrivateConnectionProvisioningFailureMessageSchema).and(
    type('unknown').describe(' Specifies the private connection provisioning failure reason. '),
  ),
  'failureCause?': type(PrivateConnectionProvisioningFailureCauseSchema).and(
    type('unknown').describe(' Specifies the private connection provisioning failure cause. '),
  ),
}).describe(' Specifies the private connection provisioning state. ')

export type PrivateConnectionProvisioningState =
  typeof PrivateConnectionProvisioningStateSchema.infer

export const ConnectorProfileSchema = type({
  'connectorProfileArn?': type(ConnectorProfileArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the connector profile. '),
  ),
  'connectorProfileName?': type(ConnectorProfileNameSchema).and(
    type('unknown').describe(
      ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
    ),
  ),
  'connectorType?': type(ConnectorTypeSchema).and(
    type('unknown').describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
  ),
  'connectorLabel?': type(ConnectorLabelSchema).and(
    type('unknown').describe('The label for the connector profile being created.'),
  ),
  'connectionMode?': type(ConnectionModeSchema).and(
    type('unknown').describe(' Indicates the connection mode and if it is public or private. '),
  ),
  'credentialsArn?': type(ARNSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the connector profile credentials. ',
    ),
  ),
  'connectorProfileProperties?': type(ConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties of the profile configuration. '),
  ),
  'createdAt?': type(DateSchema).and(
    type('unknown').describe(' Specifies when the connector profile was created. '),
  ),
  'lastUpdatedAt?': type(DateSchema).and(
    type('unknown').describe(' Specifies when the connector profile was last updated. '),
  ),
  'privateConnectionProvisioningState?': type(PrivateConnectionProvisioningStateSchema).and(
    type('unknown').describe(' Specifies the private connection provisioning state. '),
  ),
}).describe(
  ' Describes an instance of a connector. This includes the provided name, credentials ARN, connection-mode, and so on. To keep the API intuitive and extensible, the fields that are common to all types of connector profiles are explicitly specified at the top level. The rest of the connector-specific properties are available via the <code>connectorProfileProperties</code> field. ',
)

export type ConnectorProfile = typeof ConnectorProfileSchema.infer

export const ConnectorProfileDetailListSchema = type(ConnectorProfileSchema).array()

export type ConnectorProfileDetailList = typeof ConnectorProfileDetailListSchema.infer

export const NextTokenSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const DescribeConnectorProfilesResponseSchema = type({
  'connectorProfileDetails?': type(ConnectorProfileDetailListSchema).and(
    type('unknown').describe(
      ' Returns information about the connector profiles associated with the flow. ',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' The pagination token for the next page of data. If <code>nextToken=null</code>, this means that all records have been fetched. ',
    ),
  ),
})

export type DescribeConnectorProfilesResponse = typeof DescribeConnectorProfilesResponseSchema.infer

export const ConnectorConfigurationsMapSchema = type({ '[string]': ConnectorConfigurationSchema })

export type ConnectorConfigurationsMap = typeof ConnectorConfigurationsMapSchema.infer

export const ApplicationTypeSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ApplicationType = typeof ApplicationTypeSchema.infer

export const ConnectorDetailSchema = type({
  'connectorDescription?': type(ConnectorDescriptionSchema).and(
    type('unknown').describe('A description about the registered connector.'),
  ),
  'connectorName?': type(ConnectorNameSchema).and(
    type('unknown').describe('The name of the connector.'),
  ),
  'connectorOwner?': type(ConnectorOwnerSchema).and(
    type('unknown').describe('The owner of the connector.'),
  ),
  'connectorVersion?': type(ConnectorVersionSchema).and(
    type('unknown').describe('The connector version.'),
  ),
  'applicationType?': type(ApplicationTypeSchema).and(
    type('unknown').describe('The application type of the connector.'),
  ),
  'connectorType?': type(ConnectorTypeSchema).and(type('unknown').describe('The connector type.')),
  'connectorLabel?': type(ConnectorLabelSchema).and(
    type('unknown').describe('A label used for the connector.'),
  ),
  'registeredAt?': type(DateSchema).and(
    type('unknown').describe('The time at which the connector was registered.'),
  ),
  'registeredBy?': type(RegisteredBySchema).and(
    type('unknown').describe('The user who registered the connector.'),
  ),
  'connectorProvisioningType?': type(ConnectorProvisioningTypeSchema).and(
    type('unknown').describe('The provisioning type that the connector uses.'),
  ),
  'connectorModes?': type(ConnectorModeListSchema).and(
    type('unknown').describe('The connection mode that the connector supports.'),
  ),
}).describe('Information about the registered connector.')

export type ConnectorDetail = typeof ConnectorDetailSchema.infer

export const ConnectorListSchema = type(ConnectorDetailSchema).array()

export type ConnectorList = typeof ConnectorListSchema.infer

export const DescribeConnectorsResponseSchema = type({
  'connectorConfigurations?': type(ConnectorConfigurationsMapSchema).and(
    type('unknown').describe(
      ' The configuration that is applied to the connectors used in the flow. ',
    ),
  ),
  'connectors?': type(ConnectorListSchema).and(
    type('unknown').describe('Information about the connectors supported in Amazon AppFlow.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The pagination token for the next page of data. '),
  ),
})

export type DescribeConnectorsResponse = typeof DescribeConnectorsResponseSchema.infer

export const FlowDescriptionSchema = type('string')
  .and(/[\w!@#\-.?,\s]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type FlowDescription = typeof FlowDescriptionSchema.infer

export const FlowNameSchema = type('string')
  .and(/[a-zA-Z0-9][\w!@#.-]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type FlowName = typeof FlowNameSchema.infer

export const KMSArnSchema = type('string')
  .and(/arn:aws:kms:.*:[0-9]+:.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KMSArn = typeof KMSArnSchema.infer

export const FlowStatusMessageSchema = type('string')
  .and(/[\s\w\/!@#+=.-]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type FlowStatusMessage = typeof FlowStatusMessageSchema.infer

export const SourceFlowConfigSchema = type({
  connectorType: type(ConnectorTypeSchema).and(
    type('unknown').describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
  ),
  'apiVersion?': type(ApiVersionSchema).and(
    type('unknown').describe(
      "The API version of the connector when it's used as a source in the flow.",
    ),
  ),
  'connectorProfileName?': type(ConnectorProfileNameSchema).and(
    type('unknown').describe(
      ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
    ),
  ),
  sourceConnectorProperties: type(SourceConnectorPropertiesSchema).and(
    type('unknown').describe(
      ' Specifies the information that is required to query a particular source connector. ',
    ),
  ),
  'incrementalPullConfig?': type(IncrementalPullConfigSchema).and(
    type('unknown').describe(
      ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
    ),
  ),
}).describe(
  ' Contains information about the configuration of the source connector used in the flow. ',
)

export type SourceFlowConfig = typeof SourceFlowConfigSchema.infer

export const DestinationFlowConfigListSchema = type(DestinationFlowConfigSchema).array()

export type DestinationFlowConfigList = typeof DestinationFlowConfigListSchema.infer

export const MostRecentExecutionMessageSchema = type('string')
  .and(/[\w!@#\-.?,\s]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type MostRecentExecutionMessage = typeof MostRecentExecutionMessageSchema.infer

export const ExecutionStatusSchema = type("'InProgress' | 'Successful' | 'Error'")

export type ExecutionStatus = typeof ExecutionStatusSchema.infer

export const ExecutionDetailsSchema = type({
  'mostRecentExecutionMessage?': type(MostRecentExecutionMessageSchema).and(
    type('unknown').describe(' Describes the details of the most recent flow run. '),
  ),
  'mostRecentExecutionTime?': type(DateSchema).and(
    type('unknown').describe(' Specifies the time of the most recent flow run. '),
  ),
  'mostRecentExecutionStatus?': type(ExecutionStatusSchema).and(
    type('unknown').describe(' Specifies the status of the most recent flow run. '),
  ),
}).describe(
  ' Describes the details of the flow run, including the timestamp, status, and message. ',
)

export type ExecutionDetails = typeof ExecutionDetailsSchema.infer

export const TriggerConfigSchema = type({
  triggerType: type(TriggerTypeSchema).and(
    type('unknown').describe(
      ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
    ),
  ),
  'triggerProperties?': type(TriggerPropertiesSchema).and(
    type('unknown').describe(
      ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
    ),
  ),
}).describe(
  ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
)

export type TriggerConfig = typeof TriggerConfigSchema.infer

export const TasksSchema = type(TaskSchema).array()

export type Tasks = typeof TasksSchema.infer

export const CreatedBySchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type CreatedBy = typeof CreatedBySchema.infer

export const UpdatedBySchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type UpdatedBy = typeof UpdatedBySchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const MetadataCatalogConfigSchema = type({
  'glueDataCatalog?': type(GlueDataCatalogConfigSchema).and(
    type('unknown').describe(
      'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
    ),
  ),
}).describe(
  'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
)

export type MetadataCatalogConfig = typeof MetadataCatalogConfigSchema.infer

export const CatalogTypeSchema = type("'GLUE'")

export type CatalogType = typeof CatalogTypeSchema.infer

export const RegistrationOutputSchema = type({
  'message?': type(StringSchema).and(
    type('unknown').describe(
      'Explains the status of the registration attempt from Amazon AppFlow. If the attempt fails, the message explains why.',
    ),
  ),
  'result?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates the number of resources that Amazon AppFlow created or updated. Possible resources include metadata tables and data partitions.',
    ),
  ),
  'status?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      'Indicates the status of the registration attempt from Amazon AppFlow.',
    ),
  ),
}).describe(
  "<p>Describes the status of an attempt from Amazon AppFlow to register a resource.</p> <p>When you run a flow that you've configured to use a metadata catalog, Amazon AppFlow registers a metadata table and data partitions with that catalog. This operation provides the status of that registration attempt. The operation also indicates how many related resources Amazon AppFlow created or updated.</p>",
)

export type RegistrationOutput = typeof RegistrationOutputSchema.infer

export const MetadataCatalogDetailSchema = type({
  'catalogType?': type(CatalogTypeSchema).and(
    type('unknown').describe(
      '<p>The type of metadata catalog that Amazon AppFlow used for the associated flow run. This parameter returns the following value:</p> <dl> <dt>GLUE</dt> <dd> <p>The metadata catalog is provided by the Glue Data Catalog. Glue includes the Glue Data Catalog as a component.</p> </dd> </dl>',
    ),
  ),
  'tableName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the table that stores the metadata for the associated flow run. The table stores metadata that represents the data that the flow transferred. Amazon AppFlow stores the table in the metadata catalog.',
    ),
  ),
  'tableRegistrationOutput?': type(RegistrationOutputSchema).and(
    type('unknown').describe(
      'Describes the status of the attempt from Amazon AppFlow to register the metadata table with the metadata catalog. Amazon AppFlow creates or updates this table for the associated flow run.',
    ),
  ),
  'partitionRegistrationOutput?': type(RegistrationOutputSchema).and(
    type('unknown').describe(
      "Describes the status of the attempt from Amazon AppFlow to register the data partitions with the metadata catalog. The data partitions organize the flow output into a hierarchical path, such as a folder path in an S3 bucket. Amazon AppFlow creates the partitions (if they don't already exist) based on your flow configuration.",
    ),
  ),
}).describe(
  'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
)

export type MetadataCatalogDetail = typeof MetadataCatalogDetailSchema.infer

export const MetadataCatalogDetailsSchema = type(MetadataCatalogDetailSchema).array()

export type MetadataCatalogDetails = typeof MetadataCatalogDetailsSchema.infer

export const DescribeFlowResponseSchema = type({
  'flowArn?': type(FlowArnSchema).and(
    type('unknown').describe(" The flow's Amazon Resource Name (ARN). "),
  ),
  'description?': type(FlowDescriptionSchema).and(
    type('unknown').describe(' A description of the flow. '),
  ),
  'flowName?': type(FlowNameSchema).and(
    type('unknown').describe(
      ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    ),
  ),
  'kmsArn?': type(KMSArnSchema).and(
    type('unknown').describe(
      " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
    ),
  ),
  'flowStatus?': type(FlowStatusSchema).and(
    type('unknown').describe(' Indicates the current status of the flow. '),
  ),
  'flowStatusMessage?': type(FlowStatusMessageSchema).and(
    type('unknown').describe(
      ' Contains an error message if the flow status is in a suspended or error state. This applies only to scheduled or event-triggered flows. ',
    ),
  ),
  'sourceFlowConfig?': type(SourceFlowConfigSchema).and(
    type('unknown').describe(
      ' The configuration that controls how Amazon AppFlow retrieves data from the source connector. ',
    ),
  ),
  'destinationFlowConfigList?': type(DestinationFlowConfigListSchema).and(
    type('unknown').describe(
      ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
    ),
  ),
  'lastRunExecutionDetails?': type(ExecutionDetailsSchema).and(
    type('unknown').describe(' Describes the details of the most recent flow run. '),
  ),
  'triggerConfig?': type(TriggerConfigSchema).and(
    type('unknown').describe(' The trigger settings that determine how and when the flow runs. '),
  ),
  'tasks?': type(TasksSchema).and(
    type('unknown').describe(
      ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
    ),
  ),
  'createdAt?': type(DateSchema).and(
    type('unknown').describe(' Specifies when the flow was created. '),
  ),
  'lastUpdatedAt?': type(DateSchema).and(
    type('unknown').describe(' Specifies when the flow was last updated. '),
  ),
  'createdBy?': type(CreatedBySchema).and(
    type('unknown').describe(' The ARN of the user who created the flow. '),
  ),
  'lastUpdatedBy?': type(UpdatedBySchema).and(
    type('unknown').describe(
      ' Specifies the user name of the account that performed the most recent update. ',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      ' The tags used to organize, track, or control access for your flow. ',
    ),
  ),
  'metadataCatalogConfig?': type(MetadataCatalogConfigSchema).and(
    type('unknown').describe(
      "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
    ),
  ),
  'lastRunMetadataCatalogDetails?': type(MetadataCatalogDetailsSchema).and(
    type('unknown').describe(
      'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
    ),
  ),
  'schemaVersion?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The version number of your data schema. Amazon AppFlow assigns this version number. The version number increases by one when you change any of the following settings in your flow configuration:</p> <ul> <li> <p>Source-to-destination field mappings</p> </li> <li> <p>Field data types</p> </li> <li> <p>Partition keys</p> </li> </ul>',
    ),
  ),
})

export type DescribeFlowResponse = typeof DescribeFlowResponseSchema.infer

export const ExecutionIdSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ExecutionId = typeof ExecutionIdSchema.infer

export const ExecutionMessageSchema = type('string')
  .and(/[\s\w\/!@#+=.-]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ExecutionMessage = typeof ExecutionMessageSchema.infer

export const ErrorInfoSchema = type({
  'putFailuresCount?': type(LongSchema).and(
    type('unknown').describe(' Specifies the failure count for the attempted flow. '),
  ),
  'executionMessage?': type(ExecutionMessageSchema).and(
    type('unknown').describe(' Specifies the error message that appears if a flow fails. '),
  ),
}).describe(
  ' Provides details in the event of a failed flow, including the failure count and the related error messages. ',
)

export type ErrorInfo = typeof ErrorInfoSchema.infer

export const ExecutionResultSchema = type({
  'errorInfo?': type(ErrorInfoSchema).and(
    type('unknown').describe(' Provides any error message information related to the flow run. '),
  ),
  'bytesProcessed?': type(LongSchema).and(
    type('unknown').describe(' The total number of bytes processed by the flow run. '),
  ),
  'bytesWritten?': type(LongSchema).and(
    type('unknown').describe(' The total number of bytes written as a result of the flow run. '),
  ),
  'recordsProcessed?': type(LongSchema).and(
    type('unknown').describe(' The number of records processed in the flow run. '),
  ),
}).describe(' Specifies the end result of the flow run. ')

export type ExecutionResult = typeof ExecutionResultSchema.infer

export const ExecutionRecordSchema = type({
  'executionId?': type(ExecutionIdSchema).and(
    type('unknown').describe(' Specifies the identifier of the given flow run. '),
  ),
  'executionStatus?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      ' Specifies the flow run status and whether it is in progress, has completed successfully, or has failed. ',
    ),
  ),
  'executionResult?': type(ExecutionResultSchema).and(
    type('unknown').describe(' Describes the result of the given flow run. '),
  ),
  'startedAt?': type(DateSchema).and(
    type('unknown').describe(' Specifies the start time of the flow run. '),
  ),
  'lastUpdatedAt?': type(DateSchema).and(
    type('unknown').describe(' Specifies the time of the most recent update. '),
  ),
  'dataPullStartTime?': type(DateSchema).and(
    type('unknown').describe(
      ' The timestamp that determines the first new or updated record to be transferred in the flow run. ',
    ),
  ),
  'dataPullEndTime?': type(DateSchema).and(
    type('unknown').describe(
      ' The timestamp that indicates the last new or updated record to be transferred in the flow run. ',
    ),
  ),
  'metadataCatalogDetails?': type(MetadataCatalogDetailsSchema).and(
    type('unknown').describe(
      'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
    ),
  ),
}).describe(' Specifies information about the past flow run instances for a given flow. ')

export type ExecutionRecord = typeof ExecutionRecordSchema.infer

export const FlowExecutionListSchema = type(ExecutionRecordSchema).array()

export type FlowExecutionList = typeof FlowExecutionListSchema.infer

export const DescribeFlowExecutionRecordsResponseSchema = type({
  'flowExecutions?': type(FlowExecutionListSchema).and(
    type('unknown').describe(' Returns a list of all instances when this flow was run. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The pagination token for the next page of data. '),
  ),
})

export type DescribeFlowExecutionRecordsResponse =
  typeof DescribeFlowExecutionRecordsResponseSchema.infer

export const ConnectorEntitySchema = type({
  name: type(NameSchema).and(type('unknown').describe(' The name of the connector entity. ')),
  'label?': type(LabelSchema).and(
    type('unknown').describe(' The label applied to the connector entity. '),
  ),
  'hasNestedEntities?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies whether the connector entity is a parent or a category and has more entities nested underneath it. If another call is made with <code>entitiesPath = "the_current_entity_name_with_hasNestedEntities_true"</code>, then it returns the nested entities underneath it. This provides a way to retrieve all supported entities in a recursive fashion. ',
    ),
  ),
}).describe(
  ' The high-level entity that can be queried in Amazon AppFlow. For example, a Salesforce entity might be an <i>Account</i> or <i>Opportunity</i>, whereas a ServiceNow entity might be an <i>Incident</i>. ',
)

export type ConnectorEntity = typeof ConnectorEntitySchema.infer

export const ConnectorEntityListSchema = type(ConnectorEntitySchema).array()

export type ConnectorEntityList = typeof ConnectorEntityListSchema.infer

export const ConnectorEntityMapSchema = type({ '[string]': ConnectorEntityListSchema })

export type ConnectorEntityMap = typeof ConnectorEntityMapSchema.infer

export const ListConnectorEntitiesResponseSchema = type({
  connectorEntityMap: type(ConnectorEntityMapSchema).and(
    type('unknown').describe(
      " The response of <code>ListConnectorEntities</code> lists entities grouped by category. This map's key represents the group name, and its value contains the list of entities belonging to that group. ",
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that you specify in your next <code>ListConnectorEntities</code> operation to get the next page of results in paginated response. The <code>ListConnectorEntities</code> operation provides this token if the response is too big for the page size.',
    ),
  ),
})

export type ListConnectorEntitiesResponse = typeof ListConnectorEntitiesResponseSchema.infer

export const ListConnectorsResponseSchema = type({
  'connectors?': type(ConnectorListSchema).and(
    type('unknown').describe(
      'Contains information about the connectors supported by Amazon AppFlow.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token for the next page of data. If nextToken=null, this means that all records have been fetched.',
    ),
  ),
})

export type ListConnectorsResponse = typeof ListConnectorsResponseSchema.infer

export const FlowDefinitionSchema = type({
  'flowArn?': type(FlowArnSchema).and(
    type('unknown').describe(" The flow's Amazon Resource Name (ARN). "),
  ),
  'description?': type(FlowDescriptionSchema).and(
    type('unknown').describe(' A user-entered description of the flow. '),
  ),
  'flowName?': type(FlowNameSchema).and(
    type('unknown').describe(
      ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    ),
  ),
  'flowStatus?': type(FlowStatusSchema).and(
    type('unknown').describe(' Indicates the current status of the flow. '),
  ),
  'sourceConnectorType?': type(ConnectorTypeSchema).and(
    type('unknown').describe(
      ' Specifies the source connector type, such as Salesforce, Amazon S3, Amplitude, and so on. ',
    ),
  ),
  'sourceConnectorLabel?': type(ConnectorLabelSchema).and(
    type('unknown').describe('The label of the source connector in the flow.'),
  ),
  'destinationConnectorType?': type(ConnectorTypeSchema).and(
    type('unknown').describe(
      ' Specifies the destination connector type, such as Salesforce, Amazon S3, Amplitude, and so on. ',
    ),
  ),
  'destinationConnectorLabel?': type(ConnectorLabelSchema).and(
    type('unknown').describe('The label of the destination connector in the flow.'),
  ),
  'triggerType?': type(TriggerTypeSchema).and(
    type('unknown').describe(
      ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
    ),
  ),
  'createdAt?': type(DateSchema).and(
    type('unknown').describe(' Specifies when the flow was created. '),
  ),
  'lastUpdatedAt?': type(DateSchema).and(
    type('unknown').describe(' Specifies when the flow was last updated. '),
  ),
  'createdBy?': type(CreatedBySchema).and(
    type('unknown').describe(' The ARN of the user who created the flow. '),
  ),
  'lastUpdatedBy?': type(UpdatedBySchema).and(
    type('unknown').describe(
      ' Specifies the account user name that most recently updated the flow. ',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      ' The tags used to organize, track, or control access for your flow. ',
    ),
  ),
  'lastRunExecutionDetails?': type(ExecutionDetailsSchema).and(
    type('unknown').describe(' Describes the details of the most recent flow run. '),
  ),
}).describe(
  ' The properties of the flow, such as its source, destination, trigger type, and so on. ',
)

export type FlowDefinition = typeof FlowDefinitionSchema.infer

export const FlowListSchema = type(FlowDefinitionSchema).array()

export type FlowList = typeof FlowListSchema.infer

export const ListFlowsResponseSchema = type({
  'flows?': type(FlowListSchema).and(
    type('unknown').describe(' The list of flows associated with your account. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The pagination token for next page of data. '),
  ),
})

export type ListFlowsResponse = typeof ListFlowsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      ' The tags used to organize, track, or control access for your flow. ',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const RegisterConnectorResponseSchema = type({
  'connectorArn?': type(ARNSchema).and(
    type('unknown').describe('The ARN of the connector being registered.'),
  ),
})

export type RegisterConnectorResponse = typeof RegisterConnectorResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const StartFlowResponseSchema = type({
  'flowArn?': type(FlowArnSchema).and(
    type('unknown').describe(" The flow's Amazon Resource Name (ARN). "),
  ),
  'flowStatus?': type(FlowStatusSchema).and(
    type('unknown').describe(' Indicates the current status of the flow. '),
  ),
  'executionId?': type(ExecutionIdSchema).and(
    type('unknown').describe(
      ' Returns the internal execution ID of an on-demand flow when the flow is started. For scheduled or event-triggered flows, this value is null. ',
    ),
  ),
})

export type StartFlowResponse = typeof StartFlowResponseSchema.infer

export const StopFlowResponseSchema = type({
  'flowArn?': type(FlowArnSchema).and(
    type('unknown').describe(" The flow's Amazon Resource Name (ARN). "),
  ),
  'flowStatus?': type(FlowStatusSchema).and(
    type('unknown').describe(' Indicates the current status of the flow. '),
  ),
})

export type StopFlowResponse = typeof StopFlowResponseSchema.infer

export const UnsupportedOperationExceptionSchema = type('unknown')

export type UnsupportedOperationException = typeof UnsupportedOperationExceptionSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UnregisterConnectorResponseSchema = type({})

export type UnregisterConnectorResponse = typeof UnregisterConnectorResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateConnectorProfileResponseSchema = type({
  'connectorProfileArn?': type(ConnectorProfileArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the connector profile. '),
  ),
})

export type UpdateConnectorProfileResponse = typeof UpdateConnectorProfileResponseSchema.infer

export const UpdateConnectorRegistrationResponseSchema = type({
  'connectorArn?': type(ARNSchema).and(
    type('unknown').describe('The ARN of the connector being updated.'),
  ),
})

export type UpdateConnectorRegistrationResponse =
  typeof UpdateConnectorRegistrationResponseSchema.infer

export const UpdateFlowResponseSchema = type({
  'flowStatus?': type(FlowStatusSchema).and(
    type('unknown').describe('Indicates the current status of the flow. '),
  ),
})

export type UpdateFlowResponse = typeof UpdateFlowResponseSchema.infer

export const ClientTokenSchema = type('string')
  .and(/[ -~]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const ConnectorProfileConfigSchema = type({
  connectorProfileProperties: type(ConnectorProfilePropertiesSchema).and(
    type('unknown').describe(' The connector-specific properties of the profile configuration. '),
  ),
  'connectorProfileCredentials?': type(ConnectorProfileCredentialsSchema).and(
    type('unknown').describe(' The connector-specific credentials required by each connector. '),
  ),
}).describe(
  ' Defines the connector-specific configuration and credentials for the connector profile. ',
)

export type ConnectorProfileConfig = typeof ConnectorProfileConfigSchema.infer

export const ConnectorProfileNameListSchema = type(type(ConnectorProfileNameSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ConnectorProfileNameList = typeof ConnectorProfileNameListSchema.infer

export const CreateConnectorProfileRequestSchema = type({
  connectorProfileName: type(ConnectorProfileNameSchema).and(
    type('unknown').describe(
      ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your Amazon Web Services account. ',
    ),
  ),
  'kmsArn?': type(KMSArnSchema).and(
    type('unknown').describe(
      " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
    ),
  ),
  connectorType: type(ConnectorTypeSchema).and(
    type('unknown').describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
  ),
  'connectorLabel?': type(ConnectorLabelSchema).and(
    type('unknown').describe(
      'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
    ),
  ),
  connectionMode: type(ConnectionModeSchema).and(
    type('unknown').describe(
      ' Indicates the connection mode and specifies whether it is public or private. Private flows use Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without exposing it to the public internet. ',
    ),
  ),
  connectorProfileConfig: type(ConnectorProfileConfigSchema).and(
    type('unknown').describe(' Defines the connector-specific configuration and credentials. '),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateConnectorProfile</code>. The token is active for 8 hours.</p>",
    ),
  ),
})

export type CreateConnectorProfileRequest = typeof CreateConnectorProfileRequestSchema.infer

export const CreateFlowRequestSchema = type({
  flowName: type(FlowNameSchema).and(
    type('unknown').describe(
      ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    ),
  ),
  'description?': type(FlowDescriptionSchema).and(
    type('unknown').describe(' A description of the flow you want to create. '),
  ),
  'kmsArn?': type(KMSArnSchema).and(
    type('unknown').describe(
      " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
    ),
  ),
  triggerConfig: type(TriggerConfigSchema).and(
    type('unknown').describe(' The trigger settings that determine how and when the flow runs. '),
  ),
  sourceFlowConfig: type(SourceFlowConfigSchema).and(
    type('unknown').describe(
      ' The configuration that controls how Amazon AppFlow retrieves data from the source connector. ',
    ),
  ),
  destinationFlowConfigList: type(DestinationFlowConfigListSchema).and(
    type('unknown').describe(
      ' The configuration that controls how Amazon AppFlow places data in the destination connector. ',
    ),
  ),
  tasks: type(TasksSchema).and(
    type('unknown').describe(
      ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      ' The tags used to organize, track, or control access for your flow. ',
    ),
  ),
  'metadataCatalogConfig?': type(MetadataCatalogConfigSchema).and(
    type('unknown').describe(
      "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateFlow</code>. The token is active for 8 hours.</p>",
    ),
  ),
})

export type CreateFlowRequest = typeof CreateFlowRequestSchema.infer

export const CredentialsMapKeySchema = type('string')
  .and(/[\w]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CredentialsMapKey = typeof CredentialsMapKeySchema.infer

export const CustomPropertyKeySchema = type('string')
  .and(/[\w]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CustomPropertyKey = typeof CustomPropertyKeySchema.infer

export const DeleteConnectorProfileRequestSchema = type({
  connectorProfileName: type(ConnectorProfileNameSchema).and(
    type('unknown').describe(
      ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
    ),
  ),
  'forceDelete?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
    ),
  ),
})

export type DeleteConnectorProfileRequest = typeof DeleteConnectorProfileRequestSchema.infer

export const DeleteFlowRequestSchema = type({
  flowName: type(FlowNameSchema).and(
    type('unknown').describe(
      ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    ),
  ),
  'forceDelete?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
    ),
  ),
})

export type DeleteFlowRequest = typeof DeleteFlowRequestSchema.infer

export const DescribeConnectorEntityRequestSchema = type({
  connectorEntityName: type(EntityNameSchema).and(
    type('unknown').describe(' The entity name for that connector. '),
  ),
  'connectorType?': type(ConnectorTypeSchema).and(
    type('unknown').describe(
      ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
    ),
  ),
  'connectorProfileName?': type(ConnectorProfileNameSchema).and(
    type('unknown').describe(
      ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
    ),
  ),
  'apiVersion?': type(ApiVersionSchema).and(
    type('unknown').describe("The version of the API that's used by the connector."),
  ),
})

export type DescribeConnectorEntityRequest = typeof DescribeConnectorEntityRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeConnectorProfilesRequestSchema = type({
  'connectorProfileNames?': type(ConnectorProfileNameListSchema).and(
    type('unknown').describe(
      ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
    ),
  ),
  'connectorType?': type(ConnectorTypeSchema).and(
    type('unknown').describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
  ),
  'connectorLabel?': type(ConnectorLabelSchema).and(
    type('unknown').describe(
      'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The pagination token for the next page of data. '),
  ),
})

export type DescribeConnectorProfilesRequest = typeof DescribeConnectorProfilesRequestSchema.infer

export const DescribeConnectorRequestSchema = type({
  connectorType: type(ConnectorTypeSchema).and(
    type('unknown').describe(
      'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
    ),
  ),
  'connectorLabel?': type(ConnectorLabelSchema).and(
    type('unknown').describe(
      'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
    ),
  ),
})

export type DescribeConnectorRequest = typeof DescribeConnectorRequestSchema.infer

export const DescribeConnectorsRequestSchema = type({
  'connectorTypes?': type(ConnectorTypeListSchema).and(
    type('unknown').describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items that should be returned in the result set. The default is 20.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The pagination token for the next page of data. '),
  ),
})

export type DescribeConnectorsRequest = typeof DescribeConnectorsRequestSchema.infer

export const DescribeFlowExecutionRecordsRequestSchema = type({
  flowName: type(FlowNameSchema).and(
    type('unknown').describe(
      ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The pagination token for the next page of data. '),
  ),
})

export type DescribeFlowExecutionRecordsRequest =
  typeof DescribeFlowExecutionRecordsRequestSchema.infer

export const DescribeFlowRequestSchema = type({
  flowName: type(FlowNameSchema).and(
    type('unknown').describe(
      ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    ),
  ),
})

export type DescribeFlowRequest = typeof DescribeFlowRequestSchema.infer

export const EntitiesPathSchema = type('string')
  .and(/[\s\w\/!@#+=,.-]*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type EntitiesPath = typeof EntitiesPathSchema.infer

export const GroupSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Group = typeof GroupSchema.infer

export const ListEntitiesMaxResultsSchema = type('number.integer >= 1 & number.integer <= 10000')

export type ListEntitiesMaxResults = typeof ListEntitiesMaxResultsSchema.infer

export const ListConnectorEntitiesRequestSchema = type({
  'connectorProfileName?': type(ConnectorProfileNameSchema).and(
    type('unknown').describe(
      ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
    ),
  ),
  'connectorType?': type(ConnectorTypeSchema).and(
    type('unknown').describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
  ),
  'entitiesPath?': type(EntitiesPathSchema).and(
    type('unknown').describe(
      ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
    ),
  ),
  'apiVersion?': type(ApiVersionSchema).and(
    type('unknown').describe("The version of the API that's used by the connector."),
  ),
  'maxResults?': type(ListEntitiesMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items that the operation returns in the response.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
    ),
  ),
})

export type ListConnectorEntitiesRequest = typeof ListConnectorEntitiesRequestSchema.infer

export const ListConnectorsRequestSchema = type({
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations).',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The pagination token for the next page of data.'),
  ),
})

export type ListConnectorsRequest = typeof ListConnectorsRequestSchema.infer

export const ListFlowsRequestSchema = type({
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      ' Specifies the maximum number of items that should be returned in the result set. ',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The pagination token for next page of data. '),
  ),
})

export type ListFlowsRequest = typeof ListFlowsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const OperatorPropertiesKeysSchema = type.enumerated(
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
)

export type OperatorPropertiesKeys = typeof OperatorPropertiesKeysSchema.infer

export const ProfilePropertyKeySchema = type('string')
  .and(/[\w]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ProfilePropertyKey = typeof ProfilePropertyKeySchema.infer

export const RegisterConnectorRequestSchema = type({
  'connectorLabel?': type(ConnectorLabelSchema).and(
    type('unknown').describe(
      ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe("A description about the connector that's being registered."),
  ),
  'connectorProvisioningType?': type(ConnectorProvisioningTypeSchema).and(
    type('unknown').describe(
      'The provisioning type of the connector. Currently the only supported value is LAMBDA. ',
    ),
  ),
  'connectorProvisioningConfig?': type(ConnectorProvisioningConfigSchema).and(
    type('unknown').describe(
      'The provisioning type of the connector. Currently the only supported value is LAMBDA.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
    ),
  ),
})

export type RegisterConnectorRequest = typeof RegisterConnectorRequestSchema.infer

export const StartFlowRequestSchema = type({
  flowName: type(FlowNameSchema).and(
    type('unknown').describe(
      ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>StartFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs for flows that run on a schedule or based on an event. However, the error doesn't occur for flows that run on demand. You set the conditions that initiate your flow for the <code>triggerConfig</code> parameter.</p> <p>If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>StartFlow</code>. The token is active for 8 hours.</p>",
    ),
  ),
})

export type StartFlowRequest = typeof StartFlowRequestSchema.infer

export const StopFlowRequestSchema = type({
  flowName: type(FlowNameSchema).and(
    type('unknown').describe(
      ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    ),
  ),
})

export type StopFlowRequest = typeof StopFlowRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      ' The tags used to organize, track, or control access for your flow. ',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UnregisterConnectorRequestSchema = type({
  connectorLabel: type(ConnectorLabelSchema).and(
    type('unknown').describe(
      'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
    ),
  ),
  'forceDelete?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
    ),
  ),
})

export type UnregisterConnectorRequest = typeof UnregisterConnectorRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateConnectorProfileRequestSchema = type({
  connectorProfileName: type(ConnectorProfileNameSchema).and(
    type('unknown').describe(
      ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
    ),
  ),
  connectionMode: type(ConnectionModeSchema).and(
    type('unknown').describe(' Indicates the connection mode and if it is public or private. '),
  ),
  connectorProfileConfig: type(ConnectorProfileConfigSchema).and(
    type('unknown').describe(
      ' Defines the connector-specific profile configuration and credentials. ',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
    ),
  ),
})

export type UpdateConnectorProfileRequest = typeof UpdateConnectorProfileRequestSchema.infer

export const UpdateConnectorRegistrationRequestSchema = type({
  connectorLabel: type(ConnectorLabelSchema).and(
    type('unknown').describe(
      'The name of the connector. The name is unique for each connector registration in your AWS account.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      "A description about the update that you're applying to the connector.",
    ),
  ),
  'connectorProvisioningConfig?': ConnectorProvisioningConfigSchema,
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorRegistration</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorRegistration</code>. The token is active for 8 hours.</p>",
    ),
  ),
})

export type UpdateConnectorRegistrationRequest =
  typeof UpdateConnectorRegistrationRequestSchema.infer

export const UpdateFlowRequestSchema = type({
  flowName: type(FlowNameSchema).and(
    type('unknown').describe(
      ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    ),
  ),
  'description?': type(FlowDescriptionSchema).and(
    type('unknown').describe(' A description of the flow. '),
  ),
  triggerConfig: type(TriggerConfigSchema).and(
    type('unknown').describe(' The trigger settings that determine how and when the flow runs. '),
  ),
  sourceFlowConfig: SourceFlowConfigSchema,
  destinationFlowConfigList: type(DestinationFlowConfigListSchema).and(
    type('unknown').describe(
      ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
    ),
  ),
  tasks: type(TasksSchema).and(
    type('unknown').describe(
      ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
    ),
  ),
  'metadataCatalogConfig?': type(MetadataCatalogConfigSchema).and(
    type('unknown').describe(
      "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateFlow</code>. The token is active for 8 hours.</p>",
    ),
  ),
})

export type UpdateFlowRequest = typeof UpdateFlowRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postCreateConnectorProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      connectorProfileName: type('string')
        .and(/[\w\/!@#+=.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your Amazon Web Services account. ',
        ),
      'kmsArn?': type('string')
        .and(/arn:aws:kms:.*:[0-9]+:.*/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        ),
      connectorType: type
        .enumerated(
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
        )
        .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      'connectorLabel?': type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
      connectionMode: type("'Public' | 'Private'").describe(
        ' Indicates the connection mode and specifies whether it is public or private. Private flows use Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without exposing it to the public internet. ',
      ),
      connectorProfileConfig: type({
        'connectorProfileProperties?': type(ConnectorProfilePropertiesSchema).and(
          type('unknown').describe(
            ' The connector-specific properties of the profile configuration. ',
          ),
        ),
        'connectorProfileCredentials?': type(ConnectorProfileCredentialsSchema).and(
          type('unknown').describe(
            ' The connector-specific credentials required by each connector. ',
          ),
        ),
      }).describe(
        ' Defines the connector-specific configuration and credentials for the connector profile. ',
      ),
      'clientToken?': type('string')
        .and(/[ -~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateConnectorProfile</code>. The token is active for 8 hours.</p>",
        ),
    })['~standard'],
  },
  response: { '~standard': CreateConnectorProfileResponseSchema['~standard'] },
})

export const postCreateFlowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      flowName: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      'description?': type('string')
        .and(/[\w!@#\-.?,\s]*/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(' A description of the flow you want to create. '),
      'kmsArn?': type('string')
        .and(/arn:aws:kms:.*:[0-9]+:.*/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        ),
      triggerConfig: type({
        'triggerType?': type(TriggerTypeSchema).and(
          type('unknown').describe(
            ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
          ),
        ),
        'triggerProperties?': type(TriggerPropertiesSchema).and(
          type('unknown').describe(
            ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
          ),
        ),
      }).describe(
        ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
      ),
      sourceFlowConfig: type({
        'connectorType?': type(ConnectorTypeSchema).and(
          type('unknown').describe(
            ' The type of connector, such as Salesforce, Amplitude, and so on. ',
          ),
        ),
        'apiVersion?': type(ApiVersionSchema).and(
          type('unknown').describe(
            "The API version of the connector when it's used as a source in the flow.",
          ),
        ),
        'connectorProfileName?': type(ConnectorProfileNameSchema).and(
          type('unknown').describe(
            ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
          ),
        ),
        'sourceConnectorProperties?': type(SourceConnectorPropertiesSchema).and(
          type('unknown').describe(
            ' Specifies the information that is required to query a particular source connector. ',
          ),
        ),
        'incrementalPullConfig?': type(IncrementalPullConfigSchema).and(
          type('unknown').describe(
            ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
          ),
        ),
      }).describe(
        ' Contains information about the configuration of the source connector used in the flow. ',
      ),
      destinationFlowConfigList: type(DestinationFlowConfigSchema)
        .array()
        .describe(
          ' The configuration that controls how Amazon AppFlow places data in the destination connector. ',
        ),
      tasks: type(TaskSchema)
        .array()
        .describe(
          ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        ' The tags used to organize, track, or control access for your flow. ',
      ),
      'metadataCatalogConfig?': type({
        'glueDataCatalog?': type(GlueDataCatalogConfigSchema).and(
          type('unknown').describe(
            'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
          ),
        ),
      }).describe(
        'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
      ),
      'clientToken?': type('string')
        .and(/[ -~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateFlow</code>. The token is active for 8 hours.</p>",
        ),
    })['~standard'],
  },
  response: { '~standard': CreateFlowResponseSchema['~standard'] },
})

export const postDeleteConnectorProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      connectorProfileName: type('string')
        .and(/[\w\/!@#+=.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
        ),
      'forceDelete?': type('boolean').describe(
        ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
      ),
    })['~standard'],
  },
  response: { '~standard': DeleteConnectorProfileResponseSchema['~standard'] },
})

export const postDeleteFlowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      flowName: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      'forceDelete?': type('boolean').describe(
        ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
      ),
    })['~standard'],
  },
  response: { '~standard': DeleteFlowResponseSchema['~standard'] },
})

export const postDescribeConnectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      connectorType: type
        .enumerated(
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
        )
        .describe(
          'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
        ),
      'connectorLabel?': type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
    })['~standard'],
  },
  response: { '~standard': DescribeConnectorResponseSchema['~standard'] },
})

export const postDescribeConnectorEntityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      connectorEntityName: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(' The entity name for that connector. '),
      'connectorType?': type
        .enumerated(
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
        )
        .describe(' The type of connector application, such as Salesforce, Amplitude, and so on. '),
      'connectorProfileName?': type('string')
        .and(/[\w\/!@#+=.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        ),
      'apiVersion?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The version of the API that's used by the connector."),
    })['~standard'],
  },
  response: { '~standard': DescribeConnectorEntityResponseSchema['~standard'] },
})

export const postDescribeConnectorProfilesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'connectorProfileNames?': type(type(ConnectorProfileNameSchema).array())
        .and(type('0 <= unknown[] <= 100'))
        .describe(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        ),
      'connectorType?': type
        .enumerated(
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
        )
        .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      'connectorLabel?': type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
      ),
      'nextToken?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(' The pagination token for the next page of data. '),
    })['~standard'],
  },
  response: { '~standard': DescribeConnectorProfilesResponseSchema['~standard'] },
})

export const postDescribeConnectorsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'connectorTypes?': type(type(ConnectorTypeSchema).array())
        .and(type('0 <= unknown[] <= 100'))
        .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of items that should be returned in the result set. The default is 20.',
      ),
      'nextToken?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(' The pagination token for the next page of data. '),
    })['~standard'],
  },
  response: { '~standard': DescribeConnectorsResponseSchema['~standard'] },
})

export const postDescribeFlowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      flowName: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
    })['~standard'],
  },
  response: { '~standard': DescribeFlowResponseSchema['~standard'] },
})

export const postDescribeFlowExecutionRecordsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      flowName: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
      ),
      'nextToken?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(' The pagination token for the next page of data. '),
    })['~standard'],
  },
  response: { '~standard': DescribeFlowExecutionRecordsResponseSchema['~standard'] },
})

export const postListConnectorEntitiesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'connectorProfileName?': type('string')
        .and(/[\w\/!@#+=.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
        ),
      'connectorType?': type
        .enumerated(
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
        )
        .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      'entitiesPath?': type('string')
        .and(/[\s\w\/!@#+=,.-]*/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
        ),
      'apiVersion?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The version of the API that's used by the connector."),
      'maxResults?': type('number.integer >= 1 & number.integer <= 10000').describe(
        'The maximum number of items that the operation returns in the response.',
      ),
      'nextToken?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListConnectorEntitiesResponseSchema['~standard'] },
})

export const postListConnectorsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations).',
      ),
      'nextToken?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The pagination token for the next page of data.'),
    })['~standard'],
  },
  response: { '~standard': ListConnectorsResponseSchema['~standard'] },
})

export const postListFlowsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        ' Specifies the maximum number of items that should be returned in the result set. ',
      ),
      'nextToken?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(' The pagination token for next page of data. '),
    })['~standard'],
  },
  response: { '~standard': ListFlowsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/arn:aws:.*:.*:[0-9]+:.*/)
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/arn:aws:.*:.*:[0-9]+:.*/)
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        ' The tags used to organize, track, or control access for your flow. ',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/arn:aws:.*:.*:[0-9]+:.*/)
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postRegisterConnectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'connectorLabel?': type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        ),
      'description?': type('string')
        .and(/[\s\w\/!@#+=.-]*/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe("A description about the connector that's being registered."),
      'connectorProvisioningType?': type("'LAMBDA'").describe(
        'The type of provisioning that the connector supports, such as Lambda.',
      ),
      'connectorProvisioningConfig?': type({
        'lambda?': type(LambdaConnectorProvisioningConfigSchema).and(
          type('unknown').describe(
            'Contains information about the configuration of the lambda which is being registered as the connector.',
          ),
        ),
      }).describe(
        'Contains information about the configuration of the connector being registered.',
      ),
      'clientToken?': type('string')
        .and(/[ -~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
        ),
    })['~standard'],
  },
  response: { '~standard': RegisterConnectorResponseSchema['~standard'] },
})

export const postStartFlowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      flowName: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      'clientToken?': type('string')
        .and(/[ -~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>StartFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs for flows that run on a schedule or based on an event. However, the error doesn't occur for flows that run on demand. You set the conditions that initiate your flow for the <code>triggerConfig</code> parameter.</p> <p>If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>StartFlow</code>. The token is active for 8 hours.</p>",
        ),
    })['~standard'],
  },
  response: { '~standard': StartFlowResponseSchema['~standard'] },
})

export const postStopFlowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      flowName: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
    })['~standard'],
  },
  response: { '~standard': StopFlowResponseSchema['~standard'] },
})

export const postUnregisterConnectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      connectorLabel: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        ),
      'forceDelete?': type('boolean').describe(
        'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
      ),
    })['~standard'],
  },
  response: { '~standard': UnregisterConnectorResponseSchema['~standard'] },
})

export const postUpdateConnectorProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      connectorProfileName: type('string')
        .and(/[\w\/!@#+=.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        ),
      connectionMode: type("'Public' | 'Private'").describe(
        ' Indicates the connection mode and if it is public or private. ',
      ),
      connectorProfileConfig: type({
        'connectorProfileProperties?': type(ConnectorProfilePropertiesSchema).and(
          type('unknown').describe(
            ' The connector-specific properties of the profile configuration. ',
          ),
        ),
        'connectorProfileCredentials?': type(ConnectorProfileCredentialsSchema).and(
          type('unknown').describe(
            ' The connector-specific credentials required by each connector. ',
          ),
        ),
      }).describe(
        ' Defines the connector-specific configuration and credentials for the connector profile. ',
      ),
      'clientToken?': type('string')
        .and(/[ -~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateConnectorProfileResponseSchema['~standard'] },
})

export const postUpdateConnectorRegistrationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      connectorLabel: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The name of the connector. The name is unique for each connector registration in your AWS account.',
        ),
      'description?': type('string')
        .and(/[\s\w\/!@#+=.-]*/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe("A description about the update that you're applying to the connector."),
      'connectorProvisioningConfig?': type({
        'lambda?': type(LambdaConnectorProvisioningConfigSchema).and(
          type('unknown').describe(
            'Contains information about the configuration of the lambda which is being registered as the connector.',
          ),
        ),
      }).describe(
        'Contains information about the configuration of the connector being registered.',
      ),
      'clientToken?': type('string')
        .and(/[ -~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorRegistration</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorRegistration</code>. The token is active for 8 hours.</p>",
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateConnectorRegistrationResponseSchema['~standard'] },
})

export const postUpdateFlowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      flowName: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      'description?': type('string')
        .and(/[\w!@#\-.?,\s]*/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(' A description of the flow. '),
      triggerConfig: type({
        'triggerType?': type(TriggerTypeSchema).and(
          type('unknown').describe(
            ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
          ),
        ),
        'triggerProperties?': type(TriggerPropertiesSchema).and(
          type('unknown').describe(
            ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
          ),
        ),
      }).describe(
        ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
      ),
      sourceFlowConfig: type({
        'connectorType?': type(ConnectorTypeSchema).and(
          type('unknown').describe(
            ' The type of connector, such as Salesforce, Amplitude, and so on. ',
          ),
        ),
        'apiVersion?': type(ApiVersionSchema).and(
          type('unknown').describe(
            "The API version of the connector when it's used as a source in the flow.",
          ),
        ),
        'connectorProfileName?': type(ConnectorProfileNameSchema).and(
          type('unknown').describe(
            ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
          ),
        ),
        'sourceConnectorProperties?': type(SourceConnectorPropertiesSchema).and(
          type('unknown').describe(
            ' Specifies the information that is required to query a particular source connector. ',
          ),
        ),
        'incrementalPullConfig?': type(IncrementalPullConfigSchema).and(
          type('unknown').describe(
            ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
          ),
        ),
      }).describe(
        ' Contains information about the configuration of the source connector used in the flow. ',
      ),
      destinationFlowConfigList: type(DestinationFlowConfigSchema)
        .array()
        .describe(
          ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
        ),
      tasks: type(TaskSchema)
        .array()
        .describe(
          ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
        ),
      'metadataCatalogConfig?': type({
        'glueDataCatalog?': type(GlueDataCatalogConfigSchema).and(
          type('unknown').describe(
            'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
          ),
        ),
      }).describe(
        'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
      ),
      'clientToken?': type('string')
        .and(/[ -~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateFlow</code>. The token is active for 8 hours.</p>",
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateFlowResponseSchema['~standard'] },
})
