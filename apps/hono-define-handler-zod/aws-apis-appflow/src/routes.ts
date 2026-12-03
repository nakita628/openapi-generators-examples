import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ConnectorProfileArnSchema = z
  .string()
  .regex(/arn:aws:appflow:.*:[0-9]+:.*/)
  .max(512)

export type ConnectorProfileArn = z.infer<typeof ConnectorProfileArnSchema>

export const CreateConnectorProfileResponseSchema = z.object({
  connectorProfileArn: z
    .intersection(
      ConnectorProfileArnSchema,
      z.any().meta({ description: ' The Amazon Resource Name (ARN) of the connector profile. ' }),
    )
    .exactOptional(),
})

export type CreateConnectorProfileResponse = z.infer<typeof CreateConnectorProfileResponseSchema>

export const AmplitudeConnectorProfilePropertiesSchema = z
  .object({})
  .meta({
    description: ' The connector-specific profile properties required when using Amplitude. ',
  })

export type AmplitudeConnectorProfileProperties = z.infer<
  typeof AmplitudeConnectorProfilePropertiesSchema
>

export const InstanceUrlSchema = z.string().regex(/\S+/).max(256)

export type InstanceUrl = z.infer<typeof InstanceUrlSchema>

export const DatadogConnectorProfilePropertiesSchema = z
  .object({
    instanceUrl: z.intersection(
      InstanceUrlSchema,
      z.any().meta({ description: ' The location of the Datadog resource. ' }),
    ),
  })
  .meta({ description: ' The connector-specific profile properties required by Datadog. ' })

export type DatadogConnectorProfileProperties = z.infer<
  typeof DatadogConnectorProfilePropertiesSchema
>

export const DynatraceConnectorProfilePropertiesSchema = z
  .object({
    instanceUrl: z.intersection(
      InstanceUrlSchema,
      z.any().meta({ description: ' The location of the Dynatrace resource. ' }),
    ),
  })
  .meta({ description: ' The connector-specific profile properties required by Dynatrace. ' })

export type DynatraceConnectorProfileProperties = z.infer<
  typeof DynatraceConnectorProfilePropertiesSchema
>

export const GoogleAnalyticsConnectorProfilePropertiesSchema = z
  .object({})
  .meta({
    description: ' The connector-specific profile properties required by Google Analytics. ',
  })

export type GoogleAnalyticsConnectorProfileProperties = z.infer<
  typeof GoogleAnalyticsConnectorProfilePropertiesSchema
>

export const HoneycodeConnectorProfilePropertiesSchema = z
  .object({})
  .meta({
    description: ' The connector-specific properties required when using Amazon Honeycode. ',
  })

export type HoneycodeConnectorProfileProperties = z.infer<
  typeof HoneycodeConnectorProfilePropertiesSchema
>

export const InforNexusConnectorProfilePropertiesSchema = z
  .object({
    instanceUrl: z.intersection(
      InstanceUrlSchema,
      z.any().meta({ description: ' The location of the Infor Nexus resource. ' }),
    ),
  })
  .meta({ description: ' The connector-specific profile properties required by Infor Nexus. ' })

export type InforNexusConnectorProfileProperties = z.infer<
  typeof InforNexusConnectorProfilePropertiesSchema
>

export const MarketoConnectorProfilePropertiesSchema = z
  .object({
    instanceUrl: z.intersection(
      InstanceUrlSchema,
      z.any().meta({ description: ' The location of the Marketo resource. ' }),
    ),
  })
  .meta({ description: ' The connector-specific profile properties required when using Marketo. ' })

export type MarketoConnectorProfileProperties = z.infer<
  typeof MarketoConnectorProfilePropertiesSchema
>

export const DatabaseUrlSchema = z.string().regex(/\S+/).max(512)

export type DatabaseUrl = z.infer<typeof DatabaseUrlSchema>

export const BucketNameSchema = z.string().regex(/\S+/).min(3).max(63)

export type BucketName = z.infer<typeof BucketNameSchema>

export const BucketPrefixSchema = z.string().regex(/.*/).max(512)

export type BucketPrefix = z.infer<typeof BucketPrefixSchema>

export const RoleArnSchema = z
  .string()
  .regex(/arn:aws:iam:.*:[0-9]+:.*/)
  .max(512)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const DataApiRoleArnSchema = z
  .string()
  .regex(/arn:aws:iam:.*:[0-9]+:.*/)
  .max(512)

export type DataApiRoleArn = z.infer<typeof DataApiRoleArnSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ClusterIdentifierSchema = z.string().regex(/\S+/).max(512)

export type ClusterIdentifier = z.infer<typeof ClusterIdentifierSchema>

export const WorkgroupNameSchema = z.string().regex(/\S+/).max(512)

export type WorkgroupName = z.infer<typeof WorkgroupNameSchema>

export const DatabaseNameSchema = z.string().regex(/\S+/).max(512)

export type DatabaseName = z.infer<typeof DatabaseNameSchema>

export const RedshiftConnectorProfilePropertiesSchema = z
  .object({
    databaseUrl: z
      .intersection(
        DatabaseUrlSchema,
        z.any().meta({ description: ' The JDBC URL of the Amazon Redshift cluster. ' }),
      )
      .exactOptional(),
    bucketName: z.intersection(
      BucketNameSchema,
      z.any().meta({ description: ' A name for the associated Amazon S3 bucket. ' }),
    ),
    bucketPrefix: z
      .intersection(
        BucketPrefixSchema,
        z
          .any()
          .meta({
            description:
              ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
          }),
      )
      .exactOptional(),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) of IAM role that grants Amazon Redshift read-only access to Amazon S3. For more information, and for the polices that you attach to this role, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_service-role-policies.html#redshift-access-s3">Allow Amazon Redshift to access your Amazon AppFlow data in Amazon S3</a>.',
        }),
    ),
    dataApiRoleArn: z
      .intersection(
        DataApiRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that permits Amazon AppFlow to access your Amazon Redshift database through the Data API. For more information, and for the polices that you attach to this role, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_service-role-policies.html#access-redshift">Allow Amazon AppFlow to access Amazon Redshift databases with the Data API</a>.',
          }),
      )
      .exactOptional(),
    isRedshiftServerless: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the connector profile defines a connection to an Amazon Redshift Serverless data warehouse.',
          }),
      )
      .exactOptional(),
    clusterIdentifier: z
      .intersection(
        ClusterIdentifierSchema,
        z
          .any()
          .meta({ description: "The unique ID that's assigned to an Amazon Redshift cluster." }),
      )
      .exactOptional(),
    workgroupName: z
      .intersection(
        WorkgroupNameSchema,
        z.any().meta({ description: 'The name of an Amazon Redshift workgroup.' }),
      )
      .exactOptional(),
    databaseName: z
      .intersection(
        DatabaseNameSchema,
        z.any().meta({ description: 'The name of an Amazon Redshift database.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The connector-specific profile properties when using Amazon Redshift. ' })

export type RedshiftConnectorProfileProperties = z.infer<
  typeof RedshiftConnectorProfilePropertiesSchema
>

export const SalesforceConnectorProfilePropertiesSchema = z
  .object({
    instanceUrl: z
      .intersection(
        InstanceUrlSchema,
        z.any().meta({ description: ' The location of the Salesforce resource. ' }),
      )
      .exactOptional(),
    isSandboxEnvironment: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates whether the connector profile applies to a sandbox or production environment. ',
          }),
      )
      .exactOptional(),
    usePrivateLinkForMetadataAndAuthorization: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the connection mode for the connector profile is private, this parameter sets whether Amazon AppFlow uses the private network to send metadata and authorization calls to Salesforce. Amazon AppFlow sends private calls through Amazon Web Services PrivateLink. These calls travel through Amazon Web Services infrastructure without being exposed to the public internet.</p> <p>Set either of the following values:</p> <dl> <dt>true</dt> <dd> <p>Amazon AppFlow sends all calls to Salesforce over the private network.</p> <p>These private calls are:</p> <ul> <li> <p>Calls to get metadata about your Salesforce records. This metadata describes your Salesforce objects and their fields.</p> </li> <li> <p>Calls to get or refresh access tokens that allow Amazon AppFlow to access your Salesforce records.</p> </li> <li> <p>Calls to transfer your Salesforce records as part of a flow run.</p> </li> </ul> </dd> <dt>false</dt> <dd> <p>The default value. Amazon AppFlow sends some calls to Salesforce privately and other calls over the public internet.</p> <p>The public calls are: </p> <ul> <li> <p>Calls to get metadata about your Salesforce records.</p> </li> <li> <p>Calls to get or refresh access tokens.</p> </li> </ul> <p>The private calls are:</p> <ul> <li> <p>Calls to transfer your Salesforce records as part of a flow run.</p> </li> </ul> </dd> </dl>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The connector-specific profile properties required when using Salesforce. ',
  })

export type SalesforceConnectorProfileProperties = z.infer<
  typeof SalesforceConnectorProfilePropertiesSchema
>

export const ServiceNowConnectorProfilePropertiesSchema = z
  .object({
    instanceUrl: z.intersection(
      InstanceUrlSchema,
      z.any().meta({ description: ' The location of the ServiceNow resource. ' }),
    ),
  })
  .meta({
    description: ' The connector-specific profile properties required when using ServiceNow. ',
  })

export type ServiceNowConnectorProfileProperties = z.infer<
  typeof ServiceNowConnectorProfilePropertiesSchema
>

export const SingularConnectorProfilePropertiesSchema = z
  .object({})
  .meta({
    description: ' The connector-specific profile properties required when using Singular. ',
  })

export type SingularConnectorProfileProperties = z.infer<
  typeof SingularConnectorProfilePropertiesSchema
>

export const SlackConnectorProfilePropertiesSchema = z
  .object({
    instanceUrl: z.intersection(
      InstanceUrlSchema,
      z.any().meta({ description: ' The location of the Slack resource. ' }),
    ),
  })
  .meta({ description: ' The connector-specific profile properties required when using Slack. ' })

export type SlackConnectorProfileProperties = z.infer<typeof SlackConnectorProfilePropertiesSchema>

export const WarehouseSchema = z
  .string()
  .regex(/[\s\w\/!@#+=.-]*/)
  .max(512)

export type Warehouse = z.infer<typeof WarehouseSchema>

export const StageSchema = z.string().regex(/\S+/).max(512)

export type Stage = z.infer<typeof StageSchema>

export const PrivateLinkServiceNameSchema = z
  .string()
  .regex(/^$|com.amazonaws.vpce.[\w\/!:@#.\-]+/)
  .max(512)

export type PrivateLinkServiceName = z.infer<typeof PrivateLinkServiceNameSchema>

export const AccountNameSchema = z.string().regex(/\S+/).max(512)

export type AccountName = z.infer<typeof AccountNameSchema>

export const RegionSchema = z.string().regex(/\S+/).max(64)

export type Region = z.infer<typeof RegionSchema>

export const SnowflakeConnectorProfilePropertiesSchema = z
  .object({
    warehouse: z.intersection(
      WarehouseSchema,
      z.any().meta({ description: ' The name of the Snowflake warehouse. ' }),
    ),
    stage: z.intersection(
      StageSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the Amazon S3 stage that was created while setting up an Amazon S3 stage in the Snowflake account. This is written in the following format: &lt; Database&gt;&lt; Schema&gt;&lt;Stage Name&gt;. ',
        }),
    ),
    bucketName: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({ description: ' The name of the Amazon S3 bucket associated with Snowflake. ' }),
    ),
    bucketPrefix: z
      .intersection(
        BucketPrefixSchema,
        z
          .any()
          .meta({
            description:
              ' The bucket path that refers to the Amazon S3 bucket associated with Snowflake. ',
          }),
      )
      .exactOptional(),
    privateLinkServiceName: z
      .intersection(
        PrivateLinkServiceNameSchema,
        z
          .any()
          .meta({
            description:
              ' The Snowflake Private Link service name to be used for private data transfers. ',
          }),
      )
      .exactOptional(),
    accountName: z
      .intersection(AccountNameSchema, z.any().meta({ description: ' The name of the account. ' }))
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z.any().meta({ description: ' The Amazon Web Services Region of the Snowflake account. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The connector-specific profile properties required when using Snowflake. ',
  })

export type SnowflakeConnectorProfileProperties = z.infer<
  typeof SnowflakeConnectorProfilePropertiesSchema
>

export const TrendmicroConnectorProfilePropertiesSchema = z
  .object({})
  .meta({
    description: ' The connector-specific profile properties required when using Trend Micro. ',
  })

export type TrendmicroConnectorProfileProperties = z.infer<
  typeof TrendmicroConnectorProfilePropertiesSchema
>

export const VeevaConnectorProfilePropertiesSchema = z
  .object({
    instanceUrl: z.intersection(
      InstanceUrlSchema,
      z.any().meta({ description: ' The location of the Veeva resource. ' }),
    ),
  })
  .meta({ description: ' The connector-specific profile properties required when using Veeva. ' })

export type VeevaConnectorProfileProperties = z.infer<typeof VeevaConnectorProfilePropertiesSchema>

export const ZendeskConnectorProfilePropertiesSchema = z
  .object({
    instanceUrl: z.intersection(
      InstanceUrlSchema,
      z.any().meta({ description: ' The location of the Zendesk resource. ' }),
    ),
  })
  .meta({ description: ' The connector-specific profile properties required when using Zendesk. ' })

export type ZendeskConnectorProfileProperties = z.infer<
  typeof ZendeskConnectorProfilePropertiesSchema
>

export const ApplicationHostUrlSchema = z
  .string()
  .regex(/^(https?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .max(256)

export type ApplicationHostUrl = z.infer<typeof ApplicationHostUrlSchema>

export const ApplicationServicePathSchema = z.string().regex(/\S+/).max(512)

export type ApplicationServicePath = z.infer<typeof ApplicationServicePathSchema>

export const PortNumberSchema = z.int().min(1).max(65535)

export type PortNumber = z.infer<typeof PortNumberSchema>

export const ClientNumberSchema = z
  .string()
  .regex(/^\d{3}$/)
  .length(3)

export type ClientNumber = z.infer<typeof ClientNumberSchema>

export const LogonLanguageSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_]*$/)
  .max(2)

export type LogonLanguage = z.infer<typeof LogonLanguageSchema>

export const TokenUrlSchema = z
  .string()
  .regex(/^(https?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .max(256)

export type TokenUrl = z.infer<typeof TokenUrlSchema>

export const AuthCodeUrlSchema = z
  .string()
  .regex(/^(https?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .max(256)

export type AuthCodeUrl = z.infer<typeof AuthCodeUrlSchema>

export const OAuthScopeSchema = z.string().regex(/\S+/).max(128)

export type OAuthScope = z.infer<typeof OAuthScopeSchema>

export const OAuthScopeListSchema = z.array(OAuthScopeSchema)

export type OAuthScopeList = z.infer<typeof OAuthScopeListSchema>

export const OAuthPropertiesSchema = z
  .object({
    tokenUrl: z.intersection(
      TokenUrlSchema,
      z
        .any()
        .meta({
          description:
            ' The token url required to fetch access/refresh tokens using authorization code and also to refresh expired access token using refresh token.',
        }),
    ),
    authCodeUrl: z.intersection(
      AuthCodeUrlSchema,
      z
        .any()
        .meta({
          description:
            ' The authorization code url required to redirect to SAP Login Page to fetch authorization code for OAuth type authentication. ',
        }),
    ),
    oAuthScopes: z.intersection(
      OAuthScopeListSchema,
      z.any().meta({ description: ' The OAuth scopes required for OAuth type authentication. ' }),
    ),
  })
  .meta({ description: ' The OAuth properties required for OAuth type authentication. ' })

export type OAuthProperties = z.infer<typeof OAuthPropertiesSchema>

export const SAPODataConnectorProfilePropertiesSchema = z
  .object({
    applicationHostUrl: z.intersection(
      ApplicationHostUrlSchema,
      z.any().meta({ description: ' The location of the SAPOData resource. ' }),
    ),
    applicationServicePath: z.intersection(
      ApplicationServicePathSchema,
      z.any().meta({ description: ' The application path to catalog service. ' }),
    ),
    portNumber: z.intersection(
      PortNumberSchema,
      z.any().meta({ description: ' The port number of the SAPOData instance. ' }),
    ),
    clientNumber: z.intersection(
      ClientNumberSchema,
      z.any().meta({ description: ' The client number for the client creating the connection. ' }),
    ),
    logonLanguage: z
      .intersection(
        LogonLanguageSchema,
        z.any().meta({ description: ' The logon language of SAPOData instance. ' }),
      )
      .exactOptional(),
    privateLinkServiceName: z
      .intersection(
        PrivateLinkServiceNameSchema,
        z
          .any()
          .meta({
            description:
              ' The SAPOData Private Link service name to be used for private data transfers. ',
          }),
      )
      .exactOptional(),
    oAuthProperties: z
      .intersection(
        OAuthPropertiesSchema,
        z
          .any()
          .meta({
            description: ' The SAPOData OAuth properties required for OAuth type authentication. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The connector-specific profile properties required when using SAPOData. ',
  })

export type SAPODataConnectorProfileProperties = z.infer<
  typeof SAPODataConnectorProfilePropertiesSchema
>

export const ProfilePropertyValueSchema = z.string().regex(/\S+/).max(2048)

export type ProfilePropertyValue = z.infer<typeof ProfilePropertyValueSchema>

export const ProfilePropertiesMapSchema = z.record(z.string(), ProfilePropertyValueSchema)

export type ProfilePropertiesMap = z.infer<typeof ProfilePropertiesMapSchema>

export const OAuth2GrantTypeSchema = z.enum(['CLIENT_CREDENTIALS', 'AUTHORIZATION_CODE'])

export type OAuth2GrantType = z.infer<typeof OAuth2GrantTypeSchema>

export const CustomPropertyValueSchema = z.string().regex(/\S+/).max(2048)

export type CustomPropertyValue = z.infer<typeof CustomPropertyValueSchema>

export const TokenUrlCustomPropertiesSchema = z.record(z.string(), CustomPropertyValueSchema)

export type TokenUrlCustomProperties = z.infer<typeof TokenUrlCustomPropertiesSchema>

export const OAuth2PropertiesSchema = z
  .object({
    tokenUrl: z.intersection(
      TokenUrlSchema,
      z.any().meta({ description: 'The token URL required for OAuth 2.0 authentication.' }),
    ),
    oAuth2GrantType: z.intersection(
      OAuth2GrantTypeSchema,
      z
        .any()
        .meta({
          description: 'The OAuth 2.0 grant type used by connector for OAuth 2.0 authentication.',
        }),
    ),
    tokenUrlCustomProperties: z
      .intersection(
        TokenUrlCustomPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Associates your token URL with a map of properties that you define. Use this parameter to provide any additional details that the connector requires to authenticate your request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The OAuth 2.0 properties required for OAuth 2.0 authentication.' })

export type OAuth2Properties = z.infer<typeof OAuth2PropertiesSchema>

export const CustomConnectorProfilePropertiesSchema = z
  .object({
    profileProperties: z
      .intersection(
        ProfilePropertiesMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of properties that are required to create a profile for the custom connector.',
          }),
      )
      .exactOptional(),
    oAuth2Properties: OAuth2PropertiesSchema.exactOptional(),
  })
  .meta({ description: 'The profile properties required by the custom connector.' })

export type CustomConnectorProfileProperties = z.infer<
  typeof CustomConnectorProfilePropertiesSchema
>

export const BusinessUnitIdSchema = z.string().regex(/\S+/).max(18)

export type BusinessUnitId = z.infer<typeof BusinessUnitIdSchema>

export const PardotConnectorProfilePropertiesSchema = z
  .object({
    instanceUrl: z
      .intersection(
        InstanceUrlSchema,
        z.any().meta({ description: 'The location of the Salesforce Pardot resource.' }),
      )
      .exactOptional(),
    isSandboxEnvironment: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the connector profile applies to a sandbox or production environment.',
          }),
      )
      .exactOptional(),
    businessUnitId: z
      .intersection(
        BusinessUnitIdSchema,
        z.any().meta({ description: 'The business unit id of Salesforce Pardot instance.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The connector-specific profile properties required when using Salesforce Pardot.',
  })

export type PardotConnectorProfileProperties = z.infer<
  typeof PardotConnectorProfilePropertiesSchema
>

export const ConnectorProfilePropertiesSchema = z
  .object({
    Amplitude: z
      .intersection(
        AmplitudeConnectorProfilePropertiesSchema,
        z.any().meta({ description: ' The connector-specific properties required by Amplitude. ' }),
      )
      .exactOptional(),
    Datadog: z
      .intersection(
        DatadogConnectorProfilePropertiesSchema,
        z.any().meta({ description: ' The connector-specific properties required by Datadog. ' }),
      )
      .exactOptional(),
    Dynatrace: z
      .intersection(
        DynatraceConnectorProfilePropertiesSchema,
        z.any().meta({ description: ' The connector-specific properties required by Dynatrace. ' }),
      )
      .exactOptional(),
    GoogleAnalytics: z
      .intersection(
        GoogleAnalyticsConnectorProfilePropertiesSchema,
        z
          .any()
          .meta({ description: ' The connector-specific properties required Google Analytics. ' }),
      )
      .exactOptional(),
    Honeycode: z
      .intersection(
        HoneycodeConnectorProfilePropertiesSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific properties required by Amazon Honeycode. ',
          }),
      )
      .exactOptional(),
    InforNexus: z
      .intersection(
        InforNexusConnectorProfilePropertiesSchema,
        z
          .any()
          .meta({ description: ' The connector-specific properties required by Infor Nexus. ' }),
      )
      .exactOptional(),
    Marketo: z
      .intersection(
        MarketoConnectorProfilePropertiesSchema,
        z.any().meta({ description: ' The connector-specific properties required by Marketo. ' }),
      )
      .exactOptional(),
    Redshift: z
      .intersection(
        RedshiftConnectorProfilePropertiesSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific properties required by Amazon Redshift. ',
          }),
      )
      .exactOptional(),
    Salesforce: z
      .intersection(
        SalesforceConnectorProfilePropertiesSchema,
        z
          .any()
          .meta({ description: ' The connector-specific properties required by Salesforce. ' }),
      )
      .exactOptional(),
    ServiceNow: z
      .intersection(
        ServiceNowConnectorProfilePropertiesSchema,
        z
          .any()
          .meta({ description: ' The connector-specific properties required by serviceNow. ' }),
      )
      .exactOptional(),
    Singular: z
      .intersection(
        SingularConnectorProfilePropertiesSchema,
        z.any().meta({ description: ' The connector-specific properties required by Singular. ' }),
      )
      .exactOptional(),
    Slack: z
      .intersection(
        SlackConnectorProfilePropertiesSchema,
        z.any().meta({ description: ' The connector-specific properties required by Slack. ' }),
      )
      .exactOptional(),
    Snowflake: z
      .intersection(
        SnowflakeConnectorProfilePropertiesSchema,
        z.any().meta({ description: ' The connector-specific properties required by Snowflake. ' }),
      )
      .exactOptional(),
    Trendmicro: z
      .intersection(
        TrendmicroConnectorProfilePropertiesSchema,
        z
          .any()
          .meta({ description: ' The connector-specific properties required by Trend Micro. ' }),
      )
      .exactOptional(),
    Veeva: z
      .intersection(
        VeevaConnectorProfilePropertiesSchema,
        z.any().meta({ description: ' The connector-specific properties required by Veeva. ' }),
      )
      .exactOptional(),
    Zendesk: z
      .intersection(
        ZendeskConnectorProfilePropertiesSchema,
        z.any().meta({ description: ' The connector-specific properties required by Zendesk. ' }),
      )
      .exactOptional(),
    SAPOData: SAPODataConnectorProfilePropertiesSchema.exactOptional(),
    CustomConnector: z
      .intersection(
        CustomConnectorProfilePropertiesSchema,
        z.any().meta({ description: 'The properties required by the custom connector.' }),
      )
      .exactOptional(),
    Pardot: z
      .intersection(
        PardotConnectorProfilePropertiesSchema,
        z
          .any()
          .meta({
            description: 'The connector-specific properties required by Salesforce Pardot.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The connector-specific profile properties required by each connector. ' })

export type ConnectorProfileProperties = z.infer<typeof ConnectorProfilePropertiesSchema>

export const ApiKeySchema = z.string().regex(/\S+/).max(256)

export type ApiKey = z.infer<typeof ApiKeySchema>

export const SecretKeySchema = z.string().regex(/\S+/).max(256)

export type SecretKey = z.infer<typeof SecretKeySchema>

export const AmplitudeConnectorProfileCredentialsSchema = z
  .object({
    apiKey: z.intersection(
      ApiKeySchema,
      z
        .any()
        .meta({
          description:
            ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
        }),
    ),
    secretKey: z.intersection(
      SecretKeySchema,
      z.any().meta({ description: ' The Secret Access Key portion of the credentials. ' }),
    ),
  })
  .meta({ description: ' The connector-specific credentials required when using Amplitude. ' })

export type AmplitudeConnectorProfileCredentials = z.infer<
  typeof AmplitudeConnectorProfileCredentialsSchema
>

export const ApplicationKeySchema = z.string().regex(/\S+/).max(512)

export type ApplicationKey = z.infer<typeof ApplicationKeySchema>

export const DatadogConnectorProfileCredentialsSchema = z
  .object({
    apiKey: z.intersection(
      ApiKeySchema,
      z
        .any()
        .meta({
          description:
            ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
        }),
    ),
    applicationKey: z.intersection(
      ApplicationKeySchema,
      z
        .any()
        .meta({
          description:
            ' Application keys, in conjunction with your API key, give you full access to Datadog’s programmatic API. Application keys are associated with the user account that created them. The application key is used to log all requests made to the API. ',
        }),
    ),
  })
  .meta({ description: ' The connector-specific credentials required by Datadog. ' })

export type DatadogConnectorProfileCredentials = z.infer<
  typeof DatadogConnectorProfileCredentialsSchema
>

export const ApiTokenSchema = z.string().regex(/\S+/).max(256)

export type ApiToken = z.infer<typeof ApiTokenSchema>

export const DynatraceConnectorProfileCredentialsSchema = z
  .object({
    apiToken: z.intersection(
      ApiTokenSchema,
      z
        .any()
        .meta({
          description: ' The API tokens used by Dynatrace API to authenticate various API calls. ',
        }),
    ),
  })
  .meta({ description: ' The connector-specific profile credentials required by Dynatrace. ' })

export type DynatraceConnectorProfileCredentials = z.infer<
  typeof DynatraceConnectorProfileCredentialsSchema
>

export const ClientIdSchema = z.string().regex(/\S+/).max(512)

export type ClientId = z.infer<typeof ClientIdSchema>

export const ClientSecretSchema = z.string().regex(/\S+/).max(512)

export type ClientSecret = z.infer<typeof ClientSecretSchema>

export const AccessTokenSchema = z.string().regex(/\S+/).max(4096)

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const RefreshTokenSchema = z.string().regex(/\S+/).max(2048)

export type RefreshToken = z.infer<typeof RefreshTokenSchema>

export const AuthCodeSchema = z.string().regex(/\S+/).max(2048)

export type AuthCode = z.infer<typeof AuthCodeSchema>

export const RedirectUriSchema = z.string().regex(/\S+/).max(512)

export type RedirectUri = z.infer<typeof RedirectUriSchema>

export const ConnectorOAuthRequestSchema = z
  .object({
    authCode: z
      .intersection(
        AuthCodeSchema,
        z
          .any()
          .meta({
            description:
              ' The code provided by the connector when it has been authenticated via the connected app. ',
          }),
      )
      .exactOptional(),
    redirectUri: z
      .intersection(
        RedirectUriSchema,
        z
          .any()
          .meta({
            description:
              ' The URL to which the authentication server redirects the browser after authorization has been granted. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Used by select connectors for which the OAuth workflow is supported, such as Salesforce, Google Analytics, Marketo, Zendesk, and Slack. ',
  })

export type ConnectorOAuthRequest = z.infer<typeof ConnectorOAuthRequestSchema>

export const GoogleAnalyticsConnectorProfileCredentialsSchema = z
  .object({
    clientId: z.intersection(
      ClientIdSchema,
      z.any().meta({ description: ' The identifier for the desired client. ' }),
    ),
    clientSecret: z.intersection(
      ClientSecretSchema,
      z
        .any()
        .meta({
          description:
            ' The client secret used by the OAuth client to authenticate to the authorization server. ',
        }),
    ),
    accessToken: z
      .intersection(
        AccessTokenSchema,
        z
          .any()
          .meta({
            description: ' The credentials used to access protected Google Analytics resources. ',
          }),
      )
      .exactOptional(),
    refreshToken: z
      .intersection(
        RefreshTokenSchema,
        z
          .any()
          .meta({
            description:
              ' The credentials used to acquire new access tokens. This is required only for OAuth2 access tokens, and is not required for OAuth1 access tokens. ',
          }),
      )
      .exactOptional(),
    oAuthRequest: z
      .intersection(
        ConnectorOAuthRequestSchema,
        z
          .any()
          .meta({
            description:
              ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The connector-specific profile credentials required by Google Analytics. ',
  })

export type GoogleAnalyticsConnectorProfileCredentials = z.infer<
  typeof GoogleAnalyticsConnectorProfileCredentialsSchema
>

export const HoneycodeConnectorProfileCredentialsSchema = z
  .object({
    accessToken: z
      .intersection(
        AccessTokenSchema,
        z
          .any()
          .meta({
            description: ' The credentials used to access protected Amazon Honeycode resources. ',
          }),
      )
      .exactOptional(),
    refreshToken: z
      .intersection(
        RefreshTokenSchema,
        z.any().meta({ description: ' The credentials used to acquire new access tokens. ' }),
      )
      .exactOptional(),
    oAuthRequest: ConnectorOAuthRequestSchema.exactOptional(),
  })
  .meta({
    description: ' The connector-specific credentials required when using Amazon Honeycode. ',
  })

export type HoneycodeConnectorProfileCredentials = z.infer<
  typeof HoneycodeConnectorProfileCredentialsSchema
>

export const AccessKeyIdSchema = z.string().regex(/\S+/).max(256)

export type AccessKeyId = z.infer<typeof AccessKeyIdSchema>

export const UsernameSchema = z.string().regex(/\S+/).max(512)

export type Username = z.infer<typeof UsernameSchema>

export const KeySchema = z.string().regex(/\S+/).max(512)

export type Key = z.infer<typeof KeySchema>

export const InforNexusConnectorProfileCredentialsSchema = z
  .object({
    accessKeyId: z.intersection(
      AccessKeyIdSchema,
      z.any().meta({ description: ' The Access Key portion of the credentials. ' }),
    ),
    userId: z.intersection(
      UsernameSchema,
      z.any().meta({ description: ' The identifier for the user. ' }),
    ),
    secretAccessKey: z.intersection(
      KeySchema,
      z.any().meta({ description: ' The secret key used to sign requests. ' }),
    ),
    datakey: z.intersection(
      KeySchema,
      z.any().meta({ description: ' The encryption keys used to encrypt data. ' }),
    ),
  })
  .meta({ description: ' The connector-specific profile credentials required by Infor Nexus. ' })

export type InforNexusConnectorProfileCredentials = z.infer<
  typeof InforNexusConnectorProfileCredentialsSchema
>

export const MarketoConnectorProfileCredentialsSchema = z
  .object({
    clientId: z.intersection(
      ClientIdSchema,
      z.any().meta({ description: ' The identifier for the desired client. ' }),
    ),
    clientSecret: z.intersection(
      ClientSecretSchema,
      z
        .any()
        .meta({
          description:
            ' The client secret used by the OAuth client to authenticate to the authorization server. ',
        }),
    ),
    accessToken: z
      .intersection(
        AccessTokenSchema,
        z
          .any()
          .meta({ description: ' The credentials used to access protected Marketo resources. ' }),
      )
      .exactOptional(),
    oAuthRequest: z
      .intersection(
        ConnectorOAuthRequestSchema,
        z
          .any()
          .meta({
            description:
              ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The connector-specific profile credentials required by Marketo. ' })

export type MarketoConnectorProfileCredentials = z.infer<
  typeof MarketoConnectorProfileCredentialsSchema
>

export const StringSchema = z.string().regex(/.*/).max(2048)

export type String = z.infer<typeof StringSchema>

export const PasswordSchema = z.string().regex(/.*/).max(512)

export type Password = z.infer<typeof PasswordSchema>

export const RedshiftConnectorProfileCredentialsSchema = z
  .object({
    username: z
      .intersection(StringSchema, z.any().meta({ description: ' The name of the user. ' }))
      .exactOptional(),
    password: z
      .intersection(
        PasswordSchema,
        z.any().meta({ description: ' The password that corresponds to the user name. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The connector-specific profile credentials required when using Amazon Redshift. ',
  })

export type RedshiftConnectorProfileCredentials = z.infer<
  typeof RedshiftConnectorProfileCredentialsSchema
>

export const ClientCredentialsArnSchema = z
  .string()
  .regex(/arn:aws:secretsmanager:.*:[0-9]+:.*/)
  .min(20)
  .max(2048)

export type ClientCredentialsArn = z.infer<typeof ClientCredentialsArnSchema>

export const SalesforceConnectorProfileCredentialsSchema = z
  .object({
    accessToken: z
      .intersection(
        AccessTokenSchema,
        z
          .any()
          .meta({
            description: ' The credentials used to access protected Salesforce resources. ',
          }),
      )
      .exactOptional(),
    refreshToken: z
      .intersection(
        RefreshTokenSchema,
        z.any().meta({ description: ' The credentials used to acquire new access tokens. ' }),
      )
      .exactOptional(),
    oAuthRequest: z
      .intersection(
        ConnectorOAuthRequestSchema,
        z
          .any()
          .meta({
            description:
              ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          }),
      )
      .exactOptional(),
    clientCredentialsArn: z
      .intersection(
        ClientCredentialsArnSchema,
        z
          .any()
          .meta({
            description:
              ' The secret manager ARN, which contains the client ID and client secret of the connected app. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The connector-specific profile credentials required when using Salesforce. ',
  })

export type SalesforceConnectorProfileCredentials = z.infer<
  typeof SalesforceConnectorProfileCredentialsSchema
>

export const ServiceNowConnectorProfileCredentialsSchema = z
  .object({
    username: z.intersection(
      UsernameSchema,
      z.any().meta({ description: ' The name of the user. ' }),
    ),
    password: z.intersection(
      PasswordSchema,
      z.any().meta({ description: ' The password that corresponds to the user name. ' }),
    ),
  })
  .meta({
    description: ' The connector-specific profile credentials required when using ServiceNow. ',
  })

export type ServiceNowConnectorProfileCredentials = z.infer<
  typeof ServiceNowConnectorProfileCredentialsSchema
>

export const SingularConnectorProfileCredentialsSchema = z
  .object({
    apiKey: z.intersection(
      ApiKeySchema,
      z
        .any()
        .meta({
          description:
            ' A unique alphanumeric identifier used to authenticate a user, developer, or calling program to your API. ',
        }),
    ),
  })
  .meta({
    description: ' The connector-specific profile credentials required when using Singular. ',
  })

export type SingularConnectorProfileCredentials = z.infer<
  typeof SingularConnectorProfileCredentialsSchema
>

export const SlackConnectorProfileCredentialsSchema = z
  .object({
    clientId: z.intersection(
      ClientIdSchema,
      z.any().meta({ description: ' The identifier for the client. ' }),
    ),
    clientSecret: z.intersection(
      ClientSecretSchema,
      z
        .any()
        .meta({
          description:
            ' The client secret used by the OAuth client to authenticate to the authorization server. ',
        }),
    ),
    accessToken: z
      .intersection(
        AccessTokenSchema,
        z
          .any()
          .meta({ description: ' The credentials used to access protected Slack resources. ' }),
      )
      .exactOptional(),
    oAuthRequest: z
      .intersection(
        ConnectorOAuthRequestSchema,
        z
          .any()
          .meta({
            description:
              ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The connector-specific profile credentials required when using Slack. ' })

export type SlackConnectorProfileCredentials = z.infer<
  typeof SlackConnectorProfileCredentialsSchema
>

export const SnowflakeConnectorProfileCredentialsSchema = z
  .object({
    username: z.intersection(
      UsernameSchema,
      z.any().meta({ description: ' The name of the user. ' }),
    ),
    password: z.intersection(
      PasswordSchema,
      z.any().meta({ description: ' The password that corresponds to the user name. ' }),
    ),
  })
  .meta({
    description: ' The connector-specific profile credentials required when using Snowflake. ',
  })

export type SnowflakeConnectorProfileCredentials = z.infer<
  typeof SnowflakeConnectorProfileCredentialsSchema
>

export const ApiSecretKeySchema = z.string().regex(/\S+/).max(256)

export type ApiSecretKey = z.infer<typeof ApiSecretKeySchema>

export const TrendmicroConnectorProfileCredentialsSchema = z
  .object({
    apiSecretKey: z.intersection(
      ApiSecretKeySchema,
      z.any().meta({ description: ' The Secret Access Key portion of the credentials. ' }),
    ),
  })
  .meta({
    description: ' The connector-specific profile credentials required when using Trend Micro. ',
  })

export type TrendmicroConnectorProfileCredentials = z.infer<
  typeof TrendmicroConnectorProfileCredentialsSchema
>

export const VeevaConnectorProfileCredentialsSchema = z
  .object({
    username: z.intersection(
      UsernameSchema,
      z.any().meta({ description: ' The name of the user. ' }),
    ),
    password: z.intersection(
      PasswordSchema,
      z.any().meta({ description: ' The password that corresponds to the user name. ' }),
    ),
  })
  .meta({ description: ' The connector-specific profile credentials required when using Veeva. ' })

export type VeevaConnectorProfileCredentials = z.infer<
  typeof VeevaConnectorProfileCredentialsSchema
>

export const ZendeskConnectorProfileCredentialsSchema = z
  .object({
    clientId: z.intersection(
      ClientIdSchema,
      z.any().meta({ description: ' The identifier for the desired client. ' }),
    ),
    clientSecret: z.intersection(
      ClientSecretSchema,
      z
        .any()
        .meta({
          description:
            ' The client secret used by the OAuth client to authenticate to the authorization server. ',
        }),
    ),
    accessToken: z
      .intersection(
        AccessTokenSchema,
        z
          .any()
          .meta({ description: ' The credentials used to access protected Zendesk resources. ' }),
      )
      .exactOptional(),
    oAuthRequest: z
      .intersection(
        ConnectorOAuthRequestSchema,
        z
          .any()
          .meta({
            description:
              ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The connector-specific profile credentials required when using Zendesk. ',
  })

export type ZendeskConnectorProfileCredentials = z.infer<
  typeof ZendeskConnectorProfileCredentialsSchema
>

export const BasicAuthCredentialsSchema = z
  .object({
    username: z.intersection(
      UsernameSchema,
      z.any().meta({ description: ' The username to use to connect to a resource. ' }),
    ),
    password: z.intersection(
      PasswordSchema,
      z.any().meta({ description: ' The password to use to connect to a resource.' }),
    ),
  })
  .meta({ description: ' The basic auth credentials required for basic authentication. ' })

export type BasicAuthCredentials = z.infer<typeof BasicAuthCredentialsSchema>

export const OAuthCredentialsSchema = z
  .object({
    clientId: z.intersection(
      ClientIdSchema,
      z.any().meta({ description: ' The identifier for the desired client. ' }),
    ),
    clientSecret: z.intersection(
      ClientSecretSchema,
      z
        .any()
        .meta({
          description:
            ' The client secret used by the OAuth client to authenticate to the authorization server. ',
        }),
    ),
    accessToken: z
      .intersection(
        AccessTokenSchema,
        z
          .any()
          .meta({ description: ' The access token used to access protected SAPOData resources. ' }),
      )
      .exactOptional(),
    refreshToken: z
      .intersection(
        RefreshTokenSchema,
        z.any().meta({ description: ' The refresh token used to refresh expired access token. ' }),
      )
      .exactOptional(),
    oAuthRequest: z
      .intersection(
        ConnectorOAuthRequestSchema,
        z
          .any()
          .meta({
            description:
              ' The OAuth requirement needed to request security tokens from the connector endpoint. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The OAuth credentials required for OAuth type authentication. ' })

export type OAuthCredentials = z.infer<typeof OAuthCredentialsSchema>

export const SAPODataConnectorProfileCredentialsSchema = z
  .object({
    basicAuthCredentials: z
      .intersection(
        BasicAuthCredentialsSchema,
        z.any().meta({ description: ' The SAPOData basic authentication credentials. ' }),
      )
      .exactOptional(),
    oAuthCredentials: z
      .intersection(
        OAuthCredentialsSchema,
        z.any().meta({ description: ' The SAPOData OAuth type authentication credentials. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The connector-specific profile credentials required when using SAPOData. ',
  })

export type SAPODataConnectorProfileCredentials = z.infer<
  typeof SAPODataConnectorProfileCredentialsSchema
>

export const AuthenticationTypeSchema = z.enum(['OAUTH2', 'APIKEY', 'BASIC', 'CUSTOM'])

export type AuthenticationType = z.infer<typeof AuthenticationTypeSchema>

export const OAuth2CredentialsSchema = z
  .object({
    clientId: z
      .intersection(
        ClientIdSchema,
        z.any().meta({ description: 'The identifier for the desired client.' }),
      )
      .exactOptional(),
    clientSecret: z
      .intersection(
        ClientSecretSchema,
        z
          .any()
          .meta({
            description:
              'The client secret used by the OAuth client to authenticate to the authorization server.',
          }),
      )
      .exactOptional(),
    accessToken: z
      .intersection(
        AccessTokenSchema,
        z
          .any()
          .meta({ description: 'The access token used to access the connector on your behalf.' }),
      )
      .exactOptional(),
    refreshToken: z
      .intersection(
        RefreshTokenSchema,
        z.any().meta({ description: 'The refresh token used to refresh an expired access token.' }),
      )
      .exactOptional(),
    oAuthRequest: ConnectorOAuthRequestSchema.exactOptional(),
  })
  .meta({ description: 'The OAuth 2.0 credentials required for OAuth 2.0 authentication.' })

export type OAuth2Credentials = z.infer<typeof OAuth2CredentialsSchema>

export const ApiKeyCredentialsSchema = z
  .object({
    apiKey: z.intersection(
      ApiKeySchema,
      z.any().meta({ description: 'The API key required for API key authentication.' }),
    ),
    apiSecretKey: z
      .intersection(
        ApiSecretKeySchema,
        z.any().meta({ description: 'The API secret key required for API key authentication.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The API key credentials required for API key authentication.' })

export type ApiKeyCredentials = z.infer<typeof ApiKeyCredentialsSchema>

export const CustomAuthenticationTypeSchema = z.string().regex(/\S+/).max(256)

export type CustomAuthenticationType = z.infer<typeof CustomAuthenticationTypeSchema>

export const CredentialsMapValueSchema = z.string().regex(/\S+/).max(2048)

export type CredentialsMapValue = z.infer<typeof CredentialsMapValueSchema>

export const CredentialsMapSchema = z.record(z.string(), CredentialsMapValueSchema)

export type CredentialsMap = z.infer<typeof CredentialsMapSchema>

export const CustomAuthCredentialsSchema = z
  .object({
    customAuthenticationType: z.intersection(
      CustomAuthenticationTypeSchema,
      z.any().meta({ description: 'The custom authentication type that the connector uses.' }),
    ),
    credentialsMap: z
      .intersection(
        CredentialsMapSchema,
        z.any().meta({ description: 'A map that holds custom authentication credentials.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The custom credentials required for custom authentication.' })

export type CustomAuthCredentials = z.infer<typeof CustomAuthCredentialsSchema>

export const CustomConnectorProfileCredentialsSchema = z
  .object({
    authenticationType: z.intersection(
      AuthenticationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The authentication type that the custom connector uses for authenticating while creating a connector profile.',
        }),
    ),
    basic: z
      .intersection(
        BasicAuthCredentialsSchema,
        z
          .any()
          .meta({
            description:
              'The basic credentials that are required for the authentication of the user.',
          }),
      )
      .exactOptional(),
    oauth2: z
      .intersection(
        OAuth2CredentialsSchema,
        z
          .any()
          .meta({
            description: 'The OAuth 2.0 credentials required for the authentication of the user.',
          }),
      )
      .exactOptional(),
    apiKey: z
      .intersection(
        ApiKeyCredentialsSchema,
        z.any().meta({ description: 'The API keys required for the authentication of the user.' }),
      )
      .exactOptional(),
    custom: z
      .intersection(
        CustomAuthCredentialsSchema,
        z
          .any()
          .meta({
            description:
              'If the connector uses the custom authentication mechanism, this holds the required credentials.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The connector-specific profile credentials that are required when using the custom connector.',
  })

export type CustomConnectorProfileCredentials = z.infer<
  typeof CustomConnectorProfileCredentialsSchema
>

export const PardotConnectorProfileCredentialsSchema = z
  .object({
    accessToken: z
      .intersection(
        AccessTokenSchema,
        z
          .any()
          .meta({
            description: 'The credentials used to access protected Salesforce Pardot resources.',
          }),
      )
      .exactOptional(),
    refreshToken: z
      .intersection(
        RefreshTokenSchema,
        z.any().meta({ description: 'The credentials used to acquire new access tokens.' }),
      )
      .exactOptional(),
    oAuthRequest: ConnectorOAuthRequestSchema.exactOptional(),
    clientCredentialsArn: z
      .intersection(
        ClientCredentialsArnSchema,
        z
          .any()
          .meta({
            description:
              'The secret manager ARN, which contains the client ID and client secret of the connected app.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The connector-specific profile credentials required when using Salesforce Pardot.',
  })

export type PardotConnectorProfileCredentials = z.infer<
  typeof PardotConnectorProfileCredentialsSchema
>

export const ConnectorProfileCredentialsSchema = z
  .object({
    Amplitude: z
      .intersection(
        AmplitudeConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required when using Amplitude. ',
          }),
      )
      .exactOptional(),
    Datadog: z
      .intersection(
        DatadogConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required when using Datadog. ',
          }),
      )
      .exactOptional(),
    Dynatrace: z
      .intersection(
        DynatraceConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required when using Dynatrace. ',
          }),
      )
      .exactOptional(),
    GoogleAnalytics: z
      .intersection(
        GoogleAnalyticsConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description:
              ' The connector-specific credentials required when using Google Analytics. ',
          }),
      )
      .exactOptional(),
    Honeycode: z
      .intersection(
        HoneycodeConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description:
              ' The connector-specific credentials required when using Amazon Honeycode. ',
          }),
      )
      .exactOptional(),
    InforNexus: z
      .intersection(
        InforNexusConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required when using Infor Nexus. ',
          }),
      )
      .exactOptional(),
    Marketo: z
      .intersection(
        MarketoConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required when using Marketo. ',
          }),
      )
      .exactOptional(),
    Redshift: z
      .intersection(
        RedshiftConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description:
              ' The connector-specific credentials required when using Amazon Redshift. ',
          }),
      )
      .exactOptional(),
    Salesforce: z
      .intersection(
        SalesforceConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required when using Salesforce. ',
          }),
      )
      .exactOptional(),
    ServiceNow: z
      .intersection(
        ServiceNowConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required when using ServiceNow. ',
          }),
      )
      .exactOptional(),
    Singular: z
      .intersection(
        SingularConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required when using Singular. ',
          }),
      )
      .exactOptional(),
    Slack: z
      .intersection(
        SlackConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({ description: ' The connector-specific credentials required when using Slack. ' }),
      )
      .exactOptional(),
    Snowflake: z
      .intersection(
        SnowflakeConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required when using Snowflake. ',
          }),
      )
      .exactOptional(),
    Trendmicro: z
      .intersection(
        TrendmicroConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required when using Trend Micro. ',
          }),
      )
      .exactOptional(),
    Veeva: z
      .intersection(
        VeevaConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({ description: ' The connector-specific credentials required when using Veeva. ' }),
      )
      .exactOptional(),
    Zendesk: z
      .intersection(
        ZendeskConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required when using Zendesk. ',
          }),
      )
      .exactOptional(),
    SAPOData: SAPODataConnectorProfileCredentialsSchema.exactOptional(),
    CustomConnector: CustomConnectorProfileCredentialsSchema.exactOptional(),
    Pardot: z
      .intersection(
        PardotConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description:
              'The connector-specific credentials required when using Salesforce Pardot.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The connector-specific credentials required by a connector. ' })

export type ConnectorProfileCredentials = z.infer<typeof ConnectorProfileCredentialsSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ConnectorAuthenticationExceptionSchema = z.any()

export type ConnectorAuthenticationException = z.infer<
  typeof ConnectorAuthenticationExceptionSchema
>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const FlowArnSchema = z
  .string()
  .regex(/arn:aws:appflow:.*:[0-9]+:.*/)
  .max(512)

export type FlowArn = z.infer<typeof FlowArnSchema>

export const FlowStatusSchema = z.enum([
  'Active',
  'Deprecated',
  'Deleted',
  'Draft',
  'Errored',
  'Suspended',
])

export type FlowStatus = z.infer<typeof FlowStatusSchema>

export const CreateFlowResponseSchema = z.object({
  flowArn: z
    .intersection(
      FlowArnSchema,
      z.any().meta({ description: " The flow's Amazon Resource Name (ARN). " }),
    )
    .exactOptional(),
  flowStatus: z
    .intersection(
      FlowStatusSchema,
      z.any().meta({ description: ' Indicates the current status of the flow. ' }),
    )
    .exactOptional(),
})

export type CreateFlowResponse = z.infer<typeof CreateFlowResponseSchema>

export const TriggerTypeSchema = z.enum(['Scheduled', 'Event', 'OnDemand'])

export type TriggerType = z.infer<typeof TriggerTypeSchema>

export const ScheduleExpressionSchema = z.string().regex(/.*/).max(256)

export type ScheduleExpression = z.infer<typeof ScheduleExpressionSchema>

export const DataPullModeSchema = z.enum(['Incremental', 'Complete'])

export type DataPullMode = z.infer<typeof DataPullModeSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const TimezoneSchema = z.string().regex(/.*/).max(256)

export type Timezone = z.infer<typeof TimezoneSchema>

export const ScheduleOffsetSchema = z.int().min(0).max(36000)

export type ScheduleOffset = z.infer<typeof ScheduleOffsetSchema>

export const FlowErrorDeactivationThresholdSchema = z.int().min(1).max(100)

export type FlowErrorDeactivationThreshold = z.infer<typeof FlowErrorDeactivationThresholdSchema>

export const ScheduledTriggerPropertiesSchema = z
  .object({
    scheduleExpression: z.intersection(
      ScheduleExpressionSchema,
      z
        .any()
        .meta({
          description:
            ' The scheduling expression that determines the rate at which the schedule will run, for example <code>rate(5minutes)</code>. ',
        }),
    ),
    dataPullMode: z
      .intersection(
        DataPullModeSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies whether a scheduled flow has an incremental data transfer or a complete data transfer for each flow run. ',
          }),
      )
      .exactOptional(),
    scheduleStartTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the scheduled flow starts. The time is formatted as a timestamp that follows the ISO 8601 standard, such as <code>2022-04-26T13:00:00-07:00</code>.',
          }),
      )
      .exactOptional(),
    scheduleEndTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the scheduled flow ends. The time is formatted as a timestamp that follows the ISO 8601 standard, such as <code>2022-04-27T13:00:00-07:00</code>.',
          }),
      )
      .exactOptional(),
    timezone: z
      .intersection(
        TimezoneSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the time zone used when referring to the dates and times of a scheduled flow, such as <code>America/New_York</code>. This time zone is only a descriptive label. It doesn't affect how Amazon AppFlow interprets the timestamps that you specify to schedule the flow.</p> <p>If you want to schedule a flow by using times in a particular time zone, indicate the time zone as a UTC offset in your timestamps. For example, the UTC offsets for the <code>America/New_York</code> timezone are <code>-04:00</code> EDT and <code>-05:00 EST</code>.</p>",
          }),
      )
      .exactOptional(),
    scheduleOffset: z
      .intersection(
        ScheduleOffsetSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the optional offset that is added to the time interval for a schedule-triggered flow. ',
          }),
      )
      .exactOptional(),
    firstExecutionFrom: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the date range for the records to import from the connector in the first flow run. ',
          }),
      )
      .exactOptional(),
    flowErrorDeactivationThreshold: z
      .intersection(
        FlowErrorDeactivationThresholdSchema,
        z
          .any()
          .meta({
            description:
              'Defines how many times a scheduled flow fails consecutively before Amazon AppFlow deactivates it.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
  })

export type ScheduledTriggerProperties = z.infer<typeof ScheduledTriggerPropertiesSchema>

export const TriggerPropertiesSchema = z
  .object({
    Scheduled: z
      .intersection(
        ScheduledTriggerPropertiesSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the configuration details of a schedule-triggered flow as defined by the user. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Specifies the configuration details that control the trigger for a flow. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
  })

export type TriggerProperties = z.infer<typeof TriggerPropertiesSchema>

export const ConnectorTypeSchema = z.enum([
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

export type ConnectorType = z.infer<typeof ConnectorTypeSchema>

export const ApiVersionSchema = z.string().regex(/\S+/).max(256)

export type ApiVersion = z.infer<typeof ApiVersionSchema>

export const ConnectorProfileNameSchema = z
  .string()
  .regex(/[\w\/!@#+=.-]+/)
  .max(256)

export type ConnectorProfileName = z.infer<typeof ConnectorProfileNameSchema>

export const ObjectSchema = z.string().regex(/\S+/).max(512)

export type Object = z.infer<typeof ObjectSchema>

export const AmplitudeSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Amplitude flow source. ' }),
    ),
  })
  .meta({
    description: ' The properties that are applied when Amplitude is being used as a source. ',
  })

export type AmplitudeSourceProperties = z.infer<typeof AmplitudeSourcePropertiesSchema>

export const DatadogSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Datadog flow source. ' }),
    ),
  })
  .meta({
    description: ' The properties that are applied when Datadog is being used as a source. ',
  })

export type DatadogSourceProperties = z.infer<typeof DatadogSourcePropertiesSchema>

export const DynatraceSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Dynatrace flow source. ' }),
    ),
  })
  .meta({
    description: ' The properties that are applied when Dynatrace is being used as a source. ',
  })

export type DynatraceSourceProperties = z.infer<typeof DynatraceSourcePropertiesSchema>

export const GoogleAnalyticsSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Google Analytics flow source. ' }),
    ),
  })
  .meta({
    description:
      ' The properties that are applied when Google Analytics is being used as a source. ',
  })

export type GoogleAnalyticsSourceProperties = z.infer<typeof GoogleAnalyticsSourcePropertiesSchema>

export const InforNexusSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Infor Nexus flow source. ' }),
    ),
  })
  .meta({
    description: ' The properties that are applied when Infor Nexus is being used as a source. ',
  })

export type InforNexusSourceProperties = z.infer<typeof InforNexusSourcePropertiesSchema>

export const MarketoSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Marketo flow source. ' }),
    ),
  })
  .meta({
    description: ' The properties that are applied when Marketo is being used as a source. ',
  })

export type MarketoSourceProperties = z.infer<typeof MarketoSourcePropertiesSchema>

export const S3InputFileTypeSchema = z.enum(['CSV', 'JSON'])

export type S3InputFileType = z.infer<typeof S3InputFileTypeSchema>

export const S3InputFormatConfigSchema = z
  .object({
    s3InputFileType: z
      .intersection(
        S3InputFileTypeSchema,
        z
          .any()
          .meta({
            description: ' The file type that Amazon AppFlow gets from your Amazon S3 bucket. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' When you use Amazon S3 as the source, the configuration format that you provide the flow input data. ',
  })

export type S3InputFormatConfig = z.infer<typeof S3InputFormatConfigSchema>

export const S3SourcePropertiesSchema = z
  .object({
    bucketName: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({ description: ' The Amazon S3 bucket name where the source files are stored. ' }),
    ),
    bucketPrefix: z
      .intersection(
        BucketPrefixSchema,
        z
          .any()
          .meta({
            description:
              ' The object key for the Amazon S3 bucket in which the source files are stored. ',
          }),
      )
      .exactOptional(),
    s3InputFormatConfig: S3InputFormatConfigSchema.exactOptional(),
  })
  .meta({
    description:
      ' The properties that are applied when Amazon S3 is being used as the flow source. ',
  })

export type S3SourceProperties = z.infer<typeof S3SourcePropertiesSchema>

export const SalesforceDataTransferApiSchema = z.enum(['AUTOMATIC', 'BULKV2', 'REST_SYNC'])

export type SalesforceDataTransferApi = z.infer<typeof SalesforceDataTransferApiSchema>

export const SalesforceSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Salesforce flow source. ' }),
    ),
    enableDynamicFieldUpdate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' The flag that enables dynamic fetching of new (recently added) fields in the Salesforce objects while running a flow. ',
          }),
      )
      .exactOptional(),
    includeDeletedRecords: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates whether Amazon AppFlow includes deleted files in the flow run. ',
          }),
      )
      .exactOptional(),
    dataTransferApi: z
      .intersection(
        SalesforceDataTransferApiSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies which Salesforce API is used by Amazon AppFlow when your flow transfers data from Salesforce.</p> <dl> <dt>AUTOMATIC</dt> <dd> <p>The default. Amazon AppFlow selects which API to use based on the number of records that your flow transfers from Salesforce. If your flow transfers fewer than 1,000,000 records, Amazon AppFlow uses Salesforce REST API. If your flow transfers 1,000,000 records or more, Amazon AppFlow uses Salesforce Bulk API 2.0.</p> <p>Each of these Salesforce APIs structures data differently. If Amazon AppFlow selects the API automatically, be aware that, for recurring flows, the data output might vary from one flow run to the next. For example, if a flow runs daily, it might use REST API on one day to transfer 900,000 records, and it might use Bulk API 2.0 on the next day to transfer 1,100,000 records. For each of these flow runs, the respective Salesforce API formats the data differently. Some of the differences include how dates are formatted and null values are represented. Also, Bulk API 2.0 doesn't transfer Salesforce compound fields.</p> <p>By choosing this option, you optimize flow performance for both small and large data transfers, but the tradeoff is inconsistent formatting in the output.</p> </dd> <dt>BULKV2</dt> <dd> <p>Amazon AppFlow uses only Salesforce Bulk API 2.0. This API runs asynchronous data transfers, and it's optimal for large sets of data. By choosing this option, you ensure that your flow writes consistent output, but you optimize performance only for large data transfers.</p> <p>Note that Bulk API 2.0 does not transfer Salesforce compound fields.</p> </dd> <dt>REST_SYNC</dt> <dd> <p>Amazon AppFlow uses only Salesforce REST API. By choosing this option, you ensure that your flow writes consistent output, but you decrease performance for large data transfers that are better suited for Bulk API 2.0. In some cases, if your flow attempts to transfer a vary large set of data, it might fail wituh a timed out error.</p> </dd> </dl>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The properties that are applied when Salesforce is being used as a source. ',
  })

export type SalesforceSourceProperties = z.infer<typeof SalesforceSourcePropertiesSchema>

export const ServiceNowSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the ServiceNow flow source. ' }),
    ),
  })
  .meta({
    description: ' The properties that are applied when ServiceNow is being used as a source. ',
  })

export type ServiceNowSourceProperties = z.infer<typeof ServiceNowSourcePropertiesSchema>

export const SingularSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Singular flow source. ' }),
    ),
  })
  .meta({
    description: ' The properties that are applied when Singular is being used as a source. ',
  })

export type SingularSourceProperties = z.infer<typeof SingularSourcePropertiesSchema>

export const SlackSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Slack flow source. ' }),
    ),
  })
  .meta({ description: ' The properties that are applied when Slack is being used as a source. ' })

export type SlackSourceProperties = z.infer<typeof SlackSourcePropertiesSchema>

export const TrendmicroSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Trend Micro flow source. ' }),
    ),
  })
  .meta({
    description: ' The properties that are applied when using Trend Micro as a flow source. ',
  })

export type TrendmicroSourceProperties = z.infer<typeof TrendmicroSourcePropertiesSchema>

export const DocumentTypeSchema = z
  .string()
  .regex(/[\s\w_-]+/)
  .max(512)

export type DocumentType = z.infer<typeof DocumentTypeSchema>

export const VeevaSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Veeva flow source. ' }),
    ),
    documentType: z
      .intersection(
        DocumentTypeSchema,
        z
          .any()
          .meta({ description: 'The document type specified in the Veeva document extract flow.' }),
      )
      .exactOptional(),
    includeSourceFiles: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Boolean value to include source files in Veeva document extract flow.',
          }),
      )
      .exactOptional(),
    includeRenditions: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Boolean value to include file renditions in Veeva document extract flow.',
          }),
      )
      .exactOptional(),
    includeAllVersions: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean value to include All Versions of files in Veeva document extract flow.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The properties that are applied when using Veeva as a flow source. ' })

export type VeevaSourceProperties = z.infer<typeof VeevaSourcePropertiesSchema>

export const ZendeskSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Zendesk flow source. ' }),
    ),
  })
  .meta({ description: ' The properties that are applied when using Zendesk as a flow source. ' })

export type ZendeskSourceProperties = z.infer<typeof ZendeskSourcePropertiesSchema>

export const SAPODataSourcePropertiesSchema = z
  .object({
    objectPath: z
      .intersection(
        ObjectSchema,
        z.any().meta({ description: ' The object path specified in the SAPOData flow source. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The properties that are applied when using SAPOData as a flow source. ' })

export type SAPODataSourceProperties = z.infer<typeof SAPODataSourcePropertiesSchema>

export const EntityNameSchema = z.string().regex(/\S+/).max(1024)

export type EntityName = z.infer<typeof EntityNameSchema>

export const CustomPropertiesSchema = z.record(z.string(), CustomPropertyValueSchema)

export type CustomProperties = z.infer<typeof CustomPropertiesSchema>

export const CustomConnectorSourcePropertiesSchema = z
  .object({
    entityName: z.intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description: 'The entity specified in the custom connector as a source in the flow.',
        }),
    ),
    customProperties: z
      .intersection(
        CustomPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Custom properties that are required to use the custom connector as a source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The properties that are applied when the custom connector is being used as a source.',
  })

export type CustomConnectorSourceProperties = z.infer<typeof CustomConnectorSourcePropertiesSchema>

export const PardotSourcePropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: 'The object specified in the Salesforce Pardot flow source.' }),
    ),
  })
  .meta({
    description:
      'The properties that are applied when Salesforce Pardot is being used as a source.',
  })

export type PardotSourceProperties = z.infer<typeof PardotSourcePropertiesSchema>

export const SourceConnectorPropertiesSchema = z
  .object({
    Amplitude: z
      .intersection(
        AmplitudeSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Amplitude. ',
          }),
      )
      .exactOptional(),
    Datadog: z
      .intersection(
        DatadogSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Datadog. ',
          }),
      )
      .exactOptional(),
    Dynatrace: z
      .intersection(
        DynatraceSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Dynatrace. ',
          }),
      )
      .exactOptional(),
    GoogleAnalytics: z
      .intersection(
        GoogleAnalyticsSourcePropertiesSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the information that is required for querying Google Analytics. ',
          }),
      )
      .exactOptional(),
    InforNexus: z
      .intersection(
        InforNexusSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Infor Nexus. ',
          }),
      )
      .exactOptional(),
    Marketo: z
      .intersection(
        MarketoSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Marketo. ',
          }),
      )
      .exactOptional(),
    S3: z
      .intersection(
        S3SourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Amazon S3. ',
          }),
      )
      .exactOptional(),
    Salesforce: z
      .intersection(
        SalesforceSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Salesforce. ',
          }),
      )
      .exactOptional(),
    ServiceNow: z
      .intersection(
        ServiceNowSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying ServiceNow. ',
          }),
      )
      .exactOptional(),
    Singular: z
      .intersection(
        SingularSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Singular. ',
          }),
      )
      .exactOptional(),
    Slack: z
      .intersection(
        SlackSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Slack. ',
          }),
      )
      .exactOptional(),
    Trendmicro: z
      .intersection(
        TrendmicroSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Trend Micro. ',
          }),
      )
      .exactOptional(),
    Veeva: z
      .intersection(
        VeevaSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Veeva. ',
          }),
      )
      .exactOptional(),
    Zendesk: z
      .intersection(
        ZendeskSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: ' Specifies the information that is required for querying Zendesk. ',
          }),
      )
      .exactOptional(),
    SAPOData: SAPODataSourcePropertiesSchema.exactOptional(),
    CustomConnector: CustomConnectorSourcePropertiesSchema.exactOptional(),
    Pardot: z
      .intersection(
        PardotSourcePropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the information that is required for querying Salesforce Pardot.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Specifies the information that is required to query a particular connector. ',
  })

export type SourceConnectorProperties = z.infer<typeof SourceConnectorPropertiesSchema>

export const DatetimeTypeFieldNameSchema = z.string().regex(/.*/).max(256)

export type DatetimeTypeFieldName = z.infer<typeof DatetimeTypeFieldNameSchema>

export const IncrementalPullConfigSchema = z
  .object({
    datetimeTypeFieldName: z
      .intersection(
        DatetimeTypeFieldNameSchema,
        z
          .any()
          .meta({
            description:
              ' A field that specifies the date time or timestamp field as the criteria to use when importing incremental records from the source. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Specifies the configuration used when importing incremental records from the source. ',
  })

export type IncrementalPullConfig = z.infer<typeof IncrementalPullConfigSchema>

export const ErrorHandlingConfigSchema = z
  .object({
    failOnFirstDestinationError: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies if the flow should fail after the first instance of a failure when attempting to place data in the destination. ',
          }),
      )
      .exactOptional(),
    bucketPrefix: z
      .intersection(
        BucketPrefixSchema,
        z.any().meta({ description: ' Specifies the Amazon S3 bucket prefix. ' }),
      )
      .exactOptional(),
    bucketName: z
      .intersection(
        BucketNameSchema,
        z.any().meta({ description: ' Specifies the name of the Amazon S3 bucket. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The settings that determine how Amazon AppFlow handles an error when placing data in the destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
  })

export type ErrorHandlingConfig = z.infer<typeof ErrorHandlingConfigSchema>

export const RedshiftDestinationPropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z
        .any()
        .meta({ description: ' The object specified in the Amazon Redshift flow destination. ' }),
    ),
    intermediateBucketName: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({
          description:
            ' The intermediate bucket that Amazon AppFlow uses when moving data into Amazon Redshift. ',
        }),
    ),
    bucketPrefix: z
      .intersection(
        BucketPrefixSchema,
        z
          .any()
          .meta({
            description:
              ' The object key for the bucket in which Amazon AppFlow places the destination files. ',
          }),
      )
      .exactOptional(),
    errorHandlingConfig: z
      .intersection(
        ErrorHandlingConfigSchema,
        z
          .any()
          .meta({
            description:
              ' The settings that determine how Amazon AppFlow handles an error when placing data in the Amazon Redshift destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The properties that are applied when Amazon Redshift is being used as a destination. ',
  })

export type RedshiftDestinationProperties = z.infer<typeof RedshiftDestinationPropertiesSchema>

export const FileTypeSchema = z.enum(['CSV', 'JSON', 'PARQUET'])

export type FileType = z.infer<typeof FileTypeSchema>

export const PrefixTypeSchema = z.enum(['FILENAME', 'PATH', 'PATH_AND_FILENAME'])

export type PrefixType = z.infer<typeof PrefixTypeSchema>

export const PrefixFormatSchema = z.enum(['YEAR', 'MONTH', 'DAY', 'HOUR', 'MINUTE'])

export type PrefixFormat = z.infer<typeof PrefixFormatSchema>

export const PathPrefixSchema = z.enum(['EXECUTION_ID', 'SCHEMA_VERSION'])

export type PathPrefix = z.infer<typeof PathPrefixSchema>

export const PathPrefixHierarchySchema = z.array(PathPrefixSchema)

export type PathPrefixHierarchy = z.infer<typeof PathPrefixHierarchySchema>

export const PrefixConfigSchema = z
  .object({
    prefixType: z
      .intersection(
        PrefixTypeSchema,
        z
          .any()
          .meta({
            description:
              'Determines the format of the prefix, and whether it applies to the file name, file path, or both. ',
          }),
      )
      .exactOptional(),
    prefixFormat: z
      .intersection(
        PrefixFormatSchema,
        z
          .any()
          .meta({
            description:
              "Determines the level of granularity for the date and time that's included in the prefix. ",
          }),
      )
      .exactOptional(),
    pathPrefixHierarchy: z
      .intersection(
        PathPrefixHierarchySchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the destination file path includes either or both of the following elements:</p> <dl> <dt>EXECUTION_ID</dt> <dd> <p>The ID that Amazon AppFlow assigns to the flow run.</p> </dd> <dt>SCHEMA_VERSION</dt> <dd> <p>The version number of your data schema. Amazon AppFlow assigns this version number. The version number increases by one when you change any of the following settings in your flow configuration:</p> <ul> <li> <p>Source-to-destination field mappings</p> </li> <li> <p>Field data types</p> </li> <li> <p>Partition keys</p> </li> </ul> </dd> </dl>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies elements that Amazon AppFlow includes in the file and folder names in the flow destination.',
  })

export type PrefixConfig = z.infer<typeof PrefixConfigSchema>

export const AggregationTypeSchema = z.enum(['None', 'SingleFile'])

export type AggregationType = z.infer<typeof AggregationTypeSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const AggregationConfigSchema = z
  .object({
    aggregationType: z
      .intersection(
        AggregationTypeSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies whether Amazon AppFlow aggregates the flow records into a single file, or leave them unaggregated. ',
          }),
      )
      .exactOptional(),
    targetFileSize: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The desired file size, in MB, for each output file that Amazon AppFlow writes to the flow destination. For each file, Amazon AppFlow attempts to achieve the size that you specify. The actual file sizes might differ from this target based on the number and size of the records that each file contains.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The aggregation settings that you can use to customize the output format of your flow data. ',
  })

export type AggregationConfig = z.infer<typeof AggregationConfigSchema>

export const JavaBooleanSchema = z.boolean()

export type JavaBoolean = z.infer<typeof JavaBooleanSchema>

export const S3OutputFormatConfigSchema = z
  .object({
    fileType: z
      .intersection(
        FileTypeSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the file type that Amazon AppFlow places in the Amazon S3 bucket. ',
          }),
      )
      .exactOptional(),
    prefixConfig: z
      .intersection(
        PrefixConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Determines the prefix that Amazon AppFlow applies to the folder name in the Amazon S3 bucket. You can name folders according to the flow frequency and date. ',
          }),
      )
      .exactOptional(),
    aggregationConfig: AggregationConfigSchema.exactOptional(),
    preserveSourceDataTyping: z
      .intersection(
        JavaBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>If your file output format is Parquet, use this parameter to set whether Amazon AppFlow preserves the data types in your source data when it writes the output to Amazon S3. </p> <ul> <li> <p> <code>true</code>: Amazon AppFlow preserves the data types when it writes to Amazon S3. For example, an integer or <code>1</code> in your source data is still an integer in your output.</p> </li> <li> <p> <code>false</code>: Amazon AppFlow converts all of the source data into strings when it writes to Amazon S3. For example, an integer of <code>1</code> in your source data becomes the string <code>"1"</code> in the output.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The configuration that determines how Amazon AppFlow should format the flow output data when Amazon S3 is used as the destination. ',
  })

export type S3OutputFormatConfig = z.infer<typeof S3OutputFormatConfigSchema>

export const S3DestinationPropertiesSchema = z
  .object({
    bucketName: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon S3 bucket name in which Amazon AppFlow places the transferred data. ',
        }),
    ),
    bucketPrefix: z
      .intersection(
        BucketPrefixSchema,
        z
          .any()
          .meta({
            description:
              ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
          }),
      )
      .exactOptional(),
    s3OutputFormatConfig: S3OutputFormatConfigSchema.exactOptional(),
  })
  .meta({
    description: ' The properties that are applied when Amazon S3 is used as a destination. ',
  })

export type S3DestinationProperties = z.infer<typeof S3DestinationPropertiesSchema>

export const NameSchema = z.string().regex(/\S+/).max(128)

export type Name = z.infer<typeof NameSchema>

export const IdFieldNameListSchema = z
  .array(NameSchema)
  .min(0)
  .meta({
    description:
      ' A list of field names that can be used as an ID field when performing a write operation. ',
  })

export type IdFieldNameList = z.infer<typeof IdFieldNameListSchema>

export const WriteOperationTypeSchema = z
  .enum(['INSERT', 'UPSERT', 'UPDATE', 'DELETE'])
  .meta({
    description:
      ' The possible write operations in the destination connector. When this value is not provided, this defaults to the <code>INSERT</code> operation. ',
  })

export type WriteOperationType = z.infer<typeof WriteOperationTypeSchema>

export const SalesforceDestinationPropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Salesforce flow destination. ' }),
    ),
    idFieldNames: z
      .intersection(
        IdFieldNameListSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the field that Amazon AppFlow uses as an ID when performing a write operation such as update or delete. ',
          }),
      )
      .exactOptional(),
    errorHandlingConfig: z
      .intersection(
        ErrorHandlingConfigSchema,
        z
          .any()
          .meta({
            description:
              ' The settings that determine how Amazon AppFlow handles an error when placing data in the Salesforce destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
          }),
      )
      .exactOptional(),
    writeOperationType: z
      .intersection(
        WriteOperationTypeSchema,
        z
          .any()
          .meta({
            description:
              ' This specifies the type of write operation to be performed in Salesforce. When the value is <code>UPSERT</code>, then <code>idFieldNames</code> is required. ',
          }),
      )
      .exactOptional(),
    dataTransferApi: z
      .intersection(
        SalesforceDataTransferApiSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies which Salesforce API is used by Amazon AppFlow when your flow transfers data to Salesforce.</p> <dl> <dt>AUTOMATIC</dt> <dd> <p>The default. Amazon AppFlow selects which API to use based on the number of records that your flow transfers to Salesforce. If your flow transfers fewer than 1,000 records, Amazon AppFlow uses Salesforce REST API. If your flow transfers 1,000 records or more, Amazon AppFlow uses Salesforce Bulk API 2.0.</p> <p>Each of these Salesforce APIs structures data differently. If Amazon AppFlow selects the API automatically, be aware that, for recurring flows, the data output might vary from one flow run to the next. For example, if a flow runs daily, it might use REST API on one day to transfer 900 records, and it might use Bulk API 2.0 on the next day to transfer 1,100 records. For each of these flow runs, the respective Salesforce API formats the data differently. Some of the differences include how dates are formatted and null values are represented. Also, Bulk API 2.0 doesn't transfer Salesforce compound fields.</p> <p>By choosing this option, you optimize flow performance for both small and large data transfers, but the tradeoff is inconsistent formatting in the output.</p> </dd> <dt>BULKV2</dt> <dd> <p>Amazon AppFlow uses only Salesforce Bulk API 2.0. This API runs asynchronous data transfers, and it's optimal for large sets of data. By choosing this option, you ensure that your flow writes consistent output, but you optimize performance only for large data transfers.</p> <p>Note that Bulk API 2.0 does not transfer Salesforce compound fields.</p> </dd> <dt>REST_SYNC</dt> <dd> <p>Amazon AppFlow uses only Salesforce REST API. By choosing this option, you ensure that your flow writes consistent output, but you decrease performance for large data transfers that are better suited for Bulk API 2.0. In some cases, if your flow attempts to transfer a vary large set of data, it might fail with a timed out error.</p> </dd> </dl>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The properties that are applied when Salesforce is being used as a destination. ',
  })

export type SalesforceDestinationProperties = z.infer<typeof SalesforceDestinationPropertiesSchema>

export const SnowflakeDestinationPropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: ' The object specified in the Snowflake flow destination. ' }),
    ),
    intermediateBucketName: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({
          description:
            ' The intermediate bucket that Amazon AppFlow uses when moving data into Snowflake. ',
        }),
    ),
    bucketPrefix: z
      .intersection(
        BucketPrefixSchema,
        z
          .any()
          .meta({
            description:
              ' The object key for the destination bucket in which Amazon AppFlow places the files. ',
          }),
      )
      .exactOptional(),
    errorHandlingConfig: z
      .intersection(
        ErrorHandlingConfigSchema,
        z
          .any()
          .meta({
            description:
              ' The settings that determine how Amazon AppFlow handles an error when placing data in the Snowflake destination. For example, this setting would determine if the flow should fail after one insertion error, or continue and attempt to insert every record regardless of the initial failure. <code>ErrorHandlingConfig</code> is a part of the destination connector details. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The properties that are applied when Snowflake is being used as a destination. ',
  })

export type SnowflakeDestinationProperties = z.infer<typeof SnowflakeDestinationPropertiesSchema>

export const EventBridgeDestinationPropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z
        .any()
        .meta({
          description: ' The object specified in the Amazon EventBridge flow destination. ',
        }),
    ),
    errorHandlingConfig: ErrorHandlingConfigSchema.exactOptional(),
  })
  .meta({
    description:
      ' The properties that are applied when Amazon EventBridge is being used as a destination. ',
  })

export type EventBridgeDestinationProperties = z.infer<
  typeof EventBridgeDestinationPropertiesSchema
>

export const LookoutMetricsDestinationPropertiesSchema = z
  .object({})
  .meta({
    description:
      ' The properties that are applied when Amazon Lookout for Metrics is used as a destination. ',
  })

export type LookoutMetricsDestinationProperties = z.infer<
  typeof LookoutMetricsDestinationPropertiesSchema
>

export const UpsolverBucketNameSchema = z
  .string()
  .regex(/^(upsolver-appflow)\S*/)
  .min(16)
  .max(63)

export type UpsolverBucketName = z.infer<typeof UpsolverBucketNameSchema>

export const UpsolverS3OutputFormatConfigSchema = z
  .object({
    fileType: z
      .intersection(
        FileTypeSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the file type that Amazon AppFlow places in the Upsolver Amazon S3 bucket. ',
          }),
      )
      .exactOptional(),
    prefixConfig: PrefixConfigSchema,
    aggregationConfig: AggregationConfigSchema.exactOptional(),
  })
  .meta({
    description:
      ' The configuration that determines how Amazon AppFlow formats the flow output data when Upsolver is used as the destination. ',
  })

export type UpsolverS3OutputFormatConfig = z.infer<typeof UpsolverS3OutputFormatConfigSchema>

export const UpsolverDestinationPropertiesSchema = z
  .object({
    bucketName: z.intersection(
      UpsolverBucketNameSchema,
      z
        .any()
        .meta({
          description:
            ' The Upsolver Amazon S3 bucket name in which Amazon AppFlow places the transferred data. ',
        }),
    ),
    bucketPrefix: z
      .intersection(
        BucketPrefixSchema,
        z
          .any()
          .meta({
            description:
              ' The object key for the destination Upsolver Amazon S3 bucket in which Amazon AppFlow places the files. ',
          }),
      )
      .exactOptional(),
    s3OutputFormatConfig: z.intersection(
      UpsolverS3OutputFormatConfigSchema,
      z
        .any()
        .meta({
          description:
            ' The configuration that determines how data is formatted when Upsolver is used as the flow destination. ',
        }),
    ),
  })
  .meta({
    description: ' The properties that are applied when Upsolver is used as a destination. ',
  })

export type UpsolverDestinationProperties = z.infer<typeof UpsolverDestinationPropertiesSchema>

export const HoneycodeDestinationPropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z
        .any()
        .meta({ description: ' The object specified in the Amazon Honeycode flow destination. ' }),
    ),
    errorHandlingConfig: ErrorHandlingConfigSchema.exactOptional(),
  })
  .meta({
    description:
      ' The properties that are applied when Amazon Honeycode is used as a destination. ',
  })

export type HoneycodeDestinationProperties = z.infer<typeof HoneycodeDestinationPropertiesSchema>

export const DomainNameSchema = z.string().regex(/\S+/).max(64)

export type DomainName = z.infer<typeof DomainNameSchema>

export const ObjectTypeNameSchema = z.string().regex(/\S+/).max(255)

export type ObjectTypeName = z.infer<typeof ObjectTypeNameSchema>

export const CustomerProfilesDestinationPropertiesSchema = z
  .object({
    domainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({ description: ' The unique name of the Amazon Connect Customer Profiles domain. ' }),
    ),
    objectTypeName: z
      .intersection(
        ObjectTypeNameSchema,
        z
          .any()
          .meta({
            description:
              ' The object specified in the Amazon Connect Customer Profiles flow destination. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The properties that are applied when Amazon Connect Customer Profiles is used as a destination. ',
  })

export type CustomerProfilesDestinationProperties = z.infer<
  typeof CustomerProfilesDestinationPropertiesSchema
>

export const ZendeskDestinationPropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: 'The object specified in the Zendesk flow destination.' }),
    ),
    idFieldNames: IdFieldNameListSchema.exactOptional(),
    errorHandlingConfig: ErrorHandlingConfigSchema.exactOptional(),
    writeOperationType: WriteOperationTypeSchema.exactOptional(),
  })
  .meta({ description: 'The properties that are applied when Zendesk is used as a destination.' })

export type ZendeskDestinationProperties = z.infer<typeof ZendeskDestinationPropertiesSchema>

export const MarketoDestinationPropertiesSchema = z
  .object({
    object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: 'The object specified in the Marketo flow destination.' }),
    ),
    errorHandlingConfig: ErrorHandlingConfigSchema.exactOptional(),
  })
  .meta({
    description:
      'The properties that Amazon AppFlow applies when you use Marketo as a flow destination.',
  })

export type MarketoDestinationProperties = z.infer<typeof MarketoDestinationPropertiesSchema>

export const CustomConnectorDestinationPropertiesSchema = z
  .object({
    entityName: z.intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description: 'The entity specified in the custom connector as a destination in the flow.',
        }),
    ),
    errorHandlingConfig: z
      .intersection(
        ErrorHandlingConfigSchema,
        z
          .any()
          .meta({
            description:
              'The settings that determine how Amazon AppFlow handles an error when placing data in the custom connector as destination.',
          }),
      )
      .exactOptional(),
    writeOperationType: z
      .intersection(
        WriteOperationTypeSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the type of write operation to be performed in the custom connector when it's used as destination.",
          }),
      )
      .exactOptional(),
    idFieldNames: z
      .intersection(
        IdFieldNameListSchema,
        z
          .any()
          .meta({
            description:
              'The name of the field that Amazon AppFlow uses as an ID when performing a write operation such as update, delete, or upsert.',
          }),
      )
      .exactOptional(),
    customProperties: z
      .intersection(
        CustomPropertiesSchema,
        z
          .any()
          .meta({
            description:
              "The custom properties that are specific to the connector when it's used as a destination in the flow.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The properties that are applied when the custom connector is being used as a destination.',
  })

export type CustomConnectorDestinationProperties = z.infer<
  typeof CustomConnectorDestinationPropertiesSchema
>

export const SuccessResponseHandlingConfigSchema = z
  .object({
    bucketPrefix: z
      .intersection(
        BucketPrefixSchema,
        z.any().meta({ description: 'The Amazon S3 bucket prefix.' }),
      )
      .exactOptional(),
    bucketName: z
      .intersection(
        BucketNameSchema,
        z.any().meta({ description: 'The name of the Amazon S3 bucket.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Determines how Amazon AppFlow handles the success response that it gets from the connector after placing data.</p> <p>For example, this setting would determine where to write the response from the destination connector upon a successful insert operation.</p>',
  })

export type SuccessResponseHandlingConfig = z.infer<typeof SuccessResponseHandlingConfigSchema>

export const SAPODataDestinationPropertiesSchema = z
  .object({
    objectPath: z.intersection(
      ObjectSchema,
      z.any().meta({ description: 'The object path specified in the SAPOData flow destination.' }),
    ),
    successResponseHandlingConfig: z
      .intersection(
        SuccessResponseHandlingConfigSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines how Amazon AppFlow handles the success response that it gets from the connector after placing data.</p> <p>For example, this setting would determine where to write the response from a destination connector upon a successful insert operation.</p>',
          }),
      )
      .exactOptional(),
    idFieldNames: IdFieldNameListSchema.exactOptional(),
    errorHandlingConfig: ErrorHandlingConfigSchema.exactOptional(),
    writeOperationType: WriteOperationTypeSchema.exactOptional(),
  })
  .meta({
    description: 'The properties that are applied when using SAPOData as a flow destination',
  })

export type SAPODataDestinationProperties = z.infer<typeof SAPODataDestinationPropertiesSchema>

export const DestinationConnectorPropertiesSchema = z
  .object({
    Redshift: z
      .intersection(
        RedshiftDestinationPropertiesSchema,
        z.any().meta({ description: ' The properties required to query Amazon Redshift. ' }),
      )
      .exactOptional(),
    S3: z
      .intersection(
        S3DestinationPropertiesSchema,
        z.any().meta({ description: ' The properties required to query Amazon S3. ' }),
      )
      .exactOptional(),
    Salesforce: z
      .intersection(
        SalesforceDestinationPropertiesSchema,
        z.any().meta({ description: ' The properties required to query Salesforce. ' }),
      )
      .exactOptional(),
    Snowflake: z
      .intersection(
        SnowflakeDestinationPropertiesSchema,
        z.any().meta({ description: ' The properties required to query Snowflake. ' }),
      )
      .exactOptional(),
    EventBridge: z
      .intersection(
        EventBridgeDestinationPropertiesSchema,
        z.any().meta({ description: ' The properties required to query Amazon EventBridge. ' }),
      )
      .exactOptional(),
    LookoutMetrics: z
      .intersection(
        LookoutMetricsDestinationPropertiesSchema,
        z
          .any()
          .meta({ description: ' The properties required to query Amazon Lookout for Metrics. ' }),
      )
      .exactOptional(),
    Upsolver: z
      .intersection(
        UpsolverDestinationPropertiesSchema,
        z.any().meta({ description: ' The properties required to query Upsolver. ' }),
      )
      .exactOptional(),
    Honeycode: z
      .intersection(
        HoneycodeDestinationPropertiesSchema,
        z.any().meta({ description: ' The properties required to query Amazon Honeycode. ' }),
      )
      .exactOptional(),
    CustomerProfiles: z
      .intersection(
        CustomerProfilesDestinationPropertiesSchema,
        z
          .any()
          .meta({
            description: ' The properties required to query Amazon Connect Customer Profiles. ',
          }),
      )
      .exactOptional(),
    Zendesk: z
      .intersection(
        ZendeskDestinationPropertiesSchema,
        z.any().meta({ description: 'The properties required to query Zendesk.' }),
      )
      .exactOptional(),
    Marketo: z
      .intersection(
        MarketoDestinationPropertiesSchema,
        z.any().meta({ description: 'The properties required to query Marketo.' }),
      )
      .exactOptional(),
    CustomConnector: z
      .intersection(
        CustomConnectorDestinationPropertiesSchema,
        z
          .any()
          .meta({ description: 'The properties that are required to query the custom Connector.' }),
      )
      .exactOptional(),
    SAPOData: z
      .intersection(
        SAPODataDestinationPropertiesSchema,
        z.any().meta({ description: 'The properties required to query SAPOData.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' This stores the information that is required to query a particular connector. ',
  })

export type DestinationConnectorProperties = z.infer<typeof DestinationConnectorPropertiesSchema>

export const DestinationFlowConfigSchema = z
  .object({
    connectorType: z.intersection(
      ConnectorTypeSchema,
      z
        .any()
        .meta({
          description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
        }),
    ),
    apiVersion: z
      .intersection(
        ApiVersionSchema,
        z.any().meta({ description: 'The API version that the destination connector uses.' }),
      )
      .exactOptional(),
    connectorProfileName: z
      .intersection(
        ConnectorProfileNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
          }),
      )
      .exactOptional(),
    destinationConnectorProperties: z.intersection(
      DestinationConnectorPropertiesSchema,
      z
        .any()
        .meta({
          description:
            ' This stores the information that is required to query a particular connector. ',
        }),
    ),
  })
  .meta({
    description:
      ' Contains information about the configuration of destination connectors present in the flow. ',
  })

export type DestinationFlowConfig = z.infer<typeof DestinationFlowConfigSchema>

export const SourceFieldsSchema = z.array(StringSchema)

export type SourceFields = z.infer<typeof SourceFieldsSchema>

export const AmplitudeConnectorOperatorSchema = z.literal('BETWEEN')

export type AmplitudeConnectorOperator = z.infer<typeof AmplitudeConnectorOperatorSchema>

export const DatadogConnectorOperatorSchema = z.enum([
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

export type DatadogConnectorOperator = z.infer<typeof DatadogConnectorOperatorSchema>

export const DynatraceConnectorOperatorSchema = z.enum([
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

export type DynatraceConnectorOperator = z.infer<typeof DynatraceConnectorOperatorSchema>

export const GoogleAnalyticsConnectorOperatorSchema = z.enum(['PROJECTION', 'BETWEEN'])

export type GoogleAnalyticsConnectorOperator = z.infer<
  typeof GoogleAnalyticsConnectorOperatorSchema
>

export const InforNexusConnectorOperatorSchema = z.enum([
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

export type InforNexusConnectorOperator = z.infer<typeof InforNexusConnectorOperatorSchema>

export const MarketoConnectorOperatorSchema = z.enum([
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

export type MarketoConnectorOperator = z.infer<typeof MarketoConnectorOperatorSchema>

export const S3ConnectorOperatorSchema = z.enum([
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

export type S3ConnectorOperator = z.infer<typeof S3ConnectorOperatorSchema>

export const SalesforceConnectorOperatorSchema = z.enum([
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

export type SalesforceConnectorOperator = z.infer<typeof SalesforceConnectorOperatorSchema>

export const ServiceNowConnectorOperatorSchema = z.enum([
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

export type ServiceNowConnectorOperator = z.infer<typeof ServiceNowConnectorOperatorSchema>

export const SingularConnectorOperatorSchema = z.enum([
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

export type SingularConnectorOperator = z.infer<typeof SingularConnectorOperatorSchema>

export const SlackConnectorOperatorSchema = z.enum([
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

export type SlackConnectorOperator = z.infer<typeof SlackConnectorOperatorSchema>

export const TrendmicroConnectorOperatorSchema = z.enum([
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

export type TrendmicroConnectorOperator = z.infer<typeof TrendmicroConnectorOperatorSchema>

export const VeevaConnectorOperatorSchema = z.enum([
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

export type VeevaConnectorOperator = z.infer<typeof VeevaConnectorOperatorSchema>

export const ZendeskConnectorOperatorSchema = z.enum([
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

export type ZendeskConnectorOperator = z.infer<typeof ZendeskConnectorOperatorSchema>

export const SAPODataConnectorOperatorSchema = z.enum([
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

export type SAPODataConnectorOperator = z.infer<typeof SAPODataConnectorOperatorSchema>

export const OperatorSchema = z.enum([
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

export type Operator = z.infer<typeof OperatorSchema>

export const PardotConnectorOperatorSchema = z.enum([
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

export type PardotConnectorOperator = z.infer<typeof PardotConnectorOperatorSchema>

export const ConnectorOperatorSchema = z
  .object({
    Amplitude: z
      .intersection(
        AmplitudeConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: ' The operation to be performed on the provided Amplitude source fields. ',
          }),
      )
      .exactOptional(),
    Datadog: z
      .intersection(
        DatadogConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: ' The operation to be performed on the provided Datadog source fields. ',
          }),
      )
      .exactOptional(),
    Dynatrace: z
      .intersection(
        DynatraceConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: ' The operation to be performed on the provided Dynatrace source fields. ',
          }),
      )
      .exactOptional(),
    GoogleAnalytics: z
      .intersection(
        GoogleAnalyticsConnectorOperatorSchema,
        z
          .any()
          .meta({
            description:
              ' The operation to be performed on the provided Google Analytics source fields. ',
          }),
      )
      .exactOptional(),
    InforNexus: z
      .intersection(
        InforNexusConnectorOperatorSchema,
        z
          .any()
          .meta({
            description:
              ' The operation to be performed on the provided Infor Nexus source fields. ',
          }),
      )
      .exactOptional(),
    Marketo: z
      .intersection(
        MarketoConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: ' The operation to be performed on the provided Marketo source fields. ',
          }),
      )
      .exactOptional(),
    S3: z
      .intersection(
        S3ConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: ' The operation to be performed on the provided Amazon S3 source fields. ',
          }),
      )
      .exactOptional(),
    Salesforce: z
      .intersection(
        SalesforceConnectorOperatorSchema,
        z
          .any()
          .meta({
            description:
              ' The operation to be performed on the provided Salesforce source fields. ',
          }),
      )
      .exactOptional(),
    ServiceNow: z
      .intersection(
        ServiceNowConnectorOperatorSchema,
        z
          .any()
          .meta({
            description:
              ' The operation to be performed on the provided ServiceNow source fields. ',
          }),
      )
      .exactOptional(),
    Singular: z
      .intersection(
        SingularConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: ' The operation to be performed on the provided Singular source fields. ',
          }),
      )
      .exactOptional(),
    Slack: z
      .intersection(
        SlackConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: ' The operation to be performed on the provided Slack source fields. ',
          }),
      )
      .exactOptional(),
    Trendmicro: z
      .intersection(
        TrendmicroConnectorOperatorSchema,
        z
          .any()
          .meta({
            description:
              ' The operation to be performed on the provided Trend Micro source fields. ',
          }),
      )
      .exactOptional(),
    Veeva: z
      .intersection(
        VeevaConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: ' The operation to be performed on the provided Veeva source fields. ',
          }),
      )
      .exactOptional(),
    Zendesk: z
      .intersection(
        ZendeskConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: ' The operation to be performed on the provided Zendesk source fields. ',
          }),
      )
      .exactOptional(),
    SAPOData: z
      .intersection(
        SAPODataConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: ' The operation to be performed on the provided SAPOData source fields. ',
          }),
      )
      .exactOptional(),
    CustomConnector: z
      .intersection(
        OperatorSchema,
        z.any().meta({ description: 'Operators supported by the custom connector.' }),
      )
      .exactOptional(),
    Pardot: z
      .intersection(
        PardotConnectorOperatorSchema,
        z
          .any()
          .meta({
            description:
              'The operation to be performed on the provided Salesforce Pardot source fields.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The operation to be performed on the provided source fields. ' })

export type ConnectorOperator = z.infer<typeof ConnectorOperatorSchema>

export const DestinationFieldSchema = z.string().regex(/.*/).max(256)

export type DestinationField = z.infer<typeof DestinationFieldSchema>

export const TaskTypeSchema = z.enum([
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

export type TaskType = z.infer<typeof TaskTypeSchema>

export const PropertySchema = z.string().regex(/.+/).max(2048)

export type Property = z.infer<typeof PropertySchema>

export const TaskPropertiesMapSchema = z.record(z.string(), PropertySchema)

export type TaskPropertiesMap = z.infer<typeof TaskPropertiesMapSchema>

export const TaskSchema = z
  .object({
    sourceFields: z.intersection(
      SourceFieldsSchema,
      z.any().meta({ description: ' The source fields to which a particular task is applied. ' }),
    ),
    connectorOperator: z
      .intersection(
        ConnectorOperatorSchema,
        z
          .any()
          .meta({ description: ' The operation to be performed on the provided source fields. ' }),
      )
      .exactOptional(),
    destinationField: z
      .intersection(
        DestinationFieldSchema,
        z
          .any()
          .meta({
            description:
              ' A field in a destination connector, or a field value against which Amazon AppFlow validates a source field. ',
          }),
      )
      .exactOptional(),
    taskType: z.intersection(
      TaskTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the particular task implementation that Amazon AppFlow performs. ',
        }),
    ),
    taskProperties: z
      .intersection(
        TaskPropertiesMapSchema,
        z
          .any()
          .meta({
            description:
              ' A map used to store task-related information. The execution service looks for particular information based on the <code>TaskType</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A class for modeling different type of tasks. Task implementation varies based on the <code>TaskType</code>. ',
  })

export type Task = z.infer<typeof TaskSchema>

export const TagValueSchema = z
  .string()
  .regex(/[\s\w+-=\.:\/@]*/)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const GlueDataCatalogIAMRoleSchema = z
  .string()
  .regex(/arn:aws:iam:.*:[0-9]+:.*/)
  .max(512)

export type GlueDataCatalogIAMRole = z.infer<typeof GlueDataCatalogIAMRoleSchema>

export const GlueDataCatalogDatabaseNameSchema = z.string().max(255)

export type GlueDataCatalogDatabaseName = z.infer<typeof GlueDataCatalogDatabaseNameSchema>

export const GlueDataCatalogTablePrefixSchema = z.string().max(128)

export type GlueDataCatalogTablePrefix = z.infer<typeof GlueDataCatalogTablePrefixSchema>

export const GlueDataCatalogConfigSchema = z
  .object({
    roleArn: z.intersection(
      GlueDataCatalogIAMRoleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an IAM role that grants Amazon AppFlow the permissions it needs to create Data Catalog tables, databases, and partitions.</p> <p>For an example IAM policy that has the required permissions, see <a href="https://docs.aws.amazon.com/appflow/latest/userguide/security_iam_id-based-policy-examples.html">Identity-based policy examples for Amazon AppFlow</a>.</p>',
        }),
    ),
    databaseName: z.intersection(
      GlueDataCatalogDatabaseNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the Data Catalog database that stores the metadata tables that Amazon AppFlow creates in your Amazon Web Services account. These tables contain metadata for the data that's transferred by the flow that you configure with this parameter.</p> <note> <p>When you configure a new flow with this parameter, you must specify an existing database.</p> </note>",
        }),
    ),
    tablePrefix: z.intersection(
      GlueDataCatalogTablePrefixSchema,
      z
        .any()
        .meta({
          description:
            'A naming prefix for each Data Catalog table that Amazon AppFlow creates for the flow that you configure with this setting. Amazon AppFlow adds the prefix to the beginning of the each table name.',
        }),
    ),
  })
  .meta({
    description:
      "<p>Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog. When Amazon AppFlow catalogs your data, it stores metadata in Data Catalog tables. This metadata represents the data that's transferred by the flow that you configure with these settings.</p> <note> <p>You can configure a flow with these settings only when the flow destination is Amazon S3.</p> </note>",
  })

export type GlueDataCatalogConfig = z.infer<typeof GlueDataCatalogConfigSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConnectorServerExceptionSchema = z.any()

export type ConnectorServerException = z.infer<typeof ConnectorServerExceptionSchema>

export const DeleteConnectorProfileResponseSchema = z.object({})

export type DeleteConnectorProfileResponse = z.infer<typeof DeleteConnectorProfileResponseSchema>

export const DeleteFlowResponseSchema = z.object({})

export type DeleteFlowResponse = z.infer<typeof DeleteFlowResponseSchema>

export const ConnectorTypeListSchema = z.array(ConnectorTypeSchema).min(0).max(100)

export type ConnectorTypeList = z.infer<typeof ConnectorTypeListSchema>

export const ScheduleFrequencyTypeSchema = z.enum([
  'BYMINUTE',
  'HOURLY',
  'DAILY',
  'WEEKLY',
  'MONTHLY',
  'ONCE',
])

export type ScheduleFrequencyType = z.infer<typeof ScheduleFrequencyTypeSchema>

export const SchedulingFrequencyTypeListSchema = z.array(ScheduleFrequencyTypeSchema)

export type SchedulingFrequencyTypeList = z.infer<typeof SchedulingFrequencyTypeListSchema>

export const TriggerTypeListSchema = z.array(TriggerTypeSchema)

export type TriggerTypeList = z.infer<typeof TriggerTypeListSchema>

export const AmplitudeMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Amplitude. ' })

export type AmplitudeMetadata = z.infer<typeof AmplitudeMetadataSchema>

export const DatadogMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Datadog. ' })

export type DatadogMetadata = z.infer<typeof DatadogMetadataSchema>

export const DynatraceMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Dynatrace. ' })

export type DynatraceMetadata = z.infer<typeof DynatraceMetadataSchema>

export const GoogleAnalyticsMetadataSchema = z
  .object({
    oAuthScopes: z
      .intersection(
        OAuthScopeListSchema,
        z
          .any()
          .meta({
            description: ' The desired authorization scope for the Google Analytics account. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The connector metadata specific to Google Analytics. ' })

export type GoogleAnalyticsMetadata = z.infer<typeof GoogleAnalyticsMetadataSchema>

export const InforNexusMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Infor Nexus. ' })

export type InforNexusMetadata = z.infer<typeof InforNexusMetadataSchema>

export const MarketoMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Marketo. ' })

export type MarketoMetadata = z.infer<typeof MarketoMetadataSchema>

export const RedshiftMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Amazon Redshift. ' })

export type RedshiftMetadata = z.infer<typeof RedshiftMetadataSchema>

export const S3MetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Amazon S3. ' })

export type S3Metadata = z.infer<typeof S3MetadataSchema>

export const SalesforceDataTransferApiListSchema = z.array(SalesforceDataTransferApiSchema)

export type SalesforceDataTransferApiList = z.infer<typeof SalesforceDataTransferApiListSchema>

export const SalesforceMetadataSchema = z
  .object({
    oAuthScopes: z
      .intersection(
        OAuthScopeListSchema,
        z
          .any()
          .meta({ description: ' The desired authorization scope for the Salesforce account. ' }),
      )
      .exactOptional(),
    dataTransferApis: z
      .intersection(
        SalesforceDataTransferApiListSchema,
        z
          .any()
          .meta({
            description:
              'The Salesforce APIs that you can have Amazon AppFlow use when your flows transfers data to or from Salesforce.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The connector metadata specific to Salesforce. ' })

export type SalesforceMetadata = z.infer<typeof SalesforceMetadataSchema>

export const ServiceNowMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to ServiceNow. ' })

export type ServiceNowMetadata = z.infer<typeof ServiceNowMetadataSchema>

export const SingularMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Singular. ' })

export type SingularMetadata = z.infer<typeof SingularMetadataSchema>

export const SlackMetadataSchema = z
  .object({
    oAuthScopes: z
      .intersection(
        OAuthScopeListSchema,
        z.any().meta({ description: ' The desired authorization scope for the Slack account. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The connector metadata specific to Slack. ' })

export type SlackMetadata = z.infer<typeof SlackMetadataSchema>

export const RegionListSchema = z.array(RegionSchema)

export type RegionList = z.infer<typeof RegionListSchema>

export const SnowflakeMetadataSchema = z
  .object({
    supportedRegions: z
      .intersection(
        RegionListSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the supported Amazon Web Services Regions when using Snowflake. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The connector metadata specific to Snowflake. ' })

export type SnowflakeMetadata = z.infer<typeof SnowflakeMetadataSchema>

export const TrendmicroMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Trend Micro. ' })

export type TrendmicroMetadata = z.infer<typeof TrendmicroMetadataSchema>

export const VeevaMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Veeva. ' })

export type VeevaMetadata = z.infer<typeof VeevaMetadataSchema>

export const ZendeskMetadataSchema = z
  .object({
    oAuthScopes: z
      .intersection(
        OAuthScopeListSchema,
        z.any().meta({ description: ' The desired authorization scope for the Zendesk account. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The connector metadata specific to Zendesk. ' })

export type ZendeskMetadata = z.infer<typeof ZendeskMetadataSchema>

export const EventBridgeMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Amazon EventBridge. ' })

export type EventBridgeMetadata = z.infer<typeof EventBridgeMetadataSchema>

export const UpsolverMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Upsolver. ' })

export type UpsolverMetadata = z.infer<typeof UpsolverMetadataSchema>

export const CustomerProfilesMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to Amazon Connect Customer Profiles. ' })

export type CustomerProfilesMetadata = z.infer<typeof CustomerProfilesMetadataSchema>

export const HoneycodeMetadataSchema = z
  .object({
    oAuthScopes: z
      .intersection(
        OAuthScopeListSchema,
        z
          .any()
          .meta({
            description: ' The desired authorization scope for the Amazon Honeycode account. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The connector metadata specific to Amazon Honeycode. ' })

export type HoneycodeMetadata = z.infer<typeof HoneycodeMetadataSchema>

export const SAPODataMetadataSchema = z
  .object({})
  .meta({ description: ' The connector metadata specific to SAPOData. ' })

export type SAPODataMetadata = z.infer<typeof SAPODataMetadataSchema>

export const PardotMetadataSchema = z
  .object({})
  .meta({ description: 'The connector metadata specific to Salesforce Pardot.' })

export type PardotMetadata = z.infer<typeof PardotMetadataSchema>

export const ConnectorMetadataSchema = z
  .object({
    Amplitude: z
      .intersection(
        AmplitudeMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Amplitude. ' }),
      )
      .exactOptional(),
    Datadog: z
      .intersection(
        DatadogMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Datadog. ' }),
      )
      .exactOptional(),
    Dynatrace: z
      .intersection(
        DynatraceMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Dynatrace. ' }),
      )
      .exactOptional(),
    GoogleAnalytics: z
      .intersection(
        GoogleAnalyticsMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Google Analytics. ' }),
      )
      .exactOptional(),
    InforNexus: z
      .intersection(
        InforNexusMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Infor Nexus. ' }),
      )
      .exactOptional(),
    Marketo: z
      .intersection(
        MarketoMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Marketo. ' }),
      )
      .exactOptional(),
    Redshift: z
      .intersection(
        RedshiftMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Amazon Redshift. ' }),
      )
      .exactOptional(),
    S3: z
      .intersection(
        S3MetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Amazon S3. ' }),
      )
      .exactOptional(),
    Salesforce: z
      .intersection(
        SalesforceMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Salesforce. ' }),
      )
      .exactOptional(),
    ServiceNow: z
      .intersection(
        ServiceNowMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to ServiceNow. ' }),
      )
      .exactOptional(),
    Singular: z
      .intersection(
        SingularMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Singular. ' }),
      )
      .exactOptional(),
    Slack: z
      .intersection(
        SlackMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Slack. ' }),
      )
      .exactOptional(),
    Snowflake: z
      .intersection(
        SnowflakeMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Snowflake. ' }),
      )
      .exactOptional(),
    Trendmicro: z
      .intersection(
        TrendmicroMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Trend Micro. ' }),
      )
      .exactOptional(),
    Veeva: z
      .intersection(
        VeevaMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Veeva. ' }),
      )
      .exactOptional(),
    Zendesk: z
      .intersection(
        ZendeskMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Zendesk. ' }),
      )
      .exactOptional(),
    EventBridge: z
      .intersection(
        EventBridgeMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Amazon EventBridge. ' }),
      )
      .exactOptional(),
    Upsolver: z
      .intersection(
        UpsolverMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Upsolver. ' }),
      )
      .exactOptional(),
    CustomerProfiles: z
      .intersection(
        CustomerProfilesMetadataSchema,
        z
          .any()
          .meta({
            description: ' The connector metadata specific to Amazon Connect Customer Profiles. ',
          }),
      )
      .exactOptional(),
    Honeycode: z
      .intersection(
        HoneycodeMetadataSchema,
        z.any().meta({ description: ' The connector metadata specific to Amazon Honeycode. ' }),
      )
      .exactOptional(),
    SAPOData: SAPODataMetadataSchema.exactOptional(),
    Pardot: z
      .intersection(
        PardotMetadataSchema,
        z.any().meta({ description: 'The connector metadata specific to Salesforce Pardot.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A structure to specify connector-specific metadata such as <code>oAuthScopes</code>, <code>supportedRegions</code>, <code>privateLinkServiceUrl</code>, and so on. ',
  })

export type ConnectorMetadata = z.infer<typeof ConnectorMetadataSchema>

export const ConnectorLabelSchema = z
  .string()
  .regex(/[a-zA-Z0-9][\w!@#.-]+/)
  .max(256)

export type ConnectorLabel = z.infer<typeof ConnectorLabelSchema>

export const ConnectorDescriptionSchema = z
  .string()
  .regex(/[\w!@#\-.?,\s]*/)
  .max(2048)

export type ConnectorDescription = z.infer<typeof ConnectorDescriptionSchema>

export const ConnectorOwnerSchema = z.string().regex(/.*/).max(256)

export type ConnectorOwner = z.infer<typeof ConnectorOwnerSchema>

export const ConnectorNameSchema = z.string().regex(/.*/).max(256)

export type ConnectorName = z.infer<typeof ConnectorNameSchema>

export const ConnectorVersionSchema = z.string().regex(/\S+/).max(256)

export type ConnectorVersion = z.infer<typeof ConnectorVersionSchema>

export const ARNSchema = z
  .string()
  .regex(/arn:aws:.*:.*:[0-9]+:.*/)
  .max(512)

export type ARN = z.infer<typeof ARNSchema>

export const ConnectorModeSchema = z.string().regex(/\S+/).max(256)

export type ConnectorMode = z.infer<typeof ConnectorModeSchema>

export const ConnectorModeListSchema = z.array(ConnectorModeSchema)

export type ConnectorModeList = z.infer<typeof ConnectorModeListSchema>

export const TokenUrlListSchema = z.array(TokenUrlSchema)

export type TokenUrlList = z.infer<typeof TokenUrlListSchema>

export const AuthCodeUrlListSchema = z.array(AuthCodeUrlSchema)

export type AuthCodeUrlList = z.infer<typeof AuthCodeUrlListSchema>

export const OAuth2GrantTypeSupportedListSchema = z.array(OAuth2GrantTypeSchema)

export type OAuth2GrantTypeSupportedList = z.infer<typeof OAuth2GrantTypeSupportedListSchema>

export const LabelSchema = z.string().regex(/.*/).max(128)

export type Label = z.infer<typeof LabelSchema>

export const DescriptionSchema = z
  .string()
  .regex(/[\s\w\/!@#+=.-]*/)
  .max(1024)

export type Description = z.infer<typeof DescriptionSchema>

export const ConnectorSuppliedValueSchema = z.string().regex(/\S+/).max(256)

export type ConnectorSuppliedValue = z.infer<typeof ConnectorSuppliedValueSchema>

export const ConnectorSuppliedValueListSchema = z.array(ConnectorSuppliedValueSchema)

export type ConnectorSuppliedValueList = z.infer<typeof ConnectorSuppliedValueListSchema>

export const OAuth2CustomPropTypeSchema = z.enum(['TOKEN_URL', 'AUTH_URL'])

export type OAuth2CustomPropType = z.infer<typeof OAuth2CustomPropTypeSchema>

export const OAuth2CustomParameterSchema = z
  .object({
    key: z
      .intersection(
        KeySchema,
        z
          .any()
          .meta({
            description: 'The key of the custom parameter required for OAuth 2.0 authentication.',
          }),
      )
      .exactOptional(),
    isRequired: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the custom parameter for OAuth 2.0 authentication is required.',
          }),
      )
      .exactOptional(),
    label: z
      .intersection(
        LabelSchema,
        z
          .any()
          .meta({
            description: 'The label of the custom parameter used for OAuth 2.0 authentication.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A description about the custom parameter used for OAuth 2.0 authentication.',
          }),
      )
      .exactOptional(),
    isSensitiveField: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether this authentication custom parameter is a sensitive field.',
          }),
      )
      .exactOptional(),
    connectorSuppliedValues: z
      .intersection(
        ConnectorSuppliedValueListSchema,
        z
          .any()
          .meta({
            description:
              'Contains default values for this authentication parameter that are supplied by the connector.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        OAuth2CustomPropTypeSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether custom parameter is used with TokenUrl or AuthUrl.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Custom parameter required for OAuth 2.0 authentication.' })

export type OAuth2CustomParameter = z.infer<typeof OAuth2CustomParameterSchema>

export const OAuth2CustomPropertiesListSchema = z.array(OAuth2CustomParameterSchema)

export type OAuth2CustomPropertiesList = z.infer<typeof OAuth2CustomPropertiesListSchema>

export const OAuth2DefaultsSchema = z
  .object({
    oauthScopes: z
      .intersection(
        OAuthScopeListSchema,
        z.any().meta({ description: 'OAuth 2.0 scopes that the connector supports.' }),
      )
      .exactOptional(),
    tokenUrls: z
      .intersection(
        TokenUrlListSchema,
        z.any().meta({ description: 'Token URLs that can be used for OAuth 2.0 authentication.' }),
      )
      .exactOptional(),
    authCodeUrls: z
      .intersection(
        AuthCodeUrlListSchema,
        z
          .any()
          .meta({ description: 'Auth code URLs that can be used for OAuth 2.0 authentication.' }),
      )
      .exactOptional(),
    oauth2GrantTypesSupported: z
      .intersection(
        OAuth2GrantTypeSupportedListSchema,
        z.any().meta({ description: 'OAuth 2.0 grant types supported by the connector.' }),
      )
      .exactOptional(),
    oauth2CustomProperties: z
      .intersection(
        OAuth2CustomPropertiesListSchema,
        z
          .any()
          .meta({
            description: 'List of custom parameters required for OAuth 2.0 authentication.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the default values required for OAuth 2.0 authentication.' })

export type OAuth2Defaults = z.infer<typeof OAuth2DefaultsSchema>

export const AuthParameterSchema = z
  .object({
    key: z
      .intersection(
        KeySchema,
        z
          .any()
          .meta({
            description: 'The authentication key required to authenticate with the connector.',
          }),
      )
      .exactOptional(),
    isRequired: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Indicates whether this authentication parameter is required.' }),
      )
      .exactOptional(),
    label: z
      .intersection(
        LabelSchema,
        z.any().meta({ description: 'Label used for authentication parameter.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description about the authentication parameter.' }),
      )
      .exactOptional(),
    isSensitiveField: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether this authentication parameter is a sensitive field.',
          }),
      )
      .exactOptional(),
    connectorSuppliedValues: z
      .intersection(
        ConnectorSuppliedValueListSchema,
        z
          .any()
          .meta({
            description:
              'Contains default values for this authentication parameter that are supplied by the connector.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about required authentication parameters.' })

export type AuthParameter = z.infer<typeof AuthParameterSchema>

export const AuthParameterListSchema = z.array(AuthParameterSchema)

export type AuthParameterList = z.infer<typeof AuthParameterListSchema>

export const CustomAuthConfigSchema = z
  .object({
    customAuthenticationType: z
      .intersection(
        CustomAuthenticationTypeSchema,
        z.any().meta({ description: 'The authentication type that the custom connector uses.' }),
      )
      .exactOptional(),
    authParameters: z
      .intersection(
        AuthParameterListSchema,
        z
          .any()
          .meta({
            description: 'Information about authentication parameters required for authentication.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration information required for custom authentication.' })

export type CustomAuthConfig = z.infer<typeof CustomAuthConfigSchema>

export const CustomAuthConfigListSchema = z.array(CustomAuthConfigSchema)

export type CustomAuthConfigList = z.infer<typeof CustomAuthConfigListSchema>

export const AuthenticationConfigSchema = z
  .object({
    isBasicAuthSupported: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether basic authentication is supported by the connector.',
          }),
      )
      .exactOptional(),
    isApiKeyAuthSupported: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether API key authentication is supported by the connector',
          }),
      )
      .exactOptional(),
    isOAuth2Supported: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether OAuth 2.0 authentication is supported by the connector.',
          }),
      )
      .exactOptional(),
    isCustomAuthSupported: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether custom authentication is supported by the connector',
          }),
      )
      .exactOptional(),
    oAuth2Defaults: z
      .intersection(
        OAuth2DefaultsSchema,
        z
          .any()
          .meta({
            description: 'Contains the default values required for OAuth 2.0 authentication.',
          }),
      )
      .exactOptional(),
    customAuthConfigs: z
      .intersection(
        CustomAuthConfigListSchema,
        z.any().meta({ description: 'Contains information required for custom authentication.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the authentication config that the connector supports.',
  })

export type AuthenticationConfig = z.infer<typeof AuthenticationConfigSchema>

export const ConnectorRuntimeSettingDataTypeSchema = z.string().regex(/\S+/).max(256)

export type ConnectorRuntimeSettingDataType = z.infer<typeof ConnectorRuntimeSettingDataTypeSchema>

export const ConnectorRuntimeSettingScopeSchema = z.string().regex(/\S+/).max(256)

export type ConnectorRuntimeSettingScope = z.infer<typeof ConnectorRuntimeSettingScopeSchema>

export const ConnectorSuppliedValueOptionListSchema = z.array(ConnectorSuppliedValueSchema)

export type ConnectorSuppliedValueOptionList = z.infer<
  typeof ConnectorSuppliedValueOptionListSchema
>

export const ConnectorRuntimeSettingSchema = z
  .object({
    key: z
      .intersection(
        KeySchema,
        z
          .any()
          .meta({ description: 'Contains value information about the connector runtime setting.' }),
      )
      .exactOptional(),
    dataType: z
      .intersection(
        ConnectorRuntimeSettingDataTypeSchema,
        z.any().meta({ description: 'Data type of the connector runtime setting.' }),
      )
      .exactOptional(),
    isRequired: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Indicates whether this connector runtime setting is required.' }),
      )
      .exactOptional(),
    label: z
      .intersection(
        LabelSchema,
        z.any().meta({ description: 'A label used for connector runtime setting.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description about the connector runtime setting.' }),
      )
      .exactOptional(),
    scope: z
      .intersection(
        ConnectorRuntimeSettingScopeSchema,
        z.any().meta({ description: 'Indicates the scope of the connector runtime setting.' }),
      )
      .exactOptional(),
    connectorSuppliedValueOptions: z
      .intersection(
        ConnectorSuppliedValueOptionListSchema,
        z
          .any()
          .meta({
            description:
              'Contains default values for the connector runtime setting that are supplied by the connector.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the connector runtime settings that are required for flow execution.',
  })

export type ConnectorRuntimeSetting = z.infer<typeof ConnectorRuntimeSettingSchema>

export const ConnectorRuntimeSettingListSchema = z.array(ConnectorRuntimeSettingSchema)

export type ConnectorRuntimeSettingList = z.infer<typeof ConnectorRuntimeSettingListSchema>

export const SupportedApiVersionSchema = z.string().regex(/\S+/).max(256)

export type SupportedApiVersion = z.infer<typeof SupportedApiVersionSchema>

export const SupportedApiVersionListSchema = z.array(SupportedApiVersionSchema)

export type SupportedApiVersionList = z.infer<typeof SupportedApiVersionListSchema>

export const OperatorsSchema = z.enum([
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

export type Operators = z.infer<typeof OperatorsSchema>

export const SupportedOperatorListSchema = z.array(OperatorsSchema)

export type SupportedOperatorList = z.infer<typeof SupportedOperatorListSchema>

export const SupportedWriteOperationListSchema = z.array(WriteOperationTypeSchema)

export type SupportedWriteOperationList = z.infer<typeof SupportedWriteOperationListSchema>

export const ConnectorProvisioningTypeSchema = z
  .literal('LAMBDA')
  .meta({ description: 'The type of provisioning that the connector supports, such as Lambda.' })

export type ConnectorProvisioningType = z.infer<typeof ConnectorProvisioningTypeSchema>

export const LambdaConnectorProvisioningConfigSchema = z
  .object({
    lambdaArn: z.intersection(
      ARNSchema,
      z.any().meta({ description: 'Lambda ARN of the connector being registered.' }),
    ),
  })
  .meta({
    description:
      'Contains information about the configuration of the lambda which is being registered as the connector.',
  })

export type LambdaConnectorProvisioningConfig = z.infer<
  typeof LambdaConnectorProvisioningConfigSchema
>

export const ConnectorProvisioningConfigSchema = z
  .object({
    lambda: z
      .intersection(
        LambdaConnectorProvisioningConfigSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the configuration of the lambda which is being registered as the connector.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the configuration of the connector being registered.',
  })

export type ConnectorProvisioningConfig = z.infer<typeof ConnectorProvisioningConfigSchema>

export const LogoURLSchema = z
  .string()
  .regex(/^(https?|ftp|file):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .max(256)

export type LogoURL = z.infer<typeof LogoURLSchema>

export const RegisteredBySchema = z.string().regex(/\S+/).max(512)

export type RegisteredBy = z.infer<typeof RegisteredBySchema>

export const ConnectorConfigurationSchema = z
  .object({
    canUseAsSource: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' Specifies whether the connector can be used as a source. ' }),
      )
      .exactOptional(),
    canUseAsDestination: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: ' Specifies whether the connector can be used as a destination. ' }),
      )
      .exactOptional(),
    supportedDestinationConnectors: z
      .intersection(
        ConnectorTypeListSchema,
        z
          .any()
          .meta({
            description: ' Lists the connectors that are available for use as destinations. ',
          }),
      )
      .exactOptional(),
    supportedSchedulingFrequencies: z
      .intersection(
        SchedulingFrequencyTypeListSchema,
        z
          .any()
          .meta({ description: ' Specifies the supported flow frequency for that connector. ' }),
      )
      .exactOptional(),
    isPrivateLinkEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' Specifies if PrivateLink is enabled for that connector. ' }),
      )
      .exactOptional(),
    isPrivateLinkEndpointUrlRequired: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' Specifies if a PrivateLink endpoint URL is required. ' }),
      )
      .exactOptional(),
    supportedTriggerTypes: z
      .intersection(
        TriggerTypeListSchema,
        z.any().meta({ description: ' Specifies the supported trigger types for the flow. ' }),
      )
      .exactOptional(),
    connectorMetadata: z
      .intersection(
        ConnectorMetadataSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies connector-specific metadata such as <code>oAuthScopes</code>, <code>supportedRegions</code>, <code>privateLinkServiceUrl</code>, and so on. ',
          }),
      )
      .exactOptional(),
    connectorType: z
      .intersection(ConnectorTypeSchema, z.any().meta({ description: 'The connector type.' }))
      .exactOptional(),
    connectorLabel: z
      .intersection(
        ConnectorLabelSchema,
        z.any().meta({ description: 'The label used for registering the connector.' }),
      )
      .exactOptional(),
    connectorDescription: z
      .intersection(
        ConnectorDescriptionSchema,
        z.any().meta({ description: 'A description about the connector.' }),
      )
      .exactOptional(),
    connectorOwner: z
      .intersection(
        ConnectorOwnerSchema,
        z.any().meta({ description: 'The owner who developed the connector.' }),
      )
      .exactOptional(),
    connectorName: z
      .intersection(ConnectorNameSchema, z.any().meta({ description: 'The connector name.' }))
      .exactOptional(),
    connectorVersion: z
      .intersection(ConnectorVersionSchema, z.any().meta({ description: 'The connector version.' }))
      .exactOptional(),
    connectorArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) for the registered connector.' }),
      )
      .exactOptional(),
    connectorModes: z
      .intersection(
        ConnectorModeListSchema,
        z.any().meta({ description: 'The connection modes that the connector supports.' }),
      )
      .exactOptional(),
    authenticationConfig: z
      .intersection(
        AuthenticationConfigSchema,
        z.any().meta({ description: 'The authentication config required for the connector.' }),
      )
      .exactOptional(),
    connectorRuntimeSettings: z
      .intersection(
        ConnectorRuntimeSettingListSchema,
        z.any().meta({ description: 'The required connector runtime settings.' }),
      )
      .exactOptional(),
    supportedApiVersions: z
      .intersection(
        SupportedApiVersionListSchema,
        z
          .any()
          .meta({ description: 'A list of API versions that are supported by the connector.' }),
      )
      .exactOptional(),
    supportedOperators: z
      .intersection(
        SupportedOperatorListSchema,
        z.any().meta({ description: 'A list of operators supported by the connector.' }),
      )
      .exactOptional(),
    supportedWriteOperations: z
      .intersection(
        SupportedWriteOperationListSchema,
        z.any().meta({ description: 'A list of write operations supported by the connector.' }),
      )
      .exactOptional(),
    connectorProvisioningType: z
      .intersection(
        ConnectorProvisioningTypeSchema,
        z.any().meta({ description: 'The provisioning type used to register the connector.' }),
      )
      .exactOptional(),
    connectorProvisioningConfig: z
      .intersection(
        ConnectorProvisioningConfigSchema,
        z.any().meta({ description: 'The configuration required for registering the connector.' }),
      )
      .exactOptional(),
    logoURL: z
      .intersection(LogoURLSchema, z.any().meta({ description: 'Logo URL of the connector.' }))
      .exactOptional(),
    registeredAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date on which the connector was registered.' }),
      )
      .exactOptional(),
    registeredBy: z
      .intersection(
        RegisteredBySchema,
        z.any().meta({ description: 'Information about who registered the connector.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The configuration settings related to a given connector. ' })

export type ConnectorConfiguration = z.infer<typeof ConnectorConfigurationSchema>

export const DescribeConnectorResponseSchema = z.object({
  connectorConfiguration: z
    .intersection(
      ConnectorConfigurationSchema,
      z
        .any()
        .meta({ description: 'Configuration info of all the connectors that the user requested.' }),
    )
    .exactOptional(),
})

export type DescribeConnectorResponse = z.infer<typeof DescribeConnectorResponseSchema>

export const IdentifierSchema = z.string().regex(/\S+/).max(128)

export type Identifier = z.infer<typeof IdentifierSchema>

export const FieldTypeSchema = z.string()

export type FieldType = z.infer<typeof FieldTypeSchema>

export const FilterOperatorListSchema = z.array(OperatorSchema)

export type FilterOperatorList = z.infer<typeof FilterOperatorListSchema>

export const ValueSchema = z.string().regex(/\S+/).max(128)

export type Value = z.infer<typeof ValueSchema>

export const SupportedValueListSchema = z.array(ValueSchema)

export type SupportedValueList = z.infer<typeof SupportedValueListSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const RangeSchema = z
  .object({
    maximum: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'Maximum value supported by the field.' }),
      )
      .exactOptional(),
    minimum: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'Minimum value supported by the field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The range of values that the property supports.' })

export type Range = z.infer<typeof RangeSchema>

export const FieldTypeDetailsSchema = z
  .object({
    fieldType: z.intersection(
      FieldTypeSchema,
      z
        .any()
        .meta({ description: ' The type of field, such as string, integer, date, and so on. ' }),
    ),
    filterOperators: z.intersection(
      FilterOperatorListSchema,
      z.any().meta({ description: ' The list of operators supported by a field. ' }),
    ),
    supportedValues: z
      .intersection(
        SupportedValueListSchema,
        z
          .any()
          .meta({
            description:
              ' The list of values that a field can contain. For example, a Boolean <code>fieldType</code> can have two values: "true" and "false". ',
          }),
      )
      .exactOptional(),
    valueRegexPattern: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The regular expression pattern for the field name.' }),
      )
      .exactOptional(),
    supportedDateFormat: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date format that the field supports.' }),
      )
      .exactOptional(),
    fieldValueRange: z
      .intersection(
        RangeSchema,
        z.any().meta({ description: 'The range of values this field can hold.' }),
      )
      .exactOptional(),
    fieldLengthRange: z
      .intersection(
        RangeSchema,
        z.any().meta({ description: "This is the allowable length range for this field's value." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Contains details regarding the supported field type and the operators that can be applied for filtering. ',
  })

export type FieldTypeDetails = z.infer<typeof FieldTypeDetailsSchema>

export const SupportedFieldTypeDetailsSchema = z
  .object({
    v1: z.intersection(
      FieldTypeDetailsSchema,
      z
        .any()
        .meta({
          description:
            ' The initial supported version for <code>fieldType</code>. If this is later changed to a different version, v2 will be introduced. ',
        }),
    ),
  })
  .meta({
    description:
      ' Contains details regarding all the supported <code>FieldTypes</code> and their corresponding <code>filterOperators</code> and <code>supportedValues</code>. ',
  })

export type SupportedFieldTypeDetails = z.infer<typeof SupportedFieldTypeDetailsSchema>

export const SourceFieldPropertiesSchema = z
  .object({
    isRetrievable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: ' Indicates whether the field can be returned in a search result. ',
          }),
      )
      .exactOptional(),
    isQueryable: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' Indicates if the field can be queried. ' }),
      )
      .exactOptional(),
    isTimestampFieldForIncrementalQueries: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates if this timestamp field can be used for incremental queries.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The properties that can be applied to a field when the connector is being used as a source. ',
  })

export type SourceFieldProperties = z.infer<typeof SourceFieldPropertiesSchema>

export const DestinationFieldPropertiesSchema = z
  .object({
    isCreatable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: ' Specifies if the destination field can be created by the current user. ',
          }),
      )
      .exactOptional(),
    isNullable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: ' Specifies if the destination field can have a null value. ' }),
      )
      .exactOptional(),
    isUpsertable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies if the flow run can either insert new rows in the destination field if they do not already exist, or update them if they do. ',
          }),
      )
      .exactOptional(),
    isUpdatable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies whether the field can be updated during an <code>UPDATE</code> or <code>UPSERT</code> write operation. ',
          }),
      )
      .exactOptional(),
    isDefaultedOnCreate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the field can use the default value during a Create operation.',
          }),
      )
      .exactOptional(),
    supportedWriteOperations: z
      .intersection(
        SupportedWriteOperationListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of supported write operations. For each write operation listed, this field can be used in <code>idFieldNames</code> when that write operation is present as a destination option. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The properties that can be applied to a field when connector is being used as a destination. ',
  })

export type DestinationFieldProperties = z.infer<typeof DestinationFieldPropertiesSchema>

export const ConnectorEntityFieldSchema = z
  .object({
    identifier: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: ' The unique identifier of the connector field. ' }),
    ),
    parentIdentifier: z
      .intersection(
        IdentifierSchema,
        z.any().meta({ description: 'The parent identifier of the connector field.' }),
      )
      .exactOptional(),
    label: z
      .intersection(
        LabelSchema,
        z.any().meta({ description: ' The label applied to a connector entity field. ' }),
      )
      .exactOptional(),
    isPrimaryKey: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Booelan value that indicates whether this field can be used as a primary key.',
          }),
      )
      .exactOptional(),
    defaultValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Default value that can be assigned to this field.' }),
      )
      .exactOptional(),
    isDeprecated: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Booelan value that indicates whether this field is deprecated or not.',
          }),
      )
      .exactOptional(),
    supportedFieldTypeDetails: z
      .intersection(
        SupportedFieldTypeDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' Contains details regarding the supported <code>FieldType</code>, including the corresponding <code>filterOperators</code> and <code>supportedValues</code>. ',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' A description of the connector entity field. ' }),
      )
      .exactOptional(),
    sourceProperties: z
      .intersection(
        SourceFieldPropertiesSchema,
        z
          .any()
          .meta({
            description:
              ' The properties that can be applied to a field when the connector is being used as a source. ',
          }),
      )
      .exactOptional(),
    destinationProperties: z
      .intersection(
        DestinationFieldPropertiesSchema,
        z
          .any()
          .meta({
            description:
              ' The properties applied to a field when the connector is being used as a destination. ',
          }),
      )
      .exactOptional(),
    customProperties: z
      .intersection(
        CustomPropertiesSchema,
        z
          .any()
          .meta({
            description: 'A map that has specific properties related to the ConnectorEntityField.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Describes the data model of a connector field. For example, for an <i>account</i> entity, the fields would be <i>account name</i>, <i>account ID</i>, and so on. ',
  })

export type ConnectorEntityField = z.infer<typeof ConnectorEntityFieldSchema>

export const ConnectorEntityFieldListSchema = z.array(ConnectorEntityFieldSchema)

export type ConnectorEntityFieldList = z.infer<typeof ConnectorEntityFieldListSchema>

export const DescribeConnectorEntityResponseSchema = z.object({
  connectorEntityFields: z.intersection(
    ConnectorEntityFieldListSchema,
    z
      .any()
      .meta({
        description:
          ' Describes the fields for that connector entity. For example, for an <i>account</i> entity, the fields would be <i>account name</i>, <i>account ID</i>, and so on. ',
      }),
  ),
})

export type DescribeConnectorEntityResponse = z.infer<typeof DescribeConnectorEntityResponseSchema>

export const ConnectionModeSchema = z.enum(['Public', 'Private'])

export type ConnectionMode = z.infer<typeof ConnectionModeSchema>

export const PrivateConnectionProvisioningStatusSchema = z.enum(['FAILED', 'PENDING', 'CREATED'])

export type PrivateConnectionProvisioningStatus = z.infer<
  typeof PrivateConnectionProvisioningStatusSchema
>

export const PrivateConnectionProvisioningFailureMessageSchema = z
  .string()
  .regex(/[\s\w\/!@#+=.-]*/)
  .max(2048)

export type PrivateConnectionProvisioningFailureMessage = z.infer<
  typeof PrivateConnectionProvisioningFailureMessageSchema
>

export const PrivateConnectionProvisioningFailureCauseSchema = z.enum([
  'CONNECTOR_AUTHENTICATION',
  'CONNECTOR_SERVER',
  'INTERNAL_SERVER',
  'ACCESS_DENIED',
  'VALIDATION',
])

export type PrivateConnectionProvisioningFailureCause = z.infer<
  typeof PrivateConnectionProvisioningFailureCauseSchema
>

export const PrivateConnectionProvisioningStateSchema = z
  .object({
    status: z
      .intersection(
        PrivateConnectionProvisioningStatusSchema,
        z.any().meta({ description: ' Specifies the private connection provisioning status. ' }),
      )
      .exactOptional(),
    failureMessage: z
      .intersection(
        PrivateConnectionProvisioningFailureMessageSchema,
        z
          .any()
          .meta({ description: ' Specifies the private connection provisioning failure reason. ' }),
      )
      .exactOptional(),
    failureCause: z
      .intersection(
        PrivateConnectionProvisioningFailureCauseSchema,
        z
          .any()
          .meta({ description: ' Specifies the private connection provisioning failure cause. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Specifies the private connection provisioning state. ' })

export type PrivateConnectionProvisioningState = z.infer<
  typeof PrivateConnectionProvisioningStateSchema
>

export const ConnectorProfileSchema = z
  .object({
    connectorProfileArn: z
      .intersection(
        ConnectorProfileArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the connector profile. ' }),
      )
      .exactOptional(),
    connectorProfileName: z
      .intersection(
        ConnectorProfileNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          }),
      )
      .exactOptional(),
    connectorType: z
      .intersection(
        ConnectorTypeSchema,
        z
          .any()
          .meta({
            description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
          }),
      )
      .exactOptional(),
    connectorLabel: z
      .intersection(
        ConnectorLabelSchema,
        z.any().meta({ description: 'The label for the connector profile being created.' }),
      )
      .exactOptional(),
    connectionMode: z
      .intersection(
        ConnectionModeSchema,
        z
          .any()
          .meta({ description: ' Indicates the connection mode and if it is public or private. ' }),
      )
      .exactOptional(),
    credentialsArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description: ' The Amazon Resource Name (ARN) of the connector profile credentials. ',
          }),
      )
      .exactOptional(),
    connectorProfileProperties: z
      .intersection(
        ConnectorProfilePropertiesSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific properties of the profile configuration. ',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: ' Specifies when the connector profile was created. ' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: ' Specifies when the connector profile was last updated. ' }),
      )
      .exactOptional(),
    privateConnectionProvisioningState: z
      .intersection(
        PrivateConnectionProvisioningStateSchema,
        z.any().meta({ description: ' Specifies the private connection provisioning state. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Describes an instance of a connector. This includes the provided name, credentials ARN, connection-mode, and so on. To keep the API intuitive and extensible, the fields that are common to all types of connector profiles are explicitly specified at the top level. The rest of the connector-specific properties are available via the <code>connectorProfileProperties</code> field. ',
  })

export type ConnectorProfile = z.infer<typeof ConnectorProfileSchema>

export const ConnectorProfileDetailListSchema = z.array(ConnectorProfileSchema)

export type ConnectorProfileDetailList = z.infer<typeof ConnectorProfileDetailListSchema>

export const NextTokenSchema = z.string().regex(/\S+/).max(2048)

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeConnectorProfilesResponseSchema = z.object({
  connectorProfileDetails: z
    .intersection(
      ConnectorProfileDetailListSchema,
      z
        .any()
        .meta({
          description:
            ' Returns information about the connector profiles associated with the flow. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The pagination token for the next page of data. If <code>nextToken=null</code>, this means that all records have been fetched. ',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectorProfilesResponse = z.infer<
  typeof DescribeConnectorProfilesResponseSchema
>

export const ConnectorConfigurationsMapSchema = z.record(z.string(), ConnectorConfigurationSchema)

export type ConnectorConfigurationsMap = z.infer<typeof ConnectorConfigurationsMapSchema>

export const ApplicationTypeSchema = z.string().regex(/\S+/).max(512)

export type ApplicationType = z.infer<typeof ApplicationTypeSchema>

export const ConnectorDetailSchema = z
  .object({
    connectorDescription: z
      .intersection(
        ConnectorDescriptionSchema,
        z.any().meta({ description: 'A description about the registered connector.' }),
      )
      .exactOptional(),
    connectorName: z
      .intersection(
        ConnectorNameSchema,
        z.any().meta({ description: 'The name of the connector.' }),
      )
      .exactOptional(),
    connectorOwner: z
      .intersection(
        ConnectorOwnerSchema,
        z.any().meta({ description: 'The owner of the connector.' }),
      )
      .exactOptional(),
    connectorVersion: z
      .intersection(ConnectorVersionSchema, z.any().meta({ description: 'The connector version.' }))
      .exactOptional(),
    applicationType: z
      .intersection(
        ApplicationTypeSchema,
        z.any().meta({ description: 'The application type of the connector.' }),
      )
      .exactOptional(),
    connectorType: z
      .intersection(ConnectorTypeSchema, z.any().meta({ description: 'The connector type.' }))
      .exactOptional(),
    connectorLabel: z
      .intersection(
        ConnectorLabelSchema,
        z.any().meta({ description: 'A label used for the connector.' }),
      )
      .exactOptional(),
    registeredAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time at which the connector was registered.' }),
      )
      .exactOptional(),
    registeredBy: z
      .intersection(
        RegisteredBySchema,
        z.any().meta({ description: 'The user who registered the connector.' }),
      )
      .exactOptional(),
    connectorProvisioningType: z
      .intersection(
        ConnectorProvisioningTypeSchema,
        z.any().meta({ description: 'The provisioning type that the connector uses.' }),
      )
      .exactOptional(),
    connectorModes: z
      .intersection(
        ConnectorModeListSchema,
        z.any().meta({ description: 'The connection mode that the connector supports.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the registered connector.' })

export type ConnectorDetail = z.infer<typeof ConnectorDetailSchema>

export const ConnectorListSchema = z.array(ConnectorDetailSchema)

export type ConnectorList = z.infer<typeof ConnectorListSchema>

export const DescribeConnectorsResponseSchema = z.object({
  connectorConfigurations: z
    .intersection(
      ConnectorConfigurationsMapSchema,
      z
        .any()
        .meta({
          description: ' The configuration that is applied to the connectors used in the flow. ',
        }),
    )
    .exactOptional(),
  connectors: z
    .intersection(
      ConnectorListSchema,
      z
        .any()
        .meta({ description: 'Information about the connectors supported in Amazon AppFlow.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: ' The pagination token for the next page of data. ' }),
    )
    .exactOptional(),
})

export type DescribeConnectorsResponse = z.infer<typeof DescribeConnectorsResponseSchema>

export const FlowDescriptionSchema = z
  .string()
  .regex(/[\w!@#\-.?,\s]*/)
  .max(2048)

export type FlowDescription = z.infer<typeof FlowDescriptionSchema>

export const FlowNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][\w!@#.-]+/)
  .max(256)

export type FlowName = z.infer<typeof FlowNameSchema>

export const KMSArnSchema = z
  .string()
  .regex(/arn:aws:kms:.*:[0-9]+:.*/)
  .min(20)
  .max(2048)

export type KMSArn = z.infer<typeof KMSArnSchema>

export const FlowStatusMessageSchema = z
  .string()
  .regex(/[\s\w\/!@#+=.-]*/)
  .max(2048)

export type FlowStatusMessage = z.infer<typeof FlowStatusMessageSchema>

export const SourceFlowConfigSchema = z
  .object({
    connectorType: z.intersection(
      ConnectorTypeSchema,
      z
        .any()
        .meta({
          description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
        }),
    ),
    apiVersion: z
      .intersection(
        ApiVersionSchema,
        z
          .any()
          .meta({
            description: "The API version of the connector when it's used as a source in the flow.",
          }),
      )
      .exactOptional(),
    connectorProfileName: z
      .intersection(
        ConnectorProfileNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
          }),
      )
      .exactOptional(),
    sourceConnectorProperties: z.intersection(
      SourceConnectorPropertiesSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the information that is required to query a particular source connector. ',
        }),
    ),
    incrementalPullConfig: z
      .intersection(
        IncrementalPullConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Contains information about the configuration of the source connector used in the flow. ',
  })

export type SourceFlowConfig = z.infer<typeof SourceFlowConfigSchema>

export const DestinationFlowConfigListSchema = z.array(DestinationFlowConfigSchema)

export type DestinationFlowConfigList = z.infer<typeof DestinationFlowConfigListSchema>

export const MostRecentExecutionMessageSchema = z
  .string()
  .regex(/[\w!@#\-.?,\s]*/)
  .max(2048)

export type MostRecentExecutionMessage = z.infer<typeof MostRecentExecutionMessageSchema>

export const ExecutionStatusSchema = z.enum(['InProgress', 'Successful', 'Error'])

export type ExecutionStatus = z.infer<typeof ExecutionStatusSchema>

export const ExecutionDetailsSchema = z
  .object({
    mostRecentExecutionMessage: z
      .intersection(
        MostRecentExecutionMessageSchema,
        z.any().meta({ description: ' Describes the details of the most recent flow run. ' }),
      )
      .exactOptional(),
    mostRecentExecutionTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: ' Specifies the time of the most recent flow run. ' }),
      )
      .exactOptional(),
    mostRecentExecutionStatus: z
      .intersection(
        ExecutionStatusSchema,
        z.any().meta({ description: ' Specifies the status of the most recent flow run. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Describes the details of the flow run, including the timestamp, status, and message. ',
  })

export type ExecutionDetails = z.infer<typeof ExecutionDetailsSchema>

export const TriggerConfigSchema = z
  .object({
    triggerType: z.intersection(
      TriggerTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
        }),
    ),
    triggerProperties: z
      .intersection(
        TriggerPropertiesSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
  })

export type TriggerConfig = z.infer<typeof TriggerConfigSchema>

export const TasksSchema = z.array(TaskSchema)

export type Tasks = z.infer<typeof TasksSchema>

export const CreatedBySchema = z.string().regex(/\S+/).max(256)

export type CreatedBy = z.infer<typeof CreatedBySchema>

export const UpdatedBySchema = z.string().regex(/\S+/).max(256)

export type UpdatedBy = z.infer<typeof UpdatedBySchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const MetadataCatalogConfigSchema = z
  .object({
    glueDataCatalog: z
      .intersection(
        GlueDataCatalogConfigSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
  })

export type MetadataCatalogConfig = z.infer<typeof MetadataCatalogConfigSchema>

export const CatalogTypeSchema = z.literal('GLUE')

export type CatalogType = z.infer<typeof CatalogTypeSchema>

export const RegistrationOutputSchema = z
  .object({
    message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Explains the status of the registration attempt from Amazon AppFlow. If the attempt fails, the message explains why.',
          }),
      )
      .exactOptional(),
    result: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the number of resources that Amazon AppFlow created or updated. Possible resources include metadata tables and data partitions.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ExecutionStatusSchema,
        z
          .any()
          .meta({
            description: 'Indicates the status of the registration attempt from Amazon AppFlow.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Describes the status of an attempt from Amazon AppFlow to register a resource.</p> <p>When you run a flow that you've configured to use a metadata catalog, Amazon AppFlow registers a metadata table and data partitions with that catalog. This operation provides the status of that registration attempt. The operation also indicates how many related resources Amazon AppFlow created or updated.</p>",
  })

export type RegistrationOutput = z.infer<typeof RegistrationOutputSchema>

export const MetadataCatalogDetailSchema = z
  .object({
    catalogType: z
      .intersection(
        CatalogTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of metadata catalog that Amazon AppFlow used for the associated flow run. This parameter returns the following value:</p> <dl> <dt>GLUE</dt> <dd> <p>The metadata catalog is provided by the Glue Data Catalog. Glue includes the Glue Data Catalog as a component.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    tableName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the table that stores the metadata for the associated flow run. The table stores metadata that represents the data that the flow transferred. Amazon AppFlow stores the table in the metadata catalog.',
          }),
      )
      .exactOptional(),
    tableRegistrationOutput: z
      .intersection(
        RegistrationOutputSchema,
        z
          .any()
          .meta({
            description:
              'Describes the status of the attempt from Amazon AppFlow to register the metadata table with the metadata catalog. Amazon AppFlow creates or updates this table for the associated flow run.',
          }),
      )
      .exactOptional(),
    partitionRegistrationOutput: z
      .intersection(
        RegistrationOutputSchema,
        z
          .any()
          .meta({
            description:
              "Describes the status of the attempt from Amazon AppFlow to register the data partitions with the metadata catalog. The data partitions organize the flow output into a hierarchical path, such as a folder path in an S3 bucket. Amazon AppFlow creates the partitions (if they don't already exist) based on your flow configuration.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
  })

export type MetadataCatalogDetail = z.infer<typeof MetadataCatalogDetailSchema>

export const MetadataCatalogDetailsSchema = z.array(MetadataCatalogDetailSchema)

export type MetadataCatalogDetails = z.infer<typeof MetadataCatalogDetailsSchema>

export const DescribeFlowResponseSchema = z.object({
  flowArn: z
    .intersection(
      FlowArnSchema,
      z.any().meta({ description: " The flow's Amazon Resource Name (ARN). " }),
    )
    .exactOptional(),
  description: z
    .intersection(
      FlowDescriptionSchema,
      z.any().meta({ description: ' A description of the flow. ' }),
    )
    .exactOptional(),
  flowName: z
    .intersection(
      FlowNameSchema,
      z
        .any()
        .meta({
          description:
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        }),
    )
    .exactOptional(),
  kmsArn: z
    .intersection(
      KMSArnSchema,
      z
        .any()
        .meta({
          description:
            " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        }),
    )
    .exactOptional(),
  flowStatus: z
    .intersection(
      FlowStatusSchema,
      z.any().meta({ description: ' Indicates the current status of the flow. ' }),
    )
    .exactOptional(),
  flowStatusMessage: z
    .intersection(
      FlowStatusMessageSchema,
      z
        .any()
        .meta({
          description:
            ' Contains an error message if the flow status is in a suspended or error state. This applies only to scheduled or event-triggered flows. ',
        }),
    )
    .exactOptional(),
  sourceFlowConfig: z
    .intersection(
      SourceFlowConfigSchema,
      z
        .any()
        .meta({
          description:
            ' The configuration that controls how Amazon AppFlow retrieves data from the source connector. ',
        }),
    )
    .exactOptional(),
  destinationFlowConfigList: z
    .intersection(
      DestinationFlowConfigListSchema,
      z
        .any()
        .meta({
          description:
            ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
        }),
    )
    .exactOptional(),
  lastRunExecutionDetails: z
    .intersection(
      ExecutionDetailsSchema,
      z.any().meta({ description: ' Describes the details of the most recent flow run. ' }),
    )
    .exactOptional(),
  triggerConfig: z
    .intersection(
      TriggerConfigSchema,
      z
        .any()
        .meta({ description: ' The trigger settings that determine how and when the flow runs. ' }),
    )
    .exactOptional(),
  tasks: z
    .intersection(
      TasksSchema,
      z
        .any()
        .meta({
          description:
            ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      DateSchema,
      z.any().meta({ description: ' Specifies when the flow was created. ' }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      DateSchema,
      z.any().meta({ description: ' Specifies when the flow was last updated. ' }),
    )
    .exactOptional(),
  createdBy: z
    .intersection(
      CreatedBySchema,
      z.any().meta({ description: ' The ARN of the user who created the flow. ' }),
    )
    .exactOptional(),
  lastUpdatedBy: z
    .intersection(
      UpdatedBySchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the user name of the account that performed the most recent update. ',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: ' The tags used to organize, track, or control access for your flow. ',
        }),
    )
    .exactOptional(),
  metadataCatalogConfig: z
    .intersection(
      MetadataCatalogConfigSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
        }),
    )
    .exactOptional(),
  lastRunMetadataCatalogDetails: z
    .intersection(
      MetadataCatalogDetailsSchema,
      z
        .any()
        .meta({
          description:
            'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
        }),
    )
    .exactOptional(),
  schemaVersion: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            '<p>The version number of your data schema. Amazon AppFlow assigns this version number. The version number increases by one when you change any of the following settings in your flow configuration:</p> <ul> <li> <p>Source-to-destination field mappings</p> </li> <li> <p>Field data types</p> </li> <li> <p>Partition keys</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeFlowResponse = z.infer<typeof DescribeFlowResponseSchema>

export const ExecutionIdSchema = z.string().regex(/\S+/).max(256)

export type ExecutionId = z.infer<typeof ExecutionIdSchema>

export const ExecutionMessageSchema = z
  .string()
  .regex(/[\s\w\/!@#+=.-]*/)
  .max(2048)

export type ExecutionMessage = z.infer<typeof ExecutionMessageSchema>

export const ErrorInfoSchema = z
  .object({
    putFailuresCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: ' Specifies the failure count for the attempted flow. ' }),
      )
      .exactOptional(),
    executionMessage: z
      .intersection(
        ExecutionMessageSchema,
        z
          .any()
          .meta({ description: ' Specifies the error message that appears if a flow fails. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Provides details in the event of a failed flow, including the failure count and the related error messages. ',
  })

export type ErrorInfo = z.infer<typeof ErrorInfoSchema>

export const ExecutionResultSchema = z
  .object({
    errorInfo: z
      .intersection(
        ErrorInfoSchema,
        z
          .any()
          .meta({
            description: ' Provides any error message information related to the flow run. ',
          }),
      )
      .exactOptional(),
    bytesProcessed: z
      .intersection(
        LongSchema,
        z.any().meta({ description: ' The total number of bytes processed by the flow run. ' }),
      )
      .exactOptional(),
    bytesWritten: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: ' The total number of bytes written as a result of the flow run. ',
          }),
      )
      .exactOptional(),
    recordsProcessed: z
      .intersection(
        LongSchema,
        z.any().meta({ description: ' The number of records processed in the flow run. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Specifies the end result of the flow run. ' })

export type ExecutionResult = z.infer<typeof ExecutionResultSchema>

export const ExecutionRecordSchema = z
  .object({
    executionId: z
      .intersection(
        ExecutionIdSchema,
        z.any().meta({ description: ' Specifies the identifier of the given flow run. ' }),
      )
      .exactOptional(),
    executionStatus: z
      .intersection(
        ExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the flow run status and whether it is in progress, has completed successfully, or has failed. ',
          }),
      )
      .exactOptional(),
    executionResult: z
      .intersection(
        ExecutionResultSchema,
        z.any().meta({ description: ' Describes the result of the given flow run. ' }),
      )
      .exactOptional(),
    startedAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: ' Specifies the start time of the flow run. ' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: ' Specifies the time of the most recent update. ' }),
      )
      .exactOptional(),
    dataPullStartTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              ' The timestamp that determines the first new or updated record to be transferred in the flow run. ',
          }),
      )
      .exactOptional(),
    dataPullEndTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              ' The timestamp that indicates the last new or updated record to be transferred in the flow run. ',
          }),
      )
      .exactOptional(),
    metadataCatalogDetails: z
      .intersection(
        MetadataCatalogDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Describes the metadata catalog, metadata table, and data partitions that Amazon AppFlow used for the associated flow run.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Specifies information about the past flow run instances for a given flow. ',
  })

export type ExecutionRecord = z.infer<typeof ExecutionRecordSchema>

export const FlowExecutionListSchema = z.array(ExecutionRecordSchema)

export type FlowExecutionList = z.infer<typeof FlowExecutionListSchema>

export const DescribeFlowExecutionRecordsResponseSchema = z.object({
  flowExecutions: z
    .intersection(
      FlowExecutionListSchema,
      z.any().meta({ description: ' Returns a list of all instances when this flow was run. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: ' The pagination token for the next page of data. ' }),
    )
    .exactOptional(),
})

export type DescribeFlowExecutionRecordsResponse = z.infer<
  typeof DescribeFlowExecutionRecordsResponseSchema
>

export const ConnectorEntitySchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z.any().meta({ description: ' The name of the connector entity. ' }),
    ),
    label: z
      .intersection(
        LabelSchema,
        z.any().meta({ description: ' The label applied to the connector entity. ' }),
      )
      .exactOptional(),
    hasNestedEntities: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies whether the connector entity is a parent or a category and has more entities nested underneath it. If another call is made with <code>entitiesPath = "the_current_entity_name_with_hasNestedEntities_true"</code>, then it returns the nested entities underneath it. This provides a way to retrieve all supported entities in a recursive fashion. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The high-level entity that can be queried in Amazon AppFlow. For example, a Salesforce entity might be an <i>Account</i> or <i>Opportunity</i>, whereas a ServiceNow entity might be an <i>Incident</i>. ',
  })

export type ConnectorEntity = z.infer<typeof ConnectorEntitySchema>

export const ConnectorEntityListSchema = z.array(ConnectorEntitySchema)

export type ConnectorEntityList = z.infer<typeof ConnectorEntityListSchema>

export const ConnectorEntityMapSchema = z.record(z.string(), ConnectorEntityListSchema)

export type ConnectorEntityMap = z.infer<typeof ConnectorEntityMapSchema>

export const ListConnectorEntitiesResponseSchema = z.object({
  connectorEntityMap: z.intersection(
    ConnectorEntityMapSchema,
    z
      .any()
      .meta({
        description:
          " The response of <code>ListConnectorEntities</code> lists entities grouped by category. This map's key represents the group name, and its value contains the list of entities belonging to that group. ",
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that you specify in your next <code>ListConnectorEntities</code> operation to get the next page of results in paginated response. The <code>ListConnectorEntities</code> operation provides this token if the response is too big for the page size.',
        }),
    )
    .exactOptional(),
})

export type ListConnectorEntitiesResponse = z.infer<typeof ListConnectorEntitiesResponseSchema>

export const ListConnectorsResponseSchema = z.object({
  connectors: z
    .intersection(
      ConnectorListSchema,
      z
        .any()
        .meta({
          description: 'Contains information about the connectors supported by Amazon AppFlow.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the next page of data. If nextToken=null, this means that all records have been fetched.',
        }),
    )
    .exactOptional(),
})

export type ListConnectorsResponse = z.infer<typeof ListConnectorsResponseSchema>

export const FlowDefinitionSchema = z
  .object({
    flowArn: z
      .intersection(
        FlowArnSchema,
        z.any().meta({ description: " The flow's Amazon Resource Name (ARN). " }),
      )
      .exactOptional(),
    description: z
      .intersection(
        FlowDescriptionSchema,
        z.any().meta({ description: ' A user-entered description of the flow. ' }),
      )
      .exactOptional(),
    flowName: z
      .intersection(
        FlowNameSchema,
        z
          .any()
          .meta({
            description:
              ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          }),
      )
      .exactOptional(),
    flowStatus: z
      .intersection(
        FlowStatusSchema,
        z.any().meta({ description: ' Indicates the current status of the flow. ' }),
      )
      .exactOptional(),
    sourceConnectorType: z
      .intersection(
        ConnectorTypeSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the source connector type, such as Salesforce, Amazon S3, Amplitude, and so on. ',
          }),
      )
      .exactOptional(),
    sourceConnectorLabel: z
      .intersection(
        ConnectorLabelSchema,
        z.any().meta({ description: 'The label of the source connector in the flow.' }),
      )
      .exactOptional(),
    destinationConnectorType: z
      .intersection(
        ConnectorTypeSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the destination connector type, such as Salesforce, Amazon S3, Amplitude, and so on. ',
          }),
      )
      .exactOptional(),
    destinationConnectorLabel: z
      .intersection(
        ConnectorLabelSchema,
        z.any().meta({ description: 'The label of the destination connector in the flow.' }),
      )
      .exactOptional(),
    triggerType: z
      .intersection(
        TriggerTypeSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: ' Specifies when the flow was created. ' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: ' Specifies when the flow was last updated. ' }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        CreatedBySchema,
        z.any().meta({ description: ' The ARN of the user who created the flow. ' }),
      )
      .exactOptional(),
    lastUpdatedBy: z
      .intersection(
        UpdatedBySchema,
        z
          .any()
          .meta({
            description: ' Specifies the account user name that most recently updated the flow. ',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description: ' The tags used to organize, track, or control access for your flow. ',
          }),
      )
      .exactOptional(),
    lastRunExecutionDetails: z
      .intersection(
        ExecutionDetailsSchema,
        z.any().meta({ description: ' Describes the details of the most recent flow run. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The properties of the flow, such as its source, destination, trigger type, and so on. ',
  })

export type FlowDefinition = z.infer<typeof FlowDefinitionSchema>

export const FlowListSchema = z.array(FlowDefinitionSchema)

export type FlowList = z.infer<typeof FlowListSchema>

export const ListFlowsResponseSchema = z.object({
  flows: z
    .intersection(
      FlowListSchema,
      z.any().meta({ description: ' The list of flows associated with your account. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: ' The pagination token for next page of data. ' }),
    )
    .exactOptional(),
})

export type ListFlowsResponse = z.infer<typeof ListFlowsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: ' The tags used to organize, track, or control access for your flow. ',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const RegisterConnectorResponseSchema = z.object({
  connectorArn: z
    .intersection(
      ARNSchema,
      z.any().meta({ description: 'The ARN of the connector being registered.' }),
    )
    .exactOptional(),
})

export type RegisterConnectorResponse = z.infer<typeof RegisterConnectorResponseSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const StartFlowResponseSchema = z.object({
  flowArn: z
    .intersection(
      FlowArnSchema,
      z.any().meta({ description: " The flow's Amazon Resource Name (ARN). " }),
    )
    .exactOptional(),
  flowStatus: z
    .intersection(
      FlowStatusSchema,
      z.any().meta({ description: ' Indicates the current status of the flow. ' }),
    )
    .exactOptional(),
  executionId: z
    .intersection(
      ExecutionIdSchema,
      z
        .any()
        .meta({
          description:
            ' Returns the internal execution ID of an on-demand flow when the flow is started. For scheduled or event-triggered flows, this value is null. ',
        }),
    )
    .exactOptional(),
})

export type StartFlowResponse = z.infer<typeof StartFlowResponseSchema>

export const StopFlowResponseSchema = z.object({
  flowArn: z
    .intersection(
      FlowArnSchema,
      z.any().meta({ description: " The flow's Amazon Resource Name (ARN). " }),
    )
    .exactOptional(),
  flowStatus: z
    .intersection(
      FlowStatusSchema,
      z.any().meta({ description: ' Indicates the current status of the flow. ' }),
    )
    .exactOptional(),
})

export type StopFlowResponse = z.infer<typeof StopFlowResponseSchema>

export const UnsupportedOperationExceptionSchema = z.any()

export type UnsupportedOperationException = z.infer<typeof UnsupportedOperationExceptionSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UnregisterConnectorResponseSchema = z.object({})

export type UnregisterConnectorResponse = z.infer<typeof UnregisterConnectorResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateConnectorProfileResponseSchema = z.object({
  connectorProfileArn: z
    .intersection(
      ConnectorProfileArnSchema,
      z.any().meta({ description: ' The Amazon Resource Name (ARN) of the connector profile. ' }),
    )
    .exactOptional(),
})

export type UpdateConnectorProfileResponse = z.infer<typeof UpdateConnectorProfileResponseSchema>

export const UpdateConnectorRegistrationResponseSchema = z.object({
  connectorArn: z
    .intersection(
      ARNSchema,
      z.any().meta({ description: 'The ARN of the connector being updated.' }),
    )
    .exactOptional(),
})

export type UpdateConnectorRegistrationResponse = z.infer<
  typeof UpdateConnectorRegistrationResponseSchema
>

export const UpdateFlowResponseSchema = z.object({
  flowStatus: z
    .intersection(
      FlowStatusSchema,
      z.any().meta({ description: 'Indicates the current status of the flow. ' }),
    )
    .exactOptional(),
})

export type UpdateFlowResponse = z.infer<typeof UpdateFlowResponseSchema>

export const ClientTokenSchema = z
  .string()
  .regex(/[ -~]+/)
  .min(1)
  .max(256)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const ConnectorProfileConfigSchema = z
  .object({
    connectorProfileProperties: z.intersection(
      ConnectorProfilePropertiesSchema,
      z
        .any()
        .meta({ description: ' The connector-specific properties of the profile configuration. ' }),
    ),
    connectorProfileCredentials: z
      .intersection(
        ConnectorProfileCredentialsSchema,
        z
          .any()
          .meta({
            description: ' The connector-specific credentials required by each connector. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Defines the connector-specific configuration and credentials for the connector profile. ',
  })

export type ConnectorProfileConfig = z.infer<typeof ConnectorProfileConfigSchema>

export const ConnectorProfileNameListSchema = z.array(ConnectorProfileNameSchema).min(0).max(100)

export type ConnectorProfileNameList = z.infer<typeof ConnectorProfileNameListSchema>

export const CreateConnectorProfileRequestSchema = z.object({
  connectorProfileName: z.intersection(
    ConnectorProfileNameSchema,
    z
      .any()
      .meta({
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your Amazon Web Services account. ',
      }),
  ),
  kmsArn: z
    .intersection(
      KMSArnSchema,
      z
        .any()
        .meta({
          description:
            " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        }),
    )
    .exactOptional(),
  connectorType: z.intersection(
    ConnectorTypeSchema,
    z
      .any()
      .meta({ description: ' The type of connector, such as Salesforce, Amplitude, and so on. ' }),
  ),
  connectorLabel: z
    .intersection(
      ConnectorLabelSchema,
      z
        .any()
        .meta({
          description:
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        }),
    )
    .exactOptional(),
  connectionMode: z.intersection(
    ConnectionModeSchema,
    z
      .any()
      .meta({
        description:
          ' Indicates the connection mode and specifies whether it is public or private. Private flows use Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without exposing it to the public internet. ',
      }),
  ),
  connectorProfileConfig: z.intersection(
    ConnectorProfileConfigSchema,
    z
      .any()
      .meta({ description: ' Defines the connector-specific configuration and credentials. ' }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateConnectorProfile</code>. The token is active for 8 hours.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateConnectorProfileRequest = z.infer<typeof CreateConnectorProfileRequestSchema>

export const CreateFlowRequestSchema = z.object({
  flowName: z.intersection(
    FlowNameSchema,
    z
      .any()
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
  ),
  description: z
    .intersection(
      FlowDescriptionSchema,
      z.any().meta({ description: ' A description of the flow you want to create. ' }),
    )
    .exactOptional(),
  kmsArn: z
    .intersection(
      KMSArnSchema,
      z
        .any()
        .meta({
          description:
            " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
        }),
    )
    .exactOptional(),
  triggerConfig: z.intersection(
    TriggerConfigSchema,
    z
      .any()
      .meta({ description: ' The trigger settings that determine how and when the flow runs. ' }),
  ),
  sourceFlowConfig: z.intersection(
    SourceFlowConfigSchema,
    z
      .any()
      .meta({
        description:
          ' The configuration that controls how Amazon AppFlow retrieves data from the source connector. ',
      }),
  ),
  destinationFlowConfigList: z.intersection(
    DestinationFlowConfigListSchema,
    z
      .any()
      .meta({
        description:
          ' The configuration that controls how Amazon AppFlow places data in the destination connector. ',
      }),
  ),
  tasks: z.intersection(
    TasksSchema,
    z
      .any()
      .meta({
        description:
          ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: ' The tags used to organize, track, or control access for your flow. ',
        }),
    )
    .exactOptional(),
  metadataCatalogConfig: z
    .intersection(
      MetadataCatalogConfigSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateFlow</code>. The token is active for 8 hours.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateFlowRequest = z.infer<typeof CreateFlowRequestSchema>

export const CredentialsMapKeySchema = z.string().regex(/[\w]+/).min(1).max(128)

export type CredentialsMapKey = z.infer<typeof CredentialsMapKeySchema>

export const CustomPropertyKeySchema = z.string().regex(/[\w]+/).min(1).max(128)

export type CustomPropertyKey = z.infer<typeof CustomPropertyKeySchema>

export const DeleteConnectorProfileRequestSchema = z.object({
  connectorProfileName: z.intersection(
    ConnectorProfileNameSchema,
    z
      .any()
      .meta({
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
      }),
  ),
  forceDelete: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
        }),
    )
    .exactOptional(),
})

export type DeleteConnectorProfileRequest = z.infer<typeof DeleteConnectorProfileRequestSchema>

export const DeleteFlowRequestSchema = z.object({
  flowName: z.intersection(
    FlowNameSchema,
    z
      .any()
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
  ),
  forceDelete: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
        }),
    )
    .exactOptional(),
})

export type DeleteFlowRequest = z.infer<typeof DeleteFlowRequestSchema>

export const DescribeConnectorEntityRequestSchema = z.object({
  connectorEntityName: z.intersection(
    EntityNameSchema,
    z.any().meta({ description: ' The entity name for that connector. ' }),
  ),
  connectorType: z
    .intersection(
      ConnectorTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
        }),
    )
    .exactOptional(),
  connectorProfileName: z
    .intersection(
      ConnectorProfileNameSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        }),
    )
    .exactOptional(),
  apiVersion: z
    .intersection(
      ApiVersionSchema,
      z.any().meta({ description: "The version of the API that's used by the connector." }),
    )
    .exactOptional(),
})

export type DescribeConnectorEntityRequest = z.infer<typeof DescribeConnectorEntityRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeConnectorProfilesRequestSchema = z.object({
  connectorProfileNames: z
    .intersection(
      ConnectorProfileNameListSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        }),
    )
    .exactOptional(),
  connectorType: z
    .intersection(
      ConnectorTypeSchema,
      z
        .any()
        .meta({
          description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
        }),
    )
    .exactOptional(),
  connectorLabel: z
    .intersection(
      ConnectorLabelSchema,
      z
        .any()
        .meta({
          description:
            'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: ' The pagination token for the next page of data. ' }),
    )
    .exactOptional(),
})

export type DescribeConnectorProfilesRequest = z.infer<
  typeof DescribeConnectorProfilesRequestSchema
>

export const DescribeConnectorRequestSchema = z.object({
  connectorType: z.intersection(
    ConnectorTypeSchema,
    z
      .any()
      .meta({
        description:
          'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
      }),
  ),
  connectorLabel: z
    .intersection(
      ConnectorLabelSchema,
      z
        .any()
        .meta({
          description:
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectorRequest = z.infer<typeof DescribeConnectorRequestSchema>

export const DescribeConnectorsRequestSchema = z.object({
  connectorTypes: z
    .intersection(
      ConnectorTypeListSchema,
      z
        .any()
        .meta({
          description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items that should be returned in the result set. The default is 20.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: ' The pagination token for the next page of data. ' }),
    )
    .exactOptional(),
})

export type DescribeConnectorsRequest = z.infer<typeof DescribeConnectorsRequestSchema>

export const DescribeFlowExecutionRecordsRequestSchema = z.object({
  flowName: z.intersection(
    FlowNameSchema,
    z
      .any()
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
  ),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: ' The pagination token for the next page of data. ' }),
    )
    .exactOptional(),
})

export type DescribeFlowExecutionRecordsRequest = z.infer<
  typeof DescribeFlowExecutionRecordsRequestSchema
>

export const DescribeFlowRequestSchema = z.object({
  flowName: z.intersection(
    FlowNameSchema,
    z
      .any()
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
  ),
})

export type DescribeFlowRequest = z.infer<typeof DescribeFlowRequestSchema>

export const EntitiesPathSchema = z
  .string()
  .regex(/[\s\w\/!@#+=,.-]*/)
  .max(256)

export type EntitiesPath = z.infer<typeof EntitiesPathSchema>

export const GroupSchema = z.string().regex(/\S+/).max(128)

export type Group = z.infer<typeof GroupSchema>

export const ListEntitiesMaxResultsSchema = z.int().min(1).max(10000)

export type ListEntitiesMaxResults = z.infer<typeof ListEntitiesMaxResultsSchema>

export const ListConnectorEntitiesRequestSchema = z.object({
  connectorProfileName: z
    .intersection(
      ConnectorProfileNameSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
        }),
    )
    .exactOptional(),
  connectorType: z
    .intersection(
      ConnectorTypeSchema,
      z
        .any()
        .meta({
          description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
        }),
    )
    .exactOptional(),
  entitiesPath: z
    .intersection(
      EntitiesPathSchema,
      z
        .any()
        .meta({
          description:
            ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
        }),
    )
    .exactOptional(),
  apiVersion: z
    .intersection(
      ApiVersionSchema,
      z.any().meta({ description: "The version of the API that's used by the connector." }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListEntitiesMaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of items that the operation returns in the response.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
        }),
    )
    .exactOptional(),
})

export type ListConnectorEntitiesRequest = z.infer<typeof ListConnectorEntitiesRequestSchema>

export const ListConnectorsRequestSchema = z.object({
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations).',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The pagination token for the next page of data.' }),
    )
    .exactOptional(),
})

export type ListConnectorsRequest = z.infer<typeof ListConnectorsRequestSchema>

export const ListFlowsRequestSchema = z.object({
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the maximum number of items that should be returned in the result set. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: ' The pagination token for next page of data. ' }),
    )
    .exactOptional(),
})

export type ListFlowsRequest = z.infer<typeof ListFlowsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const OperatorPropertiesKeysSchema = z.enum([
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

export type OperatorPropertiesKeys = z.infer<typeof OperatorPropertiesKeysSchema>

export const ProfilePropertyKeySchema = z.string().regex(/[\w]+/).min(1).max(128)

export type ProfilePropertyKey = z.infer<typeof ProfilePropertyKeySchema>

export const RegisterConnectorRequestSchema = z.object({
  connectorLabel: z
    .intersection(
      ConnectorLabelSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: "A description about the connector that's being registered." }),
    )
    .exactOptional(),
  connectorProvisioningType: z
    .intersection(
      ConnectorProvisioningTypeSchema,
      z
        .any()
        .meta({
          description:
            'The provisioning type of the connector. Currently the only supported value is LAMBDA. ',
        }),
    )
    .exactOptional(),
  connectorProvisioningConfig: z
    .intersection(
      ConnectorProvisioningConfigSchema,
      z
        .any()
        .meta({
          description:
            'The provisioning type of the connector. Currently the only supported value is LAMBDA.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
        }),
    )
    .exactOptional(),
})

export type RegisterConnectorRequest = z.infer<typeof RegisterConnectorRequestSchema>

export const StartFlowRequestSchema = z.object({
  flowName: z.intersection(
    FlowNameSchema,
    z
      .any()
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>StartFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs for flows that run on a schedule or based on an event. However, the error doesn't occur for flows that run on demand. You set the conditions that initiate your flow for the <code>triggerConfig</code> parameter.</p> <p>If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>StartFlow</code>. The token is active for 8 hours.</p>",
        }),
    )
    .exactOptional(),
})

export type StartFlowRequest = z.infer<typeof StartFlowRequestSchema>

export const StopFlowRequestSchema = z.object({
  flowName: z.intersection(
    FlowNameSchema,
    z
      .any()
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
  ),
})

export type StopFlowRequest = z.infer<typeof StopFlowRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description: ' The tags used to organize, track, or control access for your flow. ',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UnregisterConnectorRequestSchema = z.object({
  connectorLabel: z.intersection(
    ConnectorLabelSchema,
    z
      .any()
      .meta({
        description:
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
      }),
  ),
  forceDelete: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
        }),
    )
    .exactOptional(),
})

export type UnregisterConnectorRequest = z.infer<typeof UnregisterConnectorRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateConnectorProfileRequestSchema = z.object({
  connectorProfileName: z.intersection(
    ConnectorProfileNameSchema,
    z
      .any()
      .meta({
        description:
          ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
      }),
  ),
  connectionMode: z.intersection(
    ConnectionModeSchema,
    z
      .any()
      .meta({ description: ' Indicates the connection mode and if it is public or private. ' }),
  ),
  connectorProfileConfig: z.intersection(
    ConnectorProfileConfigSchema,
    z
      .any()
      .meta({
        description: ' Defines the connector-specific profile configuration and credentials. ',
      }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
        }),
    )
    .exactOptional(),
})

export type UpdateConnectorProfileRequest = z.infer<typeof UpdateConnectorProfileRequestSchema>

export const UpdateConnectorRegistrationRequestSchema = z.object({
  connectorLabel: z.intersection(
    ConnectorLabelSchema,
    z
      .any()
      .meta({
        description:
          'The name of the connector. The name is unique for each connector registration in your AWS account.',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description: "A description about the update that you're applying to the connector.",
        }),
    )
    .exactOptional(),
  connectorProvisioningConfig: ConnectorProvisioningConfigSchema.exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorRegistration</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorRegistration</code>. The token is active for 8 hours.</p>",
        }),
    )
    .exactOptional(),
})

export type UpdateConnectorRegistrationRequest = z.infer<
  typeof UpdateConnectorRegistrationRequestSchema
>

export const UpdateFlowRequestSchema = z.object({
  flowName: z.intersection(
    FlowNameSchema,
    z
      .any()
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
  ),
  description: z
    .intersection(
      FlowDescriptionSchema,
      z.any().meta({ description: ' A description of the flow. ' }),
    )
    .exactOptional(),
  triggerConfig: z.intersection(
    TriggerConfigSchema,
    z
      .any()
      .meta({ description: ' The trigger settings that determine how and when the flow runs. ' }),
  ),
  sourceFlowConfig: SourceFlowConfigSchema,
  destinationFlowConfigList: z.intersection(
    DestinationFlowConfigListSchema,
    z
      .any()
      .meta({
        description:
          ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
      }),
  ),
  tasks: z.intersection(
    TasksSchema,
    z
      .any()
      .meta({
        description:
          ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
      }),
  ),
  metadataCatalogConfig: z
    .intersection(
      MetadataCatalogConfigSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the configuration that Amazon AppFlow uses when it catalogs the data that's transferred by the associated flow. When Amazon AppFlow catalogs the data from a flow, it stores metadata in a data catalog.",
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateFlow</code>. The token is active for 8 hours.</p>",
        }),
    )
    .exactOptional(),
})

export type UpdateFlowRequest = z.infer<typeof UpdateFlowRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postCreateConnectorProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    connectorProfileName: z
      .string()
      .regex(/[\w\/!@#+=.-]+/)
      .max(256)
      .meta({
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your Amazon Web Services account. ',
      }),
    kmsArn: z
      .string()
      .regex(/arn:aws:kms:.*:[0-9]+:.*/)
      .min(20)
      .max(2048)
      .meta({
        description:
          " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
      })
      .exactOptional(),
    connectorType: z
      .enum([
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
      .meta({ description: ' The type of connector, such as Salesforce, Amplitude, and so on. ' }),
    connectorLabel: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
      })
      .exactOptional(),
    connectionMode: z
      .enum(['Public', 'Private'])
      .meta({
        description:
          ' Indicates the connection mode and specifies whether it is public or private. Private flows use Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without exposing it to the public internet. ',
      }),
    connectorProfileConfig: z
      .object({
        connectorProfileProperties: z
          .intersection(
            ConnectorProfilePropertiesSchema,
            z
              .any()
              .meta({
                description: ' The connector-specific properties of the profile configuration. ',
              }),
          )
          .exactOptional(),
        connectorProfileCredentials: z
          .intersection(
            ConnectorProfileCredentialsSchema,
            z
              .any()
              .meta({
                description: ' The connector-specific credentials required by each connector. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Defines the connector-specific configuration and credentials for the connector profile. ',
      }),
    clientToken: z
      .string()
      .regex(/[ -~]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateConnectorProfile</code>. The token is active for 8 hours.</p>",
      })
      .exactOptional(),
  }),
  response: CreateConnectorProfileResponseSchema,
})

export const postCreateFlowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    flowName: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    description: z
      .string()
      .regex(/[\w!@#\-.?,\s]*/)
      .max(2048)
      .meta({ description: ' A description of the flow you want to create. ' })
      .exactOptional(),
    kmsArn: z
      .string()
      .regex(/arn:aws:kms:.*:[0-9]+:.*/)
      .min(20)
      .max(2048)
      .meta({
        description:
          " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
      })
      .exactOptional(),
    triggerConfig: z
      .object({
        triggerType: z
          .intersection(
            TriggerTypeSchema,
            z
              .any()
              .meta({
                description:
                  ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
              }),
          )
          .exactOptional(),
        triggerProperties: z
          .intersection(
            TriggerPropertiesSchema,
            z
              .any()
              .meta({
                description:
                  ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
      }),
    sourceFlowConfig: z
      .object({
        connectorType: z
          .intersection(
            ConnectorTypeSchema,
            z
              .any()
              .meta({
                description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
              }),
          )
          .exactOptional(),
        apiVersion: z
          .intersection(
            ApiVersionSchema,
            z
              .any()
              .meta({
                description:
                  "The API version of the connector when it's used as a source in the flow.",
              }),
          )
          .exactOptional(),
        connectorProfileName: z
          .intersection(
            ConnectorProfileNameSchema,
            z
              .any()
              .meta({
                description:
                  ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
              }),
          )
          .exactOptional(),
        sourceConnectorProperties: z
          .intersection(
            SourceConnectorPropertiesSchema,
            z
              .any()
              .meta({
                description:
                  ' Specifies the information that is required to query a particular source connector. ',
              }),
          )
          .exactOptional(),
        incrementalPullConfig: z
          .intersection(
            IncrementalPullConfigSchema,
            z
              .any()
              .meta({
                description:
                  ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Contains information about the configuration of the source connector used in the flow. ',
      }),
    destinationFlowConfigList: z
      .array(DestinationFlowConfigSchema)
      .meta({
        description:
          ' The configuration that controls how Amazon AppFlow places data in the destination connector. ',
      }),
    tasks: z
      .array(TaskSchema)
      .meta({
        description:
          ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
      }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: ' The tags used to organize, track, or control access for your flow. ' })
      .exactOptional(),
    metadataCatalogConfig: z
      .object({
        glueDataCatalog: z
          .intersection(
            GlueDataCatalogConfigSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/[ -~]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateFlow</code>. The token is active for 8 hours.</p>",
      })
      .exactOptional(),
  }),
  response: CreateFlowResponseSchema,
})

export const postDeleteConnectorProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    connectorProfileName: z
      .string()
      .regex(/[\w\/!@#+=.-]+/)
      .max(256)
      .meta({
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
      }),
    forceDelete: z
      .boolean()
      .meta({
        description:
          ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
      })
      .exactOptional(),
  }),
  response: DeleteConnectorProfileResponseSchema,
})

export const postDeleteFlowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    flowName: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    forceDelete: z
      .boolean()
      .meta({
        description:
          ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
      })
      .exactOptional(),
  }),
  response: DeleteFlowResponseSchema,
})

export const postDescribeConnectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    connectorType: z
      .enum([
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
      .meta({
        description:
          'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
      }),
    connectorLabel: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
      })
      .exactOptional(),
  }),
  response: DescribeConnectorResponseSchema,
})

export const postDescribeConnectorEntityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    connectorEntityName: z
      .string()
      .regex(/\S+/)
      .max(1024)
      .meta({ description: ' The entity name for that connector. ' }),
    connectorType: z
      .enum([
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
      .meta({
        description:
          ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
      })
      .exactOptional(),
    connectorProfileName: z
      .string()
      .regex(/[\w\/!@#+=.-]+/)
      .max(256)
      .meta({
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
      })
      .exactOptional(),
    apiVersion: z
      .string()
      .regex(/\S+/)
      .max(256)
      .meta({ description: "The version of the API that's used by the connector." })
      .exactOptional(),
  }),
  response: DescribeConnectorEntityResponseSchema,
})

export const postDescribeConnectorProfilesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    connectorProfileNames: z
      .array(ConnectorProfileNameSchema)
      .min(0)
      .max(100)
      .meta({
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
      })
      .exactOptional(),
    connectorType: z
      .enum([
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
      .meta({ description: ' The type of connector, such as Salesforce, Amplitude, and so on. ' })
      .exactOptional(),
    connectorLabel: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/\S+/)
      .max(2048)
      .meta({ description: ' The pagination token for the next page of data. ' })
      .exactOptional(),
  }),
  response: DescribeConnectorProfilesResponseSchema,
})

export const postDescribeConnectorsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    connectorTypes: z
      .array(ConnectorTypeSchema)
      .min(0)
      .max(100)
      .meta({ description: ' The type of connector, such as Salesforce, Amplitude, and so on. ' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'The maximum number of items that should be returned in the result set. The default is 20.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/\S+/)
      .max(2048)
      .meta({ description: ' The pagination token for the next page of data. ' })
      .exactOptional(),
  }),
  response: DescribeConnectorsResponseSchema,
})

export const postDescribeFlowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    flowName: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
  }),
  response: DescribeFlowResponseSchema,
})

export const postDescribeFlowExecutionRecordsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    flowName: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/\S+/)
      .max(2048)
      .meta({ description: ' The pagination token for the next page of data. ' })
      .exactOptional(),
  }),
  response: DescribeFlowExecutionRecordsResponseSchema,
})

export const postListConnectorEntitiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    connectorProfileName: z
      .string()
      .regex(/[\w\/!@#+=.-]+/)
      .max(256)
      .meta({
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
      })
      .exactOptional(),
    connectorType: z
      .enum([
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
      .meta({ description: ' The type of connector, such as Salesforce, Amplitude, and so on. ' })
      .exactOptional(),
    entitiesPath: z
      .string()
      .regex(/[\s\w\/!@#+=,.-]*/)
      .max(256)
      .meta({
        description:
          ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
      })
      .exactOptional(),
    apiVersion: z
      .string()
      .regex(/\S+/)
      .max(256)
      .meta({ description: "The version of the API that's used by the connector." })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(10000)
      .meta({
        description: 'The maximum number of items that the operation returns in the response.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/\S+/)
      .max(2048)
      .meta({
        description:
          'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
      })
      .exactOptional(),
  }),
  response: ListConnectorEntitiesResponseSchema,
})

export const postListConnectorsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations).',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/\S+/)
      .max(2048)
      .meta({ description: 'The pagination token for the next page of data.' })
      .exactOptional(),
  }),
  response: ListConnectorsResponseSchema,
})

export const postListFlowsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          ' Specifies the maximum number of items that should be returned in the result set. ',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/\S+/)
      .max(2048)
      .meta({ description: ' The pagination token for next page of data. ' })
      .exactOptional(),
  }),
  response: ListFlowsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:aws:.*:.*:[0-9]+:.*/)
      .max(512),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:aws:.*:.*:[0-9]+:.*/)
      .max(512),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description: ' The tags used to organize, track, or control access for your flow. ',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:aws:.*:.*:[0-9]+:.*/)
      .max(512),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(0).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})

export const postRegisterConnectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    connectorLabel: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
      })
      .exactOptional(),
    description: z
      .string()
      .regex(/[\s\w\/!@#+=.-]*/)
      .max(1024)
      .meta({ description: "A description about the connector that's being registered." })
      .exactOptional(),
    connectorProvisioningType: z
      .literal('LAMBDA')
      .meta({
        description: 'The type of provisioning that the connector supports, such as Lambda.',
      })
      .exactOptional(),
    connectorProvisioningConfig: z
      .object({
        lambda: z
          .intersection(
            LambdaConnectorProvisioningConfigSchema,
            z
              .any()
              .meta({
                description:
                  'Contains information about the configuration of the lambda which is being registered as the connector.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains information about the configuration of the connector being registered.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/[ -~]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
      })
      .exactOptional(),
  }),
  response: RegisterConnectorResponseSchema,
})

export const postStartFlowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    flowName: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    clientToken: z
      .string()
      .regex(/[ -~]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>StartFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs for flows that run on a schedule or based on an event. However, the error doesn't occur for flows that run on demand. You set the conditions that initiate your flow for the <code>triggerConfig</code> parameter.</p> <p>If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>StartFlow</code>. The token is active for 8 hours.</p>",
      })
      .exactOptional(),
  }),
  response: StartFlowResponseSchema,
})

export const postStopFlowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    flowName: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
  }),
  response: StopFlowResponseSchema,
})

export const postUnregisterConnectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    connectorLabel: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
      }),
    forceDelete: z
      .boolean()
      .meta({
        description:
          'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
      })
      .exactOptional(),
  }),
  response: UnregisterConnectorResponseSchema,
})

export const postUpdateConnectorProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    connectorProfileName: z
      .string()
      .regex(/[\w\/!@#+=.-]+/)
      .max(256)
      .meta({
        description:
          ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
      }),
    connectionMode: z
      .enum(['Public', 'Private'])
      .meta({ description: ' Indicates the connection mode and if it is public or private. ' }),
    connectorProfileConfig: z
      .object({
        connectorProfileProperties: z
          .intersection(
            ConnectorProfilePropertiesSchema,
            z
              .any()
              .meta({
                description: ' The connector-specific properties of the profile configuration. ',
              }),
          )
          .exactOptional(),
        connectorProfileCredentials: z
          .intersection(
            ConnectorProfileCredentialsSchema,
            z
              .any()
              .meta({
                description: ' The connector-specific credentials required by each connector. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Defines the connector-specific configuration and credentials for the connector profile. ',
      }),
    clientToken: z
      .string()
      .regex(/[ -~]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
      })
      .exactOptional(),
  }),
  response: UpdateConnectorProfileResponseSchema,
})

export const postUpdateConnectorRegistrationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    connectorLabel: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          'The name of the connector. The name is unique for each connector registration in your AWS account.',
      }),
    description: z
      .string()
      .regex(/[\s\w\/!@#+=.-]*/)
      .max(1024)
      .meta({
        description: "A description about the update that you're applying to the connector.",
      })
      .exactOptional(),
    connectorProvisioningConfig: z
      .object({
        lambda: z
          .intersection(
            LambdaConnectorProvisioningConfigSchema,
            z
              .any()
              .meta({
                description:
                  'Contains information about the configuration of the lambda which is being registered as the connector.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains information about the configuration of the connector being registered.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/[ -~]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorRegistration</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorRegistration</code>. The token is active for 8 hours.</p>",
      })
      .exactOptional(),
  }),
  response: UpdateConnectorRegistrationResponseSchema,
})

export const postUpdateFlowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    flowName: z
      .string()
      .regex(/[a-zA-Z0-9][\w!@#.-]+/)
      .max(256)
      .meta({
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
    description: z
      .string()
      .regex(/[\w!@#\-.?,\s]*/)
      .max(2048)
      .meta({ description: ' A description of the flow. ' })
      .exactOptional(),
    triggerConfig: z
      .object({
        triggerType: z
          .intersection(
            TriggerTypeSchema,
            z
              .any()
              .meta({
                description:
                  ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
              }),
          )
          .exactOptional(),
        triggerProperties: z
          .intersection(
            TriggerPropertiesSchema,
            z
              .any()
              .meta({
                description:
                  ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
      }),
    sourceFlowConfig: z
      .object({
        connectorType: z
          .intersection(
            ConnectorTypeSchema,
            z
              .any()
              .meta({
                description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
              }),
          )
          .exactOptional(),
        apiVersion: z
          .intersection(
            ApiVersionSchema,
            z
              .any()
              .meta({
                description:
                  "The API version of the connector when it's used as a source in the flow.",
              }),
          )
          .exactOptional(),
        connectorProfileName: z
          .intersection(
            ConnectorProfileNameSchema,
            z
              .any()
              .meta({
                description:
                  ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
              }),
          )
          .exactOptional(),
        sourceConnectorProperties: z
          .intersection(
            SourceConnectorPropertiesSchema,
            z
              .any()
              .meta({
                description:
                  ' Specifies the information that is required to query a particular source connector. ',
              }),
          )
          .exactOptional(),
        incrementalPullConfig: z
          .intersection(
            IncrementalPullConfigSchema,
            z
              .any()
              .meta({
                description:
                  ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Contains information about the configuration of the source connector used in the flow. ',
      }),
    destinationFlowConfigList: z
      .array(DestinationFlowConfigSchema)
      .meta({
        description:
          ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
      }),
    tasks: z
      .array(TaskSchema)
      .meta({
        description:
          ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
      }),
    metadataCatalogConfig: z
      .object({
        glueDataCatalog: z
          .intersection(
            GlueDataCatalogConfigSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/[ -~]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateFlow</code>. The token is active for 8 hours.</p>",
      })
      .exactOptional(),
  }),
  response: UpdateFlowResponseSchema,
})
