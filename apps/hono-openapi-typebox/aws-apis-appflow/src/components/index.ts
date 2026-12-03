import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ConnectorProfileArnSchema = Type.String({
  ref: 'ConnectorProfileArn',
  pattern: 'arn:aws:appflow:.*:[0-9]+:.*',
  maxLength: 512,
})

export type ConnectorProfileArn = Static<typeof ConnectorProfileArnSchema>

export const CreateConnectorProfileResponseSchema = Type.Object(
  {
    connectorProfileArn: Type.Optional(
      Type.Intersect([
        ConnectorProfileArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the connector profile. ' }),
      ]),
    ),
  },
  { ref: 'CreateConnectorProfileResponse' },
)

export type CreateConnectorProfileResponse = Static<typeof CreateConnectorProfileResponseSchema>

export const AmplitudeConnectorProfilePropertiesSchema = Type.Object(
  {},
  {
    ref: 'AmplitudeConnectorProfileProperties',
    description: ' The connector-specific profile properties required when using Amplitude. ',
  },
)

export type AmplitudeConnectorProfileProperties = Static<
  typeof AmplitudeConnectorProfilePropertiesSchema
>

export const InstanceUrlSchema = Type.String({
  ref: 'InstanceUrl',
  pattern: '\\S+',
  maxLength: 256,
})

export type InstanceUrl = Static<typeof InstanceUrlSchema>

export const DatadogConnectorProfilePropertiesSchema = Type.Object(
  {
    instanceUrl: Type.Intersect([
      InstanceUrlSchema,
      Type.Any({ description: ' The location of the Datadog resource. ' }),
    ]),
  },
  {
    ref: 'DatadogConnectorProfileProperties',
    description: ' The connector-specific profile properties required by Datadog. ',
  },
)

export type DatadogConnectorProfileProperties = Static<
  typeof DatadogConnectorProfilePropertiesSchema
>

export const DynatraceConnectorProfilePropertiesSchema = Type.Object(
  {
    instanceUrl: Type.Intersect([
      InstanceUrlSchema,
      Type.Any({ description: ' The location of the Dynatrace resource. ' }),
    ]),
  },
  {
    ref: 'DynatraceConnectorProfileProperties',
    description: ' The connector-specific profile properties required by Dynatrace. ',
  },
)

export type DynatraceConnectorProfileProperties = Static<
  typeof DynatraceConnectorProfilePropertiesSchema
>

export const GoogleAnalyticsConnectorProfilePropertiesSchema = Type.Object(
  {},
  {
    ref: 'GoogleAnalyticsConnectorProfileProperties',
    description: ' The connector-specific profile properties required by Google Analytics. ',
  },
)

export type GoogleAnalyticsConnectorProfileProperties = Static<
  typeof GoogleAnalyticsConnectorProfilePropertiesSchema
>

export const HoneycodeConnectorProfilePropertiesSchema = Type.Object(
  {},
  {
    ref: 'HoneycodeConnectorProfileProperties',
    description: ' The connector-specific properties required when using Amazon Honeycode. ',
  },
)

export type HoneycodeConnectorProfileProperties = Static<
  typeof HoneycodeConnectorProfilePropertiesSchema
>

export const InforNexusConnectorProfilePropertiesSchema = Type.Object(
  {
    instanceUrl: Type.Intersect([
      InstanceUrlSchema,
      Type.Any({ description: ' The location of the Infor Nexus resource. ' }),
    ]),
  },
  {
    ref: 'InforNexusConnectorProfileProperties',
    description: ' The connector-specific profile properties required by Infor Nexus. ',
  },
)

export type InforNexusConnectorProfileProperties = Static<
  typeof InforNexusConnectorProfilePropertiesSchema
>

export const MarketoConnectorProfilePropertiesSchema = Type.Object(
  {
    instanceUrl: Type.Intersect([
      InstanceUrlSchema,
      Type.Any({ description: ' The location of the Marketo resource. ' }),
    ]),
  },
  {
    ref: 'MarketoConnectorProfileProperties',
    description: ' The connector-specific profile properties required when using Marketo. ',
  },
)

export type MarketoConnectorProfileProperties = Static<
  typeof MarketoConnectorProfilePropertiesSchema
>

export const DatabaseUrlSchema = Type.String({
  ref: 'DatabaseUrl',
  pattern: '\\S+',
  maxLength: 512,
})

export type DatabaseUrl = Static<typeof DatabaseUrlSchema>

export const BucketNameSchema = Type.String({
  ref: 'BucketName',
  pattern: '\\S+',
  minLength: 3,
  maxLength: 63,
})

export type BucketName = Static<typeof BucketNameSchema>

export const BucketPrefixSchema = Type.String({
  ref: 'BucketPrefix',
  pattern: '.*',
  maxLength: 512,
})

export type BucketPrefix = Static<typeof BucketPrefixSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:aws:iam:.*:[0-9]+:.*',
  maxLength: 512,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const DataApiRoleArnSchema = Type.String({
  ref: 'DataApiRoleArn',
  pattern: 'arn:aws:iam:.*:[0-9]+:.*',
  maxLength: 512,
})

export type DataApiRoleArn = Static<typeof DataApiRoleArnSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ClusterIdentifierSchema = Type.String({
  ref: 'ClusterIdentifier',
  pattern: '\\S+',
  maxLength: 512,
})

export type ClusterIdentifier = Static<typeof ClusterIdentifierSchema>

export const WorkgroupNameSchema = Type.String({
  ref: 'WorkgroupName',
  pattern: '\\S+',
  maxLength: 512,
})

export type WorkgroupName = Static<typeof WorkgroupNameSchema>

export const DatabaseNameSchema = Type.String({
  ref: 'DatabaseName',
  pattern: '\\S+',
  maxLength: 512,
})

export type DatabaseName = Static<typeof DatabaseNameSchema>

export const RedshiftConnectorProfilePropertiesSchema = Type.Object(
  {
    databaseUrl: Type.Optional(
      Type.Intersect([
        DatabaseUrlSchema,
        Type.Any({ description: ' The JDBC URL of the Amazon Redshift cluster. ' }),
      ]),
    ),
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: ' A name for the associated Amazon S3 bucket. ' }),
    ]),
    bucketPrefix: Type.Optional(
      Type.Intersect([
        BucketPrefixSchema,
        Type.Any({
          description:
            ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
        }),
      ]),
    ),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) of IAM role that grants Amazon Redshift read-only access to Amazon S3. For more information, and for the polices that you attach to this role, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_service-role-policies.html#redshift-access-s3">Allow Amazon Redshift to access your Amazon AppFlow data in Amazon S3</a>.',
      }),
    ]),
    dataApiRoleArn: Type.Optional(
      Type.Intersect([
        DataApiRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that permits Amazon AppFlow to access your Amazon Redshift database through the Data API. For more information, and for the polices that you attach to this role, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_service-role-policies.html#access-redshift">Allow Amazon AppFlow to access Amazon Redshift databases with the Data API</a>.',
        }),
      ]),
    ),
    isRedshiftServerless: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the connector profile defines a connection to an Amazon Redshift Serverless data warehouse.',
        }),
      ]),
    ),
    clusterIdentifier: Type.Optional(
      Type.Intersect([
        ClusterIdentifierSchema,
        Type.Any({ description: "The unique ID that's assigned to an Amazon Redshift cluster." }),
      ]),
    ),
    workgroupName: Type.Optional(
      Type.Intersect([
        WorkgroupNameSchema,
        Type.Any({ description: 'The name of an Amazon Redshift workgroup.' }),
      ]),
    ),
    databaseName: Type.Optional(
      Type.Intersect([
        DatabaseNameSchema,
        Type.Any({ description: 'The name of an Amazon Redshift database.' }),
      ]),
    ),
  },
  {
    ref: 'RedshiftConnectorProfileProperties',
    description: ' The connector-specific profile properties when using Amazon Redshift. ',
  },
)

export type RedshiftConnectorProfileProperties = Static<
  typeof RedshiftConnectorProfilePropertiesSchema
>

export const SalesforceConnectorProfilePropertiesSchema = Type.Object(
  {
    instanceUrl: Type.Optional(
      Type.Intersect([
        InstanceUrlSchema,
        Type.Any({ description: ' The location of the Salesforce resource. ' }),
      ]),
    ),
    isSandboxEnvironment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Indicates whether the connector profile applies to a sandbox or production environment. ',
        }),
      ]),
    ),
    usePrivateLinkForMetadataAndAuthorization: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>If the connection mode for the connector profile is private, this parameter sets whether Amazon AppFlow uses the private network to send metadata and authorization calls to Salesforce. Amazon AppFlow sends private calls through Amazon Web Services PrivateLink. These calls travel through Amazon Web Services infrastructure without being exposed to the public internet.</p> <p>Set either of the following values:</p> <dl> <dt>true</dt> <dd> <p>Amazon AppFlow sends all calls to Salesforce over the private network.</p> <p>These private calls are:</p> <ul> <li> <p>Calls to get metadata about your Salesforce records. This metadata describes your Salesforce objects and their fields.</p> </li> <li> <p>Calls to get or refresh access tokens that allow Amazon AppFlow to access your Salesforce records.</p> </li> <li> <p>Calls to transfer your Salesforce records as part of a flow run.</p> </li> </ul> </dd> <dt>false</dt> <dd> <p>The default value. Amazon AppFlow sends some calls to Salesforce privately and other calls over the public internet.</p> <p>The public calls are: </p> <ul> <li> <p>Calls to get metadata about your Salesforce records.</p> </li> <li> <p>Calls to get or refresh access tokens.</p> </li> </ul> <p>The private calls are:</p> <ul> <li> <p>Calls to transfer your Salesforce records as part of a flow run.</p> </li> </ul> </dd> </dl>',
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceConnectorProfileProperties',
    description: ' The connector-specific profile properties required when using Salesforce. ',
  },
)

export type SalesforceConnectorProfileProperties = Static<
  typeof SalesforceConnectorProfilePropertiesSchema
>

export const ServiceNowConnectorProfilePropertiesSchema = Type.Object(
  {
    instanceUrl: Type.Intersect([
      InstanceUrlSchema,
      Type.Any({ description: ' The location of the ServiceNow resource. ' }),
    ]),
  },
  {
    ref: 'ServiceNowConnectorProfileProperties',
    description: ' The connector-specific profile properties required when using ServiceNow. ',
  },
)

export type ServiceNowConnectorProfileProperties = Static<
  typeof ServiceNowConnectorProfilePropertiesSchema
>

export const SingularConnectorProfilePropertiesSchema = Type.Object(
  {},
  {
    ref: 'SingularConnectorProfileProperties',
    description: ' The connector-specific profile properties required when using Singular. ',
  },
)

export type SingularConnectorProfileProperties = Static<
  typeof SingularConnectorProfilePropertiesSchema
>

export const SlackConnectorProfilePropertiesSchema = Type.Object(
  {
    instanceUrl: Type.Intersect([
      InstanceUrlSchema,
      Type.Any({ description: ' The location of the Slack resource. ' }),
    ]),
  },
  {
    ref: 'SlackConnectorProfileProperties',
    description: ' The connector-specific profile properties required when using Slack. ',
  },
)

export type SlackConnectorProfileProperties = Static<typeof SlackConnectorProfilePropertiesSchema>

export const WarehouseSchema = Type.String({
  ref: 'Warehouse',
  pattern: '[\\s\\w/!@#+=.-]*',
  maxLength: 512,
})

export type Warehouse = Static<typeof WarehouseSchema>

export const StageSchema = Type.String({ ref: 'Stage', pattern: '\\S+', maxLength: 512 })

export type Stage = Static<typeof StageSchema>

export const PrivateLinkServiceNameSchema = Type.String({
  ref: 'PrivateLinkServiceName',
  pattern: '^$|com.amazonaws.vpce.[\\w/!:@#.\\-]+',
  maxLength: 512,
})

export type PrivateLinkServiceName = Static<typeof PrivateLinkServiceNameSchema>

export const AccountNameSchema = Type.String({
  ref: 'AccountName',
  pattern: '\\S+',
  maxLength: 512,
})

export type AccountName = Static<typeof AccountNameSchema>

export const RegionSchema = Type.String({ ref: 'Region', pattern: '\\S+', maxLength: 64 })

export type Region = Static<typeof RegionSchema>

export const SnowflakeConnectorProfilePropertiesSchema = Type.Object(
  {
    warehouse: Type.Intersect([
      WarehouseSchema,
      Type.Any({ description: ' The name of the Snowflake warehouse. ' }),
    ]),
    stage: Type.Intersect([
      StageSchema,
      Type.Any({
        description:
          ' The name of the Amazon S3 stage that was created while setting up an Amazon S3 stage in the Snowflake account. This is written in the following format: &lt; Database&gt;&lt; Schema&gt;&lt;Stage Name&gt;. ',
      }),
    ]),
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: ' The name of the Amazon S3 bucket associated with Snowflake. ' }),
    ]),
    bucketPrefix: Type.Optional(
      Type.Intersect([
        BucketPrefixSchema,
        Type.Any({
          description:
            ' The bucket path that refers to the Amazon S3 bucket associated with Snowflake. ',
        }),
      ]),
    ),
    privateLinkServiceName: Type.Optional(
      Type.Intersect([
        PrivateLinkServiceNameSchema,
        Type.Any({
          description:
            ' The Snowflake Private Link service name to be used for private data transfers. ',
        }),
      ]),
    ),
    accountName: Type.Optional(
      Type.Intersect([AccountNameSchema, Type.Any({ description: ' The name of the account. ' })]),
    ),
    region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({ description: ' The Amazon Web Services Region of the Snowflake account. ' }),
      ]),
    ),
  },
  {
    ref: 'SnowflakeConnectorProfileProperties',
    description: ' The connector-specific profile properties required when using Snowflake. ',
  },
)

export type SnowflakeConnectorProfileProperties = Static<
  typeof SnowflakeConnectorProfilePropertiesSchema
>

export const TrendmicroConnectorProfilePropertiesSchema = Type.Object(
  {},
  {
    ref: 'TrendmicroConnectorProfileProperties',
    description: ' The connector-specific profile properties required when using Trend Micro. ',
  },
)

export type TrendmicroConnectorProfileProperties = Static<
  typeof TrendmicroConnectorProfilePropertiesSchema
>

export const VeevaConnectorProfilePropertiesSchema = Type.Object(
  {
    instanceUrl: Type.Intersect([
      InstanceUrlSchema,
      Type.Any({ description: ' The location of the Veeva resource. ' }),
    ]),
  },
  {
    ref: 'VeevaConnectorProfileProperties',
    description: ' The connector-specific profile properties required when using Veeva. ',
  },
)

export type VeevaConnectorProfileProperties = Static<typeof VeevaConnectorProfilePropertiesSchema>

export const ZendeskConnectorProfilePropertiesSchema = Type.Object(
  {
    instanceUrl: Type.Intersect([
      InstanceUrlSchema,
      Type.Any({ description: ' The location of the Zendesk resource. ' }),
    ]),
  },
  {
    ref: 'ZendeskConnectorProfileProperties',
    description: ' The connector-specific profile properties required when using Zendesk. ',
  },
)

export type ZendeskConnectorProfileProperties = Static<
  typeof ZendeskConnectorProfilePropertiesSchema
>

export const ApplicationHostUrlSchema = Type.String({
  ref: 'ApplicationHostUrl',
  pattern: '^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]',
  maxLength: 256,
})

export type ApplicationHostUrl = Static<typeof ApplicationHostUrlSchema>

export const ApplicationServicePathSchema = Type.String({
  ref: 'ApplicationServicePath',
  pattern: '\\S+',
  maxLength: 512,
})

export type ApplicationServicePath = Static<typeof ApplicationServicePathSchema>

export const PortNumberSchema = Type.Integer({ ref: 'PortNumber', minimum: 1, maximum: 65535 })

export type PortNumber = Static<typeof PortNumberSchema>

export const ClientNumberSchema = Type.String({
  ref: 'ClientNumber',
  pattern: '^\\d{3}$',
  minLength: 3,
  maxLength: 3,
})

export type ClientNumber = Static<typeof ClientNumberSchema>

export const LogonLanguageSchema = Type.String({
  ref: 'LogonLanguage',
  pattern: '^[a-zA-Z0-9_]*$',
  maxLength: 2,
})

export type LogonLanguage = Static<typeof LogonLanguageSchema>

export const TokenUrlSchema = Type.String({
  ref: 'TokenUrl',
  pattern: '^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]',
  maxLength: 256,
})

export type TokenUrl = Static<typeof TokenUrlSchema>

export const AuthCodeUrlSchema = Type.String({
  ref: 'AuthCodeUrl',
  pattern: '^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]',
  maxLength: 256,
})

export type AuthCodeUrl = Static<typeof AuthCodeUrlSchema>

export const OAuthScopeSchema = Type.String({ ref: 'OAuthScope', pattern: '\\S+', maxLength: 128 })

export type OAuthScope = Static<typeof OAuthScopeSchema>

export const OAuthScopeListSchema = Type.Array(OAuthScopeSchema, { ref: 'OAuthScopeList' })

export type OAuthScopeList = Static<typeof OAuthScopeListSchema>

export const OAuthPropertiesSchema = Type.Object(
  {
    tokenUrl: Type.Intersect([
      TokenUrlSchema,
      Type.Any({
        description:
          ' The token url required to fetch access/refresh tokens using authorization code and also to refresh expired access token using refresh token.',
      }),
    ]),
    authCodeUrl: Type.Intersect([
      AuthCodeUrlSchema,
      Type.Any({
        description:
          ' The authorization code url required to redirect to SAP Login Page to fetch authorization code for OAuth type authentication. ',
      }),
    ]),
    oAuthScopes: Type.Intersect([
      OAuthScopeListSchema,
      Type.Any({ description: ' The OAuth scopes required for OAuth type authentication. ' }),
    ]),
  },
  {
    ref: 'OAuthProperties',
    description: ' The OAuth properties required for OAuth type authentication. ',
  },
)

export type OAuthProperties = Static<typeof OAuthPropertiesSchema>

export const SAPODataConnectorProfilePropertiesSchema = Type.Object(
  {
    applicationHostUrl: Type.Intersect([
      ApplicationHostUrlSchema,
      Type.Any({ description: ' The location of the SAPOData resource. ' }),
    ]),
    applicationServicePath: Type.Intersect([
      ApplicationServicePathSchema,
      Type.Any({ description: ' The application path to catalog service. ' }),
    ]),
    portNumber: Type.Intersect([
      PortNumberSchema,
      Type.Any({ description: ' The port number of the SAPOData instance. ' }),
    ]),
    clientNumber: Type.Intersect([
      ClientNumberSchema,
      Type.Any({ description: ' The client number for the client creating the connection. ' }),
    ]),
    logonLanguage: Type.Optional(
      Type.Intersect([
        LogonLanguageSchema,
        Type.Any({ description: ' The logon language of SAPOData instance. ' }),
      ]),
    ),
    privateLinkServiceName: Type.Optional(
      Type.Intersect([
        PrivateLinkServiceNameSchema,
        Type.Any({
          description:
            ' The SAPOData Private Link service name to be used for private data transfers. ',
        }),
      ]),
    ),
    oAuthProperties: Type.Optional(
      Type.Intersect([
        OAuthPropertiesSchema,
        Type.Any({
          description: ' The SAPOData OAuth properties required for OAuth type authentication. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SAPODataConnectorProfileProperties',
    description: ' The connector-specific profile properties required when using SAPOData. ',
  },
)

export type SAPODataConnectorProfileProperties = Static<
  typeof SAPODataConnectorProfilePropertiesSchema
>

export const ProfilePropertyValueSchema = Type.String({
  ref: 'ProfilePropertyValue',
  pattern: '\\S+',
  maxLength: 2048,
})

export type ProfilePropertyValue = Static<typeof ProfilePropertyValueSchema>

export const ProfilePropertiesMapSchema = Type.Record(Type.String(), ProfilePropertyValueSchema, {
  ref: 'ProfilePropertiesMap',
  minProperties: 0,
  maxProperties: 50,
})

export type ProfilePropertiesMap = Static<typeof ProfilePropertiesMapSchema>

export const OAuth2GrantTypeSchema = Type.Union(
  [Type.Literal('CLIENT_CREDENTIALS'), Type.Literal('AUTHORIZATION_CODE')],
  { ref: 'OAuth2GrantType' },
)

export type OAuth2GrantType = Static<typeof OAuth2GrantTypeSchema>

export const CustomPropertyValueSchema = Type.String({
  ref: 'CustomPropertyValue',
  pattern: '\\S+',
  maxLength: 2048,
})

export type CustomPropertyValue = Static<typeof CustomPropertyValueSchema>

export const TokenUrlCustomPropertiesSchema = Type.Record(
  Type.String(),
  CustomPropertyValueSchema,
  { ref: 'TokenUrlCustomProperties', minProperties: 0, maxProperties: 50 },
)

export type TokenUrlCustomProperties = Static<typeof TokenUrlCustomPropertiesSchema>

export const OAuth2PropertiesSchema = Type.Object(
  {
    tokenUrl: Type.Intersect([
      TokenUrlSchema,
      Type.Any({ description: 'The token URL required for OAuth 2.0 authentication.' }),
    ]),
    oAuth2GrantType: Type.Intersect([
      OAuth2GrantTypeSchema,
      Type.Any({
        description: 'The OAuth 2.0 grant type used by connector for OAuth 2.0 authentication.',
      }),
    ]),
    tokenUrlCustomProperties: Type.Optional(
      Type.Intersect([
        TokenUrlCustomPropertiesSchema,
        Type.Any({
          description:
            'Associates your token URL with a map of properties that you define. Use this parameter to provide any additional details that the connector requires to authenticate your request.',
        }),
      ]),
    ),
  },
  {
    ref: 'OAuth2Properties',
    description: 'The OAuth 2.0 properties required for OAuth 2.0 authentication.',
  },
)

export type OAuth2Properties = Static<typeof OAuth2PropertiesSchema>

export const CustomConnectorProfilePropertiesSchema = Type.Object(
  {
    profileProperties: Type.Optional(
      Type.Intersect([
        ProfilePropertiesMapSchema,
        Type.Any({
          description:
            'A map of properties that are required to create a profile for the custom connector.',
        }),
      ]),
    ),
    oAuth2Properties: Type.Optional(OAuth2PropertiesSchema),
  },
  {
    ref: 'CustomConnectorProfileProperties',
    description: 'The profile properties required by the custom connector.',
  },
)

export type CustomConnectorProfileProperties = Static<typeof CustomConnectorProfilePropertiesSchema>

export const BusinessUnitIdSchema = Type.String({
  ref: 'BusinessUnitId',
  pattern: '\\S+',
  maxLength: 18,
})

export type BusinessUnitId = Static<typeof BusinessUnitIdSchema>

export const PardotConnectorProfilePropertiesSchema = Type.Object(
  {
    instanceUrl: Type.Optional(
      Type.Intersect([
        InstanceUrlSchema,
        Type.Any({ description: 'The location of the Salesforce Pardot resource.' }),
      ]),
    ),
    isSandboxEnvironment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the connector profile applies to a sandbox or production environment.',
        }),
      ]),
    ),
    businessUnitId: Type.Optional(
      Type.Intersect([
        BusinessUnitIdSchema,
        Type.Any({ description: 'The business unit id of Salesforce Pardot instance.' }),
      ]),
    ),
  },
  {
    ref: 'PardotConnectorProfileProperties',
    description: 'The connector-specific profile properties required when using Salesforce Pardot.',
  },
)

export type PardotConnectorProfileProperties = Static<typeof PardotConnectorProfilePropertiesSchema>

export const ConnectorProfilePropertiesSchema = Type.Object(
  {
    Amplitude: Type.Optional(
      Type.Intersect([
        AmplitudeConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Amplitude. ' }),
      ]),
    ),
    Datadog: Type.Optional(
      Type.Intersect([
        DatadogConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Datadog. ' }),
      ]),
    ),
    Dynatrace: Type.Optional(
      Type.Intersect([
        DynatraceConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Dynatrace. ' }),
      ]),
    ),
    GoogleAnalytics: Type.Optional(
      Type.Intersect([
        GoogleAnalyticsConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required Google Analytics. ' }),
      ]),
    ),
    Honeycode: Type.Optional(
      Type.Intersect([
        HoneycodeConnectorProfilePropertiesSchema,
        Type.Any({
          description: ' The connector-specific properties required by Amazon Honeycode. ',
        }),
      ]),
    ),
    InforNexus: Type.Optional(
      Type.Intersect([
        InforNexusConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Infor Nexus. ' }),
      ]),
    ),
    Marketo: Type.Optional(
      Type.Intersect([
        MarketoConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Marketo. ' }),
      ]),
    ),
    Redshift: Type.Optional(
      Type.Intersect([
        RedshiftConnectorProfilePropertiesSchema,
        Type.Any({
          description: ' The connector-specific properties required by Amazon Redshift. ',
        }),
      ]),
    ),
    Salesforce: Type.Optional(
      Type.Intersect([
        SalesforceConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Salesforce. ' }),
      ]),
    ),
    ServiceNow: Type.Optional(
      Type.Intersect([
        ServiceNowConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by serviceNow. ' }),
      ]),
    ),
    Singular: Type.Optional(
      Type.Intersect([
        SingularConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Singular. ' }),
      ]),
    ),
    Slack: Type.Optional(
      Type.Intersect([
        SlackConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Slack. ' }),
      ]),
    ),
    Snowflake: Type.Optional(
      Type.Intersect([
        SnowflakeConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Snowflake. ' }),
      ]),
    ),
    Trendmicro: Type.Optional(
      Type.Intersect([
        TrendmicroConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Trend Micro. ' }),
      ]),
    ),
    Veeva: Type.Optional(
      Type.Intersect([
        VeevaConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Veeva. ' }),
      ]),
    ),
    Zendesk: Type.Optional(
      Type.Intersect([
        ZendeskConnectorProfilePropertiesSchema,
        Type.Any({ description: ' The connector-specific properties required by Zendesk. ' }),
      ]),
    ),
    SAPOData: Type.Optional(SAPODataConnectorProfilePropertiesSchema),
    CustomConnector: Type.Optional(
      Type.Intersect([
        CustomConnectorProfilePropertiesSchema,
        Type.Any({ description: 'The properties required by the custom connector.' }),
      ]),
    ),
    Pardot: Type.Optional(
      Type.Intersect([
        PardotConnectorProfilePropertiesSchema,
        Type.Any({
          description: 'The connector-specific properties required by Salesforce Pardot.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectorProfileProperties',
    description: ' The connector-specific profile properties required by each connector. ',
  },
)

export type ConnectorProfileProperties = Static<typeof ConnectorProfilePropertiesSchema>

export const ApiKeySchema = Type.String({ ref: 'ApiKey', pattern: '\\S+', maxLength: 256 })

export type ApiKey = Static<typeof ApiKeySchema>

export const SecretKeySchema = Type.String({ ref: 'SecretKey', pattern: '\\S+', maxLength: 256 })

export type SecretKey = Static<typeof SecretKeySchema>

export const AmplitudeConnectorProfileCredentialsSchema = Type.Object(
  {
    apiKey: Type.Intersect([
      ApiKeySchema,
      Type.Any({
        description:
          ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
      }),
    ]),
    secretKey: Type.Intersect([
      SecretKeySchema,
      Type.Any({ description: ' The Secret Access Key portion of the credentials. ' }),
    ]),
  },
  {
    ref: 'AmplitudeConnectorProfileCredentials',
    description: ' The connector-specific credentials required when using Amplitude. ',
  },
)

export type AmplitudeConnectorProfileCredentials = Static<
  typeof AmplitudeConnectorProfileCredentialsSchema
>

export const ApplicationKeySchema = Type.String({
  ref: 'ApplicationKey',
  pattern: '\\S+',
  maxLength: 512,
})

export type ApplicationKey = Static<typeof ApplicationKeySchema>

export const DatadogConnectorProfileCredentialsSchema = Type.Object(
  {
    apiKey: Type.Intersect([
      ApiKeySchema,
      Type.Any({
        description:
          ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
      }),
    ]),
    applicationKey: Type.Intersect([
      ApplicationKeySchema,
      Type.Any({
        description:
          ' Application keys, in conjunction with your API key, give you full access to Datadog’s programmatic API. Application keys are associated with the user account that created them. The application key is used to log all requests made to the API. ',
      }),
    ]),
  },
  {
    ref: 'DatadogConnectorProfileCredentials',
    description: ' The connector-specific credentials required by Datadog. ',
  },
)

export type DatadogConnectorProfileCredentials = Static<
  typeof DatadogConnectorProfileCredentialsSchema
>

export const ApiTokenSchema = Type.String({ ref: 'ApiToken', pattern: '\\S+', maxLength: 256 })

export type ApiToken = Static<typeof ApiTokenSchema>

export const DynatraceConnectorProfileCredentialsSchema = Type.Object(
  {
    apiToken: Type.Intersect([
      ApiTokenSchema,
      Type.Any({
        description: ' The API tokens used by Dynatrace API to authenticate various API calls. ',
      }),
    ]),
  },
  {
    ref: 'DynatraceConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required by Dynatrace. ',
  },
)

export type DynatraceConnectorProfileCredentials = Static<
  typeof DynatraceConnectorProfileCredentialsSchema
>

export const ClientIdSchema = Type.String({ ref: 'ClientId', pattern: '\\S+', maxLength: 512 })

export type ClientId = Static<typeof ClientIdSchema>

export const ClientSecretSchema = Type.String({
  ref: 'ClientSecret',
  pattern: '\\S+',
  maxLength: 512,
})

export type ClientSecret = Static<typeof ClientSecretSchema>

export const AccessTokenSchema = Type.String({
  ref: 'AccessToken',
  pattern: '\\S+',
  maxLength: 4096,
})

export type AccessToken = Static<typeof AccessTokenSchema>

export const RefreshTokenSchema = Type.String({
  ref: 'RefreshToken',
  pattern: '\\S+',
  maxLength: 2048,
})

export type RefreshToken = Static<typeof RefreshTokenSchema>

export const AuthCodeSchema = Type.String({ ref: 'AuthCode', pattern: '\\S+', maxLength: 2048 })

export type AuthCode = Static<typeof AuthCodeSchema>

export const RedirectUriSchema = Type.String({
  ref: 'RedirectUri',
  pattern: '\\S+',
  maxLength: 512,
})

export type RedirectUri = Static<typeof RedirectUriSchema>

export const ConnectorOAuthRequestSchema = Type.Object(
  {
    authCode: Type.Optional(
      Type.Intersect([
        AuthCodeSchema,
        Type.Any({
          description:
            ' The code provided by the connector when it has been authenticated via the connected app. ',
        }),
      ]),
    ),
    redirectUri: Type.Optional(
      Type.Intersect([
        RedirectUriSchema,
        Type.Any({
          description:
            ' The URL to which the authentication server redirects the browser after authorization has been granted. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectorOAuthRequest',
    description:
      ' Used by select connectors for which the OAuth workflow is supported, such as Salesforce, Google Analytics, Marketo, Zendesk, and Slack. ',
  },
)

export type ConnectorOAuthRequest = Static<typeof ConnectorOAuthRequestSchema>

export const GoogleAnalyticsConnectorProfileCredentialsSchema = Type.Object(
  {
    clientId: Type.Intersect([
      ClientIdSchema,
      Type.Any({ description: ' The identifier for the desired client. ' }),
    ]),
    clientSecret: Type.Intersect([
      ClientSecretSchema,
      Type.Any({
        description:
          ' The client secret used by the OAuth client to authenticate to the authorization server. ',
      }),
    ]),
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({
          description: ' The credentials used to access protected Google Analytics resources. ',
        }),
      ]),
    ),
    refreshToken: Type.Optional(
      Type.Intersect([
        RefreshTokenSchema,
        Type.Any({
          description:
            ' The credentials used to acquire new access tokens. This is required only for OAuth2 access tokens, and is not required for OAuth1 access tokens. ',
        }),
      ]),
    ),
    oAuthRequest: Type.Optional(
      Type.Intersect([
        ConnectorOAuthRequestSchema,
        Type.Any({
          description:
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GoogleAnalyticsConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required by Google Analytics. ',
  },
)

export type GoogleAnalyticsConnectorProfileCredentials = Static<
  typeof GoogleAnalyticsConnectorProfileCredentialsSchema
>

export const HoneycodeConnectorProfileCredentialsSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({
          description: ' The credentials used to access protected Amazon Honeycode resources. ',
        }),
      ]),
    ),
    refreshToken: Type.Optional(
      Type.Intersect([
        RefreshTokenSchema,
        Type.Any({ description: ' The credentials used to acquire new access tokens. ' }),
      ]),
    ),
    oAuthRequest: Type.Optional(ConnectorOAuthRequestSchema),
  },
  {
    ref: 'HoneycodeConnectorProfileCredentials',
    description: ' The connector-specific credentials required when using Amazon Honeycode. ',
  },
)

export type HoneycodeConnectorProfileCredentials = Static<
  typeof HoneycodeConnectorProfileCredentialsSchema
>

export const AccessKeyIdSchema = Type.String({
  ref: 'AccessKeyId',
  pattern: '\\S+',
  maxLength: 256,
})

export type AccessKeyId = Static<typeof AccessKeyIdSchema>

export const UsernameSchema = Type.String({ ref: 'Username', pattern: '\\S+', maxLength: 512 })

export type Username = Static<typeof UsernameSchema>

export const KeySchema = Type.String({ ref: 'Key', pattern: '\\S+', maxLength: 512 })

export type Key = Static<typeof KeySchema>

export const InforNexusConnectorProfileCredentialsSchema = Type.Object(
  {
    accessKeyId: Type.Intersect([
      AccessKeyIdSchema,
      Type.Any({ description: ' The Access Key portion of the credentials. ' }),
    ]),
    userId: Type.Intersect([
      UsernameSchema,
      Type.Any({ description: ' The identifier for the user. ' }),
    ]),
    secretAccessKey: Type.Intersect([
      KeySchema,
      Type.Any({ description: ' The secret key used to sign requests. ' }),
    ]),
    datakey: Type.Intersect([
      KeySchema,
      Type.Any({ description: ' The encryption keys used to encrypt data. ' }),
    ]),
  },
  {
    ref: 'InforNexusConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required by Infor Nexus. ',
  },
)

export type InforNexusConnectorProfileCredentials = Static<
  typeof InforNexusConnectorProfileCredentialsSchema
>

export const MarketoConnectorProfileCredentialsSchema = Type.Object(
  {
    clientId: Type.Intersect([
      ClientIdSchema,
      Type.Any({ description: ' The identifier for the desired client. ' }),
    ]),
    clientSecret: Type.Intersect([
      ClientSecretSchema,
      Type.Any({
        description:
          ' The client secret used by the OAuth client to authenticate to the authorization server. ',
      }),
    ]),
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({ description: ' The credentials used to access protected Marketo resources. ' }),
      ]),
    ),
    oAuthRequest: Type.Optional(
      Type.Intersect([
        ConnectorOAuthRequestSchema,
        Type.Any({
          description:
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
        }),
      ]),
    ),
  },
  {
    ref: 'MarketoConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required by Marketo. ',
  },
)

export type MarketoConnectorProfileCredentials = Static<
  typeof MarketoConnectorProfileCredentialsSchema
>

export const StringSchema = Type.String({ ref: 'String', pattern: '.*', maxLength: 2048 })

export type String = Static<typeof StringSchema>

export const PasswordSchema = Type.String({ ref: 'Password', pattern: '.*', maxLength: 512 })

export type Password = Static<typeof PasswordSchema>

export const RedshiftConnectorProfileCredentialsSchema = Type.Object(
  {
    username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The name of the user. ' })]),
    ),
    password: Type.Optional(
      Type.Intersect([
        PasswordSchema,
        Type.Any({ description: ' The password that corresponds to the user name. ' }),
      ]),
    ),
  },
  {
    ref: 'RedshiftConnectorProfileCredentials',
    description:
      ' The connector-specific profile credentials required when using Amazon Redshift. ',
  },
)

export type RedshiftConnectorProfileCredentials = Static<
  typeof RedshiftConnectorProfileCredentialsSchema
>

export const ClientCredentialsArnSchema = Type.String({
  ref: 'ClientCredentialsArn',
  pattern: 'arn:aws:secretsmanager:.*:[0-9]+:.*',
  minLength: 20,
  maxLength: 2048,
})

export type ClientCredentialsArn = Static<typeof ClientCredentialsArnSchema>

export const SalesforceConnectorProfileCredentialsSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({
          description: ' The credentials used to access protected Salesforce resources. ',
        }),
      ]),
    ),
    refreshToken: Type.Optional(
      Type.Intersect([
        RefreshTokenSchema,
        Type.Any({ description: ' The credentials used to acquire new access tokens. ' }),
      ]),
    ),
    oAuthRequest: Type.Optional(
      Type.Intersect([
        ConnectorOAuthRequestSchema,
        Type.Any({
          description:
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
        }),
      ]),
    ),
    clientCredentialsArn: Type.Optional(
      Type.Intersect([
        ClientCredentialsArnSchema,
        Type.Any({
          description:
            ' The secret manager ARN, which contains the client ID and client secret of the connected app. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required when using Salesforce. ',
  },
)

export type SalesforceConnectorProfileCredentials = Static<
  typeof SalesforceConnectorProfileCredentialsSchema
>

export const ServiceNowConnectorProfileCredentialsSchema = Type.Object(
  {
    username: Type.Intersect([
      UsernameSchema,
      Type.Any({ description: ' The name of the user. ' }),
    ]),
    password: Type.Intersect([
      PasswordSchema,
      Type.Any({ description: ' The password that corresponds to the user name. ' }),
    ]),
  },
  {
    ref: 'ServiceNowConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required when using ServiceNow. ',
  },
)

export type ServiceNowConnectorProfileCredentials = Static<
  typeof ServiceNowConnectorProfileCredentialsSchema
>

export const SingularConnectorProfileCredentialsSchema = Type.Object(
  {
    apiKey: Type.Intersect([
      ApiKeySchema,
      Type.Any({
        description:
          ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
      }),
    ]),
  },
  {
    ref: 'SingularConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required when using Singular. ',
  },
)

export type SingularConnectorProfileCredentials = Static<
  typeof SingularConnectorProfileCredentialsSchema
>

export const SlackConnectorProfileCredentialsSchema = Type.Object(
  {
    clientId: Type.Intersect([
      ClientIdSchema,
      Type.Any({ description: ' The identifier for the client. ' }),
    ]),
    clientSecret: Type.Intersect([
      ClientSecretSchema,
      Type.Any({
        description:
          ' The client secret used by the OAuth client to authenticate to the authorization server. ',
      }),
    ]),
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({ description: ' The credentials used to access protected Slack resources. ' }),
      ]),
    ),
    oAuthRequest: Type.Optional(
      Type.Intersect([
        ConnectorOAuthRequestSchema,
        Type.Any({
          description:
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SlackConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required when using Slack. ',
  },
)

export type SlackConnectorProfileCredentials = Static<typeof SlackConnectorProfileCredentialsSchema>

export const SnowflakeConnectorProfileCredentialsSchema = Type.Object(
  {
    username: Type.Intersect([
      UsernameSchema,
      Type.Any({ description: ' The name of the user. ' }),
    ]),
    password: Type.Intersect([
      PasswordSchema,
      Type.Any({ description: ' The password that corresponds to the user name. ' }),
    ]),
  },
  {
    ref: 'SnowflakeConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required when using Snowflake. ',
  },
)

export type SnowflakeConnectorProfileCredentials = Static<
  typeof SnowflakeConnectorProfileCredentialsSchema
>

export const ApiSecretKeySchema = Type.String({
  ref: 'ApiSecretKey',
  pattern: '\\S+',
  maxLength: 256,
})

export type ApiSecretKey = Static<typeof ApiSecretKeySchema>

export const TrendmicroConnectorProfileCredentialsSchema = Type.Object(
  {
    apiSecretKey: Type.Intersect([
      ApiSecretKeySchema,
      Type.Any({ description: ' The Secret Access Key portion of the credentials. ' }),
    ]),
  },
  {
    ref: 'TrendmicroConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required when using Trend Micro. ',
  },
)

export type TrendmicroConnectorProfileCredentials = Static<
  typeof TrendmicroConnectorProfileCredentialsSchema
>

export const VeevaConnectorProfileCredentialsSchema = Type.Object(
  {
    username: Type.Intersect([
      UsernameSchema,
      Type.Any({ description: ' The name of the user. ' }),
    ]),
    password: Type.Intersect([
      PasswordSchema,
      Type.Any({ description: ' The password that corresponds to the user name. ' }),
    ]),
  },
  {
    ref: 'VeevaConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required when using Veeva. ',
  },
)

export type VeevaConnectorProfileCredentials = Static<typeof VeevaConnectorProfileCredentialsSchema>

export const ZendeskConnectorProfileCredentialsSchema = Type.Object(
  {
    clientId: Type.Intersect([
      ClientIdSchema,
      Type.Any({ description: ' The identifier for the desired client. ' }),
    ]),
    clientSecret: Type.Intersect([
      ClientSecretSchema,
      Type.Any({
        description:
          ' The client secret used by the OAuth client to authenticate to the authorization server. ',
      }),
    ]),
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({ description: ' The credentials used to access protected Zendesk resources. ' }),
      ]),
    ),
    oAuthRequest: Type.Optional(
      Type.Intersect([
        ConnectorOAuthRequestSchema,
        Type.Any({
          description:
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ZendeskConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required when using Zendesk. ',
  },
)

export type ZendeskConnectorProfileCredentials = Static<
  typeof ZendeskConnectorProfileCredentialsSchema
>

export const BasicAuthCredentialsSchema = Type.Object(
  {
    username: Type.Intersect([
      UsernameSchema,
      Type.Any({ description: ' The username to use to connect to a resource. ' }),
    ]),
    password: Type.Intersect([
      PasswordSchema,
      Type.Any({ description: ' The password to use to connect to a resource.' }),
    ]),
  },
  {
    ref: 'BasicAuthCredentials',
    description: ' The basic auth credentials required for basic authentication. ',
  },
)

export type BasicAuthCredentials = Static<typeof BasicAuthCredentialsSchema>

export const OAuthCredentialsSchema = Type.Object(
  {
    clientId: Type.Intersect([
      ClientIdSchema,
      Type.Any({ description: ' The identifier for the desired client. ' }),
    ]),
    clientSecret: Type.Intersect([
      ClientSecretSchema,
      Type.Any({
        description:
          ' The client secret used by the OAuth client to authenticate to the authorization server. ',
      }),
    ]),
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({
          description: ' The access token used to access protected SAPOData resources. ',
        }),
      ]),
    ),
    refreshToken: Type.Optional(
      Type.Intersect([
        RefreshTokenSchema,
        Type.Any({ description: ' The refresh token used to refresh expired access token. ' }),
      ]),
    ),
    oAuthRequest: Type.Optional(
      Type.Intersect([
        ConnectorOAuthRequestSchema,
        Type.Any({
          description:
            ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
        }),
      ]),
    ),
  },
  {
    ref: 'OAuthCredentials',
    description: ' The OAuth credentials required for OAuth type authentication. ',
  },
)

export type OAuthCredentials = Static<typeof OAuthCredentialsSchema>

export const SAPODataConnectorProfileCredentialsSchema = Type.Object(
  {
    basicAuthCredentials: Type.Optional(
      Type.Intersect([
        BasicAuthCredentialsSchema,
        Type.Any({ description: ' The SAPOData basic authentication credentials. ' }),
      ]),
    ),
    oAuthCredentials: Type.Optional(
      Type.Intersect([
        OAuthCredentialsSchema,
        Type.Any({ description: ' The SAPOData OAuth type authentication credentials. ' }),
      ]),
    ),
  },
  {
    ref: 'SAPODataConnectorProfileCredentials',
    description: ' The connector-specific profile credentials required when using SAPOData. ',
  },
)

export type SAPODataConnectorProfileCredentials = Static<
  typeof SAPODataConnectorProfileCredentialsSchema
>

export const AuthenticationTypeSchema = Type.Union(
  [Type.Literal('OAUTH2'), Type.Literal('APIKEY'), Type.Literal('BASIC'), Type.Literal('CUSTOM')],
  { ref: 'AuthenticationType' },
)

export type AuthenticationType = Static<typeof AuthenticationTypeSchema>

export const OAuth2CredentialsSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.Intersect([
        ClientIdSchema,
        Type.Any({ description: 'The identifier for the desired client.' }),
      ]),
    ),
    clientSecret: Type.Optional(
      Type.Intersect([
        ClientSecretSchema,
        Type.Any({
          description:
            'The client secret used by the OAuth client to authenticate to the authorization server.',
        }),
      ]),
    ),
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({ description: 'The access token used to access the connector on your behalf.' }),
      ]),
    ),
    refreshToken: Type.Optional(
      Type.Intersect([
        RefreshTokenSchema,
        Type.Any({ description: 'The refresh token used to refresh an expired access token.' }),
      ]),
    ),
    oAuthRequest: Type.Optional(ConnectorOAuthRequestSchema),
  },
  {
    ref: 'OAuth2Credentials',
    description: 'The OAuth 2.0 credentials required for OAuth 2.0 authentication.',
  },
)

export type OAuth2Credentials = Static<typeof OAuth2CredentialsSchema>

export const ApiKeyCredentialsSchema = Type.Object(
  {
    apiKey: Type.Intersect([
      ApiKeySchema,
      Type.Any({ description: 'The API key required for API key authentication.' }),
    ]),
    apiSecretKey: Type.Optional(
      Type.Intersect([
        ApiSecretKeySchema,
        Type.Any({ description: 'The API secret key required for API key authentication.' }),
      ]),
    ),
  },
  {
    ref: 'ApiKeyCredentials',
    description: 'The API key credentials required for API key authentication.',
  },
)

export type ApiKeyCredentials = Static<typeof ApiKeyCredentialsSchema>

export const CustomAuthenticationTypeSchema = Type.String({
  ref: 'CustomAuthenticationType',
  pattern: '\\S+',
  maxLength: 256,
})

export type CustomAuthenticationType = Static<typeof CustomAuthenticationTypeSchema>

export const CredentialsMapValueSchema = Type.String({
  ref: 'CredentialsMapValue',
  pattern: '\\S+',
  maxLength: 2048,
})

export type CredentialsMapValue = Static<typeof CredentialsMapValueSchema>

export const CredentialsMapSchema = Type.Record(Type.String(), CredentialsMapValueSchema, {
  ref: 'CredentialsMap',
  minProperties: 0,
  maxProperties: 50,
})

export type CredentialsMap = Static<typeof CredentialsMapSchema>

export const CustomAuthCredentialsSchema = Type.Object(
  {
    customAuthenticationType: Type.Intersect([
      CustomAuthenticationTypeSchema,
      Type.Any({ description: 'The custom authentication type that the connector uses.' }),
    ]),
    credentialsMap: Type.Optional(
      Type.Intersect([
        CredentialsMapSchema,
        Type.Any({ description: 'A map that holds custom authentication credentials.' }),
      ]),
    ),
  },
  {
    ref: 'CustomAuthCredentials',
    description: 'The custom credentials required for custom authentication.',
  },
)

export type CustomAuthCredentials = Static<typeof CustomAuthCredentialsSchema>

export const CustomConnectorProfileCredentialsSchema = Type.Object(
  {
    authenticationType: Type.Intersect([
      AuthenticationTypeSchema,
      Type.Any({
        description:
          'The authentication type that the custom connector uses for authenticating while creating a connector profile.',
      }),
    ]),
    basic: Type.Optional(
      Type.Intersect([
        BasicAuthCredentialsSchema,
        Type.Any({
          description:
            'The basic credentials that are required for the authentication of the user.',
        }),
      ]),
    ),
    oauth2: Type.Optional(
      Type.Intersect([
        OAuth2CredentialsSchema,
        Type.Any({
          description: 'The OAuth 2.0 credentials required for the authentication of the user.',
        }),
      ]),
    ),
    apiKey: Type.Optional(
      Type.Intersect([
        ApiKeyCredentialsSchema,
        Type.Any({ description: 'The API keys required for the authentication of the user.' }),
      ]),
    ),
    custom: Type.Optional(
      Type.Intersect([
        CustomAuthCredentialsSchema,
        Type.Any({
          description:
            'If the connector uses the custom authentication mechanism, this holds the required credentials.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomConnectorProfileCredentials',
    description:
      'The connector-specific profile credentials that are required when using the custom connector.',
  },
)

export type CustomConnectorProfileCredentials = Static<
  typeof CustomConnectorProfileCredentialsSchema
>

export const PardotConnectorProfileCredentialsSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({
          description: 'The credentials used to access protected Salesforce Pardot resources.',
        }),
      ]),
    ),
    refreshToken: Type.Optional(
      Type.Intersect([
        RefreshTokenSchema,
        Type.Any({ description: 'The credentials used to acquire new access tokens.' }),
      ]),
    ),
    oAuthRequest: Type.Optional(ConnectorOAuthRequestSchema),
    clientCredentialsArn: Type.Optional(
      Type.Intersect([
        ClientCredentialsArnSchema,
        Type.Any({
          description:
            'The secret manager ARN, which contains the client ID and client secret of the connected app.',
        }),
      ]),
    ),
  },
  {
    ref: 'PardotConnectorProfileCredentials',
    description:
      'The connector-specific profile credentials required when using Salesforce Pardot.',
  },
)

export type PardotConnectorProfileCredentials = Static<
  typeof PardotConnectorProfileCredentialsSchema
>

export const ConnectorProfileCredentialsSchema = Type.Object(
  {
    Amplitude: Type.Optional(
      Type.Intersect([
        AmplitudeConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Amplitude. ',
        }),
      ]),
    ),
    Datadog: Type.Optional(
      Type.Intersect([
        DatadogConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Datadog. ',
        }),
      ]),
    ),
    Dynatrace: Type.Optional(
      Type.Intersect([
        DynatraceConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Dynatrace. ',
        }),
      ]),
    ),
    GoogleAnalytics: Type.Optional(
      Type.Intersect([
        GoogleAnalyticsConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Google Analytics. ',
        }),
      ]),
    ),
    Honeycode: Type.Optional(
      Type.Intersect([
        HoneycodeConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Amazon Honeycode. ',
        }),
      ]),
    ),
    InforNexus: Type.Optional(
      Type.Intersect([
        InforNexusConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Infor Nexus. ',
        }),
      ]),
    ),
    Marketo: Type.Optional(
      Type.Intersect([
        MarketoConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Marketo. ',
        }),
      ]),
    ),
    Redshift: Type.Optional(
      Type.Intersect([
        RedshiftConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Amazon Redshift. ',
        }),
      ]),
    ),
    Salesforce: Type.Optional(
      Type.Intersect([
        SalesforceConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Salesforce. ',
        }),
      ]),
    ),
    ServiceNow: Type.Optional(
      Type.Intersect([
        ServiceNowConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using ServiceNow. ',
        }),
      ]),
    ),
    Singular: Type.Optional(
      Type.Intersect([
        SingularConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Singular. ',
        }),
      ]),
    ),
    Slack: Type.Optional(
      Type.Intersect([
        SlackConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Slack. ',
        }),
      ]),
    ),
    Snowflake: Type.Optional(
      Type.Intersect([
        SnowflakeConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Snowflake. ',
        }),
      ]),
    ),
    Trendmicro: Type.Optional(
      Type.Intersect([
        TrendmicroConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Trend Micro. ',
        }),
      ]),
    ),
    Veeva: Type.Optional(
      Type.Intersect([
        VeevaConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Veeva. ',
        }),
      ]),
    ),
    Zendesk: Type.Optional(
      Type.Intersect([
        ZendeskConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required when using Zendesk. ',
        }),
      ]),
    ),
    SAPOData: Type.Optional(SAPODataConnectorProfileCredentialsSchema),
    CustomConnector: Type.Optional(CustomConnectorProfileCredentialsSchema),
    Pardot: Type.Optional(
      Type.Intersect([
        PardotConnectorProfileCredentialsSchema,
        Type.Any({
          description: 'The connector-specific credentials required when using Salesforce Pardot.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectorProfileCredentials',
    description: ' The connector-specific credentials required by a connector. ',
  },
)

export type ConnectorProfileCredentials = Static<typeof ConnectorProfileCredentialsSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ConnectorAuthenticationExceptionSchema = Type.Any({
  ref: 'ConnectorAuthenticationException',
})

export type ConnectorAuthenticationException = Static<typeof ConnectorAuthenticationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const FlowArnSchema = Type.String({
  ref: 'FlowArn',
  pattern: 'arn:aws:appflow:.*:[0-9]+:.*',
  maxLength: 512,
})

export type FlowArn = Static<typeof FlowArnSchema>

export const FlowStatusSchema = Type.Union(
  [
    Type.Literal('Active'),
    Type.Literal('Deprecated'),
    Type.Literal('Deleted'),
    Type.Literal('Draft'),
    Type.Literal('Errored'),
    Type.Literal('Suspended'),
  ],
  { ref: 'FlowStatus' },
)

export type FlowStatus = Static<typeof FlowStatusSchema>

export const CreateFlowResponseSchema = Type.Object(
  {
    flowArn: Type.Optional(
      Type.Intersect([
        FlowArnSchema,
        Type.Any({ description: " The flow's Amazon Resource Name (ARN). " }),
      ]),
    ),
    flowStatus: Type.Optional(
      Type.Intersect([
        FlowStatusSchema,
        Type.Any({ description: ' Indicates the current status of the flow. ' }),
      ]),
    ),
  },
  { ref: 'CreateFlowResponse' },
)

export type CreateFlowResponse = Static<typeof CreateFlowResponseSchema>

export const TriggerTypeSchema = Type.Union(
  [Type.Literal('Scheduled'), Type.Literal('Event'), Type.Literal('OnDemand')],
  { ref: 'TriggerType' },
)

export type TriggerType = Static<typeof TriggerTypeSchema>

export const ScheduleExpressionSchema = Type.String({
  ref: 'ScheduleExpression',
  pattern: '.*',
  maxLength: 256,
})

export type ScheduleExpression = Static<typeof ScheduleExpressionSchema>

export const DataPullModeSchema = Type.Union(
  [Type.Literal('Incremental'), Type.Literal('Complete')],
  { ref: 'DataPullMode' },
)

export type DataPullMode = Static<typeof DataPullModeSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const TimezoneSchema = Type.String({ ref: 'Timezone', pattern: '.*', maxLength: 256 })

export type Timezone = Static<typeof TimezoneSchema>

export const ScheduleOffsetSchema = Type.Integer({
  ref: 'ScheduleOffset',
  minimum: 0,
  maximum: 36000,
})

export type ScheduleOffset = Static<typeof ScheduleOffsetSchema>

export const FlowErrorDeactivationThresholdSchema = Type.Integer({
  ref: 'FlowErrorDeactivationThreshold',
  minimum: 1,
  maximum: 100,
})

export type FlowErrorDeactivationThreshold = Static<typeof FlowErrorDeactivationThresholdSchema>

export const ScheduledTriggerPropertiesSchema = Type.Object(
  {
    scheduleExpression: Type.Intersect([
      ScheduleExpressionSchema,
      Type.Any({
        description:
          ' The scheduling expression that determines the rate at which the schedule will run, for example <code>rate(5minutes)</code>. ',
      }),
    ]),
    dataPullMode: Type.Optional(
      Type.Intersect([
        DataPullModeSchema,
        Type.Any({
          description:
            ' Specifies whether a scheduled flow has an incremental data transfer or a complete data transfer for each flow run. ',
        }),
      ]),
    ),
    scheduleStartTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time at which the scheduled flow starts. The time is formatted as a timestamp that follows the ISO 8601 standard, such as <code>2022-04-26T13:00:00-07:00</code>.',
        }),
      ]),
    ),
    scheduleEndTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time at which the scheduled flow ends. The time is formatted as a timestamp that follows the ISO 8601 standard, such as <code>2022-04-27T13:00:00-07:00</code>.',
        }),
      ]),
    ),
    timezone: Type.Optional(
      Type.Intersect([
        TimezoneSchema,
        Type.Any({
          description:
            "<p>Specifies the time zone used when referring to the dates and times of a scheduled flow, such as <code>America/New_York</code>. This time zone is only a descriptive label. It doesn't affect how Amazon AppFlow interprets the timestamps that you specify to schedule the flow.</p> <p>If you want to schedule a flow by using times in a particular time zone, indicate the time zone as a UTC offset in your timestamps. For example, the UTC offsets for the <code>America/New_York</code> timezone are <code>-04:00</code> EDT and <code>-05:00 EST</code>.</p>",
        }),
      ]),
    ),
    scheduleOffset: Type.Optional(
      Type.Intersect([
        ScheduleOffsetSchema,
        Type.Any({
          description:
            ' Specifies the optional offset that is added to the time interval for a schedule-triggered flow. ',
        }),
      ]),
    ),
    firstExecutionFrom: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' Specifies the date range for the records to import from the connector in the first flow run. ',
        }),
      ]),
    ),
    flowErrorDeactivationThreshold: Type.Optional(
      Type.Intersect([
        FlowErrorDeactivationThresholdSchema,
        Type.Any({
          description:
            'Defines how many times a scheduled flow fails consecutively before Amazon AppFlow deactivates it.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduledTriggerProperties',
    description:
      ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
  },
)

export type ScheduledTriggerProperties = Static<typeof ScheduledTriggerPropertiesSchema>

export const TriggerPropertiesSchema = Type.Object(
  {
    Scheduled: Type.Optional(
      Type.Intersect([
        ScheduledTriggerPropertiesSchema,
        Type.Any({
          description:
            ' Specifies the configuration details of a schedule-triggered flow as defined by the user. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TriggerProperties',
    description:
      ' Specifies the configuration details that control the trigger for a flow. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
  },
)

export type TriggerProperties = Static<typeof TriggerPropertiesSchema>

export const ConnectorTypeSchema = Type.Union(
  [
    Type.Literal('Salesforce'),
    Type.Literal('Singular'),
    Type.Literal('Slack'),
    Type.Literal('Redshift'),
    Type.Literal('S3'),
    Type.Literal('Marketo'),
    Type.Literal('Googleanalytics'),
    Type.Literal('Zendesk'),
    Type.Literal('Servicenow'),
    Type.Literal('Datadog'),
    Type.Literal('Trendmicro'),
    Type.Literal('Snowflake'),
    Type.Literal('Dynatrace'),
    Type.Literal('Infornexus'),
    Type.Literal('Amplitude'),
    Type.Literal('Veeva'),
    Type.Literal('EventBridge'),
    Type.Literal('LookoutMetrics'),
    Type.Literal('Upsolver'),
    Type.Literal('Honeycode'),
    Type.Literal('CustomerProfiles'),
    Type.Literal('SAPOData'),
    Type.Literal('CustomConnector'),
    Type.Literal('Pardot'),
  ],
  { ref: 'ConnectorType' },
)

export type ConnectorType = Static<typeof ConnectorTypeSchema>

export const ApiVersionSchema = Type.String({ ref: 'ApiVersion', pattern: '\\S+', maxLength: 256 })

export type ApiVersion = Static<typeof ApiVersionSchema>

export const ConnectorProfileNameSchema = Type.String({
  ref: 'ConnectorProfileName',
  pattern: '[\\w/!@#+=.-]+',
  maxLength: 256,
})

export type ConnectorProfileName = Static<typeof ConnectorProfileNameSchema>

export const ObjectSchema = Type.String({ ref: 'Object', pattern: '\\S+', maxLength: 512 })

export type Object = Static<typeof ObjectSchema>

export const AmplitudeSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Amplitude flow source. ' }),
    ]),
  },
  {
    ref: 'AmplitudeSourceProperties',
    description: ' The properties that are applied when Amplitude is being used as a source. ',
  },
)

export type AmplitudeSourceProperties = Static<typeof AmplitudeSourcePropertiesSchema>

export const DatadogSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Datadog flow source. ' }),
    ]),
  },
  {
    ref: 'DatadogSourceProperties',
    description: ' The properties that are applied when Datadog is being used as a source. ',
  },
)

export type DatadogSourceProperties = Static<typeof DatadogSourcePropertiesSchema>

export const DynatraceSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Dynatrace flow source. ' }),
    ]),
  },
  {
    ref: 'DynatraceSourceProperties',
    description: ' The properties that are applied when Dynatrace is being used as a source. ',
  },
)

export type DynatraceSourceProperties = Static<typeof DynatraceSourcePropertiesSchema>

export const GoogleAnalyticsSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Google Analytics flow source. ' }),
    ]),
  },
  {
    ref: 'GoogleAnalyticsSourceProperties',
    description:
      ' The properties that are applied when Google Analytics is being used as a source. ',
  },
)

export type GoogleAnalyticsSourceProperties = Static<typeof GoogleAnalyticsSourcePropertiesSchema>

export const InforNexusSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Infor Nexus flow source. ' }),
    ]),
  },
  {
    ref: 'InforNexusSourceProperties',
    description: ' The properties that are applied when Infor Nexus is being used as a source. ',
  },
)

export type InforNexusSourceProperties = Static<typeof InforNexusSourcePropertiesSchema>

export const MarketoSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Marketo flow source. ' }),
    ]),
  },
  {
    ref: 'MarketoSourceProperties',
    description: ' The properties that are applied when Marketo is being used as a source. ',
  },
)

export type MarketoSourceProperties = Static<typeof MarketoSourcePropertiesSchema>

export const S3InputFileTypeSchema = Type.Union([Type.Literal('CSV'), Type.Literal('JSON')], {
  ref: 'S3InputFileType',
})

export type S3InputFileType = Static<typeof S3InputFileTypeSchema>

export const S3InputFormatConfigSchema = Type.Object(
  {
    s3InputFileType: Type.Optional(
      Type.Intersect([
        S3InputFileTypeSchema,
        Type.Any({
          description: ' The file type that Amazon AppFlow gets from your Amazon S3 bucket. ',
        }),
      ]),
    ),
  },
  {
    ref: 'S3InputFormatConfig',
    description:
      ' When you use Amazon S3 as the source, the configuration format that you provide the flow input data. ',
  },
)

export type S3InputFormatConfig = Static<typeof S3InputFormatConfigSchema>

export const S3SourcePropertiesSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: ' The Amazon S3 bucket name where the source files are stored. ' }),
    ]),
    bucketPrefix: Type.Optional(
      Type.Intersect([
        BucketPrefixSchema,
        Type.Any({
          description:
            ' The object key for the Amazon S3 bucket in which the source files are stored. ',
        }),
      ]),
    ),
    s3InputFormatConfig: Type.Optional(S3InputFormatConfigSchema),
  },
  {
    ref: 'S3SourceProperties',
    description:
      ' The properties that are applied when Amazon S3 is being used as the flow source. ',
  },
)

export type S3SourceProperties = Static<typeof S3SourcePropertiesSchema>

export const SalesforceDataTransferApiSchema = Type.Union(
  [Type.Literal('AUTOMATIC'), Type.Literal('BULKV2'), Type.Literal('REST_SYNC')],
  { ref: 'SalesforceDataTransferApi' },
)

export type SalesforceDataTransferApi = Static<typeof SalesforceDataTransferApiSchema>

export const SalesforceSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Salesforce flow source. ' }),
    ]),
    enableDynamicFieldUpdate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' The flag that enables dynamic fetching of new (recently added) fields in the Salesforce objects while running a flow. ',
        }),
      ]),
    ),
    includeDeletedRecords: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' Indicates whether Amazon AppFlow includes deleted files in the flow run. ',
        }),
      ]),
    ),
    dataTransferApi: Type.Optional(
      Type.Intersect([
        SalesforceDataTransferApiSchema,
        Type.Any({
          description:
            "<p>Specifies which Salesforce API is used by Amazon AppFlow when your flow transfers data from Salesforce.</p> <dl> <dt>AUTOMATIC</dt> <dd> <p>The default. Amazon AppFlow selects which API to use based on the number of records that your flow transfers from Salesforce. If your flow transfers fewer than 1,000,000 records, Amazon AppFlow uses Salesforce REST API. If your flow transfers 1,000,000 records or more, Amazon AppFlow uses Salesforce Bulk API 2.0.</p> <p>Each of these Salesforce APIs structures data differently. If Amazon AppFlow selects the API automatically, be aware that, for recurring flows, the data output might vary from one flow run to the next. For example, if a flow runs daily, it might use REST API on one day to transfer 900,000 records, and it might use Bulk API 2.0 on the next day to transfer 1,100,000 records. For each of these flow runs, the respective Salesforce API formats the data differently. Some of the differences include how dates are formatted and null values are represented. Also, Bulk API 2.0 doesn't transfer Salesforce compound fields.</p> <p>By choosing this option, you optimize flow performance for both small and large data transfers, but the tradeoff is inconsistent formatting in the output.</p> </dd> <dt>BULKV2</dt> <dd> <p>Amazon AppFlow uses only Salesforce Bulk API 2.0. This API runs asynchronous data transfers, and it's optimal for large sets of data. By choosing this option, you ensure that your flow writes consistent output, but you optimize performance only for large data transfers.</p> <p>Note that Bulk API 2.0 does not transfer Salesforce compound fields.</p> </dd> <dt>REST_SYNC</dt> <dd> <p>Amazon AppFlow uses only Salesforce REST API. By choosing this option, you ensure that your flow writes consistent output, but you decrease performance for large data transfers that are better suited for Bulk API 2.0. In some cases, if your flow attempts to transfer a vary large set of data, it might fail wituh a timed out error.</p> </dd> </dl>",
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceSourceProperties',
    description: ' The properties that are applied when Salesforce is being used as a source. ',
  },
)

export type SalesforceSourceProperties = Static<typeof SalesforceSourcePropertiesSchema>

export const ServiceNowSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the ServiceNow flow source. ' }),
    ]),
  },
  {
    ref: 'ServiceNowSourceProperties',
    description: ' The properties that are applied when ServiceNow is being used as a source. ',
  },
)

export type ServiceNowSourceProperties = Static<typeof ServiceNowSourcePropertiesSchema>

export const SingularSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Singular flow source. ' }),
    ]),
  },
  {
    ref: 'SingularSourceProperties',
    description: ' The properties that are applied when Singular is being used as a source. ',
  },
)

export type SingularSourceProperties = Static<typeof SingularSourcePropertiesSchema>

export const SlackSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Slack flow source. ' }),
    ]),
  },
  {
    ref: 'SlackSourceProperties',
    description: ' The properties that are applied when Slack is being used as a source. ',
  },
)

export type SlackSourceProperties = Static<typeof SlackSourcePropertiesSchema>

export const TrendmicroSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Trend Micro flow source. ' }),
    ]),
  },
  {
    ref: 'TrendmicroSourceProperties',
    description: ' The properties that are applied when using Trend Micro as a flow source. ',
  },
)

export type TrendmicroSourceProperties = Static<typeof TrendmicroSourcePropertiesSchema>

export const DocumentTypeSchema = Type.String({
  ref: 'DocumentType',
  pattern: '[\\s\\w_-]+',
  maxLength: 512,
})

export type DocumentType = Static<typeof DocumentTypeSchema>

export const VeevaSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Veeva flow source. ' }),
    ]),
    documentType: Type.Optional(
      Type.Intersect([
        DocumentTypeSchema,
        Type.Any({
          description: 'The document type specified in the Veeva document extract flow.',
        }),
      ]),
    ),
    includeSourceFiles: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Boolean value to include source files in Veeva document extract flow.',
        }),
      ]),
    ),
    includeRenditions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Boolean value to include file renditions in Veeva document extract flow.',
        }),
      ]),
    ),
    includeAllVersions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Boolean value to include All Versions of files in Veeva document extract flow.',
        }),
      ]),
    ),
  },
  {
    ref: 'VeevaSourceProperties',
    description: ' The properties that are applied when using Veeva as a flow source. ',
  },
)

export type VeevaSourceProperties = Static<typeof VeevaSourcePropertiesSchema>

export const ZendeskSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Zendesk flow source. ' }),
    ]),
  },
  {
    ref: 'ZendeskSourceProperties',
    description: ' The properties that are applied when using Zendesk as a flow source. ',
  },
)

export type ZendeskSourceProperties = Static<typeof ZendeskSourcePropertiesSchema>

export const SAPODataSourcePropertiesSchema = Type.Object(
  {
    objectPath: Type.Optional(
      Type.Intersect([
        ObjectSchema,
        Type.Any({ description: ' The object path specified in the SAPOData flow source. ' }),
      ]),
    ),
  },
  {
    ref: 'SAPODataSourceProperties',
    description: ' The properties that are applied when using SAPOData as a flow source. ',
  },
)

export type SAPODataSourceProperties = Static<typeof SAPODataSourcePropertiesSchema>

export const EntityNameSchema = Type.String({ ref: 'EntityName', pattern: '\\S+', maxLength: 1024 })

export type EntityName = Static<typeof EntityNameSchema>

export const CustomPropertiesSchema = Type.Record(Type.String(), CustomPropertyValueSchema, {
  ref: 'CustomProperties',
  minProperties: 0,
  maxProperties: 50,
})

export type CustomProperties = Static<typeof CustomPropertiesSchema>

export const CustomConnectorSourcePropertiesSchema = Type.Object(
  {
    entityName: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description: 'The entity specified in the custom connector as a source in the flow.',
      }),
    ]),
    customProperties: Type.Optional(
      Type.Intersect([
        CustomPropertiesSchema,
        Type.Any({
          description:
            'Custom properties that are required to use the custom connector as a source.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomConnectorSourceProperties',
    description:
      'The properties that are applied when the custom connector is being used as a source.',
  },
)

export type CustomConnectorSourceProperties = Static<typeof CustomConnectorSourcePropertiesSchema>

export const PardotSourcePropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: 'The object specified in the Salesforce Pardot flow source.' }),
    ]),
  },
  {
    ref: 'PardotSourceProperties',
    description:
      'The properties that are applied when Salesforce Pardot is being used as a source.',
  },
)

export type PardotSourceProperties = Static<typeof PardotSourcePropertiesSchema>

export const SourceConnectorPropertiesSchema = Type.Object(
  {
    Amplitude: Type.Optional(
      Type.Intersect([
        AmplitudeSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Amplitude. ',
        }),
      ]),
    ),
    Datadog: Type.Optional(
      Type.Intersect([
        DatadogSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Datadog. ',
        }),
      ]),
    ),
    Dynatrace: Type.Optional(
      Type.Intersect([
        DynatraceSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Dynatrace. ',
        }),
      ]),
    ),
    GoogleAnalytics: Type.Optional(
      Type.Intersect([
        GoogleAnalyticsSourcePropertiesSchema,
        Type.Any({
          description:
            ' Specifies the information that is required for querying Google Analytics. ',
        }),
      ]),
    ),
    InforNexus: Type.Optional(
      Type.Intersect([
        InforNexusSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Infor Nexus. ',
        }),
      ]),
    ),
    Marketo: Type.Optional(
      Type.Intersect([
        MarketoSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Marketo. ',
        }),
      ]),
    ),
    S3: Type.Optional(
      Type.Intersect([
        S3SourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Amazon S3. ',
        }),
      ]),
    ),
    Salesforce: Type.Optional(
      Type.Intersect([
        SalesforceSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Salesforce. ',
        }),
      ]),
    ),
    ServiceNow: Type.Optional(
      Type.Intersect([
        ServiceNowSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying ServiceNow. ',
        }),
      ]),
    ),
    Singular: Type.Optional(
      Type.Intersect([
        SingularSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Singular. ',
        }),
      ]),
    ),
    Slack: Type.Optional(
      Type.Intersect([
        SlackSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Slack. ',
        }),
      ]),
    ),
    Trendmicro: Type.Optional(
      Type.Intersect([
        TrendmicroSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Trend Micro. ',
        }),
      ]),
    ),
    Veeva: Type.Optional(
      Type.Intersect([
        VeevaSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Veeva. ',
        }),
      ]),
    ),
    Zendesk: Type.Optional(
      Type.Intersect([
        ZendeskSourcePropertiesSchema,
        Type.Any({
          description: ' Specifies the information that is required for querying Zendesk. ',
        }),
      ]),
    ),
    SAPOData: Type.Optional(SAPODataSourcePropertiesSchema),
    CustomConnector: Type.Optional(CustomConnectorSourcePropertiesSchema),
    Pardot: Type.Optional(
      Type.Intersect([
        PardotSourcePropertiesSchema,
        Type.Any({
          description: 'Specifies the information that is required for querying Salesforce Pardot.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceConnectorProperties',
    description: ' Specifies the information that is required to query a particular connector. ',
  },
)

export type SourceConnectorProperties = Static<typeof SourceConnectorPropertiesSchema>

export const DatetimeTypeFieldNameSchema = Type.String({
  ref: 'DatetimeTypeFieldName',
  pattern: '.*',
  maxLength: 256,
})

export type DatetimeTypeFieldName = Static<typeof DatetimeTypeFieldNameSchema>

export const IncrementalPullConfigSchema = Type.Object(
  {
    datetimeTypeFieldName: Type.Optional(
      Type.Intersect([
        DatetimeTypeFieldNameSchema,
        Type.Any({
          description:
            ' A field that specifies the date time or timestamp field as the criteria to use when importing incremental records from the source. ',
        }),
      ]),
    ),
  },
  {
    ref: 'IncrementalPullConfig',
    description:
      ' Specifies the configuration used when importing incremental records from the source. ',
  },
)

export type IncrementalPullConfig = Static<typeof IncrementalPullConfigSchema>

export const ErrorHandlingConfigSchema = Type.Object(
  {
    failOnFirstDestinationError: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies if the flow should fail after the first instance of a failure when attempting to place data in the destination. ',
        }),
      ]),
    ),
    bucketPrefix: Type.Optional(
      Type.Intersect([
        BucketPrefixSchema,
        Type.Any({ description: ' Specifies the Amazon S3 bucket prefix. ' }),
      ]),
    ),
    bucketName: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({ description: ' Specifies the name of the Amazon S3 bucket. ' }),
      ]),
    ),
  },
  {
    ref: 'ErrorHandlingConfig',
    description:
      ' The settings that determine how Amazon AppFlow handles an error when placing data in the destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
  },
)

export type ErrorHandlingConfig = Static<typeof ErrorHandlingConfigSchema>

export const RedshiftDestinationPropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Amazon Redshift flow destination. ' }),
    ]),
    intermediateBucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          ' The intermediate bucket that Amazon AppFlow uses when moving data into Amazon Redshift. ',
      }),
    ]),
    bucketPrefix: Type.Optional(
      Type.Intersect([
        BucketPrefixSchema,
        Type.Any({
          description:
            ' The object key for the bucket in which Amazon AppFlow places the destination files. ',
        }),
      ]),
    ),
    errorHandlingConfig: Type.Optional(
      Type.Intersect([
        ErrorHandlingConfigSchema,
        Type.Any({
          description:
            ' The settings that determine how Amazon AppFlow handles an error when placing data in the Amazon Redshift destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RedshiftDestinationProperties',
    description:
      ' The properties that are applied when Amazon Redshift is being used as a destination. ',
  },
)

export type RedshiftDestinationProperties = Static<typeof RedshiftDestinationPropertiesSchema>

export const FileTypeSchema = Type.Union(
  [Type.Literal('CSV'), Type.Literal('JSON'), Type.Literal('PARQUET')],
  { ref: 'FileType' },
)

export type FileType = Static<typeof FileTypeSchema>

export const PrefixTypeSchema = Type.Union(
  [Type.Literal('FILENAME'), Type.Literal('PATH'), Type.Literal('PATH_AND_FILENAME')],
  { ref: 'PrefixType' },
)

export type PrefixType = Static<typeof PrefixTypeSchema>

export const PrefixFormatSchema = Type.Union(
  [
    Type.Literal('YEAR'),
    Type.Literal('MONTH'),
    Type.Literal('DAY'),
    Type.Literal('HOUR'),
    Type.Literal('MINUTE'),
  ],
  { ref: 'PrefixFormat' },
)

export type PrefixFormat = Static<typeof PrefixFormatSchema>

export const PathPrefixSchema = Type.Union(
  [Type.Literal('EXECUTION_ID'), Type.Literal('SCHEMA_VERSION')],
  { ref: 'PathPrefix' },
)

export type PathPrefix = Static<typeof PathPrefixSchema>

export const PathPrefixHierarchySchema = Type.Array(PathPrefixSchema, {
  ref: 'PathPrefixHierarchy',
})

export type PathPrefixHierarchy = Static<typeof PathPrefixHierarchySchema>

export const PrefixConfigSchema = Type.Object(
  {
    prefixType: Type.Optional(
      Type.Intersect([
        PrefixTypeSchema,
        Type.Any({
          description:
            'Determines the format of the prefix, and whether it applies to the file name, file path, or both. ',
        }),
      ]),
    ),
    prefixFormat: Type.Optional(
      Type.Intersect([
        PrefixFormatSchema,
        Type.Any({
          description:
            "Determines the level of granularity for the date and time that's included in the prefix. ",
        }),
      ]),
    ),
    pathPrefixHierarchy: Type.Optional(
      Type.Intersect([
        PathPrefixHierarchySchema,
        Type.Any({
          description:
            '<p>Specifies whether the destination file path includes either or both of the following elements:</p> <dl> <dt>EXECUTION_ID</dt> <dd> <p>The ID that Amazon AppFlow assigns to the flow run.</p> </dd> <dt>SCHEMA_VERSION</dt> <dd> <p>The version number of your data schema. Amazon AppFlow assigns this version number. The version number increases by one when you change any of the following settings in your flow configuration:</p> <ul> <li> <p>Source-to-destination field mappings</p> </li> <li> <p>Field data types</p> </li> <li> <p>Partition keys</p> </li> </ul> </dd> </dl>',
        }),
      ]),
    ),
  },
  {
    ref: 'PrefixConfig',
    description:
      'Specifies elements that Amazon AppFlow includes in the file and folder names in the flow destination.',
  },
)

export type PrefixConfig = Static<typeof PrefixConfigSchema>

export const AggregationTypeSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('SingleFile')],
  { ref: 'AggregationType' },
)

export type AggregationType = Static<typeof AggregationTypeSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const AggregationConfigSchema = Type.Object(
  {
    aggregationType: Type.Optional(
      Type.Intersect([
        AggregationTypeSchema,
        Type.Any({
          description:
            ' Specifies whether Amazon AppFlow aggregates the flow records into a single file, or leave them unaggregated. ',
        }),
      ]),
    ),
    targetFileSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The desired file size, in MB, for each output file that Amazon AppFlow writes to the flow destination. For each file, Amazon AppFlow attempts to achieve the size that you specify. The actual file sizes might differ from this target based on the number and size of the records that each file contains.',
        }),
      ]),
    ),
  },
  {
    ref: 'AggregationConfig',
    description:
      ' The aggregation settings that you can use to customize the output format of your flow data. ',
  },
)

export type AggregationConfig = Static<typeof AggregationConfigSchema>

export const JavaBooleanSchema = Type.Boolean({ ref: 'JavaBoolean' })

export type JavaBoolean = Static<typeof JavaBooleanSchema>

export const S3OutputFormatConfigSchema = Type.Object(
  {
    fileType: Type.Optional(
      Type.Intersect([
        FileTypeSchema,
        Type.Any({
          description:
            ' Indicates the file type that Amazon AppFlow places in the Amazon S3 bucket. ',
        }),
      ]),
    ),
    prefixConfig: Type.Optional(
      Type.Intersect([
        PrefixConfigSchema,
        Type.Any({
          description:
            ' Determines the prefix that Amazon AppFlow applies to the folder name in the Amazon S3 bucket. You can name folders according to the flow frequency and date. ',
        }),
      ]),
    ),
    aggregationConfig: Type.Optional(AggregationConfigSchema),
    preserveSourceDataTyping: Type.Optional(
      Type.Intersect([
        JavaBooleanSchema,
        Type.Any({
          description:
            '<p>If your file output format is Parquet, use this parameter to set whether Amazon AppFlow preserves the data types in your source data when it writes the output to Amazon S3. </p> <ul> <li> <p> <code>true</code>: Amazon AppFlow preserves the data types when it writes to Amazon S3. For example, an integer or <code>1</code> in your source data is still an integer in your output.</p> </li> <li> <p> <code>false</code>: Amazon AppFlow converts all of the source data into strings when it writes to Amazon S3. For example, an integer of <code>1</code> in your source data becomes the string <code>"1"</code> in the output.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'S3OutputFormatConfig',
    description:
      ' The configuration that determines how Amazon AppFlow should format the flow output data when Amazon S3 is used as the destination. ',
  },
)

export type S3OutputFormatConfig = Static<typeof S3OutputFormatConfigSchema>

export const S3DestinationPropertiesSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          ' The Amazon S3 bucket name in which Amazon AppFlow places the transferred data. ',
      }),
    ]),
    bucketPrefix: Type.Optional(
      Type.Intersect([
        BucketPrefixSchema,
        Type.Any({
          description:
            ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
        }),
      ]),
    ),
    s3OutputFormatConfig: Type.Optional(S3OutputFormatConfigSchema),
  },
  {
    ref: 'S3DestinationProperties',
    description: ' The properties that are applied when Amazon S3 is used as a destination. ',
  },
)

export type S3DestinationProperties = Static<typeof S3DestinationPropertiesSchema>

export const NameSchema = Type.String({ ref: 'Name', pattern: '\\S+', maxLength: 128 })

export type Name = Static<typeof NameSchema>

export const IdFieldNameListSchema = Type.Array(NameSchema, {
  ref: 'IdFieldNameList',
  minItems: 0,
  description:
    ' A list of field names that can be used as an ID field when performing a write operation. ',
})

export type IdFieldNameList = Static<typeof IdFieldNameListSchema>

export const WriteOperationTypeSchema = Type.Union(
  [Type.Literal('INSERT'), Type.Literal('UPSERT'), Type.Literal('UPDATE'), Type.Literal('DELETE')],
  {
    ref: 'WriteOperationType',
    description:
      ' The possible write operations in the destination connector. When this value is not provided, this defaults to the <code>INSERT</code> operation. ',
  },
)

export type WriteOperationType = Static<typeof WriteOperationTypeSchema>

export const SalesforceDestinationPropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Salesforce flow destination. ' }),
    ]),
    idFieldNames: Type.Optional(
      Type.Intersect([
        IdFieldNameListSchema,
        Type.Any({
          description:
            ' The name of the field that Amazon AppFlow uses as an ID when performing a write operation such as update or delete. ',
        }),
      ]),
    ),
    errorHandlingConfig: Type.Optional(
      Type.Intersect([
        ErrorHandlingConfigSchema,
        Type.Any({
          description:
            ' The settings that determine how Amazon AppFlow handles an error when placing data in the Salesforce destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
        }),
      ]),
    ),
    writeOperationType: Type.Optional(
      Type.Intersect([
        WriteOperationTypeSchema,
        Type.Any({
          description:
            ' This specifies the type of write operation to be performed in Salesforce. When the value is <code>UPSERT</code>, then <code>idFieldNames</code> is required. ',
        }),
      ]),
    ),
    dataTransferApi: Type.Optional(
      Type.Intersect([
        SalesforceDataTransferApiSchema,
        Type.Any({
          description:
            "<p>Specifies which Salesforce API is used by Amazon AppFlow when your flow transfers data to Salesforce.</p> <dl> <dt>AUTOMATIC</dt> <dd> <p>The default. Amazon AppFlow selects which API to use based on the number of records that your flow transfers to Salesforce. If your flow transfers fewer than 1,000 records, Amazon AppFlow uses Salesforce REST API. If your flow transfers 1,000 records or more, Amazon AppFlow uses Salesforce Bulk API 2.0.</p> <p>Each of these Salesforce APIs structures data differently. If Amazon AppFlow selects the API automatically, be aware that, for recurring flows, the data output might vary from one flow run to the next. For example, if a flow runs daily, it might use REST API on one day to transfer 900 records, and it might use Bulk API 2.0 on the next day to transfer 1,100 records. For each of these flow runs, the respective Salesforce API formats the data differently. Some of the differences include how dates are formatted and null values are represented. Also, Bulk API 2.0 doesn't transfer Salesforce compound fields.</p> <p>By choosing this option, you optimize flow performance for both small and large data transfers, but the tradeoff is inconsistent formatting in the output.</p> </dd> <dt>BULKV2</dt> <dd> <p>Amazon AppFlow uses only Salesforce Bulk API 2.0. This API runs asynchronous data transfers, and it's optimal for large sets of data. By choosing this option, you ensure that your flow writes consistent output, but you optimize performance only for large data transfers.</p> <p>Note that Bulk API 2.0 does not transfer Salesforce compound fields.</p> </dd> <dt>REST_SYNC</dt> <dd> <p>Amazon AppFlow uses only Salesforce REST API. By choosing this option, you ensure that your flow writes consistent output, but you decrease performance for large data transfers that are better suited for Bulk API 2.0. In some cases, if your flow attempts to transfer a vary large set of data, it might fail with a timed out error.</p> </dd> </dl>",
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceDestinationProperties',
    description:
      ' The properties that are applied when Salesforce is being used as a destination. ',
  },
)

export type SalesforceDestinationProperties = Static<typeof SalesforceDestinationPropertiesSchema>

export const SnowflakeDestinationPropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Snowflake flow destination. ' }),
    ]),
    intermediateBucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          ' The intermediate bucket that Amazon AppFlow uses when moving data into Snowflake. ',
      }),
    ]),
    bucketPrefix: Type.Optional(
      Type.Intersect([
        BucketPrefixSchema,
        Type.Any({
          description:
            ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
        }),
      ]),
    ),
    errorHandlingConfig: Type.Optional(
      Type.Intersect([
        ErrorHandlingConfigSchema,
        Type.Any({
          description:
            ' The settings that determine how Amazon AppFlow handles an error when placing data in the Snowflake destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SnowflakeDestinationProperties',
    description: ' The properties that are applied when Snowflake is being used as a destination. ',
  },
)

export type SnowflakeDestinationProperties = Static<typeof SnowflakeDestinationPropertiesSchema>

export const EventBridgeDestinationPropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({
        description: ' The object specified in the Amazon EventBridge flow destination. ',
      }),
    ]),
    errorHandlingConfig: Type.Optional(ErrorHandlingConfigSchema),
  },
  {
    ref: 'EventBridgeDestinationProperties',
    description:
      ' The properties that are applied when Amazon EventBridge is being used as a destination. ',
  },
)

export type EventBridgeDestinationProperties = Static<typeof EventBridgeDestinationPropertiesSchema>

export const LookoutMetricsDestinationPropertiesSchema = Type.Object(
  {},
  {
    ref: 'LookoutMetricsDestinationProperties',
    description:
      ' The properties that are applied when Amazon Lookout for Metrics is used as a destination. ',
  },
)

export type LookoutMetricsDestinationProperties = Static<
  typeof LookoutMetricsDestinationPropertiesSchema
>

export const UpsolverBucketNameSchema = Type.String({
  ref: 'UpsolverBucketName',
  pattern: '^(upsolver-appflow)\\S*',
  minLength: 16,
  maxLength: 63,
})

export type UpsolverBucketName = Static<typeof UpsolverBucketNameSchema>

export const UpsolverS3OutputFormatConfigSchema = Type.Object(
  {
    fileType: Type.Optional(
      Type.Intersect([
        FileTypeSchema,
        Type.Any({
          description:
            ' Indicates the file type that Amazon AppFlow places in the Upsolver Amazon S3 bucket. ',
        }),
      ]),
    ),
    prefixConfig: PrefixConfigSchema,
    aggregationConfig: Type.Optional(AggregationConfigSchema),
  },
  {
    ref: 'UpsolverS3OutputFormatConfig',
    description:
      ' The configuration that determines how Amazon AppFlow formats the flow output data when Upsolver is used as the destination. ',
  },
)

export type UpsolverS3OutputFormatConfig = Static<typeof UpsolverS3OutputFormatConfigSchema>

export const UpsolverDestinationPropertiesSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      UpsolverBucketNameSchema,
      Type.Any({
        description:
          ' The Upsolver Amazon S3 bucket name in which Amazon AppFlow places the transferred data. ',
      }),
    ]),
    bucketPrefix: Type.Optional(
      Type.Intersect([
        BucketPrefixSchema,
        Type.Any({
          description:
            ' The object key for the destination Upsolver Amazon S3 bucket in which Amazon AppFlow places the files. ',
        }),
      ]),
    ),
    s3OutputFormatConfig: Type.Intersect([
      UpsolverS3OutputFormatConfigSchema,
      Type.Any({
        description:
          ' The configuration that determines how data is formatted when Upsolver is used as the flow destination. ',
      }),
    ]),
  },
  {
    ref: 'UpsolverDestinationProperties',
    description: ' The properties that are applied when Upsolver is used as a destination. ',
  },
)

export type UpsolverDestinationProperties = Static<typeof UpsolverDestinationPropertiesSchema>

export const HoneycodeDestinationPropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: ' The object specified in the Amazon Honeycode flow destination. ' }),
    ]),
    errorHandlingConfig: Type.Optional(ErrorHandlingConfigSchema),
  },
  {
    ref: 'HoneycodeDestinationProperties',
    description:
      ' The properties that are applied when Amazon Honeycode is used as a destination. ',
  },
)

export type HoneycodeDestinationProperties = Static<typeof HoneycodeDestinationPropertiesSchema>

export const DomainNameSchema = Type.String({ ref: 'DomainName', pattern: '\\S+', maxLength: 64 })

export type DomainName = Static<typeof DomainNameSchema>

export const ObjectTypeNameSchema = Type.String({
  ref: 'ObjectTypeName',
  pattern: '\\S+',
  maxLength: 255,
})

export type ObjectTypeName = Static<typeof ObjectTypeNameSchema>

export const CustomerProfilesDestinationPropertiesSchema = Type.Object(
  {
    domainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: ' The unique name of the Amazon Connect Customer Profiles domain. ',
      }),
    ]),
    objectTypeName: Type.Optional(
      Type.Intersect([
        ObjectTypeNameSchema,
        Type.Any({
          description:
            ' The object specified in the Amazon Connect Customer Profiles flow destination. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomerProfilesDestinationProperties',
    description:
      ' The properties that are applied when Amazon Connect Customer Profiles is used as a destination. ',
  },
)

export type CustomerProfilesDestinationProperties = Static<
  typeof CustomerProfilesDestinationPropertiesSchema
>

export const ZendeskDestinationPropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: 'The object specified in the Zendesk flow destination.' }),
    ]),
    idFieldNames: Type.Optional(IdFieldNameListSchema),
    errorHandlingConfig: Type.Optional(ErrorHandlingConfigSchema),
    writeOperationType: Type.Optional(WriteOperationTypeSchema),
  },
  {
    ref: 'ZendeskDestinationProperties',
    description: 'The properties that are applied when Zendesk is used as a destination.',
  },
)

export type ZendeskDestinationProperties = Static<typeof ZendeskDestinationPropertiesSchema>

export const MarketoDestinationPropertiesSchema = Type.Object(
  {
    object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: 'The object specified in the Marketo flow destination.' }),
    ]),
    errorHandlingConfig: Type.Optional(ErrorHandlingConfigSchema),
  },
  {
    ref: 'MarketoDestinationProperties',
    description:
      'The properties that Amazon AppFlow applies when you use Marketo as a flow destination.',
  },
)

export type MarketoDestinationProperties = Static<typeof MarketoDestinationPropertiesSchema>

export const CustomConnectorDestinationPropertiesSchema = Type.Object(
  {
    entityName: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description: 'The entity specified in the custom connector as a destination in the flow.',
      }),
    ]),
    errorHandlingConfig: Type.Optional(
      Type.Intersect([
        ErrorHandlingConfigSchema,
        Type.Any({
          description:
            'The settings that determine how Amazon AppFlow handles an error when placing data in the custom connector as destination.',
        }),
      ]),
    ),
    writeOperationType: Type.Optional(
      Type.Intersect([
        WriteOperationTypeSchema,
        Type.Any({
          description:
            "Specifies the type of write operation to be performed in the custom connector when it's used as destination.",
        }),
      ]),
    ),
    idFieldNames: Type.Optional(
      Type.Intersect([
        IdFieldNameListSchema,
        Type.Any({
          description:
            'The name of the field that Amazon AppFlow uses as an ID when performing a write operation such as update, delete, or upsert.',
        }),
      ]),
    ),
    customProperties: Type.Optional(
      Type.Intersect([
        CustomPropertiesSchema,
        Type.Any({
          description:
            "The custom properties that are specific to the connector when it's used as a destination in the flow.",
        }),
      ]),
    ),
  },
  {
    ref: 'CustomConnectorDestinationProperties',
    description:
      'The properties that are applied when the custom connector is being used as a destination.',
  },
)

export type CustomConnectorDestinationProperties = Static<
  typeof CustomConnectorDestinationPropertiesSchema
>

export const SuccessResponseHandlingConfigSchema = Type.Object(
  {
    bucketPrefix: Type.Optional(
      Type.Intersect([
        BucketPrefixSchema,
        Type.Any({ description: 'The Amazon S3 bucket prefix.' }),
      ]),
    ),
    bucketName: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({ description: 'The name of the Amazon S3 bucket.' }),
      ]),
    ),
  },
  {
    ref: 'SuccessResponseHandlingConfig',
    description:
      '<p>Determines how Amazon AppFlow handles the success response that it gets from the connector after placing data.</p> <p>For example, this setting would determine where to write the response from the destination connector upon a successful insert operation.</p>',
  },
)

export type SuccessResponseHandlingConfig = Static<typeof SuccessResponseHandlingConfigSchema>

export const SAPODataDestinationPropertiesSchema = Type.Object(
  {
    objectPath: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: 'The object path specified in the SAPOData flow destination.' }),
    ]),
    successResponseHandlingConfig: Type.Optional(
      Type.Intersect([
        SuccessResponseHandlingConfigSchema,
        Type.Any({
          description:
            '<p>Determines how Amazon AppFlow handles the success response that it gets from the connector after placing data.</p> <p>For example, this setting would determine where to write the response from a destination connector upon a successful insert operation.</p>',
        }),
      ]),
    ),
    idFieldNames: Type.Optional(IdFieldNameListSchema),
    errorHandlingConfig: Type.Optional(ErrorHandlingConfigSchema),
    writeOperationType: Type.Optional(WriteOperationTypeSchema),
  },
  {
    ref: 'SAPODataDestinationProperties',
    description: 'The properties that are applied when using SAPOData as a flow destination',
  },
)

export type SAPODataDestinationProperties = Static<typeof SAPODataDestinationPropertiesSchema>

export const DestinationConnectorPropertiesSchema = Type.Object(
  {
    Redshift: Type.Optional(
      Type.Intersect([
        RedshiftDestinationPropertiesSchema,
        Type.Any({ description: ' The properties required to query Amazon Redshift. ' }),
      ]),
    ),
    S3: Type.Optional(
      Type.Intersect([
        S3DestinationPropertiesSchema,
        Type.Any({ description: ' The properties required to query Amazon S3. ' }),
      ]),
    ),
    Salesforce: Type.Optional(
      Type.Intersect([
        SalesforceDestinationPropertiesSchema,
        Type.Any({ description: ' The properties required to query Salesforce. ' }),
      ]),
    ),
    Snowflake: Type.Optional(
      Type.Intersect([
        SnowflakeDestinationPropertiesSchema,
        Type.Any({ description: ' The properties required to query Snowflake. ' }),
      ]),
    ),
    EventBridge: Type.Optional(
      Type.Intersect([
        EventBridgeDestinationPropertiesSchema,
        Type.Any({ description: ' The properties required to query Amazon EventBridge. ' }),
      ]),
    ),
    LookoutMetrics: Type.Optional(
      Type.Intersect([
        LookoutMetricsDestinationPropertiesSchema,
        Type.Any({ description: ' The properties required to query Amazon Lookout for Metrics. ' }),
      ]),
    ),
    Upsolver: Type.Optional(
      Type.Intersect([
        UpsolverDestinationPropertiesSchema,
        Type.Any({ description: ' The properties required to query Upsolver. ' }),
      ]),
    ),
    Honeycode: Type.Optional(
      Type.Intersect([
        HoneycodeDestinationPropertiesSchema,
        Type.Any({ description: ' The properties required to query Amazon Honeycode. ' }),
      ]),
    ),
    CustomerProfiles: Type.Optional(
      Type.Intersect([
        CustomerProfilesDestinationPropertiesSchema,
        Type.Any({
          description: ' The properties required to query Amazon Connect Customer Profiles. ',
        }),
      ]),
    ),
    Zendesk: Type.Optional(
      Type.Intersect([
        ZendeskDestinationPropertiesSchema,
        Type.Any({ description: 'The properties required to query Zendesk.' }),
      ]),
    ),
    Marketo: Type.Optional(
      Type.Intersect([
        MarketoDestinationPropertiesSchema,
        Type.Any({ description: 'The properties required to query Marketo.' }),
      ]),
    ),
    CustomConnector: Type.Optional(
      Type.Intersect([
        CustomConnectorDestinationPropertiesSchema,
        Type.Any({
          description: 'The properties that are required to query the custom Connector.',
        }),
      ]),
    ),
    SAPOData: Type.Optional(
      Type.Intersect([
        SAPODataDestinationPropertiesSchema,
        Type.Any({ description: 'The properties required to query SAPOData.' }),
      ]),
    ),
  },
  {
    ref: 'DestinationConnectorProperties',
    description: ' This stores the information that is required to query a particular connector. ',
  },
)

export type DestinationConnectorProperties = Static<typeof DestinationConnectorPropertiesSchema>

export const DestinationFlowConfigSchema = Type.Object(
  {
    connectorType: Type.Intersect([
      ConnectorTypeSchema,
      Type.Any({
        description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
      }),
    ]),
    apiVersion: Type.Optional(
      Type.Intersect([
        ApiVersionSchema,
        Type.Any({ description: 'The API version that the destination connector uses.' }),
      ]),
    ),
    connectorProfileName: Type.Optional(
      Type.Intersect([
        ConnectorProfileNameSchema,
        Type.Any({
          description:
            ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
        }),
      ]),
    ),
    destinationConnectorProperties: Type.Intersect([
      DestinationConnectorPropertiesSchema,
      Type.Any({
        description:
          ' This stores the information that is required to query a particular connector. ',
      }),
    ]),
  },
  {
    ref: 'DestinationFlowConfig',
    description:
      ' Contains information about the configuration of destination connectors present in the flow. ',
  },
)

export type DestinationFlowConfig = Static<typeof DestinationFlowConfigSchema>

export const SourceFieldsSchema = Type.Array(StringSchema, { ref: 'SourceFields' })

export type SourceFields = Static<typeof SourceFieldsSchema>

export const AmplitudeConnectorOperatorSchema = Type.Literal('BETWEEN', {
  ref: 'AmplitudeConnectorOperator',
})

export type AmplitudeConnectorOperator = Static<typeof AmplitudeConnectorOperatorSchema>

export const DatadogConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('BETWEEN'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'DatadogConnectorOperator' },
)

export type DatadogConnectorOperator = Static<typeof DatadogConnectorOperatorSchema>

export const DynatraceConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('BETWEEN'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'DynatraceConnectorOperator' },
)

export type DynatraceConnectorOperator = Static<typeof DynatraceConnectorOperatorSchema>

export const GoogleAnalyticsConnectorOperatorSchema = Type.Union(
  [Type.Literal('PROJECTION'), Type.Literal('BETWEEN')],
  { ref: 'GoogleAnalyticsConnectorOperator' },
)

export type GoogleAnalyticsConnectorOperator = Static<typeof GoogleAnalyticsConnectorOperatorSchema>

export const InforNexusConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('BETWEEN'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'InforNexusConnectorOperator' },
)

export type InforNexusConnectorOperator = Static<typeof InforNexusConnectorOperatorSchema>

export const MarketoConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('BETWEEN'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'MarketoConnectorOperator' },
)

export type MarketoConnectorOperator = Static<typeof MarketoConnectorOperatorSchema>

export const S3ConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('BETWEEN'),
    Type.Literal('LESS_THAN_OR_EQUAL_TO'),
    Type.Literal('GREATER_THAN_OR_EQUAL_TO'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('NOT_EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'S3ConnectorOperator' },
)

export type S3ConnectorOperator = Static<typeof S3ConnectorOperatorSchema>

export const SalesforceConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('LESS_THAN'),
    Type.Literal('CONTAINS'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('BETWEEN'),
    Type.Literal('LESS_THAN_OR_EQUAL_TO'),
    Type.Literal('GREATER_THAN_OR_EQUAL_TO'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('NOT_EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'SalesforceConnectorOperator' },
)

export type SalesforceConnectorOperator = Static<typeof SalesforceConnectorOperatorSchema>

export const ServiceNowConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('CONTAINS'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('BETWEEN'),
    Type.Literal('LESS_THAN_OR_EQUAL_TO'),
    Type.Literal('GREATER_THAN_OR_EQUAL_TO'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('NOT_EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'ServiceNowConnectorOperator' },
)

export type ServiceNowConnectorOperator = Static<typeof ServiceNowConnectorOperatorSchema>

export const SingularConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'SingularConnectorOperator' },
)

export type SingularConnectorOperator = Static<typeof SingularConnectorOperatorSchema>

export const SlackConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('BETWEEN'),
    Type.Literal('LESS_THAN_OR_EQUAL_TO'),
    Type.Literal('GREATER_THAN_OR_EQUAL_TO'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'SlackConnectorOperator' },
)

export type SlackConnectorOperator = Static<typeof SlackConnectorOperatorSchema>

export const TrendmicroConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'TrendmicroConnectorOperator' },
)

export type TrendmicroConnectorOperator = Static<typeof TrendmicroConnectorOperatorSchema>

export const VeevaConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('CONTAINS'),
    Type.Literal('BETWEEN'),
    Type.Literal('LESS_THAN_OR_EQUAL_TO'),
    Type.Literal('GREATER_THAN_OR_EQUAL_TO'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('NOT_EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'VeevaConnectorOperator' },
)

export type VeevaConnectorOperator = Static<typeof VeevaConnectorOperatorSchema>

export const ZendeskConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'ZendeskConnectorOperator' },
)

export type ZendeskConnectorOperator = Static<typeof ZendeskConnectorOperatorSchema>

export const SAPODataConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('LESS_THAN'),
    Type.Literal('CONTAINS'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('BETWEEN'),
    Type.Literal('LESS_THAN_OR_EQUAL_TO'),
    Type.Literal('GREATER_THAN_OR_EQUAL_TO'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('NOT_EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'SAPODataConnectorOperator' },
)

export type SAPODataConnectorOperator = Static<typeof SAPODataConnectorOperatorSchema>

export const OperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('CONTAINS'),
    Type.Literal('BETWEEN'),
    Type.Literal('LESS_THAN_OR_EQUAL_TO'),
    Type.Literal('GREATER_THAN_OR_EQUAL_TO'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('NOT_EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'Operator' },
)

export type Operator = Static<typeof OperatorSchema>

export const PardotConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('NO_OP'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
  ],
  { ref: 'PardotConnectorOperator' },
)

export type PardotConnectorOperator = Static<typeof PardotConnectorOperatorSchema>

export const ConnectorOperatorSchema = Type.Object(
  {
    Amplitude: Type.Optional(
      Type.Intersect([
        AmplitudeConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Amplitude source fields. ',
        }),
      ]),
    ),
    Datadog: Type.Optional(
      Type.Intersect([
        DatadogConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Datadog source fields. ',
        }),
      ]),
    ),
    Dynatrace: Type.Optional(
      Type.Intersect([
        DynatraceConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Dynatrace source fields. ',
        }),
      ]),
    ),
    GoogleAnalytics: Type.Optional(
      Type.Intersect([
        GoogleAnalyticsConnectorOperatorSchema,
        Type.Any({
          description:
            ' The operation to be performed on the provided Google Analytics source fields. ',
        }),
      ]),
    ),
    InforNexus: Type.Optional(
      Type.Intersect([
        InforNexusConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Infor Nexus source fields. ',
        }),
      ]),
    ),
    Marketo: Type.Optional(
      Type.Intersect([
        MarketoConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Marketo source fields. ',
        }),
      ]),
    ),
    S3: Type.Optional(
      Type.Intersect([
        S3ConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Amazon S3 source fields. ',
        }),
      ]),
    ),
    Salesforce: Type.Optional(
      Type.Intersect([
        SalesforceConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Salesforce source fields. ',
        }),
      ]),
    ),
    ServiceNow: Type.Optional(
      Type.Intersect([
        ServiceNowConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided ServiceNow source fields. ',
        }),
      ]),
    ),
    Singular: Type.Optional(
      Type.Intersect([
        SingularConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Singular source fields. ',
        }),
      ]),
    ),
    Slack: Type.Optional(
      Type.Intersect([
        SlackConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Slack source fields. ',
        }),
      ]),
    ),
    Trendmicro: Type.Optional(
      Type.Intersect([
        TrendmicroConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Trend Micro source fields. ',
        }),
      ]),
    ),
    Veeva: Type.Optional(
      Type.Intersect([
        VeevaConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Veeva source fields. ',
        }),
      ]),
    ),
    Zendesk: Type.Optional(
      Type.Intersect([
        ZendeskConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided Zendesk source fields. ',
        }),
      ]),
    ),
    SAPOData: Type.Optional(
      Type.Intersect([
        SAPODataConnectorOperatorSchema,
        Type.Any({
          description: ' The operation to be performed on the provided SAPOData source fields. ',
        }),
      ]),
    ),
    CustomConnector: Type.Optional(
      Type.Intersect([
        OperatorSchema,
        Type.Any({ description: 'Operators supported by the custom connector.' }),
      ]),
    ),
    Pardot: Type.Optional(
      Type.Intersect([
        PardotConnectorOperatorSchema,
        Type.Any({
          description:
            'The operation to be performed on the provided Salesforce Pardot source fields.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectorOperator',
    description: ' The operation to be performed on the provided source fields. ',
  },
)

export type ConnectorOperator = Static<typeof ConnectorOperatorSchema>

export const DestinationFieldSchema = Type.String({
  ref: 'DestinationField',
  pattern: '.*',
  maxLength: 256,
})

export type DestinationField = Static<typeof DestinationFieldSchema>

export const TaskTypeSchema = Type.Union(
  [
    Type.Literal('Arithmetic'),
    Type.Literal('Filter'),
    Type.Literal('Map'),
    Type.Literal('Map_all'),
    Type.Literal('Mask'),
    Type.Literal('Merge'),
    Type.Literal('Passthrough'),
    Type.Literal('Truncate'),
    Type.Literal('Validate'),
    Type.Literal('Partition'),
  ],
  { ref: 'TaskType' },
)

export type TaskType = Static<typeof TaskTypeSchema>

export const PropertySchema = Type.String({ ref: 'Property', pattern: '.+', maxLength: 2048 })

export type Property = Static<typeof PropertySchema>

export const TaskPropertiesMapSchema = Type.Record(Type.String(), PropertySchema, {
  ref: 'TaskPropertiesMap',
})

export type TaskPropertiesMap = Static<typeof TaskPropertiesMapSchema>

export const TaskSchema = Type.Object(
  {
    sourceFields: Type.Intersect([
      SourceFieldsSchema,
      Type.Any({ description: ' The source fields to which a particular task is applied. ' }),
    ]),
    connectorOperator: Type.Optional(
      Type.Intersect([
        ConnectorOperatorSchema,
        Type.Any({ description: ' The operation to be performed on the provided source fields. ' }),
      ]),
    ),
    destinationField: Type.Optional(
      Type.Intersect([
        DestinationFieldSchema,
        Type.Any({
          description:
            ' A field in a destination connector, or a field value against which Amazon AppFlow validates a source field. ',
        }),
      ]),
    ),
    taskType: Type.Intersect([
      TaskTypeSchema,
      Type.Any({
        description: ' Specifies the particular task implementation that Amazon AppFlow performs. ',
      }),
    ]),
    taskProperties: Type.Optional(
      Type.Intersect([
        TaskPropertiesMapSchema,
        Type.Any({
          description:
            ' A map used to store task-related information. The execution service looks for particular information based on the <code>TaskType</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Task',
    description:
      ' A class for modeling different type of tasks. Task implementation varies based on the <code>TaskType</code>. ',
  },
)

export type Task = Static<typeof TaskSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '[\\s\\w+-=\\.:/@]*',
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const GlueDataCatalogIAMRoleSchema = Type.String({
  ref: 'GlueDataCatalogIAMRole',
  pattern: 'arn:aws:iam:.*:[0-9]+:.*',
  maxLength: 512,
})

export type GlueDataCatalogIAMRole = Static<typeof GlueDataCatalogIAMRoleSchema>

export const GlueDataCatalogDatabaseNameSchema = Type.String({
  ref: 'GlueDataCatalogDatabaseName',
  maxLength: 255,
})

export type GlueDataCatalogDatabaseName = Static<typeof GlueDataCatalogDatabaseNameSchema>

export const GlueDataCatalogTablePrefixSchema = Type.String({
  ref: 'GlueDataCatalogTablePrefix',
  maxLength: 128,
})

export type GlueDataCatalogTablePrefix = Static<typeof GlueDataCatalogTablePrefixSchema>

export const GlueDataCatalogConfigSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      GlueDataCatalogIAMRoleSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of an IAM role that grants Amazon AppFlow the permissions it needs to create Data Catalog tables, databases, and partitions.</p> <p>For an example IAM policy that has the required permissions, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_id-based-policy-examples.html">Identity-based policy examples for Amazon AppFlow</a>.</p>',
      }),
    ]),
    databaseName: Type.Intersect([
      GlueDataCatalogDatabaseNameSchema,
      Type.Any({
        description:
          "<p>The name of the Data Catalog database that stores the metadata tables that Amazon AppFlow creates in your Amazon Web Services account. These tables contain metadata for the data that's transferred by the flow that you configure with this parameter.</p> <note> <p>When you configure a new flow with this parameter, you must specify an existing database.</p> </note>",
      }),
    ]),
    tablePrefix: Type.Intersect([
      GlueDataCatalogTablePrefixSchema,
      Type.Any({
        description:
          'A naming prefix for each Data Catalog table that Amazon AppFlow creates for the flow that you configure with this setting. Amazon AppFlow adds the prefix to the beginning of the each table name.',
      }),
    ]),
  },
  {
    ref: 'GlueDataCatalogConfig',
    description:
      "<p>Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog. When Amazon AppFlow catalogs your data, it stores metadata in Data Catalog tables. This metadata represents the data that's transferred by the flow that you configure with these settings.</p> <note> <p>You can configure a flow with these settings only when the flow destination is Amazon S3.</p> </note>",
  },
)

export type GlueDataCatalogConfig = Static<typeof GlueDataCatalogConfigSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConnectorServerExceptionSchema = Type.Any({ ref: 'ConnectorServerException' })

export type ConnectorServerException = Static<typeof ConnectorServerExceptionSchema>

export const DeleteConnectorProfileResponseSchema = Type.Object(
  {},
  { ref: 'DeleteConnectorProfileResponse' },
)

export type DeleteConnectorProfileResponse = Static<typeof DeleteConnectorProfileResponseSchema>

export const DeleteFlowResponseSchema = Type.Object({}, { ref: 'DeleteFlowResponse' })

export type DeleteFlowResponse = Static<typeof DeleteFlowResponseSchema>

export const ConnectorTypeListSchema = Type.Array(ConnectorTypeSchema, {
  ref: 'ConnectorTypeList',
  minItems: 0,
  maxItems: 100,
})

export type ConnectorTypeList = Static<typeof ConnectorTypeListSchema>

export const ScheduleFrequencyTypeSchema = Type.Union(
  [
    Type.Literal('BYMINUTE'),
    Type.Literal('HOURLY'),
    Type.Literal('DAILY'),
    Type.Literal('WEEKLY'),
    Type.Literal('MONTHLY'),
    Type.Literal('ONCE'),
  ],
  { ref: 'ScheduleFrequencyType' },
)

export type ScheduleFrequencyType = Static<typeof ScheduleFrequencyTypeSchema>

export const SchedulingFrequencyTypeListSchema = Type.Array(ScheduleFrequencyTypeSchema, {
  ref: 'SchedulingFrequencyTypeList',
})

export type SchedulingFrequencyTypeList = Static<typeof SchedulingFrequencyTypeListSchema>

export const TriggerTypeListSchema = Type.Array(TriggerTypeSchema, { ref: 'TriggerTypeList' })

export type TriggerTypeList = Static<typeof TriggerTypeListSchema>

export const AmplitudeMetadataSchema = Type.Object(
  {},
  { ref: 'AmplitudeMetadata', description: ' The connector metadata specific to Amplitude. ' },
)

export type AmplitudeMetadata = Static<typeof AmplitudeMetadataSchema>

export const DatadogMetadataSchema = Type.Object(
  {},
  { ref: 'DatadogMetadata', description: ' The connector metadata specific to Datadog. ' },
)

export type DatadogMetadata = Static<typeof DatadogMetadataSchema>

export const DynatraceMetadataSchema = Type.Object(
  {},
  { ref: 'DynatraceMetadata', description: ' The connector metadata specific to Dynatrace. ' },
)

export type DynatraceMetadata = Static<typeof DynatraceMetadataSchema>

export const GoogleAnalyticsMetadataSchema = Type.Object(
  {
    oAuthScopes: Type.Optional(
      Type.Intersect([
        OAuthScopeListSchema,
        Type.Any({
          description: ' The desired authorization scope for the Google Analytics account. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GoogleAnalyticsMetadata',
    description: ' The connector metadata specific to Google Analytics. ',
  },
)

export type GoogleAnalyticsMetadata = Static<typeof GoogleAnalyticsMetadataSchema>

export const InforNexusMetadataSchema = Type.Object(
  {},
  { ref: 'InforNexusMetadata', description: ' The connector metadata specific to Infor Nexus. ' },
)

export type InforNexusMetadata = Static<typeof InforNexusMetadataSchema>

export const MarketoMetadataSchema = Type.Object(
  {},
  { ref: 'MarketoMetadata', description: ' The connector metadata specific to Marketo. ' },
)

export type MarketoMetadata = Static<typeof MarketoMetadataSchema>

export const RedshiftMetadataSchema = Type.Object(
  {},
  { ref: 'RedshiftMetadata', description: ' The connector metadata specific to Amazon Redshift. ' },
)

export type RedshiftMetadata = Static<typeof RedshiftMetadataSchema>

export const S3MetadataSchema = Type.Object(
  {},
  { ref: 'S3Metadata', description: ' The connector metadata specific to Amazon S3. ' },
)

export type S3Metadata = Static<typeof S3MetadataSchema>

export const SalesforceDataTransferApiListSchema = Type.Array(SalesforceDataTransferApiSchema, {
  ref: 'SalesforceDataTransferApiList',
})

export type SalesforceDataTransferApiList = Static<typeof SalesforceDataTransferApiListSchema>

export const SalesforceMetadataSchema = Type.Object(
  {
    oAuthScopes: Type.Optional(
      Type.Intersect([
        OAuthScopeListSchema,
        Type.Any({ description: ' The desired authorization scope for the Salesforce account. ' }),
      ]),
    ),
    dataTransferApis: Type.Optional(
      Type.Intersect([
        SalesforceDataTransferApiListSchema,
        Type.Any({
          description:
            'The Salesforce APIs that you can have Amazon AppFlow use when your flows transfers data to or from Salesforce.',
        }),
      ]),
    ),
  },
  { ref: 'SalesforceMetadata', description: ' The connector metadata specific to Salesforce. ' },
)

export type SalesforceMetadata = Static<typeof SalesforceMetadataSchema>

export const ServiceNowMetadataSchema = Type.Object(
  {},
  { ref: 'ServiceNowMetadata', description: ' The connector metadata specific to ServiceNow. ' },
)

export type ServiceNowMetadata = Static<typeof ServiceNowMetadataSchema>

export const SingularMetadataSchema = Type.Object(
  {},
  { ref: 'SingularMetadata', description: ' The connector metadata specific to Singular. ' },
)

export type SingularMetadata = Static<typeof SingularMetadataSchema>

export const SlackMetadataSchema = Type.Object(
  {
    oAuthScopes: Type.Optional(
      Type.Intersect([
        OAuthScopeListSchema,
        Type.Any({ description: ' The desired authorization scope for the Slack account. ' }),
      ]),
    ),
  },
  { ref: 'SlackMetadata', description: ' The connector metadata specific to Slack. ' },
)

export type SlackMetadata = Static<typeof SlackMetadataSchema>

export const RegionListSchema = Type.Array(RegionSchema, { ref: 'RegionList' })

export type RegionList = Static<typeof RegionListSchema>

export const SnowflakeMetadataSchema = Type.Object(
  {
    supportedRegions: Type.Optional(
      Type.Intersect([
        RegionListSchema,
        Type.Any({
          description:
            ' Specifies the supported Amazon Web Services Regions when using Snowflake. ',
        }),
      ]),
    ),
  },
  { ref: 'SnowflakeMetadata', description: ' The connector metadata specific to Snowflake. ' },
)

export type SnowflakeMetadata = Static<typeof SnowflakeMetadataSchema>

export const TrendmicroMetadataSchema = Type.Object(
  {},
  { ref: 'TrendmicroMetadata', description: ' The connector metadata specific to Trend Micro. ' },
)

export type TrendmicroMetadata = Static<typeof TrendmicroMetadataSchema>

export const VeevaMetadataSchema = Type.Object(
  {},
  { ref: 'VeevaMetadata', description: ' The connector metadata specific to Veeva. ' },
)

export type VeevaMetadata = Static<typeof VeevaMetadataSchema>

export const ZendeskMetadataSchema = Type.Object(
  {
    oAuthScopes: Type.Optional(
      Type.Intersect([
        OAuthScopeListSchema,
        Type.Any({ description: ' The desired authorization scope for the Zendesk account. ' }),
      ]),
    ),
  },
  { ref: 'ZendeskMetadata', description: ' The connector metadata specific to Zendesk. ' },
)

export type ZendeskMetadata = Static<typeof ZendeskMetadataSchema>

export const EventBridgeMetadataSchema = Type.Object(
  {},
  {
    ref: 'EventBridgeMetadata',
    description: ' The connector metadata specific to Amazon EventBridge. ',
  },
)

export type EventBridgeMetadata = Static<typeof EventBridgeMetadataSchema>

export const UpsolverMetadataSchema = Type.Object(
  {},
  { ref: 'UpsolverMetadata', description: ' The connector metadata specific to Upsolver. ' },
)

export type UpsolverMetadata = Static<typeof UpsolverMetadataSchema>

export const CustomerProfilesMetadataSchema = Type.Object(
  {},
  {
    ref: 'CustomerProfilesMetadata',
    description: ' The connector metadata specific to Amazon Connect Customer Profiles. ',
  },
)

export type CustomerProfilesMetadata = Static<typeof CustomerProfilesMetadataSchema>

export const HoneycodeMetadataSchema = Type.Object(
  {
    oAuthScopes: Type.Optional(
      Type.Intersect([
        OAuthScopeListSchema,
        Type.Any({
          description: ' The desired authorization scope for the Amazon Honeycode account. ',
        }),
      ]),
    ),
  },
  {
    ref: 'HoneycodeMetadata',
    description: ' The connector metadata specific to Amazon Honeycode. ',
  },
)

export type HoneycodeMetadata = Static<typeof HoneycodeMetadataSchema>

export const SAPODataMetadataSchema = Type.Object(
  {},
  { ref: 'SAPODataMetadata', description: ' The connector metadata specific to SAPOData. ' },
)

export type SAPODataMetadata = Static<typeof SAPODataMetadataSchema>

export const PardotMetadataSchema = Type.Object(
  {},
  { ref: 'PardotMetadata', description: 'The connector metadata specific to Salesforce Pardot.' },
)

export type PardotMetadata = Static<typeof PardotMetadataSchema>

export const ConnectorMetadataSchema = Type.Object(
  {
    Amplitude: Type.Optional(
      Type.Intersect([
        AmplitudeMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Amplitude. ' }),
      ]),
    ),
    Datadog: Type.Optional(
      Type.Intersect([
        DatadogMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Datadog. ' }),
      ]),
    ),
    Dynatrace: Type.Optional(
      Type.Intersect([
        DynatraceMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Dynatrace. ' }),
      ]),
    ),
    GoogleAnalytics: Type.Optional(
      Type.Intersect([
        GoogleAnalyticsMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Google Analytics. ' }),
      ]),
    ),
    InforNexus: Type.Optional(
      Type.Intersect([
        InforNexusMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Infor Nexus. ' }),
      ]),
    ),
    Marketo: Type.Optional(
      Type.Intersect([
        MarketoMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Marketo. ' }),
      ]),
    ),
    Redshift: Type.Optional(
      Type.Intersect([
        RedshiftMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Amazon Redshift. ' }),
      ]),
    ),
    S3: Type.Optional(
      Type.Intersect([
        S3MetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Amazon S3. ' }),
      ]),
    ),
    Salesforce: Type.Optional(
      Type.Intersect([
        SalesforceMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Salesforce. ' }),
      ]),
    ),
    ServiceNow: Type.Optional(
      Type.Intersect([
        ServiceNowMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to ServiceNow. ' }),
      ]),
    ),
    Singular: Type.Optional(
      Type.Intersect([
        SingularMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Singular. ' }),
      ]),
    ),
    Slack: Type.Optional(
      Type.Intersect([
        SlackMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Slack. ' }),
      ]),
    ),
    Snowflake: Type.Optional(
      Type.Intersect([
        SnowflakeMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Snowflake. ' }),
      ]),
    ),
    Trendmicro: Type.Optional(
      Type.Intersect([
        TrendmicroMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Trend Micro. ' }),
      ]),
    ),
    Veeva: Type.Optional(
      Type.Intersect([
        VeevaMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Veeva. ' }),
      ]),
    ),
    Zendesk: Type.Optional(
      Type.Intersect([
        ZendeskMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Zendesk. ' }),
      ]),
    ),
    EventBridge: Type.Optional(
      Type.Intersect([
        EventBridgeMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Amazon EventBridge. ' }),
      ]),
    ),
    Upsolver: Type.Optional(
      Type.Intersect([
        UpsolverMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Upsolver. ' }),
      ]),
    ),
    CustomerProfiles: Type.Optional(
      Type.Intersect([
        CustomerProfilesMetadataSchema,
        Type.Any({
          description: ' The connector metadata specific to Amazon Connect Customer Profiles. ',
        }),
      ]),
    ),
    Honeycode: Type.Optional(
      Type.Intersect([
        HoneycodeMetadataSchema,
        Type.Any({ description: ' The connector metadata specific to Amazon Honeycode. ' }),
      ]),
    ),
    SAPOData: Type.Optional(SAPODataMetadataSchema),
    Pardot: Type.Optional(
      Type.Intersect([
        PardotMetadataSchema,
        Type.Any({ description: 'The connector metadata specific to Salesforce Pardot.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectorMetadata',
    description:
      ' A structure to specify connector-specific metadata such as <code>oAuthScopes</code>, <code>supportedRegions</code>, <code>privateLinkServiceUrl</code>, and so on. ',
  },
)

export type ConnectorMetadata = Static<typeof ConnectorMetadataSchema>

export const ConnectorLabelSchema = Type.String({
  ref: 'ConnectorLabel',
  pattern: '[a-zA-Z0-9][\\w!@#.-]+',
  maxLength: 256,
})

export type ConnectorLabel = Static<typeof ConnectorLabelSchema>

export const ConnectorDescriptionSchema = Type.String({
  ref: 'ConnectorDescription',
  pattern: '[\\w!@#\\-.?,\\s]*',
  maxLength: 2048,
})

export type ConnectorDescription = Static<typeof ConnectorDescriptionSchema>

export const ConnectorOwnerSchema = Type.String({
  ref: 'ConnectorOwner',
  pattern: '.*',
  maxLength: 256,
})

export type ConnectorOwner = Static<typeof ConnectorOwnerSchema>

export const ConnectorNameSchema = Type.String({
  ref: 'ConnectorName',
  pattern: '.*',
  maxLength: 256,
})

export type ConnectorName = Static<typeof ConnectorNameSchema>

export const ConnectorVersionSchema = Type.String({
  ref: 'ConnectorVersion',
  pattern: '\\S+',
  maxLength: 256,
})

export type ConnectorVersion = Static<typeof ConnectorVersionSchema>

export const ARNSchema = Type.String({
  ref: 'ARN',
  pattern: 'arn:aws:.*:.*:[0-9]+:.*',
  maxLength: 512,
})

export type ARN = Static<typeof ARNSchema>

export const ConnectorModeSchema = Type.String({
  ref: 'ConnectorMode',
  pattern: '\\S+',
  maxLength: 256,
})

export type ConnectorMode = Static<typeof ConnectorModeSchema>

export const ConnectorModeListSchema = Type.Array(ConnectorModeSchema, { ref: 'ConnectorModeList' })

export type ConnectorModeList = Static<typeof ConnectorModeListSchema>

export const TokenUrlListSchema = Type.Array(TokenUrlSchema, { ref: 'TokenUrlList' })

export type TokenUrlList = Static<typeof TokenUrlListSchema>

export const AuthCodeUrlListSchema = Type.Array(AuthCodeUrlSchema, { ref: 'AuthCodeUrlList' })

export type AuthCodeUrlList = Static<typeof AuthCodeUrlListSchema>

export const OAuth2GrantTypeSupportedListSchema = Type.Array(OAuth2GrantTypeSchema, {
  ref: 'OAuth2GrantTypeSupportedList',
})

export type OAuth2GrantTypeSupportedList = Static<typeof OAuth2GrantTypeSupportedListSchema>

export const LabelSchema = Type.String({ ref: 'Label', pattern: '.*', maxLength: 128 })

export type Label = Static<typeof LabelSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '[\\s\\w/!@#+=.-]*',
  maxLength: 1024,
})

export type Description = Static<typeof DescriptionSchema>

export const ConnectorSuppliedValueSchema = Type.String({
  ref: 'ConnectorSuppliedValue',
  pattern: '\\S+',
  maxLength: 256,
})

export type ConnectorSuppliedValue = Static<typeof ConnectorSuppliedValueSchema>

export const ConnectorSuppliedValueListSchema = Type.Array(ConnectorSuppliedValueSchema, {
  ref: 'ConnectorSuppliedValueList',
})

export type ConnectorSuppliedValueList = Static<typeof ConnectorSuppliedValueListSchema>

export const OAuth2CustomPropTypeSchema = Type.Union(
  [Type.Literal('TOKEN_URL'), Type.Literal('AUTH_URL')],
  { ref: 'OAuth2CustomPropType' },
)

export type OAuth2CustomPropType = Static<typeof OAuth2CustomPropTypeSchema>

export const OAuth2CustomParameterSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description: 'The key of the custom parameter required for OAuth 2.0 authentication.',
        }),
      ]),
    ),
    isRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the custom parameter for OAuth 2.0 authentication is required.',
        }),
      ]),
    ),
    label: Type.Optional(
      Type.Intersect([
        LabelSchema,
        Type.Any({
          description: 'The label of the custom parameter used for OAuth 2.0 authentication.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description about the custom parameter used for OAuth 2.0 authentication.',
        }),
      ]),
    ),
    isSensitiveField: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether this authentication custom parameter is a sensitive field.',
        }),
      ]),
    ),
    connectorSuppliedValues: Type.Optional(
      Type.Intersect([
        ConnectorSuppliedValueListSchema,
        Type.Any({
          description:
            'Contains default values for this authentication parameter that are supplied by the connector.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        OAuth2CustomPropTypeSchema,
        Type.Any({
          description: 'Indicates whether custom parameter is used with TokenUrl or AuthUrl.',
        }),
      ]),
    ),
  },
  {
    ref: 'OAuth2CustomParameter',
    description: 'Custom parameter required for OAuth 2.0 authentication.',
  },
)

export type OAuth2CustomParameter = Static<typeof OAuth2CustomParameterSchema>

export const OAuth2CustomPropertiesListSchema = Type.Array(OAuth2CustomParameterSchema, {
  ref: 'OAuth2CustomPropertiesList',
})

export type OAuth2CustomPropertiesList = Static<typeof OAuth2CustomPropertiesListSchema>

export const OAuth2DefaultsSchema = Type.Object(
  {
    oauthScopes: Type.Optional(
      Type.Intersect([
        OAuthScopeListSchema,
        Type.Any({ description: 'OAuth 2.0 scopes that the connector supports.' }),
      ]),
    ),
    tokenUrls: Type.Optional(
      Type.Intersect([
        TokenUrlListSchema,
        Type.Any({ description: 'Token URLs that can be used for OAuth 2.0 authentication.' }),
      ]),
    ),
    authCodeUrls: Type.Optional(
      Type.Intersect([
        AuthCodeUrlListSchema,
        Type.Any({ description: 'Auth code URLs that can be used for OAuth 2.0 authentication.' }),
      ]),
    ),
    oauth2GrantTypesSupported: Type.Optional(
      Type.Intersect([
        OAuth2GrantTypeSupportedListSchema,
        Type.Any({ description: 'OAuth 2.0 grant types supported by the connector.' }),
      ]),
    ),
    oauth2CustomProperties: Type.Optional(
      Type.Intersect([
        OAuth2CustomPropertiesListSchema,
        Type.Any({
          description: 'List of custom parameters required for OAuth 2.0 authentication.',
        }),
      ]),
    ),
  },
  {
    ref: 'OAuth2Defaults',
    description: 'Contains the default values required for OAuth 2.0 authentication.',
  },
)

export type OAuth2Defaults = Static<typeof OAuth2DefaultsSchema>

export const AuthParameterSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description: 'The authentication key required to authenticate with the connector.',
        }),
      ]),
    ),
    isRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether this authentication parameter is required.' }),
      ]),
    ),
    label: Type.Optional(
      Type.Intersect([
        LabelSchema,
        Type.Any({ description: 'Label used for authentication parameter.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description about the authentication parameter.' }),
      ]),
    ),
    isSensitiveField: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether this authentication parameter is a sensitive field.',
        }),
      ]),
    ),
    connectorSuppliedValues: Type.Optional(
      Type.Intersect([
        ConnectorSuppliedValueListSchema,
        Type.Any({
          description:
            'Contains default values for this authentication parameter that are supplied by the connector.',
        }),
      ]),
    ),
  },
  { ref: 'AuthParameter', description: 'Information about required authentication parameters.' },
)

export type AuthParameter = Static<typeof AuthParameterSchema>

export const AuthParameterListSchema = Type.Array(AuthParameterSchema, { ref: 'AuthParameterList' })

export type AuthParameterList = Static<typeof AuthParameterListSchema>

export const CustomAuthConfigSchema = Type.Object(
  {
    customAuthenticationType: Type.Optional(
      Type.Intersect([
        CustomAuthenticationTypeSchema,
        Type.Any({ description: 'The authentication type that the custom connector uses.' }),
      ]),
    ),
    authParameters: Type.Optional(
      Type.Intersect([
        AuthParameterListSchema,
        Type.Any({
          description: 'Information about authentication parameters required for authentication.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomAuthConfig',
    description: 'Configuration information required for custom authentication.',
  },
)

export type CustomAuthConfig = Static<typeof CustomAuthConfigSchema>

export const CustomAuthConfigListSchema = Type.Array(CustomAuthConfigSchema, {
  ref: 'CustomAuthConfigList',
})

export type CustomAuthConfigList = Static<typeof CustomAuthConfigListSchema>

export const AuthenticationConfigSchema = Type.Object(
  {
    isBasicAuthSupported: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether basic authentication is supported by the connector.',
        }),
      ]),
    ),
    isApiKeyAuthSupported: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether API key authentication is supported by the connector',
        }),
      ]),
    ),
    isOAuth2Supported: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether OAuth 2.0 authentication is supported by the connector.',
        }),
      ]),
    ),
    isCustomAuthSupported: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether custom authentication is supported by the connector',
        }),
      ]),
    ),
    oAuth2Defaults: Type.Optional(
      Type.Intersect([
        OAuth2DefaultsSchema,
        Type.Any({
          description: 'Contains the default values required for OAuth 2.0 authentication.',
        }),
      ]),
    ),
    customAuthConfigs: Type.Optional(
      Type.Intersect([
        CustomAuthConfigListSchema,
        Type.Any({ description: 'Contains information required for custom authentication.' }),
      ]),
    ),
  },
  {
    ref: 'AuthenticationConfig',
    description:
      'Contains information about the authentication config that the connector supports.',
  },
)

export type AuthenticationConfig = Static<typeof AuthenticationConfigSchema>

export const ConnectorRuntimeSettingDataTypeSchema = Type.String({
  ref: 'ConnectorRuntimeSettingDataType',
  pattern: '\\S+',
  maxLength: 256,
})

export type ConnectorRuntimeSettingDataType = Static<typeof ConnectorRuntimeSettingDataTypeSchema>

export const ConnectorRuntimeSettingScopeSchema = Type.String({
  ref: 'ConnectorRuntimeSettingScope',
  pattern: '\\S+',
  maxLength: 256,
})

export type ConnectorRuntimeSettingScope = Static<typeof ConnectorRuntimeSettingScopeSchema>

export const ConnectorSuppliedValueOptionListSchema = Type.Array(ConnectorSuppliedValueSchema, {
  ref: 'ConnectorSuppliedValueOptionList',
})

export type ConnectorSuppliedValueOptionList = Static<typeof ConnectorSuppliedValueOptionListSchema>

export const ConnectorRuntimeSettingSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description: 'Contains value information about the connector runtime setting.',
        }),
      ]),
    ),
    dataType: Type.Optional(
      Type.Intersect([
        ConnectorRuntimeSettingDataTypeSchema,
        Type.Any({ description: 'Data type of the connector runtime setting.' }),
      ]),
    ),
    isRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether this connector runtime setting is required.' }),
      ]),
    ),
    label: Type.Optional(
      Type.Intersect([
        LabelSchema,
        Type.Any({ description: 'A label used for connector runtime setting.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description about the connector runtime setting.' }),
      ]),
    ),
    scope: Type.Optional(
      Type.Intersect([
        ConnectorRuntimeSettingScopeSchema,
        Type.Any({ description: 'Indicates the scope of the connector runtime setting.' }),
      ]),
    ),
    connectorSuppliedValueOptions: Type.Optional(
      Type.Intersect([
        ConnectorSuppliedValueOptionListSchema,
        Type.Any({
          description:
            'Contains default values for the connector runtime setting that are supplied by the connector.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectorRuntimeSetting',
    description:
      'Contains information about the connector runtime settings that are required for flow execution.',
  },
)

export type ConnectorRuntimeSetting = Static<typeof ConnectorRuntimeSettingSchema>

export const ConnectorRuntimeSettingListSchema = Type.Array(ConnectorRuntimeSettingSchema, {
  ref: 'ConnectorRuntimeSettingList',
})

export type ConnectorRuntimeSettingList = Static<typeof ConnectorRuntimeSettingListSchema>

export const SupportedApiVersionSchema = Type.String({
  ref: 'SupportedApiVersion',
  pattern: '\\S+',
  maxLength: 256,
})

export type SupportedApiVersion = Static<typeof SupportedApiVersionSchema>

export const SupportedApiVersionListSchema = Type.Array(SupportedApiVersionSchema, {
  ref: 'SupportedApiVersionList',
})

export type SupportedApiVersionList = Static<typeof SupportedApiVersionListSchema>

export const OperatorsSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('CONTAINS'),
    Type.Literal('BETWEEN'),
    Type.Literal('LESS_THAN_OR_EQUAL_TO'),
    Type.Literal('GREATER_THAN_OR_EQUAL_TO'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('NOT_EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'Operators' },
)

export type Operators = Static<typeof OperatorsSchema>

export const SupportedOperatorListSchema = Type.Array(OperatorsSchema, {
  ref: 'SupportedOperatorList',
})

export type SupportedOperatorList = Static<typeof SupportedOperatorListSchema>

export const SupportedWriteOperationListSchema = Type.Array(WriteOperationTypeSchema, {
  ref: 'SupportedWriteOperationList',
})

export type SupportedWriteOperationList = Static<typeof SupportedWriteOperationListSchema>

export const ConnectorProvisioningTypeSchema = Type.Literal('LAMBDA', {
  ref: 'ConnectorProvisioningType',
  description: 'The type of provisioning that the connector supports, such as Lambda.',
})

export type ConnectorProvisioningType = Static<typeof ConnectorProvisioningTypeSchema>

export const LambdaConnectorProvisioningConfigSchema = Type.Object(
  {
    lambdaArn: Type.Intersect([
      ARNSchema,
      Type.Any({ description: 'Lambda ARN of the connector being registered.' }),
    ]),
  },
  {
    ref: 'LambdaConnectorProvisioningConfig',
    description:
      'Contains information about the configuration of the lambda which is being registered as the connector.',
  },
)

export type LambdaConnectorProvisioningConfig = Static<
  typeof LambdaConnectorProvisioningConfigSchema
>

export const ConnectorProvisioningConfigSchema = Type.Object(
  {
    lambda: Type.Optional(
      Type.Intersect([
        LambdaConnectorProvisioningConfigSchema,
        Type.Any({
          description:
            'Contains information about the configuration of the lambda which is being registered as the connector.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectorProvisioningConfig',
    description: 'Contains information about the configuration of the connector being registered.',
  },
)

export type ConnectorProvisioningConfig = Static<typeof ConnectorProvisioningConfigSchema>

export const LogoURLSchema = Type.String({
  ref: 'LogoURL',
  pattern: '^(https?|ftp|file)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]',
  maxLength: 256,
})

export type LogoURL = Static<typeof LogoURLSchema>

export const RegisteredBySchema = Type.String({
  ref: 'RegisteredBy',
  pattern: '\\S+',
  maxLength: 512,
})

export type RegisteredBy = Static<typeof RegisteredBySchema>

export const ConnectorConfigurationSchema = Type.Object(
  {
    canUseAsSource: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' Specifies whether the connector can be used as a source. ' }),
      ]),
    ),
    canUseAsDestination: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' Specifies whether the connector can be used as a destination. ',
        }),
      ]),
    ),
    supportedDestinationConnectors: Type.Optional(
      Type.Intersect([
        ConnectorTypeListSchema,
        Type.Any({
          description: ' Lists the connectors that are available for use as destinations. ',
        }),
      ]),
    ),
    supportedSchedulingFrequencies: Type.Optional(
      Type.Intersect([
        SchedulingFrequencyTypeListSchema,
        Type.Any({ description: ' Specifies the supported flow frequency for that connector. ' }),
      ]),
    ),
    isPrivateLinkEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' Specifies if PrivateLink is enabled for that connector. ' }),
      ]),
    ),
    isPrivateLinkEndpointUrlRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' Specifies if a PrivateLink endpoint URL is required. ' }),
      ]),
    ),
    supportedTriggerTypes: Type.Optional(
      Type.Intersect([
        TriggerTypeListSchema,
        Type.Any({ description: ' Specifies the supported trigger types for the flow. ' }),
      ]),
    ),
    connectorMetadata: Type.Optional(
      Type.Intersect([
        ConnectorMetadataSchema,
        Type.Any({
          description:
            ' Specifies connector-specific metadata such as <code>oAuthScopes</code>, <code>supportedRegions</code>, <code>privateLinkServiceUrl</code>, and so on. ',
        }),
      ]),
    ),
    connectorType: Type.Optional(
      Type.Intersect([ConnectorTypeSchema, Type.Any({ description: 'The connector type.' })]),
    ),
    connectorLabel: Type.Optional(
      Type.Intersect([
        ConnectorLabelSchema,
        Type.Any({ description: 'The label used for registering the connector.' }),
      ]),
    ),
    connectorDescription: Type.Optional(
      Type.Intersect([
        ConnectorDescriptionSchema,
        Type.Any({ description: 'A description about the connector.' }),
      ]),
    ),
    connectorOwner: Type.Optional(
      Type.Intersect([
        ConnectorOwnerSchema,
        Type.Any({ description: 'The owner who developed the connector.' }),
      ]),
    ),
    connectorName: Type.Optional(
      Type.Intersect([ConnectorNameSchema, Type.Any({ description: 'The connector name.' })]),
    ),
    connectorVersion: Type.Optional(
      Type.Intersect([ConnectorVersionSchema, Type.Any({ description: 'The connector version.' })]),
    ),
    connectorArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the registered connector.' }),
      ]),
    ),
    connectorModes: Type.Optional(
      Type.Intersect([
        ConnectorModeListSchema,
        Type.Any({ description: 'The connection modes that the connector supports.' }),
      ]),
    ),
    authenticationConfig: Type.Optional(
      Type.Intersect([
        AuthenticationConfigSchema,
        Type.Any({ description: 'The authentication config required for the connector.' }),
      ]),
    ),
    connectorRuntimeSettings: Type.Optional(
      Type.Intersect([
        ConnectorRuntimeSettingListSchema,
        Type.Any({ description: 'The required connector runtime settings.' }),
      ]),
    ),
    supportedApiVersions: Type.Optional(
      Type.Intersect([
        SupportedApiVersionListSchema,
        Type.Any({ description: 'A list of API versions that are supported by the connector.' }),
      ]),
    ),
    supportedOperators: Type.Optional(
      Type.Intersect([
        SupportedOperatorListSchema,
        Type.Any({ description: 'A list of operators supported by the connector.' }),
      ]),
    ),
    supportedWriteOperations: Type.Optional(
      Type.Intersect([
        SupportedWriteOperationListSchema,
        Type.Any({ description: 'A list of write operations supported by the connector.' }),
      ]),
    ),
    connectorProvisioningType: Type.Optional(
      Type.Intersect([
        ConnectorProvisioningTypeSchema,
        Type.Any({ description: 'The provisioning type used to register the connector.' }),
      ]),
    ),
    connectorProvisioningConfig: Type.Optional(
      Type.Intersect([
        ConnectorProvisioningConfigSchema,
        Type.Any({ description: 'The configuration required for registering the connector.' }),
      ]),
    ),
    logoURL: Type.Optional(
      Type.Intersect([LogoURLSchema, Type.Any({ description: 'Logo URL of the connector.' })]),
    ),
    registeredAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date on which the connector was registered.' }),
      ]),
    ),
    registeredBy: Type.Optional(
      Type.Intersect([
        RegisteredBySchema,
        Type.Any({ description: 'Information about who registered the connector.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectorConfiguration',
    description: ' The configuration settings related to a given connector. ',
  },
)

export type ConnectorConfiguration = Static<typeof ConnectorConfigurationSchema>

export const DescribeConnectorResponseSchema = Type.Object(
  {
    connectorConfiguration: Type.Optional(
      Type.Intersect([
        ConnectorConfigurationSchema,
        Type.Any({
          description: 'Configuration info of all the connectors that the user requested.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConnectorResponse' },
)

export type DescribeConnectorResponse = Static<typeof DescribeConnectorResponseSchema>

export const IdentifierSchema = Type.String({ ref: 'Identifier', pattern: '\\S+', maxLength: 128 })

export type Identifier = Static<typeof IdentifierSchema>

export const FieldTypeSchema = Type.String({ ref: 'FieldType' })

export type FieldType = Static<typeof FieldTypeSchema>

export const FilterOperatorListSchema = Type.Array(OperatorSchema, { ref: 'FilterOperatorList' })

export type FilterOperatorList = Static<typeof FilterOperatorListSchema>

export const ValueSchema = Type.String({ ref: 'Value', pattern: '\\S+', maxLength: 128 })

export type Value = Static<typeof ValueSchema>

export const SupportedValueListSchema = Type.Array(ValueSchema, { ref: 'SupportedValueList' })

export type SupportedValueList = Static<typeof SupportedValueListSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const RangeSchema = Type.Object(
  {
    maximum: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'Maximum value supported by the field.' }),
      ]),
    ),
    minimum: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'Minimum value supported by the field.' }),
      ]),
    ),
  },
  { ref: 'Range', description: 'The range of values that the property supports.' },
)

export type Range = Static<typeof RangeSchema>

export const FieldTypeDetailsSchema = Type.Object(
  {
    fieldType: Type.Intersect([
      FieldTypeSchema,
      Type.Any({ description: ' The type of field, such as string, integer, date, and so on. ' }),
    ]),
    filterOperators: Type.Intersect([
      FilterOperatorListSchema,
      Type.Any({ description: ' The list of operators supported by a field. ' }),
    ]),
    supportedValues: Type.Optional(
      Type.Intersect([
        SupportedValueListSchema,
        Type.Any({
          description:
            ' The list of values that a field can contain. For example, a Boolean <code>fieldType</code> can have two values: "true" and "false". ',
        }),
      ]),
    ),
    valueRegexPattern: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The regular expression pattern for the field name.' }),
      ]),
    ),
    supportedDateFormat: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date format that the field supports.' }),
      ]),
    ),
    fieldValueRange: Type.Optional(
      Type.Intersect([
        RangeSchema,
        Type.Any({ description: 'The range of values this field can hold.' }),
      ]),
    ),
    fieldLengthRange: Type.Optional(
      Type.Intersect([
        RangeSchema,
        Type.Any({ description: "This is the allowable length range for this field's value." }),
      ]),
    ),
  },
  {
    ref: 'FieldTypeDetails',
    description:
      ' Contains details regarding the supported field type and the operators that can be applied for filtering. ',
  },
)

export type FieldTypeDetails = Static<typeof FieldTypeDetailsSchema>

export const SupportedFieldTypeDetailsSchema = Type.Object(
  {
    v1: Type.Intersect([
      FieldTypeDetailsSchema,
      Type.Any({
        description:
          ' The initial supported version for <code>fieldType</code>. If this is later changed to a different version, v2 will be introduced. ',
      }),
    ]),
  },
  {
    ref: 'SupportedFieldTypeDetails',
    description:
      ' Contains details regarding all the supported <code>FieldTypes</code> and their corresponding <code>filterOperators</code> and <code>supportedValues</code>. ',
  },
)

export type SupportedFieldTypeDetails = Static<typeof SupportedFieldTypeDetailsSchema>

export const SourceFieldPropertiesSchema = Type.Object(
  {
    isRetrievable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' Indicates whether the field can be returned in a search result. ',
        }),
      ]),
    ),
    isQueryable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' Indicates if the field can be queried. ' }),
      ]),
    ),
    isTimestampFieldForIncrementalQueries: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates if this timestamp field can be used for incremental queries.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceFieldProperties',
    description:
      ' The properties that can be applied to a field when the connector is being used as a source. ',
  },
)

export type SourceFieldProperties = Static<typeof SourceFieldPropertiesSchema>

export const DestinationFieldPropertiesSchema = Type.Object(
  {
    isCreatable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' Specifies if the destination field can be created by the current user. ',
        }),
      ]),
    ),
    isNullable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' Specifies if the destination field can have a null value. ' }),
      ]),
    ),
    isUpsertable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies if the flow run can either insert new rows in the destination field if they do not already exist, or update them if they do. ',
        }),
      ]),
    ),
    isUpdatable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies whether the field can be updated during an <code>UPDATE</code> or <code>UPSERT</code> write operation. ',
        }),
      ]),
    ),
    isDefaultedOnCreate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the field can use the default value during a Create operation.',
        }),
      ]),
    ),
    supportedWriteOperations: Type.Optional(
      Type.Intersect([
        SupportedWriteOperationListSchema,
        Type.Any({
          description:
            ' A list of supported write operations. For each write operation listed, this field can be used in <code>idFieldNames</code> when that write operation is present as a destination option. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DestinationFieldProperties',
    description:
      ' The properties that can be applied to a field when connector is being used as a destination. ',
  },
)

export type DestinationFieldProperties = Static<typeof DestinationFieldPropertiesSchema>

export const ConnectorEntityFieldSchema = Type.Object(
  {
    identifier: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: ' The unique identifier of the connector field. ' }),
    ]),
    parentIdentifier: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'The parent identifier of the connector field.' }),
      ]),
    ),
    label: Type.Optional(
      Type.Intersect([
        LabelSchema,
        Type.Any({ description: ' The label applied to a connector entity field. ' }),
      ]),
    ),
    isPrimaryKey: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Booelan value that indicates whether this field can be used as a primary key.',
        }),
      ]),
    ),
    defaultValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Default value that can be assigned to this field.' }),
      ]),
    ),
    isDeprecated: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Booelan value that indicates whether this field is deprecated or not.',
        }),
      ]),
    ),
    supportedFieldTypeDetails: Type.Optional(
      Type.Intersect([
        SupportedFieldTypeDetailsSchema,
        Type.Any({
          description:
            ' Contains details regarding the supported <code>FieldType</code>, including the corresponding <code>filterOperators</code> and <code>supportedValues</code>. ',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' A description of the connector entity field. ' }),
      ]),
    ),
    sourceProperties: Type.Optional(
      Type.Intersect([
        SourceFieldPropertiesSchema,
        Type.Any({
          description:
            ' The properties that can be applied to a field when the connector is being used as a source. ',
        }),
      ]),
    ),
    destinationProperties: Type.Optional(
      Type.Intersect([
        DestinationFieldPropertiesSchema,
        Type.Any({
          description:
            ' The properties applied to a field when the connector is being used as a destination. ',
        }),
      ]),
    ),
    customProperties: Type.Optional(
      Type.Intersect([
        CustomPropertiesSchema,
        Type.Any({
          description: 'A map that has specific properties related to the ConnectorEntityField.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectorEntityField',
    description:
      ' Describes the data model of a connector field. For example, for an <i>account</i> entity, the fields would be <i>account name</i>, <i>account ID</i>, and so on. ',
  },
)

export type ConnectorEntityField = Static<typeof ConnectorEntityFieldSchema>

export const ConnectorEntityFieldListSchema = Type.Array(ConnectorEntityFieldSchema, {
  ref: 'ConnectorEntityFieldList',
})

export type ConnectorEntityFieldList = Static<typeof ConnectorEntityFieldListSchema>

export const DescribeConnectorEntityResponseSchema = Type.Object(
  {
    connectorEntityFields: Type.Intersect([
      ConnectorEntityFieldListSchema,
      Type.Any({
        description:
          ' Describes the fields for that connector entity. For example, for an <i>account</i> entity, the fields would be <i>account name</i>, <i>account ID</i>, and so on. ',
      }),
    ]),
  },
  { ref: 'DescribeConnectorEntityResponse' },
)

export type DescribeConnectorEntityResponse = Static<typeof DescribeConnectorEntityResponseSchema>

export const ConnectionModeSchema = Type.Union([Type.Literal('Public'), Type.Literal('Private')], {
  ref: 'ConnectionMode',
})

export type ConnectionMode = Static<typeof ConnectionModeSchema>

export const PrivateConnectionProvisioningStatusSchema = Type.Union(
  [Type.Literal('FAILED'), Type.Literal('PENDING'), Type.Literal('CREATED')],
  { ref: 'PrivateConnectionProvisioningStatus' },
)

export type PrivateConnectionProvisioningStatus = Static<
  typeof PrivateConnectionProvisioningStatusSchema
>

export const PrivateConnectionProvisioningFailureMessageSchema = Type.String({
  ref: 'PrivateConnectionProvisioningFailureMessage',
  pattern: '[\\s\\w/!@#+=.-]*',
  maxLength: 2048,
})

export type PrivateConnectionProvisioningFailureMessage = Static<
  typeof PrivateConnectionProvisioningFailureMessageSchema
>

export const PrivateConnectionProvisioningFailureCauseSchema = Type.Union(
  [
    Type.Literal('CONNECTOR_AUTHENTICATION'),
    Type.Literal('CONNECTOR_SERVER'),
    Type.Literal('INTERNAL_SERVER'),
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('VALIDATION'),
  ],
  { ref: 'PrivateConnectionProvisioningFailureCause' },
)

export type PrivateConnectionProvisioningFailureCause = Static<
  typeof PrivateConnectionProvisioningFailureCauseSchema
>

export const PrivateConnectionProvisioningStateSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        PrivateConnectionProvisioningStatusSchema,
        Type.Any({ description: ' Specifies the private connection provisioning status. ' }),
      ]),
    ),
    failureMessage: Type.Optional(
      Type.Intersect([
        PrivateConnectionProvisioningFailureMessageSchema,
        Type.Any({
          description: ' Specifies the private connection provisioning failure reason. ',
        }),
      ]),
    ),
    failureCause: Type.Optional(
      Type.Intersect([
        PrivateConnectionProvisioningFailureCauseSchema,
        Type.Any({ description: ' Specifies the private connection provisioning failure cause. ' }),
      ]),
    ),
  },
  {
    ref: 'PrivateConnectionProvisioningState',
    description: ' Specifies the private connection provisioning state. ',
  },
)

export type PrivateConnectionProvisioningState = Static<
  typeof PrivateConnectionProvisioningStateSchema
>

export const ConnectorProfileSchema = Type.Object(
  {
    connectorProfileArn: Type.Optional(
      Type.Intersect([
        ConnectorProfileArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the connector profile. ' }),
      ]),
    ),
    connectorProfileName: Type.Optional(
      Type.Intersect([
        ConnectorProfileNameSchema,
        Type.Any({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        }),
      ]),
    ),
    connectorType: Type.Optional(
      Type.Intersect([
        ConnectorTypeSchema,
        Type.Any({
          description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
        }),
      ]),
    ),
    connectorLabel: Type.Optional(
      Type.Intersect([
        ConnectorLabelSchema,
        Type.Any({ description: 'The label for the connector profile being created.' }),
      ]),
    ),
    connectionMode: Type.Optional(
      Type.Intersect([
        ConnectionModeSchema,
        Type.Any({
          description: ' Indicates the connection mode and if it is public or private. ',
        }),
      ]),
    ),
    credentialsArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description: ' The Amazon Resource Name (ARN) of the connector profile credentials. ',
        }),
      ]),
    ),
    connectorProfileProperties: Type.Optional(
      Type.Intersect([
        ConnectorProfilePropertiesSchema,
        Type.Any({
          description: ' The connector-specific properties of the profile configuration. ',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' Specifies when the connector profile was created. ' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' Specifies when the connector profile was last updated. ' }),
      ]),
    ),
    privateConnectionProvisioningState: Type.Optional(
      Type.Intersect([
        PrivateConnectionProvisioningStateSchema,
        Type.Any({ description: ' Specifies the private connection provisioning state. ' }),
      ]),
    ),
  },
  {
    ref: 'ConnectorProfile',
    description:
      ' Describes an instance of a connector. This includes the provided name, credentials ARN, connection-mode, and so on. To keep the API intuitive and extensible, the fields that are common to all types of connector profiles are explicitly specified at the top level. The rest of the connector-specific properties are available via the <code>connectorProfileProperties</code> field. ',
  },
)

export type ConnectorProfile = Static<typeof ConnectorProfileSchema>

export const ConnectorProfileDetailListSchema = Type.Array(ConnectorProfileSchema, {
  ref: 'ConnectorProfileDetailList',
})

export type ConnectorProfileDetailList = Static<typeof ConnectorProfileDetailListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', pattern: '\\S+', maxLength: 2048 })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeConnectorProfilesResponseSchema = Type.Object(
  {
    connectorProfileDetails: Type.Optional(
      Type.Intersect([
        ConnectorProfileDetailListSchema,
        Type.Any({
          description:
            ' Returns information about the connector profiles associated with the flow. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' The pagination token for the next page of data. If <code>nextToken=null</code>, this means that all records have been fetched. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConnectorProfilesResponse' },
)

export type DescribeConnectorProfilesResponse = Static<
  typeof DescribeConnectorProfilesResponseSchema
>

export const ConnectorConfigurationsMapSchema = Type.Record(
  Type.String(),
  ConnectorConfigurationSchema,
  { ref: 'ConnectorConfigurationsMap' },
)

export type ConnectorConfigurationsMap = Static<typeof ConnectorConfigurationsMapSchema>

export const ApplicationTypeSchema = Type.String({
  ref: 'ApplicationType',
  pattern: '\\S+',
  maxLength: 512,
})

export type ApplicationType = Static<typeof ApplicationTypeSchema>

export const ConnectorDetailSchema = Type.Object(
  {
    connectorDescription: Type.Optional(
      Type.Intersect([
        ConnectorDescriptionSchema,
        Type.Any({ description: 'A description about the registered connector.' }),
      ]),
    ),
    connectorName: Type.Optional(
      Type.Intersect([
        ConnectorNameSchema,
        Type.Any({ description: 'The name of the connector.' }),
      ]),
    ),
    connectorOwner: Type.Optional(
      Type.Intersect([
        ConnectorOwnerSchema,
        Type.Any({ description: 'The owner of the connector.' }),
      ]),
    ),
    connectorVersion: Type.Optional(
      Type.Intersect([ConnectorVersionSchema, Type.Any({ description: 'The connector version.' })]),
    ),
    applicationType: Type.Optional(
      Type.Intersect([
        ApplicationTypeSchema,
        Type.Any({ description: 'The application type of the connector.' }),
      ]),
    ),
    connectorType: Type.Optional(
      Type.Intersect([ConnectorTypeSchema, Type.Any({ description: 'The connector type.' })]),
    ),
    connectorLabel: Type.Optional(
      Type.Intersect([
        ConnectorLabelSchema,
        Type.Any({ description: 'A label used for the connector.' }),
      ]),
    ),
    registeredAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the connector was registered.' }),
      ]),
    ),
    registeredBy: Type.Optional(
      Type.Intersect([
        RegisteredBySchema,
        Type.Any({ description: 'The user who registered the connector.' }),
      ]),
    ),
    connectorProvisioningType: Type.Optional(
      Type.Intersect([
        ConnectorProvisioningTypeSchema,
        Type.Any({ description: 'The provisioning type that the connector uses.' }),
      ]),
    ),
    connectorModes: Type.Optional(
      Type.Intersect([
        ConnectorModeListSchema,
        Type.Any({ description: 'The connection mode that the connector supports.' }),
      ]),
    ),
  },
  { ref: 'ConnectorDetail', description: 'Information about the registered connector.' },
)

export type ConnectorDetail = Static<typeof ConnectorDetailSchema>

export const ConnectorListSchema = Type.Array(ConnectorDetailSchema, { ref: 'ConnectorList' })

export type ConnectorList = Static<typeof ConnectorListSchema>

export const DescribeConnectorsResponseSchema = Type.Object(
  {
    connectorConfigurations: Type.Optional(
      Type.Intersect([
        ConnectorConfigurationsMapSchema,
        Type.Any({
          description: ' The configuration that is applied to the connectors used in the flow. ',
        }),
      ]),
    ),
    connectors: Type.Optional(
      Type.Intersect([
        ConnectorListSchema,
        Type.Any({ description: 'Information about the connectors supported in Amazon AppFlow.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: ' The pagination token for the next page of data. ' }),
      ]),
    ),
  },
  { ref: 'DescribeConnectorsResponse' },
)

export type DescribeConnectorsResponse = Static<typeof DescribeConnectorsResponseSchema>

export const FlowDescriptionSchema = Type.String({
  ref: 'FlowDescription',
  pattern: '[\\w!@#\\-.?,\\s]*',
  maxLength: 2048,
})

export type FlowDescription = Static<typeof FlowDescriptionSchema>

export const FlowNameSchema = Type.String({
  ref: 'FlowName',
  pattern: '[a-zA-Z0-9][\\w!@#.-]+',
  maxLength: 256,
})

export type FlowName = Static<typeof FlowNameSchema>

export const KMSArnSchema = Type.String({
  ref: 'KMSArn',
  pattern: 'arn:aws:kms:.*:[0-9]+:.*',
  minLength: 20,
  maxLength: 2048,
})

export type KMSArn = Static<typeof KMSArnSchema>

export const FlowStatusMessageSchema = Type.String({
  ref: 'FlowStatusMessage',
  pattern: '[\\s\\w/!@#+=.-]*',
  maxLength: 2048,
})

export type FlowStatusMessage = Static<typeof FlowStatusMessageSchema>

export const SourceFlowConfigSchema = Type.Object(
  {
    connectorType: Type.Intersect([
      ConnectorTypeSchema,
      Type.Any({
        description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
      }),
    ]),
    apiVersion: Type.Optional(
      Type.Intersect([
        ApiVersionSchema,
        Type.Any({
          description: "The API version of the connector when it's used as a source in the flow.",
        }),
      ]),
    ),
    connectorProfileName: Type.Optional(
      Type.Intersect([
        ConnectorProfileNameSchema,
        Type.Any({
          description:
            ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
        }),
      ]),
    ),
    sourceConnectorProperties: Type.Intersect([
      SourceConnectorPropertiesSchema,
      Type.Any({
        description:
          ' Specifies the information that is required to query a particular source connector. ',
      }),
    ]),
    incrementalPullConfig: Type.Optional(
      Type.Intersect([
        IncrementalPullConfigSchema,
        Type.Any({
          description:
            ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceFlowConfig',
    description:
      ' Contains information about the configuration of the source connector used in the flow. ',
  },
)

export type SourceFlowConfig = Static<typeof SourceFlowConfigSchema>

export const DestinationFlowConfigListSchema = Type.Array(DestinationFlowConfigSchema, {
  ref: 'DestinationFlowConfigList',
})

export type DestinationFlowConfigList = Static<typeof DestinationFlowConfigListSchema>

export const MostRecentExecutionMessageSchema = Type.String({
  ref: 'MostRecentExecutionMessage',
  pattern: '[\\w!@#\\-.?,\\s]*',
  maxLength: 2048,
})

export type MostRecentExecutionMessage = Static<typeof MostRecentExecutionMessageSchema>

export const ExecutionStatusSchema = Type.Union(
  [Type.Literal('InProgress'), Type.Literal('Successful'), Type.Literal('Error')],
  { ref: 'ExecutionStatus' },
)

export type ExecutionStatus = Static<typeof ExecutionStatusSchema>

export const ExecutionDetailsSchema = Type.Object(
  {
    mostRecentExecutionMessage: Type.Optional(
      Type.Intersect([
        MostRecentExecutionMessageSchema,
        Type.Any({ description: ' Describes the details of the most recent flow run. ' }),
      ]),
    ),
    mostRecentExecutionTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' Specifies the time of the most recent flow run. ' }),
      ]),
    ),
    mostRecentExecutionStatus: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({ description: ' Specifies the status of the most recent flow run. ' }),
      ]),
    ),
  },
  {
    ref: 'ExecutionDetails',
    description:
      ' Describes the details of the flow run, including the timestamp, status, and message. ',
  },
)

export type ExecutionDetails = Static<typeof ExecutionDetailsSchema>

export const TriggerConfigSchema = Type.Object(
  {
    triggerType: Type.Intersect([
      TriggerTypeSchema,
      Type.Any({
        description:
          ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
      }),
    ]),
    triggerProperties: Type.Optional(
      Type.Intersect([
        TriggerPropertiesSchema,
        Type.Any({
          description:
            ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TriggerConfig',
    description:
      ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
  },
)

export type TriggerConfig = Static<typeof TriggerConfigSchema>

export const TasksSchema = Type.Array(TaskSchema, { ref: 'Tasks' })

export type Tasks = Static<typeof TasksSchema>

export const CreatedBySchema = Type.String({ ref: 'CreatedBy', pattern: '\\S+', maxLength: 256 })

export type CreatedBy = Static<typeof CreatedBySchema>

export const UpdatedBySchema = Type.String({ ref: 'UpdatedBy', pattern: '\\S+', maxLength: 256 })

export type UpdatedBy = Static<typeof UpdatedBySchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 0,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const MetadataCatalogConfigSchema = Type.Object(
  {
    glueDataCatalog: Type.Optional(
      Type.Intersect([
        GlueDataCatalogConfigSchema,
        Type.Any({
          description:
            'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetadataCatalogConfig',
    description:
      'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
  },
)

export type MetadataCatalogConfig = Static<typeof MetadataCatalogConfigSchema>

export const CatalogTypeSchema = Type.Literal('GLUE', { ref: 'CatalogType' })

export type CatalogType = Static<typeof CatalogTypeSchema>

export const RegistrationOutputSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Explains the status of the registration attempt from Amazon AppFlow. If the attempt fails, the message explains why.',
        }),
      ]),
    ),
    result: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Indicates the number of resources that Amazon AppFlow created or updated. Possible resources include metadata tables and data partitions.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description: 'Indicates the status of the registration attempt from Amazon AppFlow.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegistrationOutput',
    description:
      "<p>Describes the status of an attempt from Amazon AppFlow to register a resource.</p> <p>When you run a flow that you've configured to use a metadata catalog, Amazon AppFlow registers a metadata table and data partitions with that catalog. This operation provides the status of that registration attempt. The operation also indicates how many related resources Amazon AppFlow created or updated.</p>",
  },
)

export type RegistrationOutput = Static<typeof RegistrationOutputSchema>

export const MetadataCatalogDetailSchema = Type.Object(
  {
    catalogType: Type.Optional(
      Type.Intersect([
        CatalogTypeSchema,
        Type.Any({
          description:
            '<p>The type of metadata catalog that Amazon AppFlow used for the associated flow run. This parameter returns the following value:</p> <dl> <dt>GLUE</dt> <dd> <p>The metadata catalog is provided by the Glue Data Catalog. Glue includes the Glue Data Catalog as a component.</p> </dd> </dl>',
        }),
      ]),
    ),
    tableName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the table that stores the metadata for the associated flow run. The table stores metadata that represents the data that the flow transferred. Amazon AppFlow stores the table in the metadata catalog.',
        }),
      ]),
    ),
    tableRegistrationOutput: Type.Optional(
      Type.Intersect([
        RegistrationOutputSchema,
        Type.Any({
          description:
            'Describes the status of the attempt from Amazon AppFlow to register the metadata table with the metadata catalog. Amazon AppFlow creates or updates this table for the associated flow run.',
        }),
      ]),
    ),
    partitionRegistrationOutput: Type.Optional(
      Type.Intersect([
        RegistrationOutputSchema,
        Type.Any({
          description:
            "Describes the status of the attempt from Amazon AppFlow to register the data partitions with the metadata catalog. The data partitions organize the flow output into a hierarchical path, such as a folder path in an S3 bucket. Amazon AppFlow creates the partitions (if they don't already exist) based on your flow configuration.",
        }),
      ]),
    ),
  },
  {
    ref: 'MetadataCatalogDetail',
    description:
      'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
  },
)

export type MetadataCatalogDetail = Static<typeof MetadataCatalogDetailSchema>

export const MetadataCatalogDetailsSchema = Type.Array(MetadataCatalogDetailSchema, {
  ref: 'MetadataCatalogDetails',
})

export type MetadataCatalogDetails = Static<typeof MetadataCatalogDetailsSchema>

export const DescribeFlowResponseSchema = Type.Object(
  {
    flowArn: Type.Optional(
      Type.Intersect([
        FlowArnSchema,
        Type.Any({ description: " The flow's Amazon Resource Name (ARN). " }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        FlowDescriptionSchema,
        Type.Any({ description: ' A description of the flow. ' }),
      ]),
    ),
    flowName: Type.Optional(
      Type.Intersect([
        FlowNameSchema,
        Type.Any({
          description:
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        }),
      ]),
    ),
    kmsArn: Type.Optional(
      Type.Intersect([
        KMSArnSchema,
        Type.Any({
          description:
            " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        }),
      ]),
    ),
    flowStatus: Type.Optional(
      Type.Intersect([
        FlowStatusSchema,
        Type.Any({ description: ' Indicates the current status of the flow. ' }),
      ]),
    ),
    flowStatusMessage: Type.Optional(
      Type.Intersect([
        FlowStatusMessageSchema,
        Type.Any({
          description:
            ' Contains an error message if the flow status is in a suspended or error state. This applies only to scheduled or event-triggered flows. ',
        }),
      ]),
    ),
    sourceFlowConfig: Type.Optional(
      Type.Intersect([
        SourceFlowConfigSchema,
        Type.Any({
          description:
            ' The configuration that controls how Amazon AppFlow retrieves data from the source connector. ',
        }),
      ]),
    ),
    destinationFlowConfigList: Type.Optional(
      Type.Intersect([
        DestinationFlowConfigListSchema,
        Type.Any({
          description:
            ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
        }),
      ]),
    ),
    lastRunExecutionDetails: Type.Optional(
      Type.Intersect([
        ExecutionDetailsSchema,
        Type.Any({ description: ' Describes the details of the most recent flow run. ' }),
      ]),
    ),
    triggerConfig: Type.Optional(
      Type.Intersect([
        TriggerConfigSchema,
        Type.Any({
          description: ' The trigger settings that determine how and when the flow runs. ',
        }),
      ]),
    ),
    tasks: Type.Optional(
      Type.Intersect([
        TasksSchema,
        Type.Any({
          description:
            ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' Specifies when the flow was created. ' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' Specifies when the flow was last updated. ' }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({ description: ' The ARN of the user who created the flow. ' }),
      ]),
    ),
    lastUpdatedBy: Type.Optional(
      Type.Intersect([
        UpdatedBySchema,
        Type.Any({
          description:
            ' Specifies the user name of the account that performed the most recent update. ',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: ' The tags used to organize, track, or control access for your flow. ',
        }),
      ]),
    ),
    metadataCatalogConfig: Type.Optional(
      Type.Intersect([
        MetadataCatalogConfigSchema,
        Type.Any({
          description:
            "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
        }),
      ]),
    ),
    lastRunMetadataCatalogDetails: Type.Optional(
      Type.Intersect([
        MetadataCatalogDetailsSchema,
        Type.Any({
          description:
            'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
        }),
      ]),
    ),
    schemaVersion: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>The version number of your data schema. Amazon AppFlow assigns this version number. The version number increases by one when you change any of the following settings in your flow configuration:</p> <ul> <li> <p>Source-to-destination field mappings</p> </li> <li> <p>Field data types</p> </li> <li> <p>Partition keys</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFlowResponse' },
)

export type DescribeFlowResponse = Static<typeof DescribeFlowResponseSchema>

export const ExecutionIdSchema = Type.String({
  ref: 'ExecutionId',
  pattern: '\\S+',
  maxLength: 256,
})

export type ExecutionId = Static<typeof ExecutionIdSchema>

export const ExecutionMessageSchema = Type.String({
  ref: 'ExecutionMessage',
  pattern: '[\\s\\w/!@#+=.-]*',
  maxLength: 2048,
})

export type ExecutionMessage = Static<typeof ExecutionMessageSchema>

export const ErrorInfoSchema = Type.Object(
  {
    putFailuresCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: ' Specifies the failure count for the attempted flow. ' }),
      ]),
    ),
    executionMessage: Type.Optional(
      Type.Intersect([
        ExecutionMessageSchema,
        Type.Any({ description: ' Specifies the error message that appears if a flow fails. ' }),
      ]),
    ),
  },
  {
    ref: 'ErrorInfo',
    description:
      ' Provides details in the event of a failed flow, including the failure count and the related error messages. ',
  },
)

export type ErrorInfo = Static<typeof ErrorInfoSchema>

export const ExecutionResultSchema = Type.Object(
  {
    errorInfo: Type.Optional(
      Type.Intersect([
        ErrorInfoSchema,
        Type.Any({
          description: ' Provides any error message information related to the flow run. ',
        }),
      ]),
    ),
    bytesProcessed: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: ' The total number of bytes processed by the flow run. ' }),
      ]),
    ),
    bytesWritten: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: ' The total number of bytes written as a result of the flow run. ',
        }),
      ]),
    ),
    recordsProcessed: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: ' The number of records processed in the flow run. ' }),
      ]),
    ),
  },
  { ref: 'ExecutionResult', description: ' Specifies the end result of the flow run. ' },
)

export type ExecutionResult = Static<typeof ExecutionResultSchema>

export const ExecutionRecordSchema = Type.Object(
  {
    executionId: Type.Optional(
      Type.Intersect([
        ExecutionIdSchema,
        Type.Any({ description: ' Specifies the identifier of the given flow run. ' }),
      ]),
    ),
    executionStatus: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description:
            ' Specifies the flow run status and whether it is in progress, has completed successfully, or has failed. ',
        }),
      ]),
    ),
    executionResult: Type.Optional(
      Type.Intersect([
        ExecutionResultSchema,
        Type.Any({ description: ' Describes the result of the given flow run. ' }),
      ]),
    ),
    startedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' Specifies the start time of the flow run. ' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' Specifies the time of the most recent update. ' }),
      ]),
    ),
    dataPullStartTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' The timestamp that determines the first new or updated record to be transferred in the flow run. ',
        }),
      ]),
    ),
    dataPullEndTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' The timestamp that indicates the last new or updated record to be transferred in the flow run. ',
        }),
      ]),
    ),
    metadataCatalogDetails: Type.Optional(
      Type.Intersect([
        MetadataCatalogDetailsSchema,
        Type.Any({
          description:
            'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecutionRecord',
    description: ' Specifies information about the past flow run instances for a given flow. ',
  },
)

export type ExecutionRecord = Static<typeof ExecutionRecordSchema>

export const FlowExecutionListSchema = Type.Array(ExecutionRecordSchema, {
  ref: 'FlowExecutionList',
})

export type FlowExecutionList = Static<typeof FlowExecutionListSchema>

export const DescribeFlowExecutionRecordsResponseSchema = Type.Object(
  {
    flowExecutions: Type.Optional(
      Type.Intersect([
        FlowExecutionListSchema,
        Type.Any({ description: ' Returns a list of all instances when this flow was run. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: ' The pagination token for the next page of data. ' }),
      ]),
    ),
  },
  { ref: 'DescribeFlowExecutionRecordsResponse' },
)

export type DescribeFlowExecutionRecordsResponse = Static<
  typeof DescribeFlowExecutionRecordsResponseSchema
>

export const ConnectorEntitySchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: ' The name of the connector entity. ' }),
    ]),
    label: Type.Optional(
      Type.Intersect([
        LabelSchema,
        Type.Any({ description: ' The label applied to the connector entity. ' }),
      ]),
    ),
    hasNestedEntities: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies whether the connector entity is a parent or a category and has more entities nested underneath it. If another call is made with <code>entitiesPath = "the_current_entity_name_with_hasNestedEntities_true"</code>, then it returns the nested entities underneath it. This provides a way to retrieve all supported entities in a recursive fashion. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectorEntity',
    description:
      ' The high-level entity that can be queried in Amazon AppFlow. For example, a Salesforce entity might be an <i>Account</i> or <i>Opportunity</i>, whereas a ServiceNow entity might be an <i>Incident</i>. ',
  },
)

export type ConnectorEntity = Static<typeof ConnectorEntitySchema>

export const ConnectorEntityListSchema = Type.Array(ConnectorEntitySchema, {
  ref: 'ConnectorEntityList',
})

export type ConnectorEntityList = Static<typeof ConnectorEntityListSchema>

export const ConnectorEntityMapSchema = Type.Record(Type.String(), ConnectorEntityListSchema, {
  ref: 'ConnectorEntityMap',
})

export type ConnectorEntityMap = Static<typeof ConnectorEntityMapSchema>

export const ListConnectorEntitiesResponseSchema = Type.Object(
  {
    connectorEntityMap: Type.Intersect([
      ConnectorEntityMapSchema,
      Type.Any({
        description:
          " The response of <code>ListConnectorEntities</code> lists entities grouped by category. This map's key represents the group name, and its value contains the list of entities belonging to that group. ",
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that you specify in your next <code>ListConnectorEntities</code> operation to get the next page of results in paginated response. The <code>ListConnectorEntities</code> operation provides this token if the response is too big for the page size.',
        }),
      ]),
    ),
  },
  { ref: 'ListConnectorEntitiesResponse' },
)

export type ListConnectorEntitiesResponse = Static<typeof ListConnectorEntitiesResponseSchema>

export const ListConnectorsResponseSchema = Type.Object(
  {
    connectors: Type.Optional(
      Type.Intersect([
        ConnectorListSchema,
        Type.Any({
          description: 'Contains information about the connectors supported by Amazon AppFlow.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token for the next page of data. If nextToken=null, this means that all records have been fetched.',
        }),
      ]),
    ),
  },
  { ref: 'ListConnectorsResponse' },
)

export type ListConnectorsResponse = Static<typeof ListConnectorsResponseSchema>

export const FlowDefinitionSchema = Type.Object(
  {
    flowArn: Type.Optional(
      Type.Intersect([
        FlowArnSchema,
        Type.Any({ description: " The flow's Amazon Resource Name (ARN). " }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        FlowDescriptionSchema,
        Type.Any({ description: ' A user-entered description of the flow. ' }),
      ]),
    ),
    flowName: Type.Optional(
      Type.Intersect([
        FlowNameSchema,
        Type.Any({
          description:
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        }),
      ]),
    ),
    flowStatus: Type.Optional(
      Type.Intersect([
        FlowStatusSchema,
        Type.Any({ description: ' Indicates the current status of the flow. ' }),
      ]),
    ),
    sourceConnectorType: Type.Optional(
      Type.Intersect([
        ConnectorTypeSchema,
        Type.Any({
          description:
            ' Specifies the source connector type, such as Salesforce, Amazon S3, Amplitude, and so on. ',
        }),
      ]),
    ),
    sourceConnectorLabel: Type.Optional(
      Type.Intersect([
        ConnectorLabelSchema,
        Type.Any({ description: 'The label of the source connector in the flow.' }),
      ]),
    ),
    destinationConnectorType: Type.Optional(
      Type.Intersect([
        ConnectorTypeSchema,
        Type.Any({
          description:
            ' Specifies the destination connector type, such as Salesforce, Amazon S3, Amplitude, and so on. ',
        }),
      ]),
    ),
    destinationConnectorLabel: Type.Optional(
      Type.Intersect([
        ConnectorLabelSchema,
        Type.Any({ description: 'The label of the destination connector in the flow.' }),
      ]),
    ),
    triggerType: Type.Optional(
      Type.Intersect([
        TriggerTypeSchema,
        Type.Any({
          description:
            ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' Specifies when the flow was created. ' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' Specifies when the flow was last updated. ' }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({ description: ' The ARN of the user who created the flow. ' }),
      ]),
    ),
    lastUpdatedBy: Type.Optional(
      Type.Intersect([
        UpdatedBySchema,
        Type.Any({
          description: ' Specifies the account user name that most recently updated the flow. ',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: ' The tags used to organize, track, or control access for your flow. ',
        }),
      ]),
    ),
    lastRunExecutionDetails: Type.Optional(
      Type.Intersect([
        ExecutionDetailsSchema,
        Type.Any({ description: ' Describes the details of the most recent flow run. ' }),
      ]),
    ),
  },
  {
    ref: 'FlowDefinition',
    description:
      ' The properties of the flow, such as its source, destination, trigger type, and so on. ',
  },
)

export type FlowDefinition = Static<typeof FlowDefinitionSchema>

export const FlowListSchema = Type.Array(FlowDefinitionSchema, { ref: 'FlowList' })

export type FlowList = Static<typeof FlowListSchema>

export const ListFlowsResponseSchema = Type.Object(
  {
    flows: Type.Optional(
      Type.Intersect([
        FlowListSchema,
        Type.Any({ description: ' The list of flows associated with your account. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: ' The pagination token for next page of data. ' }),
      ]),
    ),
  },
  { ref: 'ListFlowsResponse' },
)

export type ListFlowsResponse = Static<typeof ListFlowsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: ' The tags used to organize, track, or control access for your flow. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const RegisterConnectorResponseSchema = Type.Object(
  {
    connectorArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The ARN of the connector being registered.' }),
      ]),
    ),
  },
  { ref: 'RegisterConnectorResponse' },
)

export type RegisterConnectorResponse = Static<typeof RegisterConnectorResponseSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const StartFlowResponseSchema = Type.Object(
  {
    flowArn: Type.Optional(
      Type.Intersect([
        FlowArnSchema,
        Type.Any({ description: " The flow's Amazon Resource Name (ARN). " }),
      ]),
    ),
    flowStatus: Type.Optional(
      Type.Intersect([
        FlowStatusSchema,
        Type.Any({ description: ' Indicates the current status of the flow. ' }),
      ]),
    ),
    executionId: Type.Optional(
      Type.Intersect([
        ExecutionIdSchema,
        Type.Any({
          description:
            ' Returns the internal execution ID of an on-demand flow when the flow is started. For scheduled or event-triggered flows, this value is null. ',
        }),
      ]),
    ),
  },
  { ref: 'StartFlowResponse' },
)

export type StartFlowResponse = Static<typeof StartFlowResponseSchema>

export const StopFlowResponseSchema = Type.Object(
  {
    flowArn: Type.Optional(
      Type.Intersect([
        FlowArnSchema,
        Type.Any({ description: " The flow's Amazon Resource Name (ARN). " }),
      ]),
    ),
    flowStatus: Type.Optional(
      Type.Intersect([
        FlowStatusSchema,
        Type.Any({ description: ' Indicates the current status of the flow. ' }),
      ]),
    ),
  },
  { ref: 'StopFlowResponse' },
)

export type StopFlowResponse = Static<typeof StopFlowResponseSchema>

export const UnsupportedOperationExceptionSchema = Type.Any({
  ref: 'UnsupportedOperationException',
})

export type UnsupportedOperationException = Static<typeof UnsupportedOperationExceptionSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UnregisterConnectorResponseSchema = Type.Object(
  {},
  { ref: 'UnregisterConnectorResponse' },
)

export type UnregisterConnectorResponse = Static<typeof UnregisterConnectorResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateConnectorProfileResponseSchema = Type.Object(
  {
    connectorProfileArn: Type.Optional(
      Type.Intersect([
        ConnectorProfileArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the connector profile. ' }),
      ]),
    ),
  },
  { ref: 'UpdateConnectorProfileResponse' },
)

export type UpdateConnectorProfileResponse = Static<typeof UpdateConnectorProfileResponseSchema>

export const UpdateConnectorRegistrationResponseSchema = Type.Object(
  {
    connectorArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The ARN of the connector being updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateConnectorRegistrationResponse' },
)

export type UpdateConnectorRegistrationResponse = Static<
  typeof UpdateConnectorRegistrationResponseSchema
>

export const UpdateFlowResponseSchema = Type.Object(
  {
    flowStatus: Type.Optional(
      Type.Intersect([
        FlowStatusSchema,
        Type.Any({ description: 'Indicates the current status of the flow. ' }),
      ]),
    ),
  },
  { ref: 'UpdateFlowResponse' },
)

export type UpdateFlowResponse = Static<typeof UpdateFlowResponseSchema>

export const ClientTokenSchema = Type.String({
  ref: 'ClientToken',
  pattern: '[ -~]+',
  minLength: 1,
  maxLength: 256,
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const ConnectorProfileConfigSchema = Type.Object(
  {
    connectorProfileProperties: Type.Intersect([
      ConnectorProfilePropertiesSchema,
      Type.Any({
        description: ' The connector-specific properties of the profile configuration. ',
      }),
    ]),
    connectorProfileCredentials: Type.Optional(
      Type.Intersect([
        ConnectorProfileCredentialsSchema,
        Type.Any({
          description: ' The connector-specific credentials required by each connector. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectorProfileConfig',
    description:
      ' Defines the connector-specific configuration and credentials for the connector profile. ',
  },
)

export type ConnectorProfileConfig = Static<typeof ConnectorProfileConfigSchema>

export const ConnectorProfileNameListSchema = Type.Array(ConnectorProfileNameSchema, {
  ref: 'ConnectorProfileNameList',
  minItems: 0,
  maxItems: 100,
})

export type ConnectorProfileNameList = Static<typeof ConnectorProfileNameListSchema>

export const CreateConnectorProfileRequestSchema = Type.Object(
  {
    connectorProfileName: Type.Intersect([
      ConnectorProfileNameSchema,
      Type.Any({
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your Amazon Web Services account. ',
      }),
    ]),
    kmsArn: Type.Optional(
      Type.Intersect([
        KMSArnSchema,
        Type.Any({
          description:
            " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        }),
      ]),
    ),
    connectorType: Type.Intersect([
      ConnectorTypeSchema,
      Type.Any({
        description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
      }),
    ]),
    connectorLabel: Type.Optional(
      Type.Intersect([
        ConnectorLabelSchema,
        Type.Any({
          description:
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        }),
      ]),
    ),
    connectionMode: Type.Intersect([
      ConnectionModeSchema,
      Type.Any({
        description:
          ' Indicates the connection mode and specifies whether it is public or private. Private flows use Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without exposing it to the public internet. ',
      }),
    ]),
    connectorProfileConfig: Type.Intersect([
      ConnectorProfileConfigSchema,
      Type.Any({ description: ' Defines the connector-specific configuration and credentials. ' }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateConnectorProfile</code>. The token is active for 8 hours.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateConnectorProfileRequest' },
)

export type CreateConnectorProfileRequest = Static<typeof CreateConnectorProfileRequestSchema>

export const CreateFlowRequestSchema = Type.Object(
  {
    flowName: Type.Intersect([
      FlowNameSchema,
      Type.Any({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        FlowDescriptionSchema,
        Type.Any({ description: ' A description of the flow you want to create. ' }),
      ]),
    ),
    kmsArn: Type.Optional(
      Type.Intersect([
        KMSArnSchema,
        Type.Any({
          description:
            " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        }),
      ]),
    ),
    triggerConfig: Type.Intersect([
      TriggerConfigSchema,
      Type.Any({
        description: ' The trigger settings that determine how and when the flow runs. ',
      }),
    ]),
    sourceFlowConfig: Type.Intersect([
      SourceFlowConfigSchema,
      Type.Any({
        description:
          ' The configuration that controls how Amazon AppFlow retrieves data from the source connector. ',
      }),
    ]),
    destinationFlowConfigList: Type.Intersect([
      DestinationFlowConfigListSchema,
      Type.Any({
        description:
          ' The configuration that controls how Amazon AppFlow places data in the destination connector. ',
      }),
    ]),
    tasks: Type.Intersect([
      TasksSchema,
      Type.Any({
        description:
          ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: ' The tags used to organize, track, or control access for your flow. ',
        }),
      ]),
    ),
    metadataCatalogConfig: Type.Optional(
      Type.Intersect([
        MetadataCatalogConfigSchema,
        Type.Any({
          description:
            "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateFlow</code>. The token is active for 8 hours.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateFlowRequest' },
)

export type CreateFlowRequest = Static<typeof CreateFlowRequestSchema>

export const CredentialsMapKeySchema = Type.String({
  ref: 'CredentialsMapKey',
  pattern: '[\\w]+',
  minLength: 1,
  maxLength: 128,
})

export type CredentialsMapKey = Static<typeof CredentialsMapKeySchema>

export const CustomPropertyKeySchema = Type.String({
  ref: 'CustomPropertyKey',
  pattern: '[\\w]+',
  minLength: 1,
  maxLength: 128,
})

export type CustomPropertyKey = Static<typeof CustomPropertyKeySchema>

export const DeleteConnectorProfileRequestSchema = Type.Object(
  {
    connectorProfileName: Type.Intersect([
      ConnectorProfileNameSchema,
      Type.Any({
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
      }),
    ]),
    forceDelete: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteConnectorProfileRequest' },
)

export type DeleteConnectorProfileRequest = Static<typeof DeleteConnectorProfileRequestSchema>

export const DeleteFlowRequestSchema = Type.Object(
  {
    flowName: Type.Intersect([
      FlowNameSchema,
      Type.Any({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    ]),
    forceDelete: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteFlowRequest' },
)

export type DeleteFlowRequest = Static<typeof DeleteFlowRequestSchema>

export const DescribeConnectorEntityRequestSchema = Type.Object(
  {
    connectorEntityName: Type.Intersect([
      EntityNameSchema,
      Type.Any({ description: ' The entity name for that connector. ' }),
    ]),
    connectorType: Type.Optional(
      Type.Intersect([
        ConnectorTypeSchema,
        Type.Any({
          description:
            ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
        }),
      ]),
    ),
    connectorProfileName: Type.Optional(
      Type.Intersect([
        ConnectorProfileNameSchema,
        Type.Any({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        }),
      ]),
    ),
    apiVersion: Type.Optional(
      Type.Intersect([
        ApiVersionSchema,
        Type.Any({ description: "The version of the API that's used by the connector." }),
      ]),
    ),
  },
  { ref: 'DescribeConnectorEntityRequest' },
)

export type DescribeConnectorEntityRequest = Static<typeof DescribeConnectorEntityRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeConnectorProfilesRequestSchema = Type.Object(
  {
    connectorProfileNames: Type.Optional(
      Type.Intersect([
        ConnectorProfileNameListSchema,
        Type.Any({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        }),
      ]),
    ),
    connectorType: Type.Optional(
      Type.Intersect([
        ConnectorTypeSchema,
        Type.Any({
          description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
        }),
      ]),
    ),
    connectorLabel: Type.Optional(
      Type.Intersect([
        ConnectorLabelSchema,
        Type.Any({
          description:
            'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: ' The pagination token for the next page of data. ' }),
      ]),
    ),
  },
  { ref: 'DescribeConnectorProfilesRequest' },
)

export type DescribeConnectorProfilesRequest = Static<typeof DescribeConnectorProfilesRequestSchema>

export const DescribeConnectorRequestSchema = Type.Object(
  {
    connectorType: Type.Intersect([
      ConnectorTypeSchema,
      Type.Any({
        description:
          'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
      }),
    ]),
    connectorLabel: Type.Optional(
      Type.Intersect([
        ConnectorLabelSchema,
        Type.Any({
          description:
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConnectorRequest' },
)

export type DescribeConnectorRequest = Static<typeof DescribeConnectorRequestSchema>

export const DescribeConnectorsRequestSchema = Type.Object(
  {
    connectorTypes: Type.Optional(
      Type.Intersect([
        ConnectorTypeListSchema,
        Type.Any({
          description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items that should be returned in the result set. The default is 20.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: ' The pagination token for the next page of data. ' }),
      ]),
    ),
  },
  { ref: 'DescribeConnectorsRequest' },
)

export type DescribeConnectorsRequest = Static<typeof DescribeConnectorsRequestSchema>

export const DescribeFlowExecutionRecordsRequestSchema = Type.Object(
  {
    flowName: Type.Intersect([
      FlowNameSchema,
      Type.Any({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: ' The pagination token for the next page of data. ' }),
      ]),
    ),
  },
  { ref: 'DescribeFlowExecutionRecordsRequest' },
)

export type DescribeFlowExecutionRecordsRequest = Static<
  typeof DescribeFlowExecutionRecordsRequestSchema
>

export const DescribeFlowRequestSchema = Type.Object(
  {
    flowName: Type.Intersect([
      FlowNameSchema,
      Type.Any({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    ]),
  },
  { ref: 'DescribeFlowRequest' },
)

export type DescribeFlowRequest = Static<typeof DescribeFlowRequestSchema>

export const EntitiesPathSchema = Type.String({
  ref: 'EntitiesPath',
  pattern: '[\\s\\w/!@#+=,.-]*',
  maxLength: 256,
})

export type EntitiesPath = Static<typeof EntitiesPathSchema>

export const GroupSchema = Type.String({ ref: 'Group', pattern: '\\S+', maxLength: 128 })

export type Group = Static<typeof GroupSchema>

export const ListEntitiesMaxResultsSchema = Type.Integer({
  ref: 'ListEntitiesMaxResults',
  minimum: 1,
  maximum: 10000,
})

export type ListEntitiesMaxResults = Static<typeof ListEntitiesMaxResultsSchema>

export const ListConnectorEntitiesRequestSchema = Type.Object(
  {
    connectorProfileName: Type.Optional(
      Type.Intersect([
        ConnectorProfileNameSchema,
        Type.Any({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
        }),
      ]),
    ),
    connectorType: Type.Optional(
      Type.Intersect([
        ConnectorTypeSchema,
        Type.Any({
          description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
        }),
      ]),
    ),
    entitiesPath: Type.Optional(
      Type.Intersect([
        EntitiesPathSchema,
        Type.Any({
          description:
            ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
        }),
      ]),
    ),
    apiVersion: Type.Optional(
      Type.Intersect([
        ApiVersionSchema,
        Type.Any({ description: "The version of the API that's used by the connector." }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListEntitiesMaxResultsSchema,
        Type.Any({
          description: 'The maximum number of items that the operation returns in the response.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListConnectorEntitiesRequest' },
)

export type ListConnectorEntitiesRequest = Static<typeof ListConnectorEntitiesRequestSchema>

export const ListConnectorsRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations).',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The pagination token for the next page of data.' }),
      ]),
    ),
  },
  { ref: 'ListConnectorsRequest' },
)

export type ListConnectorsRequest = Static<typeof ListConnectorsRequestSchema>

export const ListFlowsRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            ' Specifies the maximum number of items that should be returned in the result set. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: ' The pagination token for next page of data. ' }),
      ]),
    ),
  },
  { ref: 'ListFlowsRequest' },
)

export type ListFlowsRequest = Static<typeof ListFlowsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const OperatorPropertiesKeysSchema = Type.Union(
  [
    Type.Literal('VALUE'),
    Type.Literal('VALUES'),
    Type.Literal('DATA_TYPE'),
    Type.Literal('UPPER_BOUND'),
    Type.Literal('LOWER_BOUND'),
    Type.Literal('SOURCE_DATA_TYPE'),
    Type.Literal('DESTINATION_DATA_TYPE'),
    Type.Literal('VALIDATION_ACTION'),
    Type.Literal('MASK_VALUE'),
    Type.Literal('MASK_LENGTH'),
    Type.Literal('TRUNCATE_LENGTH'),
    Type.Literal('MATH_OPERATION_FIELDS_ORDER'),
    Type.Literal('CONCAT_FORMAT'),
    Type.Literal('SUBFIELD_CATEGORY_MAP'),
    Type.Literal('EXCLUDE_SOURCE_FIELDS_LIST'),
    Type.Literal('INCLUDE_NEW_FIELDS'),
    Type.Literal('ORDERED_PARTITION_KEYS_LIST'),
  ],
  { ref: 'OperatorPropertiesKeys' },
)

export type OperatorPropertiesKeys = Static<typeof OperatorPropertiesKeysSchema>

export const ProfilePropertyKeySchema = Type.String({
  ref: 'ProfilePropertyKey',
  pattern: '[\\w]+',
  minLength: 1,
  maxLength: 128,
})

export type ProfilePropertyKey = Static<typeof ProfilePropertyKeySchema>

export const RegisterConnectorRequestSchema = Type.Object(
  {
    connectorLabel: Type.Optional(
      Type.Intersect([
        ConnectorLabelSchema,
        Type.Any({
          description:
            ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: "A description about the connector that's being registered." }),
      ]),
    ),
    connectorProvisioningType: Type.Optional(
      Type.Intersect([
        ConnectorProvisioningTypeSchema,
        Type.Any({
          description:
            'The provisioning type of the connector. Currently the only supported value is LAMBDA. ',
        }),
      ]),
    ),
    connectorProvisioningConfig: Type.Optional(
      Type.Intersect([
        ConnectorProvisioningConfigSchema,
        Type.Any({
          description:
            'The provisioning type of the connector. Currently the only supported value is LAMBDA.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
        }),
      ]),
    ),
  },
  { ref: 'RegisterConnectorRequest' },
)

export type RegisterConnectorRequest = Static<typeof RegisterConnectorRequestSchema>

export const StartFlowRequestSchema = Type.Object(
  {
    flowName: Type.Intersect([
      FlowNameSchema,
      Type.Any({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>StartFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs for flows that run on a schedule or based on an event. However, the error doesn't occur for flows that run on demand. You set the conditions that initiate your flow for the <code>triggerConfig</code> parameter.</p> <p>If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>StartFlow</code>. The token is active for 8 hours.</p>",
        }),
      ]),
    ),
  },
  { ref: 'StartFlowRequest' },
)

export type StartFlowRequest = Static<typeof StartFlowRequestSchema>

export const StopFlowRequestSchema = Type.Object(
  {
    flowName: Type.Intersect([
      FlowNameSchema,
      Type.Any({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    ]),
  },
  { ref: 'StopFlowRequest' },
)

export type StopFlowRequest = Static<typeof StopFlowRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description: ' The tags used to organize, track, or control access for your flow. ',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UnregisterConnectorRequestSchema = Type.Object(
  {
    connectorLabel: Type.Intersect([
      ConnectorLabelSchema,
      Type.Any({
        description:
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
      }),
    ]),
    forceDelete: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
        }),
      ]),
    ),
  },
  { ref: 'UnregisterConnectorRequest' },
)

export type UnregisterConnectorRequest = Static<typeof UnregisterConnectorRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateConnectorProfileRequestSchema = Type.Object(
  {
    connectorProfileName: Type.Intersect([
      ConnectorProfileNameSchema,
      Type.Any({
        description:
          ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
      }),
    ]),
    connectionMode: Type.Intersect([
      ConnectionModeSchema,
      Type.Any({ description: ' Indicates the connection mode and if it is public or private. ' }),
    ]),
    connectorProfileConfig: Type.Intersect([
      ConnectorProfileConfigSchema,
      Type.Any({
        description: ' Defines the connector-specific profile configuration and credentials. ',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateConnectorProfileRequest' },
)

export type UpdateConnectorProfileRequest = Static<typeof UpdateConnectorProfileRequestSchema>

export const UpdateConnectorRegistrationRequestSchema = Type.Object(
  {
    connectorLabel: Type.Intersect([
      ConnectorLabelSchema,
      Type.Any({
        description:
          'The name of the connector. The name is unique for each connector registration in your AWS account.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: "A description about the update that you're applying to the connector.",
        }),
      ]),
    ),
    connectorProvisioningConfig: Type.Optional(ConnectorProvisioningConfigSchema),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorRegistration</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorRegistration</code>. The token is active for 8 hours.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateConnectorRegistrationRequest' },
)

export type UpdateConnectorRegistrationRequest = Static<
  typeof UpdateConnectorRegistrationRequestSchema
>

export const UpdateFlowRequestSchema = Type.Object(
  {
    flowName: Type.Intersect([
      FlowNameSchema,
      Type.Any({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        FlowDescriptionSchema,
        Type.Any({ description: ' A description of the flow. ' }),
      ]),
    ),
    triggerConfig: Type.Intersect([
      TriggerConfigSchema,
      Type.Any({
        description: ' The trigger settings that determine how and when the flow runs. ',
      }),
    ]),
    sourceFlowConfig: SourceFlowConfigSchema,
    destinationFlowConfigList: Type.Intersect([
      DestinationFlowConfigListSchema,
      Type.Any({
        description:
          ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
      }),
    ]),
    tasks: Type.Intersect([
      TasksSchema,
      Type.Any({
        description:
          ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
      }),
    ]),
    metadataCatalogConfig: Type.Optional(
      Type.Intersect([
        MetadataCatalogConfigSchema,
        Type.Any({
          description:
            "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateFlow</code>. The token is active for 8 hours.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateFlowRequest' },
)

export type UpdateFlowRequest = Static<typeof UpdateFlowRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
