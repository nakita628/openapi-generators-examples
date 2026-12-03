import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ConnectorProfileArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:appflow:.*:[0-9]+:.*/),
  v.maxCodePoints(512),
)

export type ConnectorProfileArn = v.InferOutput<typeof ConnectorProfileArnSchema>

export const CreateConnectorProfileResponseSchema = v.partial(
  v.object({
    connectorProfileArn: v.intersect([
      ConnectorProfileArnSchema,
      v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the connector profile. ')),
    ]),
  }),
)

export type CreateConnectorProfileResponse = v.InferOutput<
  typeof CreateConnectorProfileResponseSchema
>

export const AmplitudeConnectorProfilePropertiesSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector-specific profile properties required when using Amplitude. '),
)

export type AmplitudeConnectorProfileProperties = v.InferOutput<
  typeof AmplitudeConnectorProfilePropertiesSchema
>

export const InstanceUrlSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type InstanceUrl = v.InferOutput<typeof InstanceUrlSchema>

export const DatadogConnectorProfilePropertiesSchema = v.pipe(
  v.object({
    instanceUrl: v.intersect([
      InstanceUrlSchema,
      v.pipe(v.any(), v.description(' The location of the Datadog resource. ')),
    ]),
  }),
  v.description(' The connector-specific profile properties required by Datadog. '),
)

export type DatadogConnectorProfileProperties = v.InferOutput<
  typeof DatadogConnectorProfilePropertiesSchema
>

export const DynatraceConnectorProfilePropertiesSchema = v.pipe(
  v.object({
    instanceUrl: v.intersect([
      InstanceUrlSchema,
      v.pipe(v.any(), v.description(' The location of the Dynatrace resource. ')),
    ]),
  }),
  v.description(' The connector-specific profile properties required by Dynatrace. '),
)

export type DynatraceConnectorProfileProperties = v.InferOutput<
  typeof DynatraceConnectorProfilePropertiesSchema
>

export const GoogleAnalyticsConnectorProfilePropertiesSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector-specific profile properties required by Google Analytics. '),
)

export type GoogleAnalyticsConnectorProfileProperties = v.InferOutput<
  typeof GoogleAnalyticsConnectorProfilePropertiesSchema
>

export const HoneycodeConnectorProfilePropertiesSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector-specific properties required when using Amazon Honeycode. '),
)

export type HoneycodeConnectorProfileProperties = v.InferOutput<
  typeof HoneycodeConnectorProfilePropertiesSchema
>

export const InforNexusConnectorProfilePropertiesSchema = v.pipe(
  v.object({
    instanceUrl: v.intersect([
      InstanceUrlSchema,
      v.pipe(v.any(), v.description(' The location of the Infor Nexus resource. ')),
    ]),
  }),
  v.description(' The connector-specific profile properties required by Infor Nexus. '),
)

export type InforNexusConnectorProfileProperties = v.InferOutput<
  typeof InforNexusConnectorProfilePropertiesSchema
>

export const MarketoConnectorProfilePropertiesSchema = v.pipe(
  v.object({
    instanceUrl: v.intersect([
      InstanceUrlSchema,
      v.pipe(v.any(), v.description(' The location of the Marketo resource. ')),
    ]),
  }),
  v.description(' The connector-specific profile properties required when using Marketo. '),
)

export type MarketoConnectorProfileProperties = v.InferOutput<
  typeof MarketoConnectorProfilePropertiesSchema
>

export const DatabaseUrlSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type DatabaseUrl = v.InferOutput<typeof DatabaseUrlSchema>

export const BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type BucketName = v.InferOutput<typeof BucketNameSchema>

export const BucketPrefixSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(512))

export type BucketPrefix = v.InferOutput<typeof BucketPrefixSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:iam:.*:[0-9]+:.*/),
  v.maxCodePoints(512),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const DataApiRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:iam:.*:[0-9]+:.*/),
  v.maxCodePoints(512),
)

export type DataApiRoleArn = v.InferOutput<typeof DataApiRoleArnSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ClusterIdentifierSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type ClusterIdentifier = v.InferOutput<typeof ClusterIdentifierSchema>

export const WorkgroupNameSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type WorkgroupName = v.InferOutput<typeof WorkgroupNameSchema>

export const DatabaseNameSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type DatabaseName = v.InferOutput<typeof DatabaseNameSchema>

export const RedshiftConnectorProfilePropertiesSchema = v.pipe(
  v.object({
    databaseUrl: v.optional(
      v.intersect([
        DatabaseUrlSchema,
        v.pipe(v.any(), v.description(' The JDBC URL of the Amazon Redshift cluster. ')),
      ]),
    ),
    bucketName: v.intersect([
      BucketNameSchema,
      v.pipe(v.any(), v.description(' A name for the associated Amazon S3 bucket. ')),
    ]),
    bucketPrefix: v.optional(
      v.intersect([
        BucketPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
          ),
        ),
      ]),
    ),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) of IAM role that grants Amazon Redshift read-only access to Amazon S3. For more information, and for the polices that you attach to this role, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_service-role-policies.html#redshift-access-s3">Allow Amazon Redshift to access your Amazon AppFlow data in Amazon S3</a>.',
        ),
      ),
    ]),
    dataApiRoleArn: v.optional(
      v.intersect([
        DataApiRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM role that permits Amazon AppFlow to access your Amazon Redshift database through the Data API. For more information, and for the polices that you attach to this role, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_service-role-policies.html#access-redshift">Allow Amazon AppFlow to access Amazon Redshift databases with the Data API</a>.',
          ),
        ),
      ]),
    ),
    isRedshiftServerless: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the connector profile defines a connection to an Amazon Redshift Serverless data warehouse.',
          ),
        ),
      ]),
    ),
    clusterIdentifier: v.optional(
      v.intersect([
        ClusterIdentifierSchema,
        v.pipe(
          v.any(),
          v.description("The unique ID that's assigned to an Amazon Redshift cluster."),
        ),
      ]),
    ),
    workgroupName: v.optional(
      v.intersect([
        WorkgroupNameSchema,
        v.pipe(v.any(), v.description('The name of an Amazon Redshift workgroup.')),
      ]),
    ),
    databaseName: v.optional(
      v.intersect([
        DatabaseNameSchema,
        v.pipe(v.any(), v.description('The name of an Amazon Redshift database.')),
      ]),
    ),
  }),
  v.description(' The connector-specific profile properties when using Amazon Redshift. '),
)

export type RedshiftConnectorProfileProperties = v.InferOutput<
  typeof RedshiftConnectorProfilePropertiesSchema
>

export const SalesforceConnectorProfilePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      instanceUrl: v.intersect([
        InstanceUrlSchema,
        v.pipe(v.any(), v.description(' The location of the Salesforce resource. ')),
      ]),
      isSandboxEnvironment: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates whether the connector profile applies to a sandbox or production environment. ',
          ),
        ),
      ]),
      usePrivateLinkForMetadataAndAuthorization: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the connection mode for the connector profile is private, this parameter sets whether Amazon AppFlow uses the private network to send metadata and authorization calls to Salesforce. Amazon AppFlow sends private calls through Amazon Web Services PrivateLink. These calls travel through Amazon Web Services infrastructure without being exposed to the public internet.</p> <p>Set either of the following values:</p> <dl> <dt>true</dt> <dd> <p>Amazon AppFlow sends all calls to Salesforce over the private network.</p> <p>These private calls are:</p> <ul> <li> <p>Calls to get metadata about your Salesforce records. This metadata describes your Salesforce objects and their fields.</p> </li> <li> <p>Calls to get or refresh access tokens that allow Amazon AppFlow to access your Salesforce records.</p> </li> <li> <p>Calls to transfer your Salesforce records as part of a flow run.</p> </li> </ul> </dd> <dt>false</dt> <dd> <p>The default value. Amazon AppFlow sends some calls to Salesforce privately and other calls over the public internet.</p> <p>The public calls are: </p> <ul> <li> <p>Calls to get metadata about your Salesforce records.</p> </li> <li> <p>Calls to get or refresh access tokens.</p> </li> </ul> <p>The private calls are:</p> <ul> <li> <p>Calls to transfer your Salesforce records as part of a flow run.</p> </li> </ul> </dd> </dl>',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The connector-specific profile properties required when using Salesforce. '),
)

export type SalesforceConnectorProfileProperties = v.InferOutput<
  typeof SalesforceConnectorProfilePropertiesSchema
>

export const ServiceNowConnectorProfilePropertiesSchema = v.pipe(
  v.object({
    instanceUrl: v.intersect([
      InstanceUrlSchema,
      v.pipe(v.any(), v.description(' The location of the ServiceNow resource. ')),
    ]),
  }),
  v.description(' The connector-specific profile properties required when using ServiceNow. '),
)

export type ServiceNowConnectorProfileProperties = v.InferOutput<
  typeof ServiceNowConnectorProfilePropertiesSchema
>

export const SingularConnectorProfilePropertiesSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector-specific profile properties required when using Singular. '),
)

export type SingularConnectorProfileProperties = v.InferOutput<
  typeof SingularConnectorProfilePropertiesSchema
>

export const SlackConnectorProfilePropertiesSchema = v.pipe(
  v.object({
    instanceUrl: v.intersect([
      InstanceUrlSchema,
      v.pipe(v.any(), v.description(' The location of the Slack resource. ')),
    ]),
  }),
  v.description(' The connector-specific profile properties required when using Slack. '),
)

export type SlackConnectorProfileProperties = v.InferOutput<
  typeof SlackConnectorProfilePropertiesSchema
>

export const WarehouseSchema = v.pipe(v.string(), v.regex(/[\s\w\/!@#+=.-]*/), v.maxCodePoints(512))

export type Warehouse = v.InferOutput<typeof WarehouseSchema>

export const StageSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type Stage = v.InferOutput<typeof StageSchema>

export const PrivateLinkServiceNameSchema = v.pipe(
  v.string(),
  v.regex(/^$|com.amazonaws.vpce.[\w\/!:@#.\-]+/),
  v.maxCodePoints(512),
)

export type PrivateLinkServiceName = v.InferOutput<typeof PrivateLinkServiceNameSchema>

export const AccountNameSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type AccountName = v.InferOutput<typeof AccountNameSchema>

export const RegionSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(64))

export type Region = v.InferOutput<typeof RegionSchema>

export const SnowflakeConnectorProfilePropertiesSchema = v.pipe(
  v.object({
    warehouse: v.intersect([
      WarehouseSchema,
      v.pipe(v.any(), v.description(' The name of the Snowflake warehouse. ')),
    ]),
    stage: v.intersect([
      StageSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the Amazon S3 stage that was created while setting up an Amazon S3 stage in the Snowflake account. This is written in the following format: &lt; Database&gt;&lt; Schema&gt;&lt;Stage Name&gt;. ',
        ),
      ),
    ]),
    bucketName: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(' The name of the Amazon S3 bucket associated with Snowflake. '),
      ),
    ]),
    bucketPrefix: v.optional(
      v.intersect([
        BucketPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The bucket path that refers to the Amazon S3 bucket associated with Snowflake. ',
          ),
        ),
      ]),
    ),
    privateLinkServiceName: v.optional(
      v.intersect([
        PrivateLinkServiceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Snowflake Private Link service name to be used for private data transfers. ',
          ),
        ),
      ]),
    ),
    accountName: v.optional(
      v.intersect([
        AccountNameSchema,
        v.pipe(v.any(), v.description(' The name of the account. ')),
      ]),
    ),
    region: v.optional(
      v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description(' The Amazon Web Services Region of the Snowflake account. '),
        ),
      ]),
    ),
  }),
  v.description(' The connector-specific profile properties required when using Snowflake. '),
)

export type SnowflakeConnectorProfileProperties = v.InferOutput<
  typeof SnowflakeConnectorProfilePropertiesSchema
>

export const TrendmicroConnectorProfilePropertiesSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector-specific profile properties required when using Trend Micro. '),
)

export type TrendmicroConnectorProfileProperties = v.InferOutput<
  typeof TrendmicroConnectorProfilePropertiesSchema
>

export const VeevaConnectorProfilePropertiesSchema = v.pipe(
  v.object({
    instanceUrl: v.intersect([
      InstanceUrlSchema,
      v.pipe(v.any(), v.description(' The location of the Veeva resource. ')),
    ]),
  }),
  v.description(' The connector-specific profile properties required when using Veeva. '),
)

export type VeevaConnectorProfileProperties = v.InferOutput<
  typeof VeevaConnectorProfilePropertiesSchema
>

export const ZendeskConnectorProfilePropertiesSchema = v.pipe(
  v.object({
    instanceUrl: v.intersect([
      InstanceUrlSchema,
      v.pipe(v.any(), v.description(' The location of the Zendesk resource. ')),
    ]),
  }),
  v.description(' The connector-specific profile properties required when using Zendesk. '),
)

export type ZendeskConnectorProfileProperties = v.InferOutput<
  typeof ZendeskConnectorProfilePropertiesSchema
>

export const ApplicationHostUrlSchema = v.pipe(
  v.string(),
  v.regex(/^(https?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/),
  v.maxCodePoints(256),
)

export type ApplicationHostUrl = v.InferOutput<typeof ApplicationHostUrlSchema>

export const ApplicationServicePathSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type ApplicationServicePath = v.InferOutput<typeof ApplicationServicePathSchema>

export const PortNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))

export type PortNumber = v.InferOutput<typeof PortNumberSchema>

export const ClientNumberSchema = v.pipe(v.string(), v.regex(/^\d{3}$/), v.codePoints(3))

export type ClientNumber = v.InferOutput<typeof ClientNumberSchema>

export const LogonLanguageSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_]*$/),
  v.maxCodePoints(2),
)

export type LogonLanguage = v.InferOutput<typeof LogonLanguageSchema>

export const TokenUrlSchema = v.pipe(
  v.string(),
  v.regex(/^(https?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/),
  v.maxCodePoints(256),
)

export type TokenUrl = v.InferOutput<typeof TokenUrlSchema>

export const AuthCodeUrlSchema = v.pipe(
  v.string(),
  v.regex(/^(https?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/),
  v.maxCodePoints(256),
)

export type AuthCodeUrl = v.InferOutput<typeof AuthCodeUrlSchema>

export const OAuthScopeSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(128))

export type OAuthScope = v.InferOutput<typeof OAuthScopeSchema>

export const OAuthScopeListSchema = v.array(OAuthScopeSchema)

export type OAuthScopeList = v.InferOutput<typeof OAuthScopeListSchema>

export const OAuthPropertiesSchema = v.pipe(
  v.object({
    tokenUrl: v.intersect([
      TokenUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The token url required to fetch access/refresh tokens using authorization code and also to refresh expired access token using refresh token.',
        ),
      ),
    ]),
    authCodeUrl: v.intersect([
      AuthCodeUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The authorization code url required to redirect to SAP Login Page to fetch authorization code for OAuth type authentication. ',
        ),
      ),
    ]),
    oAuthScopes: v.intersect([
      OAuthScopeListSchema,
      v.pipe(v.any(), v.description(' The OAuth scopes required for OAuth type authentication. ')),
    ]),
  }),
  v.description(' The OAuth properties required for OAuth type authentication. '),
)

export type OAuthProperties = v.InferOutput<typeof OAuthPropertiesSchema>

export const SAPODataConnectorProfilePropertiesSchema = v.pipe(
  v.object({
    applicationHostUrl: v.intersect([
      ApplicationHostUrlSchema,
      v.pipe(v.any(), v.description(' The location of the SAPOData resource. ')),
    ]),
    applicationServicePath: v.intersect([
      ApplicationServicePathSchema,
      v.pipe(v.any(), v.description(' The application path to catalog service. ')),
    ]),
    portNumber: v.intersect([
      PortNumberSchema,
      v.pipe(v.any(), v.description(' The port number of the SAPOData instance. ')),
    ]),
    clientNumber: v.intersect([
      ClientNumberSchema,
      v.pipe(v.any(), v.description(' The client number for the client creating the connection. ')),
    ]),
    logonLanguage: v.optional(
      v.intersect([
        LogonLanguageSchema,
        v.pipe(v.any(), v.description(' The logon language of SAPOData instance. ')),
      ]),
    ),
    privateLinkServiceName: v.optional(
      v.intersect([
        PrivateLinkServiceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The SAPOData Private Link service name to be used for private data transfers. ',
          ),
        ),
      ]),
    ),
    oAuthProperties: v.optional(
      v.intersect([
        OAuthPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The SAPOData OAuth properties required for OAuth type authentication. '),
        ),
      ]),
    ),
  }),
  v.description(' The connector-specific profile properties required when using SAPOData. '),
)

export type SAPODataConnectorProfileProperties = v.InferOutput<
  typeof SAPODataConnectorProfilePropertiesSchema
>

export const ProfilePropertyValueSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048))

export type ProfilePropertyValue = v.InferOutput<typeof ProfilePropertyValueSchema>

export const ProfilePropertiesMapSchema = v.record(v.string(), ProfilePropertyValueSchema)

export type ProfilePropertiesMap = v.InferOutput<typeof ProfilePropertiesMapSchema>

export const OAuth2GrantTypeSchema = v.picklist(['CLIENT_CREDENTIALS', 'AUTHORIZATION_CODE'])

export type OAuth2GrantType = v.InferOutput<typeof OAuth2GrantTypeSchema>

export const CustomPropertyValueSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048))

export type CustomPropertyValue = v.InferOutput<typeof CustomPropertyValueSchema>

export const TokenUrlCustomPropertiesSchema = v.record(v.string(), CustomPropertyValueSchema)

export type TokenUrlCustomProperties = v.InferOutput<typeof TokenUrlCustomPropertiesSchema>

export const OAuth2PropertiesSchema = v.pipe(
  v.object({
    tokenUrl: v.intersect([
      TokenUrlSchema,
      v.pipe(v.any(), v.description('The token URL required for OAuth 2.0 authentication.')),
    ]),
    oAuth2GrantType: v.intersect([
      OAuth2GrantTypeSchema,
      v.pipe(
        v.any(),
        v.description('The OAuth 2.0 grant type used by connector for OAuth 2.0 authentication.'),
      ),
    ]),
    tokenUrlCustomProperties: v.optional(
      v.intersect([
        TokenUrlCustomPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Associates your token URL with a map of properties that you define. Use this parameter to provide any additional details that the connector requires to authenticate your request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The OAuth 2.0 properties required for OAuth 2.0 authentication.'),
)

export type OAuth2Properties = v.InferOutput<typeof OAuth2PropertiesSchema>

export const CustomConnectorProfilePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      profileProperties: v.intersect([
        ProfilePropertiesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of properties that are required to create a profile for the custom connector.',
          ),
        ),
      ]),
      oAuth2Properties: OAuth2PropertiesSchema,
    }),
  ),
  v.description('The profile properties required by the custom connector.'),
)

export type CustomConnectorProfileProperties = v.InferOutput<
  typeof CustomConnectorProfilePropertiesSchema
>

export const BusinessUnitIdSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(18))

export type BusinessUnitId = v.InferOutput<typeof BusinessUnitIdSchema>

export const PardotConnectorProfilePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      instanceUrl: v.intersect([
        InstanceUrlSchema,
        v.pipe(v.any(), v.description('The location of the Salesforce Pardot resource.')),
      ]),
      isSandboxEnvironment: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the connector profile applies to a sandbox or production environment.',
          ),
        ),
      ]),
      businessUnitId: v.intersect([
        BusinessUnitIdSchema,
        v.pipe(v.any(), v.description('The business unit id of Salesforce Pardot instance.')),
      ]),
    }),
  ),
  v.description('The connector-specific profile properties required when using Salesforce Pardot.'),
)

export type PardotConnectorProfileProperties = v.InferOutput<
  typeof PardotConnectorProfilePropertiesSchema
>

export const ConnectorProfilePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      Amplitude: v.intersect([
        AmplitudeConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific properties required by Amplitude. '),
        ),
      ]),
      Datadog: v.intersect([
        DatadogConnectorProfilePropertiesSchema,
        v.pipe(v.any(), v.description(' The connector-specific properties required by Datadog. ')),
      ]),
      Dynatrace: v.intersect([
        DynatraceConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific properties required by Dynatrace. '),
        ),
      ]),
      GoogleAnalytics: v.intersect([
        GoogleAnalyticsConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific properties required Google Analytics. '),
        ),
      ]),
      Honeycode: v.intersect([
        HoneycodeConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific properties required by Amazon Honeycode. '),
        ),
      ]),
      InforNexus: v.intersect([
        InforNexusConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific properties required by Infor Nexus. '),
        ),
      ]),
      Marketo: v.intersect([
        MarketoConnectorProfilePropertiesSchema,
        v.pipe(v.any(), v.description(' The connector-specific properties required by Marketo. ')),
      ]),
      Redshift: v.intersect([
        RedshiftConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific properties required by Amazon Redshift. '),
        ),
      ]),
      Salesforce: v.intersect([
        SalesforceConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific properties required by Salesforce. '),
        ),
      ]),
      ServiceNow: v.intersect([
        ServiceNowConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific properties required by serviceNow. '),
        ),
      ]),
      Singular: v.intersect([
        SingularConnectorProfilePropertiesSchema,
        v.pipe(v.any(), v.description(' The connector-specific properties required by Singular. ')),
      ]),
      Slack: v.intersect([
        SlackConnectorProfilePropertiesSchema,
        v.pipe(v.any(), v.description(' The connector-specific properties required by Slack. ')),
      ]),
      Snowflake: v.intersect([
        SnowflakeConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific properties required by Snowflake. '),
        ),
      ]),
      Trendmicro: v.intersect([
        TrendmicroConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific properties required by Trend Micro. '),
        ),
      ]),
      Veeva: v.intersect([
        VeevaConnectorProfilePropertiesSchema,
        v.pipe(v.any(), v.description(' The connector-specific properties required by Veeva. ')),
      ]),
      Zendesk: v.intersect([
        ZendeskConnectorProfilePropertiesSchema,
        v.pipe(v.any(), v.description(' The connector-specific properties required by Zendesk. ')),
      ]),
      SAPOData: SAPODataConnectorProfilePropertiesSchema,
      CustomConnector: v.intersect([
        CustomConnectorProfilePropertiesSchema,
        v.pipe(v.any(), v.description('The properties required by the custom connector.')),
      ]),
      Pardot: v.intersect([
        PardotConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description('The connector-specific properties required by Salesforce Pardot.'),
        ),
      ]),
    }),
  ),
  v.description(' The connector-specific profile properties required by each connector. '),
)

export type ConnectorProfileProperties = v.InferOutput<typeof ConnectorProfilePropertiesSchema>

export const ApiKeySchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const SecretKeySchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type SecretKey = v.InferOutput<typeof SecretKeySchema>

export const AmplitudeConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    apiKey: v.intersect([
      ApiKeySchema,
      v.pipe(
        v.any(),
        v.description(
          ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
        ),
      ),
    ]),
    secretKey: v.intersect([
      SecretKeySchema,
      v.pipe(v.any(), v.description(' The Secret Access Key portion of the credentials. ')),
    ]),
  }),
  v.description(' The connector-specific credentials required when using Amplitude. '),
)

export type AmplitudeConnectorProfileCredentials = v.InferOutput<
  typeof AmplitudeConnectorProfileCredentialsSchema
>

export const ApplicationKeySchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type ApplicationKey = v.InferOutput<typeof ApplicationKeySchema>

export const DatadogConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    apiKey: v.intersect([
      ApiKeySchema,
      v.pipe(
        v.any(),
        v.description(
          ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
        ),
      ),
    ]),
    applicationKey: v.intersect([
      ApplicationKeySchema,
      v.pipe(
        v.any(),
        v.description(
          ' Application keys, in conjunction with your API key, give you full access to Datadog’s programmatic API. Application keys are associated with the user account that created them. The application key is used to log all requests made to the API. ',
        ),
      ),
    ]),
  }),
  v.description(' The connector-specific credentials required by Datadog. '),
)

export type DatadogConnectorProfileCredentials = v.InferOutput<
  typeof DatadogConnectorProfileCredentialsSchema
>

export const ApiTokenSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type ApiToken = v.InferOutput<typeof ApiTokenSchema>

export const DynatraceConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    apiToken: v.intersect([
      ApiTokenSchema,
      v.pipe(
        v.any(),
        v.description(' The API tokens used by Dynatrace API to authenticate various API calls. '),
      ),
    ]),
  }),
  v.description(' The connector-specific profile credentials required by Dynatrace. '),
)

export type DynatraceConnectorProfileCredentials = v.InferOutput<
  typeof DynatraceConnectorProfileCredentialsSchema
>

export const ClientIdSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type ClientId = v.InferOutput<typeof ClientIdSchema>

export const ClientSecretSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type ClientSecret = v.InferOutput<typeof ClientSecretSchema>

export const AccessTokenSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(4096))

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const RefreshTokenSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048))

export type RefreshToken = v.InferOutput<typeof RefreshTokenSchema>

export const AuthCodeSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048))

export type AuthCode = v.InferOutput<typeof AuthCodeSchema>

export const RedirectUriSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type RedirectUri = v.InferOutput<typeof RedirectUriSchema>

export const ConnectorOAuthRequestSchema = v.pipe(
  v.partial(
    v.object({
      authCode: v.intersect([
        AuthCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The code provided by the connector when it has been authenticated via the connected app. ',
          ),
        ),
      ]),
      redirectUri: v.intersect([
        RedirectUriSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The URL to which the authentication server redirects the browser after authorization has been granted. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Used by select connectors for which the OAuth workflow is supported, such as Salesforce, Google Analytics, Marketo, Zendesk, and Slack. ',
  ),
)

export type ConnectorOAuthRequest = v.InferOutput<typeof ConnectorOAuthRequestSchema>

export const GoogleAnalyticsConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    clientId: v.intersect([
      ClientIdSchema,
      v.pipe(v.any(), v.description(' The identifier for the desired client. ')),
    ]),
    clientSecret: v.intersect([
      ClientSecretSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The client secret used by the OAuth client to authenticate to the authorization server. ',
        ),
      ),
    ]),
    accessToken: v.optional(
      v.intersect([
        AccessTokenSchema,
        v.pipe(
          v.any(),
          v.description(' The credentials used to access protected Google Analytics resources. '),
        ),
      ]),
    ),
    refreshToken: v.optional(
      v.intersect([
        RefreshTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The credentials used to acquire new access tokens. This is required only for OAuth2 access tokens, and is not required for OAuth1 access tokens. ',
          ),
        ),
      ]),
    ),
    oAuthRequest: v.optional(
      v.intersect([
        ConnectorOAuthRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(' The connector-specific profile credentials required by Google Analytics. '),
)

export type GoogleAnalyticsConnectorProfileCredentials = v.InferOutput<
  typeof GoogleAnalyticsConnectorProfileCredentialsSchema
>

export const HoneycodeConnectorProfileCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.intersect([
        AccessTokenSchema,
        v.pipe(
          v.any(),
          v.description(' The credentials used to access protected Amazon Honeycode resources. '),
        ),
      ]),
      refreshToken: v.intersect([
        RefreshTokenSchema,
        v.pipe(v.any(), v.description(' The credentials used to acquire new access tokens. ')),
      ]),
      oAuthRequest: ConnectorOAuthRequestSchema,
    }),
  ),
  v.description(' The connector-specific credentials required when using Amazon Honeycode. '),
)

export type HoneycodeConnectorProfileCredentials = v.InferOutput<
  typeof HoneycodeConnectorProfileCredentialsSchema
>

export const AccessKeyIdSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type AccessKeyId = v.InferOutput<typeof AccessKeyIdSchema>

export const UsernameSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type Username = v.InferOutput<typeof UsernameSchema>

export const KeySchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type Key = v.InferOutput<typeof KeySchema>

export const InforNexusConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    accessKeyId: v.intersect([
      AccessKeyIdSchema,
      v.pipe(v.any(), v.description(' The Access Key portion of the credentials. ')),
    ]),
    userId: v.intersect([
      UsernameSchema,
      v.pipe(v.any(), v.description(' The identifier for the user. ')),
    ]),
    secretAccessKey: v.intersect([
      KeySchema,
      v.pipe(v.any(), v.description(' The secret key used to sign requests. ')),
    ]),
    datakey: v.intersect([
      KeySchema,
      v.pipe(v.any(), v.description(' The encryption keys used to encrypt data. ')),
    ]),
  }),
  v.description(' The connector-specific profile credentials required by Infor Nexus. '),
)

export type InforNexusConnectorProfileCredentials = v.InferOutput<
  typeof InforNexusConnectorProfileCredentialsSchema
>

export const MarketoConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    clientId: v.intersect([
      ClientIdSchema,
      v.pipe(v.any(), v.description(' The identifier for the desired client. ')),
    ]),
    clientSecret: v.intersect([
      ClientSecretSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The client secret used by the OAuth client to authenticate to the authorization server. ',
        ),
      ),
    ]),
    accessToken: v.optional(
      v.intersect([
        AccessTokenSchema,
        v.pipe(
          v.any(),
          v.description(' The credentials used to access protected Marketo resources. '),
        ),
      ]),
    ),
    oAuthRequest: v.optional(
      v.intersect([
        ConnectorOAuthRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(' The connector-specific profile credentials required by Marketo. '),
)

export type MarketoConnectorProfileCredentials = v.InferOutput<
  typeof MarketoConnectorProfileCredentialsSchema
>

export const StringSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(2048))

export type String = v.InferOutput<typeof StringSchema>

export const PasswordSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(512))

export type Password = v.InferOutput<typeof PasswordSchema>

export const RedshiftConnectorProfileCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The name of the user. ')),
      ]),
      password: v.intersect([
        PasswordSchema,
        v.pipe(v.any(), v.description(' The password that corresponds to the user name. ')),
      ]),
    }),
  ),
  v.description(
    ' The connector-specific profile credentials required when using Amazon Redshift. ',
  ),
)

export type RedshiftConnectorProfileCredentials = v.InferOutput<
  typeof RedshiftConnectorProfileCredentialsSchema
>

export const ClientCredentialsArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:secretsmanager:.*:[0-9]+:.*/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type ClientCredentialsArn = v.InferOutput<typeof ClientCredentialsArnSchema>

export const SalesforceConnectorProfileCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.intersect([
        AccessTokenSchema,
        v.pipe(
          v.any(),
          v.description(' The credentials used to access protected Salesforce resources. '),
        ),
      ]),
      refreshToken: v.intersect([
        RefreshTokenSchema,
        v.pipe(v.any(), v.description(' The credentials used to acquire new access tokens. ')),
      ]),
      oAuthRequest: v.intersect([
        ConnectorOAuthRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          ),
        ),
      ]),
      clientCredentialsArn: v.intersect([
        ClientCredentialsArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The secret manager ARN, which contains the client ID and client secret of the connected app. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The connector-specific profile credentials required when using Salesforce. '),
)

export type SalesforceConnectorProfileCredentials = v.InferOutput<
  typeof SalesforceConnectorProfileCredentialsSchema
>

export const ServiceNowConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    username: v.intersect([
      UsernameSchema,
      v.pipe(v.any(), v.description(' The name of the user. ')),
    ]),
    password: v.intersect([
      PasswordSchema,
      v.pipe(v.any(), v.description(' The password that corresponds to the user name. ')),
    ]),
  }),
  v.description(' The connector-specific profile credentials required when using ServiceNow. '),
)

export type ServiceNowConnectorProfileCredentials = v.InferOutput<
  typeof ServiceNowConnectorProfileCredentialsSchema
>

export const SingularConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    apiKey: v.intersect([
      ApiKeySchema,
      v.pipe(
        v.any(),
        v.description(
          ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
        ),
      ),
    ]),
  }),
  v.description(' The connector-specific profile credentials required when using Singular. '),
)

export type SingularConnectorProfileCredentials = v.InferOutput<
  typeof SingularConnectorProfileCredentialsSchema
>

export const SlackConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    clientId: v.intersect([
      ClientIdSchema,
      v.pipe(v.any(), v.description(' The identifier for the client. ')),
    ]),
    clientSecret: v.intersect([
      ClientSecretSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The client secret used by the OAuth client to authenticate to the authorization server. ',
        ),
      ),
    ]),
    accessToken: v.optional(
      v.intersect([
        AccessTokenSchema,
        v.pipe(
          v.any(),
          v.description(' The credentials used to access protected Slack resources. '),
        ),
      ]),
    ),
    oAuthRequest: v.optional(
      v.intersect([
        ConnectorOAuthRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(' The connector-specific profile credentials required when using Slack. '),
)

export type SlackConnectorProfileCredentials = v.InferOutput<
  typeof SlackConnectorProfileCredentialsSchema
>

export const SnowflakeConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    username: v.intersect([
      UsernameSchema,
      v.pipe(v.any(), v.description(' The name of the user. ')),
    ]),
    password: v.intersect([
      PasswordSchema,
      v.pipe(v.any(), v.description(' The password that corresponds to the user name. ')),
    ]),
  }),
  v.description(' The connector-specific profile credentials required when using Snowflake. '),
)

export type SnowflakeConnectorProfileCredentials = v.InferOutput<
  typeof SnowflakeConnectorProfileCredentialsSchema
>

export const ApiSecretKeySchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type ApiSecretKey = v.InferOutput<typeof ApiSecretKeySchema>

export const TrendmicroConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    apiSecretKey: v.intersect([
      ApiSecretKeySchema,
      v.pipe(v.any(), v.description(' The Secret Access Key portion of the credentials. ')),
    ]),
  }),
  v.description(' The connector-specific profile credentials required when using Trend Micro. '),
)

export type TrendmicroConnectorProfileCredentials = v.InferOutput<
  typeof TrendmicroConnectorProfileCredentialsSchema
>

export const VeevaConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    username: v.intersect([
      UsernameSchema,
      v.pipe(v.any(), v.description(' The name of the user. ')),
    ]),
    password: v.intersect([
      PasswordSchema,
      v.pipe(v.any(), v.description(' The password that corresponds to the user name. ')),
    ]),
  }),
  v.description(' The connector-specific profile credentials required when using Veeva. '),
)

export type VeevaConnectorProfileCredentials = v.InferOutput<
  typeof VeevaConnectorProfileCredentialsSchema
>

export const ZendeskConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    clientId: v.intersect([
      ClientIdSchema,
      v.pipe(v.any(), v.description(' The identifier for the desired client. ')),
    ]),
    clientSecret: v.intersect([
      ClientSecretSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The client secret used by the OAuth client to authenticate to the authorization server. ',
        ),
      ),
    ]),
    accessToken: v.optional(
      v.intersect([
        AccessTokenSchema,
        v.pipe(
          v.any(),
          v.description(' The credentials used to access protected Zendesk resources. '),
        ),
      ]),
    ),
    oAuthRequest: v.optional(
      v.intersect([
        ConnectorOAuthRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(' The connector-specific profile credentials required when using Zendesk. '),
)

export type ZendeskConnectorProfileCredentials = v.InferOutput<
  typeof ZendeskConnectorProfileCredentialsSchema
>

export const BasicAuthCredentialsSchema = v.pipe(
  v.object({
    username: v.intersect([
      UsernameSchema,
      v.pipe(v.any(), v.description(' The username to use to connect to a resource. ')),
    ]),
    password: v.intersect([
      PasswordSchema,
      v.pipe(v.any(), v.description(' The password to use to connect to a resource.')),
    ]),
  }),
  v.description(' The basic auth credentials required for basic authentication. '),
)

export type BasicAuthCredentials = v.InferOutput<typeof BasicAuthCredentialsSchema>

export const OAuthCredentialsSchema = v.pipe(
  v.object({
    clientId: v.intersect([
      ClientIdSchema,
      v.pipe(v.any(), v.description(' The identifier for the desired client. ')),
    ]),
    clientSecret: v.intersect([
      ClientSecretSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The client secret used by the OAuth client to authenticate to the authorization server. ',
        ),
      ),
    ]),
    accessToken: v.optional(
      v.intersect([
        AccessTokenSchema,
        v.pipe(
          v.any(),
          v.description(' The access token used to access protected SAPOData resources. '),
        ),
      ]),
    ),
    refreshToken: v.optional(
      v.intersect([
        RefreshTokenSchema,
        v.pipe(v.any(), v.description(' The refresh token used to refresh expired access token. ')),
      ]),
    ),
    oAuthRequest: v.optional(
      v.intersect([
        ConnectorOAuthRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(' The OAuth credentials required for OAuth type authentication. '),
)

export type OAuthCredentials = v.InferOutput<typeof OAuthCredentialsSchema>

export const SAPODataConnectorProfileCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      basicAuthCredentials: v.intersect([
        BasicAuthCredentialsSchema,
        v.pipe(v.any(), v.description(' The SAPOData basic authentication credentials. ')),
      ]),
      oAuthCredentials: v.intersect([
        OAuthCredentialsSchema,
        v.pipe(v.any(), v.description(' The SAPOData OAuth type authentication credentials. ')),
      ]),
    }),
  ),
  v.description(' The connector-specific profile credentials required when using SAPOData. '),
)

export type SAPODataConnectorProfileCredentials = v.InferOutput<
  typeof SAPODataConnectorProfileCredentialsSchema
>

export const AuthenticationTypeSchema = v.picklist(['OAUTH2', 'APIKEY', 'BASIC', 'CUSTOM'])

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const OAuth2CredentialsSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.intersect([
        ClientIdSchema,
        v.pipe(v.any(), v.description('The identifier for the desired client.')),
      ]),
      clientSecret: v.intersect([
        ClientSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            'The client secret used by the OAuth client to authenticate to the authorization server.',
          ),
        ),
      ]),
      accessToken: v.intersect([
        AccessTokenSchema,
        v.pipe(
          v.any(),
          v.description('The access token used to access the connector on your behalf.'),
        ),
      ]),
      refreshToken: v.intersect([
        RefreshTokenSchema,
        v.pipe(
          v.any(),
          v.description('The refresh token used to refresh an expired access token.'),
        ),
      ]),
      oAuthRequest: ConnectorOAuthRequestSchema,
    }),
  ),
  v.description('The OAuth 2.0 credentials required for OAuth 2.0 authentication.'),
)

export type OAuth2Credentials = v.InferOutput<typeof OAuth2CredentialsSchema>

export const ApiKeyCredentialsSchema = v.pipe(
  v.object({
    apiKey: v.intersect([
      ApiKeySchema,
      v.pipe(v.any(), v.description('The API key required for API key authentication.')),
    ]),
    apiSecretKey: v.optional(
      v.intersect([
        ApiSecretKeySchema,
        v.pipe(v.any(), v.description('The API secret key required for API key authentication.')),
      ]),
    ),
  }),
  v.description('The API key credentials required for API key authentication.'),
)

export type ApiKeyCredentials = v.InferOutput<typeof ApiKeyCredentialsSchema>

export const CustomAuthenticationTypeSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.maxCodePoints(256),
)

export type CustomAuthenticationType = v.InferOutput<typeof CustomAuthenticationTypeSchema>

export const CredentialsMapValueSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048))

export type CredentialsMapValue = v.InferOutput<typeof CredentialsMapValueSchema>

export const CredentialsMapSchema = v.record(v.string(), CredentialsMapValueSchema)

export type CredentialsMap = v.InferOutput<typeof CredentialsMapSchema>

export const CustomAuthCredentialsSchema = v.pipe(
  v.object({
    customAuthenticationType: v.intersect([
      CustomAuthenticationTypeSchema,
      v.pipe(v.any(), v.description('The custom authentication type that the connector uses.')),
    ]),
    credentialsMap: v.optional(
      v.intersect([
        CredentialsMapSchema,
        v.pipe(v.any(), v.description('A map that holds custom authentication credentials.')),
      ]),
    ),
  }),
  v.description('The custom credentials required for custom authentication.'),
)

export type CustomAuthCredentials = v.InferOutput<typeof CustomAuthCredentialsSchema>

export const CustomConnectorProfileCredentialsSchema = v.pipe(
  v.object({
    authenticationType: v.intersect([
      AuthenticationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authentication type that the custom connector uses for authenticating while creating a connector profile.',
        ),
      ),
    ]),
    basic: v.optional(
      v.intersect([
        BasicAuthCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The basic credentials that are required for the authentication of the user.',
          ),
        ),
      ]),
    ),
    oauth2: v.optional(
      v.intersect([
        OAuth2CredentialsSchema,
        v.pipe(
          v.any(),
          v.description('The OAuth 2.0 credentials required for the authentication of the user.'),
        ),
      ]),
    ),
    apiKey: v.optional(
      v.intersect([
        ApiKeyCredentialsSchema,
        v.pipe(v.any(), v.description('The API keys required for the authentication of the user.')),
      ]),
    ),
    custom: v.optional(
      v.intersect([
        CustomAuthCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the connector uses the custom authentication mechanism, this holds the required credentials.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The connector-specific profile credentials that are required when using the custom connector.',
  ),
)

export type CustomConnectorProfileCredentials = v.InferOutput<
  typeof CustomConnectorProfileCredentialsSchema
>

export const PardotConnectorProfileCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.intersect([
        AccessTokenSchema,
        v.pipe(
          v.any(),
          v.description('The credentials used to access protected Salesforce Pardot resources.'),
        ),
      ]),
      refreshToken: v.intersect([
        RefreshTokenSchema,
        v.pipe(v.any(), v.description('The credentials used to acquire new access tokens.')),
      ]),
      oAuthRequest: ConnectorOAuthRequestSchema,
      clientCredentialsArn: v.intersect([
        ClientCredentialsArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The secret manager ARN, which contains the client ID and client secret of the connected app.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The connector-specific profile credentials required when using Salesforce Pardot.',
  ),
)

export type PardotConnectorProfileCredentials = v.InferOutput<
  typeof PardotConnectorProfileCredentialsSchema
>

export const ConnectorProfileCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      Amplitude: v.intersect([
        AmplitudeConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Amplitude. '),
        ),
      ]),
      Datadog: v.intersect([
        DatadogConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Datadog. '),
        ),
      ]),
      Dynatrace: v.intersect([
        DynatraceConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Dynatrace. '),
        ),
      ]),
      GoogleAnalytics: v.intersect([
        GoogleAnalyticsConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The connector-specific credentials required when using Google Analytics. ',
          ),
        ),
      ]),
      Honeycode: v.intersect([
        HoneycodeConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The connector-specific credentials required when using Amazon Honeycode. ',
          ),
        ),
      ]),
      InforNexus: v.intersect([
        InforNexusConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Infor Nexus. '),
        ),
      ]),
      Marketo: v.intersect([
        MarketoConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Marketo. '),
        ),
      ]),
      Redshift: v.intersect([
        RedshiftConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The connector-specific credentials required when using Amazon Redshift. ',
          ),
        ),
      ]),
      Salesforce: v.intersect([
        SalesforceConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Salesforce. '),
        ),
      ]),
      ServiceNow: v.intersect([
        ServiceNowConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using ServiceNow. '),
        ),
      ]),
      Singular: v.intersect([
        SingularConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Singular. '),
        ),
      ]),
      Slack: v.intersect([
        SlackConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Slack. '),
        ),
      ]),
      Snowflake: v.intersect([
        SnowflakeConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Snowflake. '),
        ),
      ]),
      Trendmicro: v.intersect([
        TrendmicroConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Trend Micro. '),
        ),
      ]),
      Veeva: v.intersect([
        VeevaConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Veeva. '),
        ),
      ]),
      Zendesk: v.intersect([
        ZendeskConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required when using Zendesk. '),
        ),
      ]),
      SAPOData: SAPODataConnectorProfileCredentialsSchema,
      CustomConnector: CustomConnectorProfileCredentialsSchema,
      Pardot: v.intersect([
        PardotConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The connector-specific credentials required when using Salesforce Pardot.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The connector-specific credentials required by a connector. '),
)

export type ConnectorProfileCredentials = v.InferOutput<typeof ConnectorProfileCredentialsSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ConnectorAuthenticationExceptionSchema = v.any()

export type ConnectorAuthenticationException = v.InferOutput<
  typeof ConnectorAuthenticationExceptionSchema
>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const FlowArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:appflow:.*:[0-9]+:.*/),
  v.maxCodePoints(512),
)

export type FlowArn = v.InferOutput<typeof FlowArnSchema>

export const FlowStatusSchema = v.picklist([
  'Active',
  'Deprecated',
  'Deleted',
  'Draft',
  'Errored',
  'Suspended',
])

export type FlowStatus = v.InferOutput<typeof FlowStatusSchema>

export const CreateFlowResponseSchema = v.partial(
  v.object({
    flowArn: v.intersect([
      FlowArnSchema,
      v.pipe(v.any(), v.description(" The flow's Amazon Resource Name (ARN). ")),
    ]),
    flowStatus: v.intersect([
      FlowStatusSchema,
      v.pipe(v.any(), v.description(' Indicates the current status of the flow. ')),
    ]),
  }),
)

export type CreateFlowResponse = v.InferOutput<typeof CreateFlowResponseSchema>

export const TriggerTypeSchema = v.picklist(['Scheduled', 'Event', 'OnDemand'])

export type TriggerType = v.InferOutput<typeof TriggerTypeSchema>

export const ScheduleExpressionSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type ScheduleExpression = v.InferOutput<typeof ScheduleExpressionSchema>

export const DataPullModeSchema = v.picklist(['Incremental', 'Complete'])

export type DataPullMode = v.InferOutput<typeof DataPullModeSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const TimezoneSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const ScheduleOffsetSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(36000),
)

export type ScheduleOffset = v.InferOutput<typeof ScheduleOffsetSchema>

export const FlowErrorDeactivationThresholdSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type FlowErrorDeactivationThreshold = v.InferOutput<
  typeof FlowErrorDeactivationThresholdSchema
>

export const ScheduledTriggerPropertiesSchema = v.pipe(
  v.object({
    scheduleExpression: v.intersect([
      ScheduleExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The scheduling expression that determines the rate at which the schedule will run, for example <code>rate(5minutes)</code>. ',
        ),
      ),
    ]),
    dataPullMode: v.optional(
      v.intersect([
        DataPullModeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies whether a scheduled flow has an incremental data transfer or a complete data transfer for each flow run. ',
          ),
        ),
      ]),
    ),
    scheduleStartTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the scheduled flow starts. The time is formatted as a timestamp that follows the ISO 8601 standard, such as <code>2022-04-26T13:00:00-07:00</code>.',
          ),
        ),
      ]),
    ),
    scheduleEndTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the scheduled flow ends. The time is formatted as a timestamp that follows the ISO 8601 standard, such as <code>2022-04-27T13:00:00-07:00</code>.',
          ),
        ),
      ]),
    ),
    timezone: v.optional(
      v.intersect([
        TimezoneSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the time zone used when referring to the dates and times of a scheduled flow, such as <code>America/New_York</code>. This time zone is only a descriptive label. It doesn't affect how Amazon AppFlow interprets the timestamps that you specify to schedule the flow.</p> <p>If you want to schedule a flow by using times in a particular time zone, indicate the time zone as a UTC offset in your timestamps. For example, the UTC offsets for the <code>America/New_York</code> timezone are <code>-04:00</code> EDT and <code>-05:00 EST</code>.</p>",
          ),
        ),
      ]),
    ),
    scheduleOffset: v.optional(
      v.intersect([
        ScheduleOffsetSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the optional offset that is added to the time interval for a schedule-triggered flow. ',
          ),
        ),
      ]),
    ),
    firstExecutionFrom: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the date range for the records to import from the connector in the first flow run. ',
          ),
        ),
      ]),
    ),
    flowErrorDeactivationThreshold: v.optional(
      v.intersect([
        FlowErrorDeactivationThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines how many times a scheduled flow fails consecutively before Amazon AppFlow deactivates it.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
  ),
)

export type ScheduledTriggerProperties = v.InferOutput<typeof ScheduledTriggerPropertiesSchema>

export const TriggerPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      Scheduled: v.intersect([
        ScheduledTriggerPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the configuration details of a schedule-triggered flow as defined by the user. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Specifies the configuration details that control the trigger for a flow. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
  ),
)

export type TriggerProperties = v.InferOutput<typeof TriggerPropertiesSchema>

export const ConnectorTypeSchema = v.picklist([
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
])

export type ConnectorType = v.InferOutput<typeof ConnectorTypeSchema>

export const ApiVersionSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type ApiVersion = v.InferOutput<typeof ApiVersionSchema>

export const ConnectorProfileNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w\/!@#+=.-]+/),
  v.maxCodePoints(256),
)

export type ConnectorProfileName = v.InferOutput<typeof ConnectorProfileNameSchema>

export const ObjectSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type Object = v.InferOutput<typeof ObjectSchema>

export const AmplitudeSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Amplitude flow source. ')),
    ]),
  }),
  v.description(' The properties that are applied when Amplitude is being used as a source. '),
)

export type AmplitudeSourceProperties = v.InferOutput<typeof AmplitudeSourcePropertiesSchema>

export const DatadogSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Datadog flow source. ')),
    ]),
  }),
  v.description(' The properties that are applied when Datadog is being used as a source. '),
)

export type DatadogSourceProperties = v.InferOutput<typeof DatadogSourcePropertiesSchema>

export const DynatraceSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Dynatrace flow source. ')),
    ]),
  }),
  v.description(' The properties that are applied when Dynatrace is being used as a source. '),
)

export type DynatraceSourceProperties = v.InferOutput<typeof DynatraceSourcePropertiesSchema>

export const GoogleAnalyticsSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Google Analytics flow source. ')),
    ]),
  }),
  v.description(
    ' The properties that are applied when Google Analytics is being used as a source. ',
  ),
)

export type GoogleAnalyticsSourceProperties = v.InferOutput<
  typeof GoogleAnalyticsSourcePropertiesSchema
>

export const InforNexusSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Infor Nexus flow source. ')),
    ]),
  }),
  v.description(' The properties that are applied when Infor Nexus is being used as a source. '),
)

export type InforNexusSourceProperties = v.InferOutput<typeof InforNexusSourcePropertiesSchema>

export const MarketoSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Marketo flow source. ')),
    ]),
  }),
  v.description(' The properties that are applied when Marketo is being used as a source. '),
)

export type MarketoSourceProperties = v.InferOutput<typeof MarketoSourcePropertiesSchema>

export const S3InputFileTypeSchema = v.picklist(['CSV', 'JSON'])

export type S3InputFileType = v.InferOutput<typeof S3InputFileTypeSchema>

export const S3InputFormatConfigSchema = v.pipe(
  v.partial(
    v.object({
      s3InputFileType: v.intersect([
        S3InputFileTypeSchema,
        v.pipe(
          v.any(),
          v.description(' The file type that Amazon AppFlow gets from your Amazon S3 bucket. '),
        ),
      ]),
    }),
  ),
  v.description(
    ' When you use Amazon S3 as the source, the configuration format that you provide the flow input data. ',
  ),
)

export type S3InputFormatConfig = v.InferOutput<typeof S3InputFormatConfigSchema>

export const S3SourcePropertiesSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(' The Amazon S3 bucket name where the source files are stored. '),
      ),
    ]),
    bucketPrefix: v.optional(
      v.intersect([
        BucketPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The object key for the Amazon S3 bucket in which the source files are stored. ',
          ),
        ),
      ]),
    ),
    s3InputFormatConfig: v.optional(S3InputFormatConfigSchema),
  }),
  v.description(
    ' The properties that are applied when Amazon S3 is being used as the flow source. ',
  ),
)

export type S3SourceProperties = v.InferOutput<typeof S3SourcePropertiesSchema>

export const SalesforceDataTransferApiSchema = v.picklist(['AUTOMATIC', 'BULKV2', 'REST_SYNC'])

export type SalesforceDataTransferApi = v.InferOutput<typeof SalesforceDataTransferApiSchema>

export const SalesforceSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Salesforce flow source. ')),
    ]),
    enableDynamicFieldUpdate: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The flag that enables dynamic fetching of new (recently added) fields in the Salesforce objects while running a flow. ',
          ),
        ),
      ]),
    ),
    includeDeletedRecords: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates whether Amazon AppFlow includes deleted files in the flow run. ',
          ),
        ),
      ]),
    ),
    dataTransferApi: v.optional(
      v.intersect([
        SalesforceDataTransferApiSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies which Salesforce API is used by Amazon AppFlow when your flow transfers data from Salesforce.</p> <dl> <dt>AUTOMATIC</dt> <dd> <p>The default. Amazon AppFlow selects which API to use based on the number of records that your flow transfers from Salesforce. If your flow transfers fewer than 1,000,000 records, Amazon AppFlow uses Salesforce REST API. If your flow transfers 1,000,000 records or more, Amazon AppFlow uses Salesforce Bulk API 2.0.</p> <p>Each of these Salesforce APIs structures data differently. If Amazon AppFlow selects the API automatically, be aware that, for recurring flows, the data output might vary from one flow run to the next. For example, if a flow runs daily, it might use REST API on one day to transfer 900,000 records, and it might use Bulk API 2.0 on the next day to transfer 1,100,000 records. For each of these flow runs, the respective Salesforce API formats the data differently. Some of the differences include how dates are formatted and null values are represented. Also, Bulk API 2.0 doesn't transfer Salesforce compound fields.</p> <p>By choosing this option, you optimize flow performance for both small and large data transfers, but the tradeoff is inconsistent formatting in the output.</p> </dd> <dt>BULKV2</dt> <dd> <p>Amazon AppFlow uses only Salesforce Bulk API 2.0. This API runs asynchronous data transfers, and it's optimal for large sets of data. By choosing this option, you ensure that your flow writes consistent output, but you optimize performance only for large data transfers.</p> <p>Note that Bulk API 2.0 does not transfer Salesforce compound fields.</p> </dd> <dt>REST_SYNC</dt> <dd> <p>Amazon AppFlow uses only Salesforce REST API. By choosing this option, you ensure that your flow writes consistent output, but you decrease performance for large data transfers that are better suited for Bulk API 2.0. In some cases, if your flow attempts to transfer a vary large set of data, it might fail wituh a timed out error.</p> </dd> </dl>",
          ),
        ),
      ]),
    ),
  }),
  v.description(' The properties that are applied when Salesforce is being used as a source. '),
)

export type SalesforceSourceProperties = v.InferOutput<typeof SalesforceSourcePropertiesSchema>

export const ServiceNowSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the ServiceNow flow source. ')),
    ]),
  }),
  v.description(' The properties that are applied when ServiceNow is being used as a source. '),
)

export type ServiceNowSourceProperties = v.InferOutput<typeof ServiceNowSourcePropertiesSchema>

export const SingularSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Singular flow source. ')),
    ]),
  }),
  v.description(' The properties that are applied when Singular is being used as a source. '),
)

export type SingularSourceProperties = v.InferOutput<typeof SingularSourcePropertiesSchema>

export const SlackSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Slack flow source. ')),
    ]),
  }),
  v.description(' The properties that are applied when Slack is being used as a source. '),
)

export type SlackSourceProperties = v.InferOutput<typeof SlackSourcePropertiesSchema>

export const TrendmicroSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Trend Micro flow source. ')),
    ]),
  }),
  v.description(' The properties that are applied when using Trend Micro as a flow source. '),
)

export type TrendmicroSourceProperties = v.InferOutput<typeof TrendmicroSourcePropertiesSchema>

export const DocumentTypeSchema = v.pipe(v.string(), v.regex(/[\s\w_-]+/), v.maxCodePoints(512))

export type DocumentType = v.InferOutput<typeof DocumentTypeSchema>

export const VeevaSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Veeva flow source. ')),
    ]),
    documentType: v.optional(
      v.intersect([
        DocumentTypeSchema,
        v.pipe(
          v.any(),
          v.description('The document type specified in the Veeva document extract flow.'),
        ),
      ]),
    ),
    includeSourceFiles: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Boolean value to include source files in Veeva document extract flow.'),
        ),
      ]),
    ),
    includeRenditions: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Boolean value to include file renditions in Veeva document extract flow.'),
        ),
      ]),
    ),
    includeAllVersions: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean value to include All Versions of files in Veeva document extract flow.',
          ),
        ),
      ]),
    ),
  }),
  v.description(' The properties that are applied when using Veeva as a flow source. '),
)

export type VeevaSourceProperties = v.InferOutput<typeof VeevaSourcePropertiesSchema>

export const ZendeskSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Zendesk flow source. ')),
    ]),
  }),
  v.description(' The properties that are applied when using Zendesk as a flow source. '),
)

export type ZendeskSourceProperties = v.InferOutput<typeof ZendeskSourcePropertiesSchema>

export const SAPODataSourcePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      objectPath: v.intersect([
        ObjectSchema,
        v.pipe(v.any(), v.description(' The object path specified in the SAPOData flow source. ')),
      ]),
    }),
  ),
  v.description(' The properties that are applied when using SAPOData as a flow source. '),
)

export type SAPODataSourceProperties = v.InferOutput<typeof SAPODataSourcePropertiesSchema>

export const EntityNameSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(1024))

export type EntityName = v.InferOutput<typeof EntityNameSchema>

export const CustomPropertiesSchema = v.record(v.string(), CustomPropertyValueSchema)

export type CustomProperties = v.InferOutput<typeof CustomPropertiesSchema>

export const CustomConnectorSourcePropertiesSchema = v.pipe(
  v.object({
    entityName: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('The entity specified in the custom connector as a source in the flow.'),
      ),
    ]),
    customProperties: v.optional(
      v.intersect([
        CustomPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Custom properties that are required to use the custom connector as a source.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The properties that are applied when the custom connector is being used as a source.',
  ),
)

export type CustomConnectorSourceProperties = v.InferOutput<
  typeof CustomConnectorSourcePropertiesSchema
>

export const PardotSourcePropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description('The object specified in the Salesforce Pardot flow source.')),
    ]),
  }),
  v.description(
    'The properties that are applied when Salesforce Pardot is being used as a source.',
  ),
)

export type PardotSourceProperties = v.InferOutput<typeof PardotSourcePropertiesSchema>

export const SourceConnectorPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      Amplitude: v.intersect([
        AmplitudeSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Amplitude. '),
        ),
      ]),
      Datadog: v.intersect([
        DatadogSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Datadog. '),
        ),
      ]),
      Dynatrace: v.intersect([
        DynatraceSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Dynatrace. '),
        ),
      ]),
      GoogleAnalytics: v.intersect([
        GoogleAnalyticsSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the information that is required for querying Google Analytics. ',
          ),
        ),
      ]),
      InforNexus: v.intersect([
        InforNexusSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Infor Nexus. '),
        ),
      ]),
      Marketo: v.intersect([
        MarketoSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Marketo. '),
        ),
      ]),
      S3: v.intersect([
        S3SourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Amazon S3. '),
        ),
      ]),
      Salesforce: v.intersect([
        SalesforceSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Salesforce. '),
        ),
      ]),
      ServiceNow: v.intersect([
        ServiceNowSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying ServiceNow. '),
        ),
      ]),
      Singular: v.intersect([
        SingularSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Singular. '),
        ),
      ]),
      Slack: v.intersect([
        SlackSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Slack. '),
        ),
      ]),
      Trendmicro: v.intersect([
        TrendmicroSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Trend Micro. '),
        ),
      ]),
      Veeva: v.intersect([
        VeevaSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Veeva. '),
        ),
      ]),
      Zendesk: v.intersect([
        ZendeskSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the information that is required for querying Zendesk. '),
        ),
      ]),
      SAPOData: SAPODataSourcePropertiesSchema,
      CustomConnector: CustomConnectorSourcePropertiesSchema,
      Pardot: v.intersect([
        PardotSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the information that is required for querying Salesforce Pardot.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Specifies the information that is required to query a particular connector. '),
)

export type SourceConnectorProperties = v.InferOutput<typeof SourceConnectorPropertiesSchema>

export const DatetimeTypeFieldNameSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type DatetimeTypeFieldName = v.InferOutput<typeof DatetimeTypeFieldNameSchema>

export const IncrementalPullConfigSchema = v.pipe(
  v.partial(
    v.object({
      datetimeTypeFieldName: v.intersect([
        DatetimeTypeFieldNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A field that specifies the date time or timestamp field as the criteria to use when importing incremental records from the source. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Specifies the configuration used when importing incremental records from the source. ',
  ),
)

export type IncrementalPullConfig = v.InferOutput<typeof IncrementalPullConfigSchema>

export const ErrorHandlingConfigSchema = v.pipe(
  v.partial(
    v.object({
      failOnFirstDestinationError: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies if the flow should fail after the first instance of a failure when attempting to place data in the destination. ',
          ),
        ),
      ]),
      bucketPrefix: v.intersect([
        BucketPrefixSchema,
        v.pipe(v.any(), v.description(' Specifies the Amazon S3 bucket prefix. ')),
      ]),
      bucketName: v.intersect([
        BucketNameSchema,
        v.pipe(v.any(), v.description(' Specifies the name of the Amazon S3 bucket. ')),
      ]),
    }),
  ),
  v.description(
    ' The settings that determine how Amazon AppFlow handles an error when placing data in the destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
  ),
)

export type ErrorHandlingConfig = v.InferOutput<typeof ErrorHandlingConfigSchema>

export const RedshiftDestinationPropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(
        v.any(),
        v.description(' The object specified in the Amazon Redshift flow destination. '),
      ),
    ]),
    intermediateBucketName: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The intermediate bucket that Amazon AppFlow uses when moving data into Amazon Redshift. ',
        ),
      ),
    ]),
    bucketPrefix: v.optional(
      v.intersect([
        BucketPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The object key for the bucket in which Amazon AppFlow places the destination files. ',
          ),
        ),
      ]),
    ),
    errorHandlingConfig: v.optional(
      v.intersect([
        ErrorHandlingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The settings that determine how Amazon AppFlow handles an error when placing data in the Amazon Redshift destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' The properties that are applied when Amazon Redshift is being used as a destination. ',
  ),
)

export type RedshiftDestinationProperties = v.InferOutput<
  typeof RedshiftDestinationPropertiesSchema
>

export const FileTypeSchema = v.picklist(['CSV', 'JSON', 'PARQUET'])

export type FileType = v.InferOutput<typeof FileTypeSchema>

export const PrefixTypeSchema = v.picklist(['FILENAME', 'PATH', 'PATH_AND_FILENAME'])

export type PrefixType = v.InferOutput<typeof PrefixTypeSchema>

export const PrefixFormatSchema = v.picklist(['YEAR', 'MONTH', 'DAY', 'HOUR', 'MINUTE'])

export type PrefixFormat = v.InferOutput<typeof PrefixFormatSchema>

export const PathPrefixSchema = v.picklist(['EXECUTION_ID', 'SCHEMA_VERSION'])

export type PathPrefix = v.InferOutput<typeof PathPrefixSchema>

export const PathPrefixHierarchySchema = v.array(PathPrefixSchema)

export type PathPrefixHierarchy = v.InferOutput<typeof PathPrefixHierarchySchema>

export const PrefixConfigSchema = v.pipe(
  v.partial(
    v.object({
      prefixType: v.intersect([
        PrefixTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the format of the prefix, and whether it applies to the file name, file path, or both. ',
          ),
        ),
      ]),
      prefixFormat: v.intersect([
        PrefixFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            "Determines the level of granularity for the date and time that's included in the prefix. ",
          ),
        ),
      ]),
      pathPrefixHierarchy: v.intersect([
        PathPrefixHierarchySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the destination file path includes either or both of the following elements:</p> <dl> <dt>EXECUTION_ID</dt> <dd> <p>The ID that Amazon AppFlow assigns to the flow run.</p> </dd> <dt>SCHEMA_VERSION</dt> <dd> <p>The version number of your data schema. Amazon AppFlow assigns this version number. The version number increases by one when you change any of the following settings in your flow configuration:</p> <ul> <li> <p>Source-to-destination field mappings</p> </li> <li> <p>Field data types</p> </li> <li> <p>Partition keys</p> </li> </ul> </dd> </dl>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies elements that Amazon AppFlow includes in the file and folder names in the flow destination.',
  ),
)

export type PrefixConfig = v.InferOutput<typeof PrefixConfigSchema>

export const AggregationTypeSchema = v.picklist(['None', 'SingleFile'])

export type AggregationType = v.InferOutput<typeof AggregationTypeSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const AggregationConfigSchema = v.pipe(
  v.partial(
    v.object({
      aggregationType: v.intersect([
        AggregationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies whether Amazon AppFlow aggregates the flow records into a single file, or leave them unaggregated. ',
          ),
        ),
      ]),
      targetFileSize: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The desired file size, in MB, for each output file that Amazon AppFlow writes to the flow destination. For each file, Amazon AppFlow attempts to achieve the size that you specify. The actual file sizes might differ from this target based on the number and size of the records that each file contains.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The aggregation settings that you can use to customize the output format of your flow data. ',
  ),
)

export type AggregationConfig = v.InferOutput<typeof AggregationConfigSchema>

export const JavaBooleanSchema = v.boolean()

export type JavaBoolean = v.InferOutput<typeof JavaBooleanSchema>

export const S3OutputFormatConfigSchema = v.pipe(
  v.partial(
    v.object({
      fileType: v.intersect([
        FileTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates the file type that Amazon AppFlow places in the Amazon S3 bucket. ',
          ),
        ),
      ]),
      prefixConfig: v.intersect([
        PrefixConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Determines the prefix that Amazon AppFlow applies to the folder name in the Amazon S3 bucket. You can name folders according to the flow frequency and date. ',
          ),
        ),
      ]),
      aggregationConfig: AggregationConfigSchema,
      preserveSourceDataTyping: v.intersect([
        JavaBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If your file output format is Parquet, use this parameter to set whether Amazon AppFlow preserves the data types in your source data when it writes the output to Amazon S3. </p> <ul> <li> <p> <code>true</code>: Amazon AppFlow preserves the data types when it writes to Amazon S3. For example, an integer or <code>1</code> in your source data is still an integer in your output.</p> </li> <li> <p> <code>false</code>: Amazon AppFlow converts all of the source data into strings when it writes to Amazon S3. For example, an integer of <code>1</code> in your source data becomes the string <code>"1"</code> in the output.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The configuration that determines how Amazon AppFlow should format the flow output data when Amazon S3 is used as the destination. ',
  ),
)

export type S3OutputFormatConfig = v.InferOutput<typeof S3OutputFormatConfigSchema>

export const S3DestinationPropertiesSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon S3 bucket name in which Amazon AppFlow places the transferred data. ',
        ),
      ),
    ]),
    bucketPrefix: v.optional(
      v.intersect([
        BucketPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
          ),
        ),
      ]),
    ),
    s3OutputFormatConfig: v.optional(S3OutputFormatConfigSchema),
  }),
  v.description(' The properties that are applied when Amazon S3 is used as a destination. '),
)

export type S3DestinationProperties = v.InferOutput<typeof S3DestinationPropertiesSchema>

export const NameSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(128))

export type Name = v.InferOutput<typeof NameSchema>

export const IdFieldNameListSchema = v.pipe(
  v.pipe(v.array(NameSchema), v.minLength(0)),
  v.description(
    ' A list of field names that can be used as an ID field when performing a write operation. ',
  ),
)

export type IdFieldNameList = v.InferOutput<typeof IdFieldNameListSchema>

export const WriteOperationTypeSchema = v.pipe(
  v.picklist(['INSERT', 'UPSERT', 'UPDATE', 'DELETE']),
  v.description(
    ' The possible write operations in the destination connector. When this value is not provided, this defaults to the <code>INSERT</code> operation. ',
  ),
)

export type WriteOperationType = v.InferOutput<typeof WriteOperationTypeSchema>

export const SalesforceDestinationPropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Salesforce flow destination. ')),
    ]),
    idFieldNames: v.optional(
      v.intersect([
        IdFieldNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the field that Amazon AppFlow uses as an ID when performing a write operation such as update or delete. ',
          ),
        ),
      ]),
    ),
    errorHandlingConfig: v.optional(
      v.intersect([
        ErrorHandlingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The settings that determine how Amazon AppFlow handles an error when placing data in the Salesforce destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
          ),
        ),
      ]),
    ),
    writeOperationType: v.optional(
      v.intersect([
        WriteOperationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This specifies the type of write operation to be performed in Salesforce. When the value is <code>UPSERT</code>, then <code>idFieldNames</code> is required. ',
          ),
        ),
      ]),
    ),
    dataTransferApi: v.optional(
      v.intersect([
        SalesforceDataTransferApiSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies which Salesforce API is used by Amazon AppFlow when your flow transfers data to Salesforce.</p> <dl> <dt>AUTOMATIC</dt> <dd> <p>The default. Amazon AppFlow selects which API to use based on the number of records that your flow transfers to Salesforce. If your flow transfers fewer than 1,000 records, Amazon AppFlow uses Salesforce REST API. If your flow transfers 1,000 records or more, Amazon AppFlow uses Salesforce Bulk API 2.0.</p> <p>Each of these Salesforce APIs structures data differently. If Amazon AppFlow selects the API automatically, be aware that, for recurring flows, the data output might vary from one flow run to the next. For example, if a flow runs daily, it might use REST API on one day to transfer 900 records, and it might use Bulk API 2.0 on the next day to transfer 1,100 records. For each of these flow runs, the respective Salesforce API formats the data differently. Some of the differences include how dates are formatted and null values are represented. Also, Bulk API 2.0 doesn't transfer Salesforce compound fields.</p> <p>By choosing this option, you optimize flow performance for both small and large data transfers, but the tradeoff is inconsistent formatting in the output.</p> </dd> <dt>BULKV2</dt> <dd> <p>Amazon AppFlow uses only Salesforce Bulk API 2.0. This API runs asynchronous data transfers, and it's optimal for large sets of data. By choosing this option, you ensure that your flow writes consistent output, but you optimize performance only for large data transfers.</p> <p>Note that Bulk API 2.0 does not transfer Salesforce compound fields.</p> </dd> <dt>REST_SYNC</dt> <dd> <p>Amazon AppFlow uses only Salesforce REST API. By choosing this option, you ensure that your flow writes consistent output, but you decrease performance for large data transfers that are better suited for Bulk API 2.0. In some cases, if your flow attempts to transfer a vary large set of data, it might fail with a timed out error.</p> </dd> </dl>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' The properties that are applied when Salesforce is being used as a destination. ',
  ),
)

export type SalesforceDestinationProperties = v.InferOutput<
  typeof SalesforceDestinationPropertiesSchema
>

export const SnowflakeDestinationPropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description(' The object specified in the Snowflake flow destination. ')),
    ]),
    intermediateBucketName: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The intermediate bucket that Amazon AppFlow uses when moving data into Snowflake. ',
        ),
      ),
    ]),
    bucketPrefix: v.optional(
      v.intersect([
        BucketPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
          ),
        ),
      ]),
    ),
    errorHandlingConfig: v.optional(
      v.intersect([
        ErrorHandlingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The settings that determine how Amazon AppFlow handles an error when placing data in the Snowflake destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(' The properties that are applied when Snowflake is being used as a destination. '),
)

export type SnowflakeDestinationProperties = v.InferOutput<
  typeof SnowflakeDestinationPropertiesSchema
>

export const EventBridgeDestinationPropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(
        v.any(),
        v.description(' The object specified in the Amazon EventBridge flow destination. '),
      ),
    ]),
    errorHandlingConfig: v.optional(ErrorHandlingConfigSchema),
  }),
  v.description(
    ' The properties that are applied when Amazon EventBridge is being used as a destination. ',
  ),
)

export type EventBridgeDestinationProperties = v.InferOutput<
  typeof EventBridgeDestinationPropertiesSchema
>

export const LookoutMetricsDestinationPropertiesSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' The properties that are applied when Amazon Lookout for Metrics is used as a destination. ',
  ),
)

export type LookoutMetricsDestinationProperties = v.InferOutput<
  typeof LookoutMetricsDestinationPropertiesSchema
>

export const UpsolverBucketNameSchema = v.pipe(
  v.string(),
  v.regex(/^(upsolver-appflow)\S*/),
  v.minCodePoints(16),
  v.maxCodePoints(63),
)

export type UpsolverBucketName = v.InferOutput<typeof UpsolverBucketNameSchema>

export const UpsolverS3OutputFormatConfigSchema = v.pipe(
  v.object({
    fileType: v.optional(
      v.intersect([
        FileTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates the file type that Amazon AppFlow places in the Upsolver Amazon S3 bucket. ',
          ),
        ),
      ]),
    ),
    prefixConfig: PrefixConfigSchema,
    aggregationConfig: v.optional(AggregationConfigSchema),
  }),
  v.description(
    ' The configuration that determines how Amazon AppFlow formats the flow output data when Upsolver is used as the destination. ',
  ),
)

export type UpsolverS3OutputFormatConfig = v.InferOutput<typeof UpsolverS3OutputFormatConfigSchema>

export const UpsolverDestinationPropertiesSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      UpsolverBucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Upsolver Amazon S3 bucket name in which Amazon AppFlow places the transferred data. ',
        ),
      ),
    ]),
    bucketPrefix: v.optional(
      v.intersect([
        BucketPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The object key for the destination Upsolver Amazon S3 bucket in which Amazon AppFlow places the files. ',
          ),
        ),
      ]),
    ),
    s3OutputFormatConfig: v.intersect([
      UpsolverS3OutputFormatConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The configuration that determines how data is formatted when Upsolver is used as the flow destination. ',
        ),
      ),
    ]),
  }),
  v.description(' The properties that are applied when Upsolver is used as a destination. '),
)

export type UpsolverDestinationProperties = v.InferOutput<
  typeof UpsolverDestinationPropertiesSchema
>

export const HoneycodeDestinationPropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(
        v.any(),
        v.description(' The object specified in the Amazon Honeycode flow destination. '),
      ),
    ]),
    errorHandlingConfig: v.optional(ErrorHandlingConfigSchema),
  }),
  v.description(
    ' The properties that are applied when Amazon Honeycode is used as a destination. ',
  ),
)

export type HoneycodeDestinationProperties = v.InferOutput<
  typeof HoneycodeDestinationPropertiesSchema
>

export const DomainNameSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(64))

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const ObjectTypeNameSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(255))

export type ObjectTypeName = v.InferOutput<typeof ObjectTypeNameSchema>

export const CustomerProfilesDestinationPropertiesSchema = v.pipe(
  v.object({
    domainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(' The unique name of the Amazon Connect Customer Profiles domain. '),
      ),
    ]),
    objectTypeName: v.optional(
      v.intersect([
        ObjectTypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The object specified in the Amazon Connect Customer Profiles flow destination. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' The properties that are applied when Amazon Connect Customer Profiles is used as a destination. ',
  ),
)

export type CustomerProfilesDestinationProperties = v.InferOutput<
  typeof CustomerProfilesDestinationPropertiesSchema
>

export const ZendeskDestinationPropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description('The object specified in the Zendesk flow destination.')),
    ]),
    idFieldNames: v.optional(IdFieldNameListSchema),
    errorHandlingConfig: v.optional(ErrorHandlingConfigSchema),
    writeOperationType: v.optional(WriteOperationTypeSchema),
  }),
  v.description('The properties that are applied when Zendesk is used as a destination.'),
)

export type ZendeskDestinationProperties = v.InferOutput<typeof ZendeskDestinationPropertiesSchema>

export const MarketoDestinationPropertiesSchema = v.pipe(
  v.object({
    object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description('The object specified in the Marketo flow destination.')),
    ]),
    errorHandlingConfig: v.optional(ErrorHandlingConfigSchema),
  }),
  v.description(
    'The properties that Amazon AppFlow applies when you use Marketo as a flow destination.',
  ),
)

export type MarketoDestinationProperties = v.InferOutput<typeof MarketoDestinationPropertiesSchema>

export const CustomConnectorDestinationPropertiesSchema = v.pipe(
  v.object({
    entityName: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('The entity specified in the custom connector as a destination in the flow.'),
      ),
    ]),
    errorHandlingConfig: v.optional(
      v.intersect([
        ErrorHandlingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings that determine how Amazon AppFlow handles an error when placing data in the custom connector as destination.',
          ),
        ),
      ]),
    ),
    writeOperationType: v.optional(
      v.intersect([
        WriteOperationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the type of write operation to be performed in the custom connector when it's used as destination.",
          ),
        ),
      ]),
    ),
    idFieldNames: v.optional(
      v.intersect([
        IdFieldNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the field that Amazon AppFlow uses as an ID when performing a write operation such as update, delete, or upsert.',
          ),
        ),
      ]),
    ),
    customProperties: v.optional(
      v.intersect([
        CustomPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            "The custom properties that are specific to the connector when it's used as a destination in the flow.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The properties that are applied when the custom connector is being used as a destination.',
  ),
)

export type CustomConnectorDestinationProperties = v.InferOutput<
  typeof CustomConnectorDestinationPropertiesSchema
>

export const SuccessResponseHandlingConfigSchema = v.pipe(
  v.partial(
    v.object({
      bucketPrefix: v.intersect([
        BucketPrefixSchema,
        v.pipe(v.any(), v.description('The Amazon S3 bucket prefix.')),
      ]),
      bucketName: v.intersect([
        BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the Amazon S3 bucket.')),
      ]),
    }),
  ),
  v.description(
    '<p>Determines how Amazon AppFlow handles the success response that it gets from the connector after placing data.</p> <p>For example, this setting would determine where to write the response from the destination connector upon a successful insert operation.</p>',
  ),
)

export type SuccessResponseHandlingConfig = v.InferOutput<
  typeof SuccessResponseHandlingConfigSchema
>

export const SAPODataDestinationPropertiesSchema = v.pipe(
  v.object({
    objectPath: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description('The object path specified in the SAPOData flow destination.')),
    ]),
    successResponseHandlingConfig: v.optional(
      v.intersect([
        SuccessResponseHandlingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines how Amazon AppFlow handles the success response that it gets from the connector after placing data.</p> <p>For example, this setting would determine where to write the response from a destination connector upon a successful insert operation.</p>',
          ),
        ),
      ]),
    ),
    idFieldNames: v.optional(IdFieldNameListSchema),
    errorHandlingConfig: v.optional(ErrorHandlingConfigSchema),
    writeOperationType: v.optional(WriteOperationTypeSchema),
  }),
  v.description('The properties that are applied when using SAPOData as a flow destination'),
)

export type SAPODataDestinationProperties = v.InferOutput<
  typeof SAPODataDestinationPropertiesSchema
>

export const DestinationConnectorPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      Redshift: v.intersect([
        RedshiftDestinationPropertiesSchema,
        v.pipe(v.any(), v.description(' The properties required to query Amazon Redshift. ')),
      ]),
      S3: v.intersect([
        S3DestinationPropertiesSchema,
        v.pipe(v.any(), v.description(' The properties required to query Amazon S3. ')),
      ]),
      Salesforce: v.intersect([
        SalesforceDestinationPropertiesSchema,
        v.pipe(v.any(), v.description(' The properties required to query Salesforce. ')),
      ]),
      Snowflake: v.intersect([
        SnowflakeDestinationPropertiesSchema,
        v.pipe(v.any(), v.description(' The properties required to query Snowflake. ')),
      ]),
      EventBridge: v.intersect([
        EventBridgeDestinationPropertiesSchema,
        v.pipe(v.any(), v.description(' The properties required to query Amazon EventBridge. ')),
      ]),
      LookoutMetrics: v.intersect([
        LookoutMetricsDestinationPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The properties required to query Amazon Lookout for Metrics. '),
        ),
      ]),
      Upsolver: v.intersect([
        UpsolverDestinationPropertiesSchema,
        v.pipe(v.any(), v.description(' The properties required to query Upsolver. ')),
      ]),
      Honeycode: v.intersect([
        HoneycodeDestinationPropertiesSchema,
        v.pipe(v.any(), v.description(' The properties required to query Amazon Honeycode. ')),
      ]),
      CustomerProfiles: v.intersect([
        CustomerProfilesDestinationPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The properties required to query Amazon Connect Customer Profiles. '),
        ),
      ]),
      Zendesk: v.intersect([
        ZendeskDestinationPropertiesSchema,
        v.pipe(v.any(), v.description('The properties required to query Zendesk.')),
      ]),
      Marketo: v.intersect([
        MarketoDestinationPropertiesSchema,
        v.pipe(v.any(), v.description('The properties required to query Marketo.')),
      ]),
      CustomConnector: v.intersect([
        CustomConnectorDestinationPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('The properties that are required to query the custom Connector.'),
        ),
      ]),
      SAPOData: v.intersect([
        SAPODataDestinationPropertiesSchema,
        v.pipe(v.any(), v.description('The properties required to query SAPOData.')),
      ]),
    }),
  ),
  v.description(' This stores the information that is required to query a particular connector. '),
)

export type DestinationConnectorProperties = v.InferOutput<
  typeof DestinationConnectorPropertiesSchema
>

export const DestinationFlowConfigSchema = v.pipe(
  v.object({
    connectorType: v.intersect([
      ConnectorTypeSchema,
      v.pipe(
        v.any(),
        v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      ),
    ]),
    apiVersion: v.optional(
      v.intersect([
        ApiVersionSchema,
        v.pipe(v.any(), v.description('The API version that the destination connector uses.')),
      ]),
    ),
    connectorProfileName: v.optional(
      v.intersect([
        ConnectorProfileNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
          ),
        ),
      ]),
    ),
    destinationConnectorProperties: v.intersect([
      DestinationConnectorPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          ' This stores the information that is required to query a particular connector. ',
        ),
      ),
    ]),
  }),
  v.description(
    ' Contains information about the configuration of destination connectors present in the flow. ',
  ),
)

export type DestinationFlowConfig = v.InferOutput<typeof DestinationFlowConfigSchema>

export const SourceFieldsSchema = v.array(StringSchema)

export type SourceFields = v.InferOutput<typeof SourceFieldsSchema>

export const AmplitudeConnectorOperatorSchema = v.literal('BETWEEN')

export type AmplitudeConnectorOperator = v.InferOutput<typeof AmplitudeConnectorOperatorSchema>

export const DatadogConnectorOperatorSchema = v.picklist([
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
])

export type DatadogConnectorOperator = v.InferOutput<typeof DatadogConnectorOperatorSchema>

export const DynatraceConnectorOperatorSchema = v.picklist([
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
])

export type DynatraceConnectorOperator = v.InferOutput<typeof DynatraceConnectorOperatorSchema>

export const GoogleAnalyticsConnectorOperatorSchema = v.picklist(['PROJECTION', 'BETWEEN'])

export type GoogleAnalyticsConnectorOperator = v.InferOutput<
  typeof GoogleAnalyticsConnectorOperatorSchema
>

export const InforNexusConnectorOperatorSchema = v.picklist([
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
])

export type InforNexusConnectorOperator = v.InferOutput<typeof InforNexusConnectorOperatorSchema>

export const MarketoConnectorOperatorSchema = v.picklist([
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
])

export type MarketoConnectorOperator = v.InferOutput<typeof MarketoConnectorOperatorSchema>

export const S3ConnectorOperatorSchema = v.picklist([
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
])

export type S3ConnectorOperator = v.InferOutput<typeof S3ConnectorOperatorSchema>

export const SalesforceConnectorOperatorSchema = v.picklist([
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
])

export type SalesforceConnectorOperator = v.InferOutput<typeof SalesforceConnectorOperatorSchema>

export const ServiceNowConnectorOperatorSchema = v.picklist([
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
])

export type ServiceNowConnectorOperator = v.InferOutput<typeof ServiceNowConnectorOperatorSchema>

export const SingularConnectorOperatorSchema = v.picklist([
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
])

export type SingularConnectorOperator = v.InferOutput<typeof SingularConnectorOperatorSchema>

export const SlackConnectorOperatorSchema = v.picklist([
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
])

export type SlackConnectorOperator = v.InferOutput<typeof SlackConnectorOperatorSchema>

export const TrendmicroConnectorOperatorSchema = v.picklist([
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
])

export type TrendmicroConnectorOperator = v.InferOutput<typeof TrendmicroConnectorOperatorSchema>

export const VeevaConnectorOperatorSchema = v.picklist([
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
])

export type VeevaConnectorOperator = v.InferOutput<typeof VeevaConnectorOperatorSchema>

export const ZendeskConnectorOperatorSchema = v.picklist([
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
])

export type ZendeskConnectorOperator = v.InferOutput<typeof ZendeskConnectorOperatorSchema>

export const SAPODataConnectorOperatorSchema = v.picklist([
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
])

export type SAPODataConnectorOperator = v.InferOutput<typeof SAPODataConnectorOperatorSchema>

export const OperatorSchema = v.picklist([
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
])

export type Operator = v.InferOutput<typeof OperatorSchema>

export const PardotConnectorOperatorSchema = v.picklist([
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
])

export type PardotConnectorOperator = v.InferOutput<typeof PardotConnectorOperatorSchema>

export const ConnectorOperatorSchema = v.pipe(
  v.partial(
    v.object({
      Amplitude: v.intersect([
        AmplitudeConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(' The operation to be performed on the provided Amplitude source fields. '),
        ),
      ]),
      Datadog: v.intersect([
        DatadogConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(' The operation to be performed on the provided Datadog source fields. '),
        ),
      ]),
      Dynatrace: v.intersect([
        DynatraceConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(' The operation to be performed on the provided Dynatrace source fields. '),
        ),
      ]),
      GoogleAnalytics: v.intersect([
        GoogleAnalyticsConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The operation to be performed on the provided Google Analytics source fields. ',
          ),
        ),
      ]),
      InforNexus: v.intersect([
        InforNexusConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The operation to be performed on the provided Infor Nexus source fields. ',
          ),
        ),
      ]),
      Marketo: v.intersect([
        MarketoConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(' The operation to be performed on the provided Marketo source fields. '),
        ),
      ]),
      S3: v.intersect([
        S3ConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(' The operation to be performed on the provided Amazon S3 source fields. '),
        ),
      ]),
      Salesforce: v.intersect([
        SalesforceConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The operation to be performed on the provided Salesforce source fields. ',
          ),
        ),
      ]),
      ServiceNow: v.intersect([
        ServiceNowConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The operation to be performed on the provided ServiceNow source fields. ',
          ),
        ),
      ]),
      Singular: v.intersect([
        SingularConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(' The operation to be performed on the provided Singular source fields. '),
        ),
      ]),
      Slack: v.intersect([
        SlackConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(' The operation to be performed on the provided Slack source fields. '),
        ),
      ]),
      Trendmicro: v.intersect([
        TrendmicroConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The operation to be performed on the provided Trend Micro source fields. ',
          ),
        ),
      ]),
      Veeva: v.intersect([
        VeevaConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(' The operation to be performed on the provided Veeva source fields. '),
        ),
      ]),
      Zendesk: v.intersect([
        ZendeskConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(' The operation to be performed on the provided Zendesk source fields. '),
        ),
      ]),
      SAPOData: v.intersect([
        SAPODataConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(' The operation to be performed on the provided SAPOData source fields. '),
        ),
      ]),
      CustomConnector: v.intersect([
        OperatorSchema,
        v.pipe(v.any(), v.description('Operators supported by the custom connector.')),
      ]),
      Pardot: v.intersect([
        PardotConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operation to be performed on the provided Salesforce Pardot source fields.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The operation to be performed on the provided source fields. '),
)

export type ConnectorOperator = v.InferOutput<typeof ConnectorOperatorSchema>

export const DestinationFieldSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type DestinationField = v.InferOutput<typeof DestinationFieldSchema>

export const TaskTypeSchema = v.picklist([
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
])

export type TaskType = v.InferOutput<typeof TaskTypeSchema>

export const PropertySchema = v.pipe(v.string(), v.regex(/.+/), v.maxCodePoints(2048))

export type Property = v.InferOutput<typeof PropertySchema>

export const TaskPropertiesMapSchema = v.record(v.string(), PropertySchema)

export type TaskPropertiesMap = v.InferOutput<typeof TaskPropertiesMapSchema>

export const TaskSchema = v.pipe(
  v.object({
    sourceFields: v.intersect([
      SourceFieldsSchema,
      v.pipe(v.any(), v.description(' The source fields to which a particular task is applied. ')),
    ]),
    connectorOperator: v.optional(
      v.intersect([
        ConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description(' The operation to be performed on the provided source fields. '),
        ),
      ]),
    ),
    destinationField: v.optional(
      v.intersect([
        DestinationFieldSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A field in a destination connector, or a field value against which Amazon AppFlow validates a source field. ',
          ),
        ),
      ]),
    ),
    taskType: v.intersect([
      TaskTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the particular task implementation that Amazon AppFlow performs. ',
        ),
      ),
    ]),
    taskProperties: v.optional(
      v.intersect([
        TaskPropertiesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A map used to store task-related information. The execution service looks for particular information based on the <code>TaskType</code>. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' A class for modeling different type of tasks. Task implementation varies based on the <code>TaskType</code>. ',
  ),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TagValueSchema = v.pipe(v.string(), v.regex(/[\s\w+-=\.:\/@]*/), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const GlueDataCatalogIAMRoleSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:iam:.*:[0-9]+:.*/),
  v.maxCodePoints(512),
)

export type GlueDataCatalogIAMRole = v.InferOutput<typeof GlueDataCatalogIAMRoleSchema>

export const GlueDataCatalogDatabaseNameSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type GlueDataCatalogDatabaseName = v.InferOutput<typeof GlueDataCatalogDatabaseNameSchema>

export const GlueDataCatalogTablePrefixSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type GlueDataCatalogTablePrefix = v.InferOutput<typeof GlueDataCatalogTablePrefixSchema>

export const GlueDataCatalogConfigSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      GlueDataCatalogIAMRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of an IAM role that grants Amazon AppFlow the permissions it needs to create Data Catalog tables, databases, and partitions.</p> <p>For an example IAM policy that has the required permissions, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_id-based-policy-examples.html">Identity-based policy examples for Amazon AppFlow</a>.</p>',
        ),
      ),
    ]),
    databaseName: v.intersect([
      GlueDataCatalogDatabaseNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the Data Catalog database that stores the metadata tables that Amazon AppFlow creates in your Amazon Web Services account. These tables contain metadata for the data that's transferred by the flow that you configure with this parameter.</p> <note> <p>When you configure a new flow with this parameter, you must specify an existing database.</p> </note>",
        ),
      ),
    ]),
    tablePrefix: v.intersect([
      GlueDataCatalogTablePrefixSchema,
      v.pipe(
        v.any(),
        v.description(
          'A naming prefix for each Data Catalog table that Amazon AppFlow creates for the flow that you configure with this setting. Amazon AppFlow adds the prefix to the beginning of the each table name.',
        ),
      ),
    ]),
  }),
  v.description(
    "<p>Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog. When Amazon AppFlow catalogs your data, it stores metadata in Data Catalog tables. This metadata represents the data that's transferred by the flow that you configure with these settings.</p> <note> <p>You can configure a flow with these settings only when the flow destination is Amazon S3.</p> </note>",
  ),
)

export type GlueDataCatalogConfig = v.InferOutput<typeof GlueDataCatalogConfigSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConnectorServerExceptionSchema = v.any()

export type ConnectorServerException = v.InferOutput<typeof ConnectorServerExceptionSchema>

export const DeleteConnectorProfileResponseSchema = v.partial(v.object({}))

export type DeleteConnectorProfileResponse = v.InferOutput<
  typeof DeleteConnectorProfileResponseSchema
>

export const DeleteFlowResponseSchema = v.partial(v.object({}))

export type DeleteFlowResponse = v.InferOutput<typeof DeleteFlowResponseSchema>

export const ConnectorTypeListSchema = v.pipe(
  v.array(ConnectorTypeSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type ConnectorTypeList = v.InferOutput<typeof ConnectorTypeListSchema>

export const ScheduleFrequencyTypeSchema = v.picklist([
  'BYMINUTE',
  'HOURLY',
  'DAILY',
  'WEEKLY',
  'MONTHLY',
  'ONCE',
])

export type ScheduleFrequencyType = v.InferOutput<typeof ScheduleFrequencyTypeSchema>

export const SchedulingFrequencyTypeListSchema = v.array(ScheduleFrequencyTypeSchema)

export type SchedulingFrequencyTypeList = v.InferOutput<typeof SchedulingFrequencyTypeListSchema>

export const TriggerTypeListSchema = v.array(TriggerTypeSchema)

export type TriggerTypeList = v.InferOutput<typeof TriggerTypeListSchema>

export const AmplitudeMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Amplitude. '),
)

export type AmplitudeMetadata = v.InferOutput<typeof AmplitudeMetadataSchema>

export const DatadogMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Datadog. '),
)

export type DatadogMetadata = v.InferOutput<typeof DatadogMetadataSchema>

export const DynatraceMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Dynatrace. '),
)

export type DynatraceMetadata = v.InferOutput<typeof DynatraceMetadataSchema>

export const GoogleAnalyticsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      oAuthScopes: v.intersect([
        OAuthScopeListSchema,
        v.pipe(
          v.any(),
          v.description(' The desired authorization scope for the Google Analytics account. '),
        ),
      ]),
    }),
  ),
  v.description(' The connector metadata specific to Google Analytics. '),
)

export type GoogleAnalyticsMetadata = v.InferOutput<typeof GoogleAnalyticsMetadataSchema>

export const InforNexusMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Infor Nexus. '),
)

export type InforNexusMetadata = v.InferOutput<typeof InforNexusMetadataSchema>

export const MarketoMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Marketo. '),
)

export type MarketoMetadata = v.InferOutput<typeof MarketoMetadataSchema>

export const RedshiftMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Amazon Redshift. '),
)

export type RedshiftMetadata = v.InferOutput<typeof RedshiftMetadataSchema>

export const S3MetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Amazon S3. '),
)

export type S3Metadata = v.InferOutput<typeof S3MetadataSchema>

export const SalesforceDataTransferApiListSchema = v.array(SalesforceDataTransferApiSchema)

export type SalesforceDataTransferApiList = v.InferOutput<
  typeof SalesforceDataTransferApiListSchema
>

export const SalesforceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      oAuthScopes: v.intersect([
        OAuthScopeListSchema,
        v.pipe(
          v.any(),
          v.description(' The desired authorization scope for the Salesforce account. '),
        ),
      ]),
      dataTransferApis: v.intersect([
        SalesforceDataTransferApiListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Salesforce APIs that you can have Amazon AppFlow use when your flows transfers data to or from Salesforce.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The connector metadata specific to Salesforce. '),
)

export type SalesforceMetadata = v.InferOutput<typeof SalesforceMetadataSchema>

export const ServiceNowMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to ServiceNow. '),
)

export type ServiceNowMetadata = v.InferOutput<typeof ServiceNowMetadataSchema>

export const SingularMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Singular. '),
)

export type SingularMetadata = v.InferOutput<typeof SingularMetadataSchema>

export const SlackMetadataSchema = v.pipe(
  v.partial(
    v.object({
      oAuthScopes: v.intersect([
        OAuthScopeListSchema,
        v.pipe(v.any(), v.description(' The desired authorization scope for the Slack account. ')),
      ]),
    }),
  ),
  v.description(' The connector metadata specific to Slack. '),
)

export type SlackMetadata = v.InferOutput<typeof SlackMetadataSchema>

export const RegionListSchema = v.array(RegionSchema)

export type RegionList = v.InferOutput<typeof RegionListSchema>

export const SnowflakeMetadataSchema = v.pipe(
  v.partial(
    v.object({
      supportedRegions: v.intersect([
        RegionListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the supported Amazon Web Services Regions when using Snowflake. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The connector metadata specific to Snowflake. '),
)

export type SnowflakeMetadata = v.InferOutput<typeof SnowflakeMetadataSchema>

export const TrendmicroMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Trend Micro. '),
)

export type TrendmicroMetadata = v.InferOutput<typeof TrendmicroMetadataSchema>

export const VeevaMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Veeva. '),
)

export type VeevaMetadata = v.InferOutput<typeof VeevaMetadataSchema>

export const ZendeskMetadataSchema = v.pipe(
  v.partial(
    v.object({
      oAuthScopes: v.intersect([
        OAuthScopeListSchema,
        v.pipe(
          v.any(),
          v.description(' The desired authorization scope for the Zendesk account. '),
        ),
      ]),
    }),
  ),
  v.description(' The connector metadata specific to Zendesk. '),
)

export type ZendeskMetadata = v.InferOutput<typeof ZendeskMetadataSchema>

export const EventBridgeMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Amazon EventBridge. '),
)

export type EventBridgeMetadata = v.InferOutput<typeof EventBridgeMetadataSchema>

export const UpsolverMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Upsolver. '),
)

export type UpsolverMetadata = v.InferOutput<typeof UpsolverMetadataSchema>

export const CustomerProfilesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to Amazon Connect Customer Profiles. '),
)

export type CustomerProfilesMetadata = v.InferOutput<typeof CustomerProfilesMetadataSchema>

export const HoneycodeMetadataSchema = v.pipe(
  v.partial(
    v.object({
      oAuthScopes: v.intersect([
        OAuthScopeListSchema,
        v.pipe(
          v.any(),
          v.description(' The desired authorization scope for the Amazon Honeycode account. '),
        ),
      ]),
    }),
  ),
  v.description(' The connector metadata specific to Amazon Honeycode. '),
)

export type HoneycodeMetadata = v.InferOutput<typeof HoneycodeMetadataSchema>

export const SAPODataMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' The connector metadata specific to SAPOData. '),
)

export type SAPODataMetadata = v.InferOutput<typeof SAPODataMetadataSchema>

export const PardotMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The connector metadata specific to Salesforce Pardot.'),
)

export type PardotMetadata = v.InferOutput<typeof PardotMetadataSchema>

export const ConnectorMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Amplitude: v.intersect([
        AmplitudeMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Amplitude. ')),
      ]),
      Datadog: v.intersect([
        DatadogMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Datadog. ')),
      ]),
      Dynatrace: v.intersect([
        DynatraceMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Dynatrace. ')),
      ]),
      GoogleAnalytics: v.intersect([
        GoogleAnalyticsMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Google Analytics. ')),
      ]),
      InforNexus: v.intersect([
        InforNexusMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Infor Nexus. ')),
      ]),
      Marketo: v.intersect([
        MarketoMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Marketo. ')),
      ]),
      Redshift: v.intersect([
        RedshiftMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Amazon Redshift. ')),
      ]),
      S3: v.intersect([
        S3MetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Amazon S3. ')),
      ]),
      Salesforce: v.intersect([
        SalesforceMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Salesforce. ')),
      ]),
      ServiceNow: v.intersect([
        ServiceNowMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to ServiceNow. ')),
      ]),
      Singular: v.intersect([
        SingularMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Singular. ')),
      ]),
      Slack: v.intersect([
        SlackMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Slack. ')),
      ]),
      Snowflake: v.intersect([
        SnowflakeMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Snowflake. ')),
      ]),
      Trendmicro: v.intersect([
        TrendmicroMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Trend Micro. ')),
      ]),
      Veeva: v.intersect([
        VeevaMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Veeva. ')),
      ]),
      Zendesk: v.intersect([
        ZendeskMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Zendesk. ')),
      ]),
      EventBridge: v.intersect([
        EventBridgeMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Amazon EventBridge. ')),
      ]),
      Upsolver: v.intersect([
        UpsolverMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Upsolver. ')),
      ]),
      CustomerProfiles: v.intersect([
        CustomerProfilesMetadataSchema,
        v.pipe(
          v.any(),
          v.description(' The connector metadata specific to Amazon Connect Customer Profiles. '),
        ),
      ]),
      Honeycode: v.intersect([
        HoneycodeMetadataSchema,
        v.pipe(v.any(), v.description(' The connector metadata specific to Amazon Honeycode. ')),
      ]),
      SAPOData: SAPODataMetadataSchema,
      Pardot: v.intersect([
        PardotMetadataSchema,
        v.pipe(v.any(), v.description('The connector metadata specific to Salesforce Pardot.')),
      ]),
    }),
  ),
  v.description(
    ' A structure to specify connector-specific metadata such as <code>oAuthScopes</code>, <code>supportedRegions</code>, <code>privateLinkServiceUrl</code>, and so on. ',
  ),
)

export type ConnectorMetadata = v.InferOutput<typeof ConnectorMetadataSchema>

export const ConnectorLabelSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9][\w!@#.-]+/),
  v.maxCodePoints(256),
)

export type ConnectorLabel = v.InferOutput<typeof ConnectorLabelSchema>

export const ConnectorDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\w!@#\-.?,\s]*/),
  v.maxCodePoints(2048),
)

export type ConnectorDescription = v.InferOutput<typeof ConnectorDescriptionSchema>

export const ConnectorOwnerSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type ConnectorOwner = v.InferOutput<typeof ConnectorOwnerSchema>

export const ConnectorNameSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type ConnectorName = v.InferOutput<typeof ConnectorNameSchema>

export const ConnectorVersionSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type ConnectorVersion = v.InferOutput<typeof ConnectorVersionSchema>

export const ARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:.*:.*:[0-9]+:.*/),
  v.maxCodePoints(512),
)

export type ARN = v.InferOutput<typeof ARNSchema>

export const ConnectorModeSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type ConnectorMode = v.InferOutput<typeof ConnectorModeSchema>

export const ConnectorModeListSchema = v.array(ConnectorModeSchema)

export type ConnectorModeList = v.InferOutput<typeof ConnectorModeListSchema>

export const TokenUrlListSchema = v.array(TokenUrlSchema)

export type TokenUrlList = v.InferOutput<typeof TokenUrlListSchema>

export const AuthCodeUrlListSchema = v.array(AuthCodeUrlSchema)

export type AuthCodeUrlList = v.InferOutput<typeof AuthCodeUrlListSchema>

export const OAuth2GrantTypeSupportedListSchema = v.array(OAuth2GrantTypeSchema)

export type OAuth2GrantTypeSupportedList = v.InferOutput<typeof OAuth2GrantTypeSupportedListSchema>

export const LabelSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(128))

export type Label = v.InferOutput<typeof LabelSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\w\/!@#+=.-]*/),
  v.maxCodePoints(1024),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ConnectorSuppliedValueSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type ConnectorSuppliedValue = v.InferOutput<typeof ConnectorSuppliedValueSchema>

export const ConnectorSuppliedValueListSchema = v.array(ConnectorSuppliedValueSchema)

export type ConnectorSuppliedValueList = v.InferOutput<typeof ConnectorSuppliedValueListSchema>

export const OAuth2CustomPropTypeSchema = v.picklist(['TOKEN_URL', 'AUTH_URL'])

export type OAuth2CustomPropType = v.InferOutput<typeof OAuth2CustomPropTypeSchema>

export const OAuth2CustomParameterSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description('The key of the custom parameter required for OAuth 2.0 authentication.'),
        ),
      ]),
      isRequired: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the custom parameter for OAuth 2.0 authentication is required.',
          ),
        ),
      ]),
      label: v.intersect([
        LabelSchema,
        v.pipe(
          v.any(),
          v.description('The label of the custom parameter used for OAuth 2.0 authentication.'),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description about the custom parameter used for OAuth 2.0 authentication.',
          ),
        ),
      ]),
      isSensitiveField: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether this authentication custom parameter is a sensitive field.',
          ),
        ),
      ]),
      connectorSuppliedValues: v.intersect([
        ConnectorSuppliedValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains default values for this authentication parameter that are supplied by the connector.',
          ),
        ),
      ]),
      type: v.intersect([
        OAuth2CustomPropTypeSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether custom parameter is used with TokenUrl or AuthUrl.'),
        ),
      ]),
    }),
  ),
  v.description('Custom parameter required for OAuth 2.0 authentication.'),
)

export type OAuth2CustomParameter = v.InferOutput<typeof OAuth2CustomParameterSchema>

export const OAuth2CustomPropertiesListSchema = v.array(OAuth2CustomParameterSchema)

export type OAuth2CustomPropertiesList = v.InferOutput<typeof OAuth2CustomPropertiesListSchema>

export const OAuth2DefaultsSchema = v.pipe(
  v.partial(
    v.object({
      oauthScopes: v.intersect([
        OAuthScopeListSchema,
        v.pipe(v.any(), v.description('OAuth 2.0 scopes that the connector supports.')),
      ]),
      tokenUrls: v.intersect([
        TokenUrlListSchema,
        v.pipe(v.any(), v.description('Token URLs that can be used for OAuth 2.0 authentication.')),
      ]),
      authCodeUrls: v.intersect([
        AuthCodeUrlListSchema,
        v.pipe(
          v.any(),
          v.description('Auth code URLs that can be used for OAuth 2.0 authentication.'),
        ),
      ]),
      oauth2GrantTypesSupported: v.intersect([
        OAuth2GrantTypeSupportedListSchema,
        v.pipe(v.any(), v.description('OAuth 2.0 grant types supported by the connector.')),
      ]),
      oauth2CustomProperties: v.intersect([
        OAuth2CustomPropertiesListSchema,
        v.pipe(
          v.any(),
          v.description('List of custom parameters required for OAuth 2.0 authentication.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the default values required for OAuth 2.0 authentication.'),
)

export type OAuth2Defaults = v.InferOutput<typeof OAuth2DefaultsSchema>

export const AuthParameterSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description('The authentication key required to authenticate with the connector.'),
        ),
      ]),
      isRequired: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether this authentication parameter is required.'),
        ),
      ]),
      label: v.intersect([
        LabelSchema,
        v.pipe(v.any(), v.description('Label used for authentication parameter.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description about the authentication parameter.')),
      ]),
      isSensitiveField: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether this authentication parameter is a sensitive field.'),
        ),
      ]),
      connectorSuppliedValues: v.intersect([
        ConnectorSuppliedValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains default values for this authentication parameter that are supplied by the connector.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about required authentication parameters.'),
)

export type AuthParameter = v.InferOutput<typeof AuthParameterSchema>

export const AuthParameterListSchema = v.array(AuthParameterSchema)

export type AuthParameterList = v.InferOutput<typeof AuthParameterListSchema>

export const CustomAuthConfigSchema = v.pipe(
  v.partial(
    v.object({
      customAuthenticationType: v.intersect([
        CustomAuthenticationTypeSchema,
        v.pipe(v.any(), v.description('The authentication type that the custom connector uses.')),
      ]),
      authParameters: v.intersect([
        AuthParameterListSchema,
        v.pipe(
          v.any(),
          v.description('Information about authentication parameters required for authentication.'),
        ),
      ]),
    }),
  ),
  v.description('Configuration information required for custom authentication.'),
)

export type CustomAuthConfig = v.InferOutput<typeof CustomAuthConfigSchema>

export const CustomAuthConfigListSchema = v.array(CustomAuthConfigSchema)

export type CustomAuthConfigList = v.InferOutput<typeof CustomAuthConfigListSchema>

export const AuthenticationConfigSchema = v.pipe(
  v.partial(
    v.object({
      isBasicAuthSupported: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether basic authentication is supported by the connector.'),
        ),
      ]),
      isApiKeyAuthSupported: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether API key authentication is supported by the connector'),
        ),
      ]),
      isOAuth2Supported: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether OAuth 2.0 authentication is supported by the connector.',
          ),
        ),
      ]),
      isCustomAuthSupported: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether custom authentication is supported by the connector'),
        ),
      ]),
      oAuth2Defaults: v.intersect([
        OAuth2DefaultsSchema,
        v.pipe(
          v.any(),
          v.description('Contains the default values required for OAuth 2.0 authentication.'),
        ),
      ]),
      customAuthConfigs: v.intersect([
        CustomAuthConfigListSchema,
        v.pipe(v.any(), v.description('Contains information required for custom authentication.')),
      ]),
    }),
  ),
  v.description(
    'Contains information about the authentication config that the connector supports.',
  ),
)

export type AuthenticationConfig = v.InferOutput<typeof AuthenticationConfigSchema>

export const ConnectorRuntimeSettingDataTypeSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.maxCodePoints(256),
)

export type ConnectorRuntimeSettingDataType = v.InferOutput<
  typeof ConnectorRuntimeSettingDataTypeSchema
>

export const ConnectorRuntimeSettingScopeSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.maxCodePoints(256),
)

export type ConnectorRuntimeSettingScope = v.InferOutput<typeof ConnectorRuntimeSettingScopeSchema>

export const ConnectorSuppliedValueOptionListSchema = v.array(ConnectorSuppliedValueSchema)

export type ConnectorSuppliedValueOptionList = v.InferOutput<
  typeof ConnectorSuppliedValueOptionListSchema
>

export const ConnectorRuntimeSettingSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description('Contains value information about the connector runtime setting.'),
        ),
      ]),
      dataType: v.intersect([
        ConnectorRuntimeSettingDataTypeSchema,
        v.pipe(v.any(), v.description('Data type of the connector runtime setting.')),
      ]),
      isRequired: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether this connector runtime setting is required.'),
        ),
      ]),
      label: v.intersect([
        LabelSchema,
        v.pipe(v.any(), v.description('A label used for connector runtime setting.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description about the connector runtime setting.')),
      ]),
      scope: v.intersect([
        ConnectorRuntimeSettingScopeSchema,
        v.pipe(v.any(), v.description('Indicates the scope of the connector runtime setting.')),
      ]),
      connectorSuppliedValueOptions: v.intersect([
        ConnectorSuppliedValueOptionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains default values for the connector runtime setting that are supplied by the connector.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the connector runtime settings that are required for flow execution.',
  ),
)

export type ConnectorRuntimeSetting = v.InferOutput<typeof ConnectorRuntimeSettingSchema>

export const ConnectorRuntimeSettingListSchema = v.array(ConnectorRuntimeSettingSchema)

export type ConnectorRuntimeSettingList = v.InferOutput<typeof ConnectorRuntimeSettingListSchema>

export const SupportedApiVersionSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type SupportedApiVersion = v.InferOutput<typeof SupportedApiVersionSchema>

export const SupportedApiVersionListSchema = v.array(SupportedApiVersionSchema)

export type SupportedApiVersionList = v.InferOutput<typeof SupportedApiVersionListSchema>

export const OperatorsSchema = v.picklist([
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
])

export type Operators = v.InferOutput<typeof OperatorsSchema>

export const SupportedOperatorListSchema = v.array(OperatorsSchema)

export type SupportedOperatorList = v.InferOutput<typeof SupportedOperatorListSchema>

export const SupportedWriteOperationListSchema = v.array(WriteOperationTypeSchema)

export type SupportedWriteOperationList = v.InferOutput<typeof SupportedWriteOperationListSchema>

export const ConnectorProvisioningTypeSchema = v.pipe(
  v.literal('LAMBDA'),
  v.description('The type of provisioning that the connector supports, such as Lambda.'),
)

export type ConnectorProvisioningType = v.InferOutput<typeof ConnectorProvisioningTypeSchema>

export const LambdaConnectorProvisioningConfigSchema = v.pipe(
  v.object({
    lambdaArn: v.intersect([
      ARNSchema,
      v.pipe(v.any(), v.description('Lambda ARN of the connector being registered.')),
    ]),
  }),
  v.description(
    'Contains information about the configuration of the lambda which is being registered as the connector.',
  ),
)

export type LambdaConnectorProvisioningConfig = v.InferOutput<
  typeof LambdaConnectorProvisioningConfigSchema
>

export const ConnectorProvisioningConfigSchema = v.pipe(
  v.partial(
    v.object({
      lambda: v.intersect([
        LambdaConnectorProvisioningConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the configuration of the lambda which is being registered as the connector.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the configuration of the connector being registered.'),
)

export type ConnectorProvisioningConfig = v.InferOutput<typeof ConnectorProvisioningConfigSchema>

export const LogoURLSchema = v.pipe(
  v.string(),
  v.regex(/^(https?|ftp|file):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/),
  v.maxCodePoints(256),
)

export type LogoURL = v.InferOutput<typeof LogoURLSchema>

export const RegisteredBySchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type RegisteredBy = v.InferOutput<typeof RegisteredBySchema>

export const ConnectorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      canUseAsSource: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies whether the connector can be used as a source. '),
        ),
      ]),
      canUseAsDestination: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies whether the connector can be used as a destination. '),
        ),
      ]),
      supportedDestinationConnectors: v.intersect([
        ConnectorTypeListSchema,
        v.pipe(
          v.any(),
          v.description(' Lists the connectors that are available for use as destinations. '),
        ),
      ]),
      supportedSchedulingFrequencies: v.intersect([
        SchedulingFrequencyTypeListSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the supported flow frequency for that connector. '),
        ),
      ]),
      isPrivateLinkEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description(' Specifies if PrivateLink is enabled for that connector. ')),
      ]),
      isPrivateLinkEndpointUrlRequired: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description(' Specifies if a PrivateLink endpoint URL is required. ')),
      ]),
      supportedTriggerTypes: v.intersect([
        TriggerTypeListSchema,
        v.pipe(v.any(), v.description(' Specifies the supported trigger types for the flow. ')),
      ]),
      connectorMetadata: v.intersect([
        ConnectorMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies connector-specific metadata such as <code>oAuthScopes</code>, <code>supportedRegions</code>, <code>privateLinkServiceUrl</code>, and so on. ',
          ),
        ),
      ]),
      connectorType: v.intersect([
        ConnectorTypeSchema,
        v.pipe(v.any(), v.description('The connector type.')),
      ]),
      connectorLabel: v.intersect([
        ConnectorLabelSchema,
        v.pipe(v.any(), v.description('The label used for registering the connector.')),
      ]),
      connectorDescription: v.intersect([
        ConnectorDescriptionSchema,
        v.pipe(v.any(), v.description('A description about the connector.')),
      ]),
      connectorOwner: v.intersect([
        ConnectorOwnerSchema,
        v.pipe(v.any(), v.description('The owner who developed the connector.')),
      ]),
      connectorName: v.intersect([
        ConnectorNameSchema,
        v.pipe(v.any(), v.description('The connector name.')),
      ]),
      connectorVersion: v.intersect([
        ConnectorVersionSchema,
        v.pipe(v.any(), v.description('The connector version.')),
      ]),
      connectorArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the registered connector.'),
        ),
      ]),
      connectorModes: v.intersect([
        ConnectorModeListSchema,
        v.pipe(v.any(), v.description('The connection modes that the connector supports.')),
      ]),
      authenticationConfig: v.intersect([
        AuthenticationConfigSchema,
        v.pipe(v.any(), v.description('The authentication config required for the connector.')),
      ]),
      connectorRuntimeSettings: v.intersect([
        ConnectorRuntimeSettingListSchema,
        v.pipe(v.any(), v.description('The required connector runtime settings.')),
      ]),
      supportedApiVersions: v.intersect([
        SupportedApiVersionListSchema,
        v.pipe(
          v.any(),
          v.description('A list of API versions that are supported by the connector.'),
        ),
      ]),
      supportedOperators: v.intersect([
        SupportedOperatorListSchema,
        v.pipe(v.any(), v.description('A list of operators supported by the connector.')),
      ]),
      supportedWriteOperations: v.intersect([
        SupportedWriteOperationListSchema,
        v.pipe(v.any(), v.description('A list of write operations supported by the connector.')),
      ]),
      connectorProvisioningType: v.intersect([
        ConnectorProvisioningTypeSchema,
        v.pipe(v.any(), v.description('The provisioning type used to register the connector.')),
      ]),
      connectorProvisioningConfig: v.intersect([
        ConnectorProvisioningConfigSchema,
        v.pipe(v.any(), v.description('The configuration required for registering the connector.')),
      ]),
      logoURL: v.intersect([
        LogoURLSchema,
        v.pipe(v.any(), v.description('Logo URL of the connector.')),
      ]),
      registeredAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date on which the connector was registered.')),
      ]),
      registeredBy: v.intersect([
        RegisteredBySchema,
        v.pipe(v.any(), v.description('Information about who registered the connector.')),
      ]),
    }),
  ),
  v.description(' The configuration settings related to a given connector. '),
)

export type ConnectorConfiguration = v.InferOutput<typeof ConnectorConfigurationSchema>

export const DescribeConnectorResponseSchema = v.partial(
  v.object({
    connectorConfiguration: v.intersect([
      ConnectorConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('Configuration info of all the connectors that the user requested.'),
      ),
    ]),
  }),
)

export type DescribeConnectorResponse = v.InferOutput<typeof DescribeConnectorResponseSchema>

export const IdentifierSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(128))

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const FieldTypeSchema = v.string()

export type FieldType = v.InferOutput<typeof FieldTypeSchema>

export const FilterOperatorListSchema = v.array(OperatorSchema)

export type FilterOperatorList = v.InferOutput<typeof FilterOperatorListSchema>

export const ValueSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(128))

export type Value = v.InferOutput<typeof ValueSchema>

export const SupportedValueListSchema = v.array(ValueSchema)

export type SupportedValueList = v.InferOutput<typeof SupportedValueListSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const RangeSchema = v.pipe(
  v.partial(
    v.object({
      maximum: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('Maximum value supported by the field.')),
      ]),
      minimum: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('Minimum value supported by the field.')),
      ]),
    }),
  ),
  v.description('The range of values that the property supports.'),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const FieldTypeDetailsSchema = v.pipe(
  v.object({
    fieldType: v.intersect([
      FieldTypeSchema,
      v.pipe(
        v.any(),
        v.description(' The type of field, such as string, integer, date, and so on. '),
      ),
    ]),
    filterOperators: v.intersect([
      FilterOperatorListSchema,
      v.pipe(v.any(), v.description(' The list of operators supported by a field. ')),
    ]),
    supportedValues: v.optional(
      v.intersect([
        SupportedValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of values that a field can contain. For example, a Boolean <code>fieldType</code> can have two values: "true" and "false". ',
          ),
        ),
      ]),
    ),
    valueRegexPattern: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The regular expression pattern for the field name.')),
      ]),
    ),
    supportedDateFormat: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date format that the field supports.')),
      ]),
    ),
    fieldValueRange: v.optional(
      v.intersect([
        RangeSchema,
        v.pipe(v.any(), v.description('The range of values this field can hold.')),
      ]),
    ),
    fieldLengthRange: v.optional(
      v.intersect([
        RangeSchema,
        v.pipe(
          v.any(),
          v.description("This is the allowable length range for this field's value."),
        ),
      ]),
    ),
  }),
  v.description(
    ' Contains details regarding the supported field type and the operators that can be applied for filtering. ',
  ),
)

export type FieldTypeDetails = v.InferOutput<typeof FieldTypeDetailsSchema>

export const SupportedFieldTypeDetailsSchema = v.pipe(
  v.object({
    v1: v.intersect([
      FieldTypeDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The initial supported version for <code>fieldType</code>. If this is later changed to a different version, v2 will be introduced. ',
        ),
      ),
    ]),
  }),
  v.description(
    ' Contains details regarding all the supported <code>FieldTypes</code> and their corresponding <code>filterOperators</code> and <code>supportedValues</code>. ',
  ),
)

export type SupportedFieldTypeDetails = v.InferOutput<typeof SupportedFieldTypeDetailsSchema>

export const SourceFieldPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      isRetrievable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(' Indicates whether the field can be returned in a search result. '),
        ),
      ]),
      isQueryable: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description(' Indicates if the field can be queried. ')),
      ]),
      isTimestampFieldForIncrementalQueries: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates if this timestamp field can be used for incremental queries.'),
        ),
      ]),
    }),
  ),
  v.description(
    ' The properties that can be applied to a field when the connector is being used as a source. ',
  ),
)

export type SourceFieldProperties = v.InferOutput<typeof SourceFieldPropertiesSchema>

export const DestinationFieldPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      isCreatable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies if the destination field can be created by the current user. '),
        ),
      ]),
      isNullable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies if the destination field can have a null value. '),
        ),
      ]),
      isUpsertable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies if the flow run can either insert new rows in the destination field if they do not already exist, or update them if they do. ',
          ),
        ),
      ]),
      isUpdatable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies whether the field can be updated during an <code>UPDATE</code> or <code>UPSERT</code> write operation. ',
          ),
        ),
      ]),
      isDefaultedOnCreate: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the field can use the default value during a Create operation.',
          ),
        ),
      ]),
      supportedWriteOperations: v.intersect([
        SupportedWriteOperationListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of supported write operations. For each write operation listed, this field can be used in <code>idFieldNames</code> when that write operation is present as a destination option. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The properties that can be applied to a field when connector is being used as a destination. ',
  ),
)

export type DestinationFieldProperties = v.InferOutput<typeof DestinationFieldPropertiesSchema>

export const ConnectorEntityFieldSchema = v.pipe(
  v.object({
    identifier: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description(' The unique identifier of the connector field. ')),
    ]),
    parentIdentifier: v.optional(
      v.intersect([
        IdentifierSchema,
        v.pipe(v.any(), v.description('The parent identifier of the connector field.')),
      ]),
    ),
    label: v.optional(
      v.intersect([
        LabelSchema,
        v.pipe(v.any(), v.description(' The label applied to a connector entity field. ')),
      ]),
    ),
    isPrimaryKey: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Booelan value that indicates whether this field can be used as a primary key.',
          ),
        ),
      ]),
    ),
    defaultValue: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Default value that can be assigned to this field.')),
      ]),
    ),
    isDeprecated: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Booelan value that indicates whether this field is deprecated or not.'),
        ),
      ]),
    ),
    supportedFieldTypeDetails: v.optional(
      v.intersect([
        SupportedFieldTypeDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Contains details regarding the supported <code>FieldType</code>, including the corresponding <code>filterOperators</code> and <code>supportedValues</code>. ',
          ),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description(' A description of the connector entity field. ')),
      ]),
    ),
    sourceProperties: v.optional(
      v.intersect([
        SourceFieldPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The properties that can be applied to a field when the connector is being used as a source. ',
          ),
        ),
      ]),
    ),
    destinationProperties: v.optional(
      v.intersect([
        DestinationFieldPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The properties applied to a field when the connector is being used as a destination. ',
          ),
        ),
      ]),
    ),
    customProperties: v.optional(
      v.intersect([
        CustomPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('A map that has specific properties related to the ConnectorEntityField.'),
        ),
      ]),
    ),
  }),
  v.description(
    ' Describes the data model of a connector field. For example, for an <i>account</i> entity, the fields would be <i>account name</i>, <i>account ID</i>, and so on. ',
  ),
)

export type ConnectorEntityField = v.InferOutput<typeof ConnectorEntityFieldSchema>

export const ConnectorEntityFieldListSchema = v.array(ConnectorEntityFieldSchema)

export type ConnectorEntityFieldList = v.InferOutput<typeof ConnectorEntityFieldListSchema>

export const DescribeConnectorEntityResponseSchema = v.object({
  connectorEntityFields: v.intersect([
    ConnectorEntityFieldListSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Describes the fields for that connector entity. For example, for an <i>account</i> entity, the fields would be <i>account name</i>, <i>account ID</i>, and so on. ',
      ),
    ),
  ]),
})

export type DescribeConnectorEntityResponse = v.InferOutput<
  typeof DescribeConnectorEntityResponseSchema
>

export const ConnectionModeSchema = v.picklist(['Public', 'Private'])

export type ConnectionMode = v.InferOutput<typeof ConnectionModeSchema>

export const PrivateConnectionProvisioningStatusSchema = v.picklist([
  'FAILED',
  'PENDING',
  'CREATED',
])

export type PrivateConnectionProvisioningStatus = v.InferOutput<
  typeof PrivateConnectionProvisioningStatusSchema
>

export const PrivateConnectionProvisioningFailureMessageSchema = v.pipe(
  v.string(),
  v.regex(/[\s\w\/!@#+=.-]*/),
  v.maxCodePoints(2048),
)

export type PrivateConnectionProvisioningFailureMessage = v.InferOutput<
  typeof PrivateConnectionProvisioningFailureMessageSchema
>

export const PrivateConnectionProvisioningFailureCauseSchema = v.picklist([
  'CONNECTOR_AUTHENTICATION',
  'CONNECTOR_SERVER',
  'INTERNAL_SERVER',
  'ACCESS_DENIED',
  'VALIDATION',
])

export type PrivateConnectionProvisioningFailureCause = v.InferOutput<
  typeof PrivateConnectionProvisioningFailureCauseSchema
>

export const PrivateConnectionProvisioningStateSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        PrivateConnectionProvisioningStatusSchema,
        v.pipe(v.any(), v.description(' Specifies the private connection provisioning status. ')),
      ]),
      failureMessage: v.intersect([
        PrivateConnectionProvisioningFailureMessageSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the private connection provisioning failure reason. '),
        ),
      ]),
      failureCause: v.intersect([
        PrivateConnectionProvisioningFailureCauseSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the private connection provisioning failure cause. '),
        ),
      ]),
    }),
  ),
  v.description(' Specifies the private connection provisioning state. '),
)

export type PrivateConnectionProvisioningState = v.InferOutput<
  typeof PrivateConnectionProvisioningStateSchema
>

export const ConnectorProfileSchema = v.pipe(
  v.partial(
    v.object({
      connectorProfileArn: v.intersect([
        ConnectorProfileArnSchema,
        v.pipe(
          v.any(),
          v.description(' The Amazon Resource Name (ARN) of the connector profile. '),
        ),
      ]),
      connectorProfileName: v.intersect([
        ConnectorProfileNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          ),
        ),
      ]),
      connectorType: v.intersect([
        ConnectorTypeSchema,
        v.pipe(
          v.any(),
          v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
        ),
      ]),
      connectorLabel: v.intersect([
        ConnectorLabelSchema,
        v.pipe(v.any(), v.description('The label for the connector profile being created.')),
      ]),
      connectionMode: v.intersect([
        ConnectionModeSchema,
        v.pipe(
          v.any(),
          v.description(' Indicates the connection mode and if it is public or private. '),
        ),
      ]),
      credentialsArn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(' The Amazon Resource Name (ARN) of the connector profile credentials. '),
        ),
      ]),
      connectorProfileProperties: v.intersect([
        ConnectorProfilePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific properties of the profile configuration. '),
        ),
      ]),
      createdAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' Specifies when the connector profile was created. ')),
      ]),
      lastUpdatedAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' Specifies when the connector profile was last updated. ')),
      ]),
      privateConnectionProvisioningState: v.intersect([
        PrivateConnectionProvisioningStateSchema,
        v.pipe(v.any(), v.description(' Specifies the private connection provisioning state. ')),
      ]),
    }),
  ),
  v.description(
    ' Describes an instance of a connector. This includes the provided name, credentials ARN, connection-mode, and so on. To keep the API intuitive and extensible, the fields that are common to all types of connector profiles are explicitly specified at the top level. The rest of the connector-specific properties are available via the <code>connectorProfileProperties</code> field. ',
  ),
)

export type ConnectorProfile = v.InferOutput<typeof ConnectorProfileSchema>

export const ConnectorProfileDetailListSchema = v.array(ConnectorProfileSchema)

export type ConnectorProfileDetailList = v.InferOutput<typeof ConnectorProfileDetailListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeConnectorProfilesResponseSchema = v.partial(
  v.object({
    connectorProfileDetails: v.intersect([
      ConnectorProfileDetailListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Returns information about the connector profiles associated with the flow. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The pagination token for the next page of data. If <code>nextToken=null</code>, this means that all records have been fetched. ',
        ),
      ),
    ]),
  }),
)

export type DescribeConnectorProfilesResponse = v.InferOutput<
  typeof DescribeConnectorProfilesResponseSchema
>

export const ConnectorConfigurationsMapSchema = v.record(v.string(), ConnectorConfigurationSchema)

export type ConnectorConfigurationsMap = v.InferOutput<typeof ConnectorConfigurationsMapSchema>

export const ApplicationTypeSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type ApplicationType = v.InferOutput<typeof ApplicationTypeSchema>

export const ConnectorDetailSchema = v.pipe(
  v.partial(
    v.object({
      connectorDescription: v.intersect([
        ConnectorDescriptionSchema,
        v.pipe(v.any(), v.description('A description about the registered connector.')),
      ]),
      connectorName: v.intersect([
        ConnectorNameSchema,
        v.pipe(v.any(), v.description('The name of the connector.')),
      ]),
      connectorOwner: v.intersect([
        ConnectorOwnerSchema,
        v.pipe(v.any(), v.description('The owner of the connector.')),
      ]),
      connectorVersion: v.intersect([
        ConnectorVersionSchema,
        v.pipe(v.any(), v.description('The connector version.')),
      ]),
      applicationType: v.intersect([
        ApplicationTypeSchema,
        v.pipe(v.any(), v.description('The application type of the connector.')),
      ]),
      connectorType: v.intersect([
        ConnectorTypeSchema,
        v.pipe(v.any(), v.description('The connector type.')),
      ]),
      connectorLabel: v.intersect([
        ConnectorLabelSchema,
        v.pipe(v.any(), v.description('A label used for the connector.')),
      ]),
      registeredAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time at which the connector was registered.')),
      ]),
      registeredBy: v.intersect([
        RegisteredBySchema,
        v.pipe(v.any(), v.description('The user who registered the connector.')),
      ]),
      connectorProvisioningType: v.intersect([
        ConnectorProvisioningTypeSchema,
        v.pipe(v.any(), v.description('The provisioning type that the connector uses.')),
      ]),
      connectorModes: v.intersect([
        ConnectorModeListSchema,
        v.pipe(v.any(), v.description('The connection mode that the connector supports.')),
      ]),
    }),
  ),
  v.description('Information about the registered connector.'),
)

export type ConnectorDetail = v.InferOutput<typeof ConnectorDetailSchema>

export const ConnectorListSchema = v.array(ConnectorDetailSchema)

export type ConnectorList = v.InferOutput<typeof ConnectorListSchema>

export const DescribeConnectorsResponseSchema = v.partial(
  v.object({
    connectorConfigurations: v.intersect([
      ConnectorConfigurationsMapSchema,
      v.pipe(
        v.any(),
        v.description(' The configuration that is applied to the connectors used in the flow. '),
      ),
    ]),
    connectors: v.intersect([
      ConnectorListSchema,
      v.pipe(
        v.any(),
        v.description('Information about the connectors supported in Amazon AppFlow.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The pagination token for the next page of data. ')),
    ]),
  }),
)

export type DescribeConnectorsResponse = v.InferOutput<typeof DescribeConnectorsResponseSchema>

export const FlowDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\w!@#\-.?,\s]*/),
  v.maxCodePoints(2048),
)

export type FlowDescription = v.InferOutput<typeof FlowDescriptionSchema>

export const FlowNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9][\w!@#.-]+/),
  v.maxCodePoints(256),
)

export type FlowName = v.InferOutput<typeof FlowNameSchema>

export const KMSArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:kms:.*:[0-9]+:.*/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type KMSArn = v.InferOutput<typeof KMSArnSchema>

export const FlowStatusMessageSchema = v.pipe(
  v.string(),
  v.regex(/[\s\w\/!@#+=.-]*/),
  v.maxCodePoints(2048),
)

export type FlowStatusMessage = v.InferOutput<typeof FlowStatusMessageSchema>

export const SourceFlowConfigSchema = v.pipe(
  v.object({
    connectorType: v.intersect([
      ConnectorTypeSchema,
      v.pipe(
        v.any(),
        v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      ),
    ]),
    apiVersion: v.optional(
      v.intersect([
        ApiVersionSchema,
        v.pipe(
          v.any(),
          v.description("The API version of the connector when it's used as a source in the flow."),
        ),
      ]),
    ),
    connectorProfileName: v.optional(
      v.intersect([
        ConnectorProfileNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
          ),
        ),
      ]),
    ),
    sourceConnectorProperties: v.intersect([
      SourceConnectorPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the information that is required to query a particular source connector. ',
        ),
      ),
    ]),
    incrementalPullConfig: v.optional(
      v.intersect([
        IncrementalPullConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' Contains information about the configuration of the source connector used in the flow. ',
  ),
)

export type SourceFlowConfig = v.InferOutput<typeof SourceFlowConfigSchema>

export const DestinationFlowConfigListSchema = v.array(DestinationFlowConfigSchema)

export type DestinationFlowConfigList = v.InferOutput<typeof DestinationFlowConfigListSchema>

export const MostRecentExecutionMessageSchema = v.pipe(
  v.string(),
  v.regex(/[\w!@#\-.?,\s]*/),
  v.maxCodePoints(2048),
)

export type MostRecentExecutionMessage = v.InferOutput<typeof MostRecentExecutionMessageSchema>

export const ExecutionStatusSchema = v.picklist(['InProgress', 'Successful', 'Error'])

export type ExecutionStatus = v.InferOutput<typeof ExecutionStatusSchema>

export const ExecutionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      mostRecentExecutionMessage: v.intersect([
        MostRecentExecutionMessageSchema,
        v.pipe(v.any(), v.description(' Describes the details of the most recent flow run. ')),
      ]),
      mostRecentExecutionTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' Specifies the time of the most recent flow run. ')),
      ]),
      mostRecentExecutionStatus: v.intersect([
        ExecutionStatusSchema,
        v.pipe(v.any(), v.description(' Specifies the status of the most recent flow run. ')),
      ]),
    }),
  ),
  v.description(
    ' Describes the details of the flow run, including the timestamp, status, and message. ',
  ),
)

export type ExecutionDetails = v.InferOutput<typeof ExecutionDetailsSchema>

export const TriggerConfigSchema = v.pipe(
  v.object({
    triggerType: v.intersect([
      TriggerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
        ),
      ),
    ]),
    triggerProperties: v.optional(
      v.intersect([
        TriggerPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
  ),
)

export type TriggerConfig = v.InferOutput<typeof TriggerConfigSchema>

export const TasksSchema = v.array(TaskSchema)

export type Tasks = v.InferOutput<typeof TasksSchema>

export const CreatedBySchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const UpdatedBySchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type UpdatedBy = v.InferOutput<typeof UpdatedBySchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const MetadataCatalogConfigSchema = v.pipe(
  v.partial(
    v.object({
      glueDataCatalog: v.intersect([
        GlueDataCatalogConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
  ),
)

export type MetadataCatalogConfig = v.InferOutput<typeof MetadataCatalogConfigSchema>

export const CatalogTypeSchema = v.literal('GLUE')

export type CatalogType = v.InferOutput<typeof CatalogTypeSchema>

export const RegistrationOutputSchema = v.pipe(
  v.partial(
    v.object({
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Explains the status of the registration attempt from Amazon AppFlow. If the attempt fails, the message explains why.',
          ),
        ),
      ]),
      result: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the number of resources that Amazon AppFlow created or updated. Possible resources include metadata tables and data partitions.',
          ),
        ),
      ]),
      status: v.intersect([
        ExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description('Indicates the status of the registration attempt from Amazon AppFlow.'),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Describes the status of an attempt from Amazon AppFlow to register a resource.</p> <p>When you run a flow that you've configured to use a metadata catalog, Amazon AppFlow registers a metadata table and data partitions with that catalog. This operation provides the status of that registration attempt. The operation also indicates how many related resources Amazon AppFlow created or updated.</p>",
  ),
)

export type RegistrationOutput = v.InferOutput<typeof RegistrationOutputSchema>

export const MetadataCatalogDetailSchema = v.pipe(
  v.partial(
    v.object({
      catalogType: v.intersect([
        CatalogTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of metadata catalog that Amazon AppFlow used for the associated flow run. This parameter returns the following value:</p> <dl> <dt>GLUE</dt> <dd> <p>The metadata catalog is provided by the Glue Data Catalog. Glue includes the Glue Data Catalog as a component.</p> </dd> </dl>',
          ),
        ),
      ]),
      tableName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the table that stores the metadata for the associated flow run. The table stores metadata that represents the data that the flow transferred. Amazon AppFlow stores the table in the metadata catalog.',
          ),
        ),
      ]),
      tableRegistrationOutput: v.intersect([
        RegistrationOutputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the status of the attempt from Amazon AppFlow to register the metadata table with the metadata catalog. Amazon AppFlow creates or updates this table for the associated flow run.',
          ),
        ),
      ]),
      partitionRegistrationOutput: v.intersect([
        RegistrationOutputSchema,
        v.pipe(
          v.any(),
          v.description(
            "Describes the status of the attempt from Amazon AppFlow to register the data partitions with the metadata catalog. The data partitions organize the flow output into a hierarchical path, such as a folder path in an S3 bucket. Amazon AppFlow creates the partitions (if they don't already exist) based on your flow configuration.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
  ),
)

export type MetadataCatalogDetail = v.InferOutput<typeof MetadataCatalogDetailSchema>

export const MetadataCatalogDetailsSchema = v.array(MetadataCatalogDetailSchema)

export type MetadataCatalogDetails = v.InferOutput<typeof MetadataCatalogDetailsSchema>

export const DescribeFlowResponseSchema = v.partial(
  v.object({
    flowArn: v.intersect([
      FlowArnSchema,
      v.pipe(v.any(), v.description(" The flow's Amazon Resource Name (ARN). ")),
    ]),
    description: v.intersect([
      FlowDescriptionSchema,
      v.pipe(v.any(), v.description(' A description of the flow. ')),
    ]),
    flowName: v.intersect([
      FlowNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      ),
    ]),
    kmsArn: v.intersect([
      KMSArnSchema,
      v.pipe(
        v.any(),
        v.description(
          " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        ),
      ),
    ]),
    flowStatus: v.intersect([
      FlowStatusSchema,
      v.pipe(v.any(), v.description(' Indicates the current status of the flow. ')),
    ]),
    flowStatusMessage: v.intersect([
      FlowStatusMessageSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Contains an error message if the flow status is in a suspended or error state. This applies only to scheduled or event-triggered flows. ',
        ),
      ),
    ]),
    sourceFlowConfig: v.intersect([
      SourceFlowConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The configuration that controls how Amazon AppFlow retrieves data from the source connector. ',
        ),
      ),
    ]),
    destinationFlowConfigList: v.intersect([
      DestinationFlowConfigListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
        ),
      ),
    ]),
    lastRunExecutionDetails: v.intersect([
      ExecutionDetailsSchema,
      v.pipe(v.any(), v.description(' Describes the details of the most recent flow run. ')),
    ]),
    triggerConfig: v.intersect([
      TriggerConfigSchema,
      v.pipe(
        v.any(),
        v.description(' The trigger settings that determine how and when the flow runs. '),
      ),
    ]),
    tasks: v.intersect([
      TasksSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
        ),
      ),
    ]),
    createdAt: v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description(' Specifies when the flow was created. ')),
    ]),
    lastUpdatedAt: v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description(' Specifies when the flow was last updated. ')),
    ]),
    createdBy: v.intersect([
      CreatedBySchema,
      v.pipe(v.any(), v.description(' The ARN of the user who created the flow. ')),
    ]),
    lastUpdatedBy: v.intersect([
      UpdatedBySchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the user name of the account that performed the most recent update. ',
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(' The tags used to organize, track, or control access for your flow. '),
      ),
    ]),
    metadataCatalogConfig: v.intersect([
      MetadataCatalogConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
        ),
      ),
    ]),
    lastRunMetadataCatalogDetails: v.intersect([
      MetadataCatalogDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
        ),
      ),
    ]),
    schemaVersion: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The version number of your data schema. Amazon AppFlow assigns this version number. The version number increases by one when you change any of the following settings in your flow configuration:</p> <ul> <li> <p>Source-to-destination field mappings</p> </li> <li> <p>Field data types</p> </li> <li> <p>Partition keys</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type DescribeFlowResponse = v.InferOutput<typeof DescribeFlowResponseSchema>

export const ExecutionIdSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256))

export type ExecutionId = v.InferOutput<typeof ExecutionIdSchema>

export const ExecutionMessageSchema = v.pipe(
  v.string(),
  v.regex(/[\s\w\/!@#+=.-]*/),
  v.maxCodePoints(2048),
)

export type ExecutionMessage = v.InferOutput<typeof ExecutionMessageSchema>

export const ErrorInfoSchema = v.pipe(
  v.partial(
    v.object({
      putFailuresCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description(' Specifies the failure count for the attempted flow. ')),
      ]),
      executionMessage: v.intersect([
        ExecutionMessageSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the error message that appears if a flow fails. '),
        ),
      ]),
    }),
  ),
  v.description(
    ' Provides details in the event of a failed flow, including the failure count and the related error messages. ',
  ),
)

export type ErrorInfo = v.InferOutput<typeof ErrorInfoSchema>

export const ExecutionResultSchema = v.pipe(
  v.partial(
    v.object({
      errorInfo: v.intersect([
        ErrorInfoSchema,
        v.pipe(
          v.any(),
          v.description(' Provides any error message information related to the flow run. '),
        ),
      ]),
      bytesProcessed: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description(' The total number of bytes processed by the flow run. ')),
      ]),
      bytesWritten: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(' The total number of bytes written as a result of the flow run. '),
        ),
      ]),
      recordsProcessed: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description(' The number of records processed in the flow run. ')),
      ]),
    }),
  ),
  v.description(' Specifies the end result of the flow run. '),
)

export type ExecutionResult = v.InferOutput<typeof ExecutionResultSchema>

export const ExecutionRecordSchema = v.pipe(
  v.partial(
    v.object({
      executionId: v.intersect([
        ExecutionIdSchema,
        v.pipe(v.any(), v.description(' Specifies the identifier of the given flow run. ')),
      ]),
      executionStatus: v.intersect([
        ExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the flow run status and whether it is in progress, has completed successfully, or has failed. ',
          ),
        ),
      ]),
      executionResult: v.intersect([
        ExecutionResultSchema,
        v.pipe(v.any(), v.description(' Describes the result of the given flow run. ')),
      ]),
      startedAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' Specifies the start time of the flow run. ')),
      ]),
      lastUpdatedAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' Specifies the time of the most recent update. ')),
      ]),
      dataPullStartTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The timestamp that determines the first new or updated record to be transferred in the flow run. ',
          ),
        ),
      ]),
      dataPullEndTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The timestamp that indicates the last new or updated record to be transferred in the flow run. ',
          ),
        ),
      ]),
      metadataCatalogDetails: v.intersect([
        MetadataCatalogDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Specifies information about the past flow run instances for a given flow. '),
)

export type ExecutionRecord = v.InferOutput<typeof ExecutionRecordSchema>

export const FlowExecutionListSchema = v.array(ExecutionRecordSchema)

export type FlowExecutionList = v.InferOutput<typeof FlowExecutionListSchema>

export const DescribeFlowExecutionRecordsResponseSchema = v.partial(
  v.object({
    flowExecutions: v.intersect([
      FlowExecutionListSchema,
      v.pipe(v.any(), v.description(' Returns a list of all instances when this flow was run. ')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The pagination token for the next page of data. ')),
    ]),
  }),
)

export type DescribeFlowExecutionRecordsResponse = v.InferOutput<
  typeof DescribeFlowExecutionRecordsResponseSchema
>

export const ConnectorEntitySchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description(' The name of the connector entity. ')),
    ]),
    label: v.optional(
      v.intersect([
        LabelSchema,
        v.pipe(v.any(), v.description(' The label applied to the connector entity. ')),
      ]),
    ),
    hasNestedEntities: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies whether the connector entity is a parent or a category and has more entities nested underneath it. If another call is made with <code>entitiesPath = "the_current_entity_name_with_hasNestedEntities_true"</code>, then it returns the nested entities underneath it. This provides a way to retrieve all supported entities in a recursive fashion. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' The high-level entity that can be queried in Amazon AppFlow. For example, a Salesforce entity might be an <i>Account</i> or <i>Opportunity</i>, whereas a ServiceNow entity might be an <i>Incident</i>. ',
  ),
)

export type ConnectorEntity = v.InferOutput<typeof ConnectorEntitySchema>

export const ConnectorEntityListSchema = v.array(ConnectorEntitySchema)

export type ConnectorEntityList = v.InferOutput<typeof ConnectorEntityListSchema>

export const ConnectorEntityMapSchema = v.record(v.string(), ConnectorEntityListSchema)

export type ConnectorEntityMap = v.InferOutput<typeof ConnectorEntityMapSchema>

export const ListConnectorEntitiesResponseSchema = v.object({
  connectorEntityMap: v.intersect([
    ConnectorEntityMapSchema,
    v.pipe(
      v.any(),
      v.description(
        " The response of <code>ListConnectorEntities</code> lists entities grouped by category. This map's key represents the group name, and its value contains the list of entities belonging to that group. ",
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you specify in your next <code>ListConnectorEntities</code> operation to get the next page of results in paginated response. The <code>ListConnectorEntities</code> operation provides this token if the response is too big for the page size.',
        ),
      ),
    ]),
  ),
})

export type ListConnectorEntitiesResponse = v.InferOutput<
  typeof ListConnectorEntitiesResponseSchema
>

export const ListConnectorsResponseSchema = v.partial(
  v.object({
    connectors: v.intersect([
      ConnectorListSchema,
      v.pipe(
        v.any(),
        v.description('Contains information about the connectors supported by Amazon AppFlow.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token for the next page of data. If nextToken=null, this means that all records have been fetched.',
        ),
      ),
    ]),
  }),
)

export type ListConnectorsResponse = v.InferOutput<typeof ListConnectorsResponseSchema>

export const FlowDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      flowArn: v.intersect([
        FlowArnSchema,
        v.pipe(v.any(), v.description(" The flow's Amazon Resource Name (ARN). ")),
      ]),
      description: v.intersect([
        FlowDescriptionSchema,
        v.pipe(v.any(), v.description(' A user-entered description of the flow. ')),
      ]),
      flowName: v.intersect([
        FlowNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
        ),
      ]),
      flowStatus: v.intersect([
        FlowStatusSchema,
        v.pipe(v.any(), v.description(' Indicates the current status of the flow. ')),
      ]),
      sourceConnectorType: v.intersect([
        ConnectorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the source connector type, such as Salesforce, Amazon S3, Amplitude, and so on. ',
          ),
        ),
      ]),
      sourceConnectorLabel: v.intersect([
        ConnectorLabelSchema,
        v.pipe(v.any(), v.description('The label of the source connector in the flow.')),
      ]),
      destinationConnectorType: v.intersect([
        ConnectorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the destination connector type, such as Salesforce, Amazon S3, Amplitude, and so on. ',
          ),
        ),
      ]),
      destinationConnectorLabel: v.intersect([
        ConnectorLabelSchema,
        v.pipe(v.any(), v.description('The label of the destination connector in the flow.')),
      ]),
      triggerType: v.intersect([
        TriggerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
          ),
        ),
      ]),
      createdAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' Specifies when the flow was created. ')),
      ]),
      lastUpdatedAt: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' Specifies when the flow was last updated. ')),
      ]),
      createdBy: v.intersect([
        CreatedBySchema,
        v.pipe(v.any(), v.description(' The ARN of the user who created the flow. ')),
      ]),
      lastUpdatedBy: v.intersect([
        UpdatedBySchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the account user name that most recently updated the flow. '),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(' The tags used to organize, track, or control access for your flow. '),
        ),
      ]),
      lastRunExecutionDetails: v.intersect([
        ExecutionDetailsSchema,
        v.pipe(v.any(), v.description(' Describes the details of the most recent flow run. ')),
      ]),
    }),
  ),
  v.description(
    ' The properties of the flow, such as its source, destination, trigger type, and so on. ',
  ),
)

export type FlowDefinition = v.InferOutput<typeof FlowDefinitionSchema>

export const FlowListSchema = v.array(FlowDefinitionSchema)

export type FlowList = v.InferOutput<typeof FlowListSchema>

export const ListFlowsResponseSchema = v.partial(
  v.object({
    flows: v.intersect([
      FlowListSchema,
      v.pipe(v.any(), v.description(' The list of flows associated with your account. ')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The pagination token for next page of data. ')),
    ]),
  }),
)

export type ListFlowsResponse = v.InferOutput<typeof ListFlowsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(' The tags used to organize, track, or control access for your flow. '),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const RegisterConnectorResponseSchema = v.partial(
  v.object({
    connectorArn: v.intersect([
      ARNSchema,
      v.pipe(v.any(), v.description('The ARN of the connector being registered.')),
    ]),
  }),
)

export type RegisterConnectorResponse = v.InferOutput<typeof RegisterConnectorResponseSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const StartFlowResponseSchema = v.partial(
  v.object({
    flowArn: v.intersect([
      FlowArnSchema,
      v.pipe(v.any(), v.description(" The flow's Amazon Resource Name (ARN). ")),
    ]),
    flowStatus: v.intersect([
      FlowStatusSchema,
      v.pipe(v.any(), v.description(' Indicates the current status of the flow. ')),
    ]),
    executionId: v.intersect([
      ExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Returns the internal execution ID of an on-demand flow when the flow is started. For scheduled or event-triggered flows, this value is null. ',
        ),
      ),
    ]),
  }),
)

export type StartFlowResponse = v.InferOutput<typeof StartFlowResponseSchema>

export const StopFlowResponseSchema = v.partial(
  v.object({
    flowArn: v.intersect([
      FlowArnSchema,
      v.pipe(v.any(), v.description(" The flow's Amazon Resource Name (ARN). ")),
    ]),
    flowStatus: v.intersect([
      FlowStatusSchema,
      v.pipe(v.any(), v.description(' Indicates the current status of the flow. ')),
    ]),
  }),
)

export type StopFlowResponse = v.InferOutput<typeof StopFlowResponseSchema>

export const UnsupportedOperationExceptionSchema = v.any()

export type UnsupportedOperationException = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UnregisterConnectorResponseSchema = v.partial(v.object({}))

export type UnregisterConnectorResponse = v.InferOutput<typeof UnregisterConnectorResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateConnectorProfileResponseSchema = v.partial(
  v.object({
    connectorProfileArn: v.intersect([
      ConnectorProfileArnSchema,
      v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the connector profile. ')),
    ]),
  }),
)

export type UpdateConnectorProfileResponse = v.InferOutput<
  typeof UpdateConnectorProfileResponseSchema
>

export const UpdateConnectorRegistrationResponseSchema = v.partial(
  v.object({
    connectorArn: v.intersect([
      ARNSchema,
      v.pipe(v.any(), v.description('The ARN of the connector being updated.')),
    ]),
  }),
)

export type UpdateConnectorRegistrationResponse = v.InferOutput<
  typeof UpdateConnectorRegistrationResponseSchema
>

export const UpdateFlowResponseSchema = v.partial(
  v.object({
    flowStatus: v.intersect([
      FlowStatusSchema,
      v.pipe(v.any(), v.description('Indicates the current status of the flow. ')),
    ]),
  }),
)

export type UpdateFlowResponse = v.InferOutput<typeof UpdateFlowResponseSchema>

export const ClientTokenSchema = v.pipe(
  v.string(),
  v.regex(/[ -~]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const ConnectorProfileConfigSchema = v.pipe(
  v.object({
    connectorProfileProperties: v.intersect([
      ConnectorProfilePropertiesSchema,
      v.pipe(
        v.any(),
        v.description(' The connector-specific properties of the profile configuration. '),
      ),
    ]),
    connectorProfileCredentials: v.optional(
      v.intersect([
        ConnectorProfileCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(' The connector-specific credentials required by each connector. '),
        ),
      ]),
    ),
  }),
  v.description(
    ' Defines the connector-specific configuration and credentials for the connector profile. ',
  ),
)

export type ConnectorProfileConfig = v.InferOutput<typeof ConnectorProfileConfigSchema>

export const ConnectorProfileNameListSchema = v.pipe(
  v.array(ConnectorProfileNameSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type ConnectorProfileNameList = v.InferOutput<typeof ConnectorProfileNameListSchema>

export const CreateConnectorProfileRequestSchema = v.object({
  connectorProfileName: v.intersect([
    ConnectorProfileNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your Amazon Web Services account. ',
      ),
    ),
  ]),
  kmsArn: v.optional(
    v.intersect([
      KMSArnSchema,
      v.pipe(
        v.any(),
        v.description(
          " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        ),
      ),
    ]),
  ),
  connectorType: v.intersect([
    ConnectorTypeSchema,
    v.pipe(
      v.any(),
      v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
    ),
  ]),
  connectorLabel: v.optional(
    v.intersect([
      ConnectorLabelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
      ),
    ]),
  ),
  connectionMode: v.intersect([
    ConnectionModeSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Indicates the connection mode and specifies whether it is public or private. Private flows use Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without exposing it to the public internet. ',
      ),
    ),
  ]),
  connectorProfileConfig: v.intersect([
    ConnectorProfileConfigSchema,
    v.pipe(
      v.any(),
      v.description(' Defines the connector-specific configuration and credentials. '),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateConnectorProfile</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateConnectorProfileRequest = v.InferOutput<
  typeof CreateConnectorProfileRequestSchema
>

export const CreateFlowRequestSchema = v.object({
  flowName: v.intersect([
    FlowNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      FlowDescriptionSchema,
      v.pipe(v.any(), v.description(' A description of the flow you want to create. ')),
    ]),
  ),
  kmsArn: v.optional(
    v.intersect([
      KMSArnSchema,
      v.pipe(
        v.any(),
        v.description(
          " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        ),
      ),
    ]),
  ),
  triggerConfig: v.intersect([
    TriggerConfigSchema,
    v.pipe(
      v.any(),
      v.description(' The trigger settings that determine how and when the flow runs. '),
    ),
  ]),
  sourceFlowConfig: v.intersect([
    SourceFlowConfigSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The configuration that controls how Amazon AppFlow retrieves data from the source connector. ',
      ),
    ),
  ]),
  destinationFlowConfigList: v.intersect([
    DestinationFlowConfigListSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The configuration that controls how Amazon AppFlow places data in the destination connector. ',
      ),
    ),
  ]),
  tasks: v.intersect([
    TasksSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(' The tags used to organize, track, or control access for your flow. '),
      ),
    ]),
  ),
  metadataCatalogConfig: v.optional(
    v.intersect([
      MetadataCatalogConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateFlow</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateFlowRequest = v.InferOutput<typeof CreateFlowRequestSchema>

export const CredentialsMapKeySchema = v.pipe(
  v.string(),
  v.regex(/[\w]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CredentialsMapKey = v.InferOutput<typeof CredentialsMapKeySchema>

export const CustomPropertyKeySchema = v.pipe(
  v.string(),
  v.regex(/[\w]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CustomPropertyKey = v.InferOutput<typeof CustomPropertyKeySchema>

export const DeleteConnectorProfileRequestSchema = v.object({
  connectorProfileName: v.intersect([
    ConnectorProfileNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
      ),
    ),
  ]),
  forceDelete: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
        ),
      ),
    ]),
  ),
})

export type DeleteConnectorProfileRequest = v.InferOutput<
  typeof DeleteConnectorProfileRequestSchema
>

export const DeleteFlowRequestSchema = v.object({
  flowName: v.intersect([
    FlowNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
  ]),
  forceDelete: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
        ),
      ),
    ]),
  ),
})

export type DeleteFlowRequest = v.InferOutput<typeof DeleteFlowRequestSchema>

export const DescribeConnectorEntityRequestSchema = v.object({
  connectorEntityName: v.intersect([
    EntityNameSchema,
    v.pipe(v.any(), v.description(' The entity name for that connector. ')),
  ]),
  connectorType: v.optional(
    v.intersect([
      ConnectorTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
        ),
      ),
    ]),
  ),
  connectorProfileName: v.optional(
    v.intersect([
      ConnectorProfileNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        ),
      ),
    ]),
  ),
  apiVersion: v.optional(
    v.intersect([
      ApiVersionSchema,
      v.pipe(v.any(), v.description("The version of the API that's used by the connector.")),
    ]),
  ),
})

export type DescribeConnectorEntityRequest = v.InferOutput<
  typeof DescribeConnectorEntityRequestSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeConnectorProfilesRequestSchema = v.partial(
  v.object({
    connectorProfileNames: v.intersect([
      ConnectorProfileNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        ),
      ),
    ]),
    connectorType: v.intersect([
      ConnectorTypeSchema,
      v.pipe(
        v.any(),
        v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      ),
    ]),
    connectorLabel: v.intersect([
      ConnectorLabelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The pagination token for the next page of data. ')),
    ]),
  }),
)

export type DescribeConnectorProfilesRequest = v.InferOutput<
  typeof DescribeConnectorProfilesRequestSchema
>

export const DescribeConnectorRequestSchema = v.object({
  connectorType: v.intersect([
    ConnectorTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
      ),
    ),
  ]),
  connectorLabel: v.optional(
    v.intersect([
      ConnectorLabelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
      ),
    ]),
  ),
})

export type DescribeConnectorRequest = v.InferOutput<typeof DescribeConnectorRequestSchema>

export const DescribeConnectorsRequestSchema = v.partial(
  v.object({
    connectorTypes: v.intersect([
      ConnectorTypeListSchema,
      v.pipe(
        v.any(),
        v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items that should be returned in the result set. The default is 20.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The pagination token for the next page of data. ')),
    ]),
  }),
)

export type DescribeConnectorsRequest = v.InferOutput<typeof DescribeConnectorsRequestSchema>

export const DescribeFlowExecutionRecordsRequestSchema = v.object({
  flowName: v.intersect([
    FlowNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
  ]),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The pagination token for the next page of data. ')),
    ]),
  ),
})

export type DescribeFlowExecutionRecordsRequest = v.InferOutput<
  typeof DescribeFlowExecutionRecordsRequestSchema
>

export const DescribeFlowRequestSchema = v.object({
  flowName: v.intersect([
    FlowNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
  ]),
})

export type DescribeFlowRequest = v.InferOutput<typeof DescribeFlowRequestSchema>

export const EntitiesPathSchema = v.pipe(
  v.string(),
  v.regex(/[\s\w\/!@#+=,.-]*/),
  v.maxCodePoints(256),
)

export type EntitiesPath = v.InferOutput<typeof EntitiesPathSchema>

export const GroupSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(128))

export type Group = v.InferOutput<typeof GroupSchema>

export const ListEntitiesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10000),
)

export type ListEntitiesMaxResults = v.InferOutput<typeof ListEntitiesMaxResultsSchema>

export const ListConnectorEntitiesRequestSchema = v.partial(
  v.object({
    connectorProfileName: v.intersect([
      ConnectorProfileNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
        ),
      ),
    ]),
    connectorType: v.intersect([
      ConnectorTypeSchema,
      v.pipe(
        v.any(),
        v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      ),
    ]),
    entitiesPath: v.intersect([
      EntitiesPathSchema,
      v.pipe(
        v.any(),
        v.description(
          ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
        ),
      ),
    ]),
    apiVersion: v.intersect([
      ApiVersionSchema,
      v.pipe(v.any(), v.description("The version of the API that's used by the connector.")),
    ]),
    maxResults: v.intersect([
      ListEntitiesMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of items that the operation returns in the response.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
        ),
      ),
    ]),
  }),
)

export type ListConnectorEntitiesRequest = v.InferOutput<typeof ListConnectorEntitiesRequestSchema>

export const ListConnectorsRequestSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations).',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The pagination token for the next page of data.')),
    ]),
  }),
)

export type ListConnectorsRequest = v.InferOutput<typeof ListConnectorsRequestSchema>

export const ListFlowsRequestSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the maximum number of items that should be returned in the result set. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The pagination token for next page of data. ')),
    ]),
  }),
)

export type ListFlowsRequest = v.InferOutput<typeof ListFlowsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const OperatorPropertiesKeysSchema = v.picklist([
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
])

export type OperatorPropertiesKeys = v.InferOutput<typeof OperatorPropertiesKeysSchema>

export const ProfilePropertyKeySchema = v.pipe(
  v.string(),
  v.regex(/[\w]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ProfilePropertyKey = v.InferOutput<typeof ProfilePropertyKeySchema>

export const RegisterConnectorRequestSchema = v.partial(
  v.object({
    connectorLabel: v.intersect([
      ConnectorLabelSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        ),
      ),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description("A description about the connector that's being registered.")),
    ]),
    connectorProvisioningType: v.intersect([
      ConnectorProvisioningTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The provisioning type of the connector. Currently the only supported value is LAMBDA. ',
        ),
      ),
    ]),
    connectorProvisioningConfig: v.intersect([
      ConnectorProvisioningConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The provisioning type of the connector. Currently the only supported value is LAMBDA.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ]),
  }),
)

export type RegisterConnectorRequest = v.InferOutput<typeof RegisterConnectorRequestSchema>

export const StartFlowRequestSchema = v.object({
  flowName: v.intersect([
    FlowNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>StartFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs for flows that run on a schedule or based on an event. However, the error doesn't occur for flows that run on demand. You set the conditions that initiate your flow for the <code>triggerConfig</code> parameter.</p> <p>If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>StartFlow</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ]),
  ),
})

export type StartFlowRequest = v.InferOutput<typeof StartFlowRequestSchema>

export const StopFlowRequestSchema = v.object({
  flowName: v.intersect([
    FlowNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
  ]),
})

export type StopFlowRequest = v.InferOutput<typeof StopFlowRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(' The tags used to organize, track, or control access for your flow. '),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UnregisterConnectorRequestSchema = v.object({
  connectorLabel: v.intersect([
    ConnectorLabelSchema,
    v.pipe(
      v.any(),
      v.description(
        'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
      ),
    ),
  ]),
  forceDelete: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
        ),
      ),
    ]),
  ),
})

export type UnregisterConnectorRequest = v.InferOutput<typeof UnregisterConnectorRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateConnectorProfileRequestSchema = v.object({
  connectorProfileName: v.intersect([
    ConnectorProfileNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
      ),
    ),
  ]),
  connectionMode: v.intersect([
    ConnectionModeSchema,
    v.pipe(
      v.any(),
      v.description(' Indicates the connection mode and if it is public or private. '),
    ),
  ]),
  connectorProfileConfig: v.intersect([
    ConnectorProfileConfigSchema,
    v.pipe(
      v.any(),
      v.description(' Defines the connector-specific profile configuration and credentials. '),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ]),
  ),
})

export type UpdateConnectorProfileRequest = v.InferOutput<
  typeof UpdateConnectorProfileRequestSchema
>

export const UpdateConnectorRegistrationRequestSchema = v.object({
  connectorLabel: v.intersect([
    ConnectorLabelSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the connector. The name is unique for each connector registration in your AWS account.',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description("A description about the update that you're applying to the connector."),
      ),
    ]),
  ),
  connectorProvisioningConfig: v.optional(ConnectorProvisioningConfigSchema),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorRegistration</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorRegistration</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ]),
  ),
})

export type UpdateConnectorRegistrationRequest = v.InferOutput<
  typeof UpdateConnectorRegistrationRequestSchema
>

export const UpdateFlowRequestSchema = v.object({
  flowName: v.intersect([
    FlowNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      FlowDescriptionSchema,
      v.pipe(v.any(), v.description(' A description of the flow. ')),
    ]),
  ),
  triggerConfig: v.intersect([
    TriggerConfigSchema,
    v.pipe(
      v.any(),
      v.description(' The trigger settings that determine how and when the flow runs. '),
    ),
  ]),
  sourceFlowConfig: SourceFlowConfigSchema,
  destinationFlowConfigList: v.intersect([
    DestinationFlowConfigListSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
      ),
    ),
  ]),
  tasks: v.intersect([
    TasksSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
      ),
    ),
  ]),
  metadataCatalogConfig: v.optional(
    v.intersect([
      MetadataCatalogConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateFlow</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ]),
  ),
})

export type UpdateFlowRequest = v.InferOutput<typeof UpdateFlowRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postCreateConnectorProfileHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    connectorProfileName: v.pipe(
      v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
      v.description(
        ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your Amazon Web Services account. ',
      ),
    ),
    kmsArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:aws:kms:.*:[0-9]+:.*/),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        v.description(
          " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        ),
      ),
    ),
    connectorType: v.pipe(
      v.picklist([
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
      ]),
      v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
    ),
    connectorLabel: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
        v.description(
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
      ),
    ),
    connectionMode: v.pipe(
      v.picklist(['Public', 'Private']),
      v.description(
        ' Indicates the connection mode and specifies whether it is public or private. Private flows use Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without exposing it to the public internet. ',
      ),
    ),
    connectorProfileConfig: v.pipe(
      v.partial(
        v.object({
          connectorProfileProperties: v.intersect([
            ConnectorProfilePropertiesSchema,
            v.pipe(
              v.any(),
              v.description(' The connector-specific properties of the profile configuration. '),
            ),
          ]),
          connectorProfileCredentials: v.intersect([
            ConnectorProfileCredentialsSchema,
            v.pipe(
              v.any(),
              v.description(' The connector-specific credentials required by each connector. '),
            ),
          ]),
        }),
      ),
      v.description(
        ' Defines the connector-specific configuration and credentials for the connector profile. ',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateConnectorProfile</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ),
  }),
  response: CreateConnectorProfileResponseSchema,
})

export const postCreateFlowHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    flowName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\w!@#\-.?,\s]*/), v.maxCodePoints(2048)),
        v.description(' A description of the flow you want to create. '),
      ),
    ),
    kmsArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:aws:kms:.*:[0-9]+:.*/),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        v.description(
          " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        ),
      ),
    ),
    triggerConfig: v.pipe(
      v.partial(
        v.object({
          triggerType: v.intersect([
            TriggerTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
              ),
            ),
          ]),
          triggerProperties: v.intersect([
            TriggerPropertiesSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
      ),
    ),
    sourceFlowConfig: v.pipe(
      v.partial(
        v.object({
          connectorType: v.intersect([
            ConnectorTypeSchema,
            v.pipe(
              v.any(),
              v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
            ),
          ]),
          apiVersion: v.intersect([
            ApiVersionSchema,
            v.pipe(
              v.any(),
              v.description(
                "The API version of the connector when it's used as a source in the flow.",
              ),
            ),
          ]),
          connectorProfileName: v.intersect([
            ConnectorProfileNameSchema,
            v.pipe(
              v.any(),
              v.description(
                ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
              ),
            ),
          ]),
          sourceConnectorProperties: v.intersect([
            SourceConnectorPropertiesSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Specifies the information that is required to query a particular source connector. ',
              ),
            ),
          ]),
          incrementalPullConfig: v.intersect([
            IncrementalPullConfigSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        ' Contains information about the configuration of the source connector used in the flow. ',
      ),
    ),
    destinationFlowConfigList: v.pipe(
      v.array(DestinationFlowConfigSchema),
      v.description(
        ' The configuration that controls how Amazon AppFlow places data in the destination connector. ',
      ),
    ),
    tasks: v.pipe(
      v.array(TaskSchema),
      v.description(
        ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(' The tags used to organize, track, or control access for your flow. '),
      ),
    ),
    metadataCatalogConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            glueDataCatalog: v.intersect([
              GlueDataCatalogConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateFlow</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ),
  }),
  response: CreateFlowResponseSchema,
})

export const postDeleteConnectorProfileHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    connectorProfileName: v.pipe(
      v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
      v.description(
        ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
      ),
    ),
    forceDelete: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
        ),
      ),
    ),
  }),
  response: DeleteConnectorProfileResponseSchema,
})

export const postDeleteFlowHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    flowName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
    forceDelete: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
        ),
      ),
    ),
  }),
  response: DeleteFlowResponseSchema,
})

export const postDescribeConnectorHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    connectorType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
      ),
    ),
    connectorLabel: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
        v.description(
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
      ),
    ),
  }),
  response: DescribeConnectorResponseSchema,
})

export const postDescribeConnectorEntityHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    connectorEntityName: v.pipe(
      v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(1024)),
      v.description(' The entity name for that connector. '),
    ),
    connectorType: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
        ),
      ),
    ),
    connectorProfileName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        ),
      ),
    ),
    apiVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256)),
        v.description("The version of the API that's used by the connector."),
      ),
    ),
  }),
  response: DescribeConnectorEntityResponseSchema,
})

export const postDescribeConnectorProfilesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      connectorProfileNames: v.pipe(
        v.pipe(v.array(ConnectorProfileNameSchema), v.minLength(0), v.maxLength(100)),
        v.description(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        ),
      ),
      connectorType: v.pipe(
        v.picklist([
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
        ]),
        v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      ),
      connectorLabel: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
        v.description(
          'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
        ),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048)),
        v.description(' The pagination token for the next page of data. '),
      ),
    }),
  ),
  response: DescribeConnectorProfilesResponseSchema,
})

export const postDescribeConnectorsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      connectorTypes: v.pipe(
        v.pipe(v.array(ConnectorTypeSchema), v.minLength(0), v.maxLength(100)),
        v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          'The maximum number of items that should be returned in the result set. The default is 20.',
        ),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048)),
        v.description(' The pagination token for the next page of data. '),
      ),
    }),
  ),
  response: DescribeConnectorsResponseSchema,
})

export const postDescribeFlowHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    flowName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
  }),
  response: DescribeFlowResponseSchema,
})

export const postDescribeFlowExecutionRecordsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    flowName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
        ),
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048)),
        v.description(' The pagination token for the next page of data. '),
      ),
    ),
  }),
  response: DescribeFlowExecutionRecordsResponseSchema,
})

export const postListConnectorEntitiesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      connectorProfileName: v.pipe(
        v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
        ),
      ),
      connectorType: v.pipe(
        v.picklist([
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
        ]),
        v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      ),
      entitiesPath: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\w\/!@#+=,.-]*/), v.maxCodePoints(256)),
        v.description(
          ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
        ),
      ),
      apiVersion: v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256)),
        v.description("The version of the API that's used by the connector."),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
        v.description('The maximum number of items that the operation returns in the response.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048)),
        v.description(
          'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
        ),
      ),
    }),
  ),
  response: ListConnectorEntitiesResponseSchema,
})

export const postListConnectorsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          'Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations).',
        ),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048)),
        v.description('The pagination token for the next page of data.'),
      ),
    }),
  ),
  response: ListConnectorsResponseSchema,
})

export const postListFlowsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          ' Specifies the maximum number of items that should be returned in the result set. ',
        ),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048)),
        v.description(' The pagination token for next page of data. '),
      ),
    }),
  ),
  response: ListFlowsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/arn:aws:.*:.*:[0-9]+:.*/), v.maxCodePoints(512)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/arn:aws:.*:.*:[0-9]+:.*/), v.maxCodePoints(512)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(' The tags used to organize, track, or control access for your flow. '),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/arn:aws:.*:.*:[0-9]+:.*/), v.maxCodePoints(512)),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(0),
      v.maxLength(50),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})

export const postRegisterConnectorHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      connectorLabel: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        ),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\w\/!@#+=.-]*/), v.maxCodePoints(1024)),
        v.description("A description about the connector that's being registered."),
      ),
      connectorProvisioningType: v.pipe(
        v.literal('LAMBDA'),
        v.description('The type of provisioning that the connector supports, such as Lambda.'),
      ),
      connectorProvisioningConfig: v.pipe(
        v.partial(
          v.object({
            lambda: v.intersect([
              LambdaConnectorProvisioningConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Contains information about the configuration of the lambda which is being registered as the connector.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains information about the configuration of the connector being registered.',
        ),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
        ),
      ),
    }),
  ),
  response: RegisterConnectorResponseSchema,
})

export const postStartFlowHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    flowName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>StartFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs for flows that run on a schedule or based on an event. However, the error doesn't occur for flows that run on demand. You set the conditions that initiate your flow for the <code>triggerConfig</code> parameter.</p> <p>If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>StartFlow</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ),
  }),
  response: StartFlowResponseSchema,
})

export const postStopFlowHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    flowName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
  }),
  response: StopFlowResponseSchema,
})

export const postUnregisterConnectorHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    connectorLabel: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
      v.description(
        'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
      ),
    ),
    forceDelete: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
        ),
      ),
    ),
  }),
  response: UnregisterConnectorResponseSchema,
})

export const postUpdateConnectorProfileHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    connectorProfileName: v.pipe(
      v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
      v.description(
        ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
      ),
    ),
    connectionMode: v.pipe(
      v.picklist(['Public', 'Private']),
      v.description(' Indicates the connection mode and if it is public or private. '),
    ),
    connectorProfileConfig: v.pipe(
      v.partial(
        v.object({
          connectorProfileProperties: v.intersect([
            ConnectorProfilePropertiesSchema,
            v.pipe(
              v.any(),
              v.description(' The connector-specific properties of the profile configuration. '),
            ),
          ]),
          connectorProfileCredentials: v.intersect([
            ConnectorProfileCredentialsSchema,
            v.pipe(
              v.any(),
              v.description(' The connector-specific credentials required by each connector. '),
            ),
          ]),
        }),
      ),
      v.description(
        ' Defines the connector-specific configuration and credentials for the connector profile. ',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ),
  }),
  response: UpdateConnectorProfileResponseSchema,
})

export const postUpdateConnectorRegistrationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    connectorLabel: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
      v.description(
        'The name of the connector. The name is unique for each connector registration in your AWS account.',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\s\w\/!@#+=.-]*/), v.maxCodePoints(1024)),
        v.description("A description about the update that you're applying to the connector."),
      ),
    ),
    connectorProvisioningConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            lambda: v.intersect([
              LambdaConnectorProvisioningConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Contains information about the configuration of the lambda which is being registered as the connector.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains information about the configuration of the connector being registered.',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorRegistration</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorRegistration</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ),
  }),
  response: UpdateConnectorRegistrationResponseSchema,
})

export const postUpdateFlowHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    flowName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
      v.description(
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\w!@#\-.?,\s]*/), v.maxCodePoints(2048)),
        v.description(' A description of the flow. '),
      ),
    ),
    triggerConfig: v.pipe(
      v.partial(
        v.object({
          triggerType: v.intersect([
            TriggerTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
              ),
            ),
          ]),
          triggerProperties: v.intersect([
            TriggerPropertiesSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
      ),
    ),
    sourceFlowConfig: v.pipe(
      v.partial(
        v.object({
          connectorType: v.intersect([
            ConnectorTypeSchema,
            v.pipe(
              v.any(),
              v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
            ),
          ]),
          apiVersion: v.intersect([
            ApiVersionSchema,
            v.pipe(
              v.any(),
              v.description(
                "The API version of the connector when it's used as a source in the flow.",
              ),
            ),
          ]),
          connectorProfileName: v.intersect([
            ConnectorProfileNameSchema,
            v.pipe(
              v.any(),
              v.description(
                ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
              ),
            ),
          ]),
          sourceConnectorProperties: v.intersect([
            SourceConnectorPropertiesSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Specifies the information that is required to query a particular source connector. ',
              ),
            ),
          ]),
          incrementalPullConfig: v.intersect([
            IncrementalPullConfigSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        ' Contains information about the configuration of the source connector used in the flow. ',
      ),
    ),
    destinationFlowConfigList: v.pipe(
      v.array(DestinationFlowConfigSchema),
      v.description(
        ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
      ),
    ),
    tasks: v.pipe(
      v.array(TaskSchema),
      v.description(
        ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
      ),
    ),
    metadataCatalogConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            glueDataCatalog: v.intersect([
              GlueDataCatalogConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateFlow</code>. The token is active for 8 hours.</p>",
        ),
      ),
    ),
  }),
  response: UpdateFlowResponseSchema,
})
