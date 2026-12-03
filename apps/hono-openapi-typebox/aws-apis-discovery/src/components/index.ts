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

export const AssociateConfigurationItemsToApplicationResponseSchema = Type.Object(
  {},
  { ref: 'AssociateConfigurationItemsToApplicationResponse' },
)

export type AssociateConfigurationItemsToApplicationResponse = Static<
  typeof AssociateConfigurationItemsToApplicationResponseSchema
>

export const ApplicationIdSchema = Type.String({
  ref: 'ApplicationId',
  pattern: '\\S+',
  maxLength: 200,
})

export type ApplicationId = Static<typeof ApplicationIdSchema>

export const ConfigurationIdSchema = Type.String({
  ref: 'ConfigurationId',
  pattern: '\\S*',
  maxLength: 200,
})

export type ConfigurationId = Static<typeof ConfigurationIdSchema>

export const ConfigurationIdListSchema = Type.Array(ConfigurationIdSchema, {
  ref: 'ConfigurationIdList',
})

export type ConfigurationIdList = Static<typeof ConfigurationIdListSchema>

export const AssociateConfigurationItemsToApplicationRequestSchema = Type.Object(
  {
    applicationConfigurationId: Type.Intersect([
      ApplicationIdSchema,
      Type.Any({
        description:
          'The configuration ID of an application with which items are to be associated.',
      }),
    ]),
    configurationIds: Type.Intersect([
      ConfigurationIdListSchema,
      Type.Any({
        description: 'The ID of each configuration item to be associated with an application.',
      }),
    ]),
  },
  { ref: 'AssociateConfigurationItemsToApplicationRequest' },
)

export type AssociateConfigurationItemsToApplicationRequest = Static<
  typeof AssociateConfigurationItemsToApplicationRequestSchema
>

export const AuthorizationErrorExceptionSchema = Type.Any({ ref: 'AuthorizationErrorException' })

export type AuthorizationErrorException = Static<typeof AuthorizationErrorExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const ServerInternalErrorExceptionSchema = Type.Any({ ref: 'ServerInternalErrorException' })

export type ServerInternalErrorException = Static<typeof ServerInternalErrorExceptionSchema>

export const HomeRegionNotSetExceptionSchema = Type.Any({ ref: 'HomeRegionNotSetException' })

export type HomeRegionNotSetException = Static<typeof HomeRegionNotSetExceptionSchema>

export const ImportTaskIdentifierSchema = Type.String({
  ref: 'ImportTaskIdentifier',
  pattern: '\\S*',
  maxLength: 200,
})

export type ImportTaskIdentifier = Static<typeof ImportTaskIdentifierSchema>

export const BatchDeleteImportDataErrorCodeSchema = Type.Union(
  [Type.Literal('NOT_FOUND'), Type.Literal('INTERNAL_SERVER_ERROR'), Type.Literal('OVER_LIMIT')],
  { ref: 'BatchDeleteImportDataErrorCode' },
)

export type BatchDeleteImportDataErrorCode = Static<typeof BatchDeleteImportDataErrorCodeSchema>

export const BatchDeleteImportDataErrorDescriptionSchema = Type.String({
  ref: 'BatchDeleteImportDataErrorDescription',
})

export type BatchDeleteImportDataErrorDescription = Static<
  typeof BatchDeleteImportDataErrorDescriptionSchema
>

export const BatchDeleteImportDataErrorSchema = Type.Object(
  {
    importTaskId: Type.Optional(
      Type.Intersect([
        ImportTaskIdentifierSchema,
        Type.Any({ description: 'The unique import ID associated with the error that occurred.' }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        BatchDeleteImportDataErrorCodeSchema,
        Type.Any({ description: 'The type of error that occurred for a specific import task.' }),
      ]),
    ),
    errorDescription: Type.Optional(
      Type.Intersect([
        BatchDeleteImportDataErrorDescriptionSchema,
        Type.Any({
          description: 'The description of the error that occurred for a specific import task.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchDeleteImportDataError',
    description:
      'Error messages returned for each import task that you deleted as a response for this command.',
  },
)

export type BatchDeleteImportDataError = Static<typeof BatchDeleteImportDataErrorSchema>

export const BatchDeleteImportDataErrorListSchema = Type.Array(BatchDeleteImportDataErrorSchema, {
  ref: 'BatchDeleteImportDataErrorList',
})

export type BatchDeleteImportDataErrorList = Static<typeof BatchDeleteImportDataErrorListSchema>

export const BatchDeleteImportDataResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Intersect([
        BatchDeleteImportDataErrorListSchema,
        Type.Any({
          description:
            'Error messages returned for each import task that you deleted as a response for this command.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteImportDataResponse' },
)

export type BatchDeleteImportDataResponse = Static<typeof BatchDeleteImportDataResponseSchema>

export const ToDeleteIdentifierListSchema = Type.Array(ImportTaskIdentifierSchema, {
  ref: 'ToDeleteIdentifierList',
  minItems: 1,
  maxItems: 10,
})

export type ToDeleteIdentifierList = Static<typeof ToDeleteIdentifierListSchema>

export const BatchDeleteImportDataRequestSchema = Type.Object(
  {
    importTaskIds: Type.Intersect([
      ToDeleteIdentifierListSchema,
      Type.Any({ description: 'The IDs for the import tasks that you want to delete.' }),
    ]),
  },
  { ref: 'BatchDeleteImportDataRequest' },
)

export type BatchDeleteImportDataRequest = Static<typeof BatchDeleteImportDataRequestSchema>

export const StringSchema = Type.String({ ref: 'String', pattern: '[\\s\\S]*', maxLength: 10000 })

export type String = Static<typeof StringSchema>

export const CreateApplicationResponseSchema = Type.Object(
  {
    configurationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Configuration ID of an application to be created.' }),
      ]),
    ),
  },
  { ref: 'CreateApplicationResponse' },
)

export type CreateApplicationResponse = Static<typeof CreateApplicationResponseSchema>

export const ApplicationNameSchema = Type.String({
  ref: 'ApplicationName',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  maxLength: 127,
})

export type ApplicationName = Static<typeof ApplicationNameSchema>

export const ApplicationDescriptionSchema = Type.String({
  ref: 'ApplicationDescription',
  pattern: '(^$|[\\s\\S]*\\S[\\s\\S]*)',
  maxLength: 1000,
})

export type ApplicationDescription = Static<typeof ApplicationDescriptionSchema>

export const CreateApplicationRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'Name of the application to be created.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        ApplicationDescriptionSchema,
        Type.Any({ description: 'Description of the application to be created.' }),
      ]),
    ),
  },
  { ref: 'CreateApplicationRequest' },
)

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const CreateTagsResponseSchema = Type.Object({}, { ref: 'CreateTagsResponse' })

export type CreateTagsResponse = Static<typeof CreateTagsResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The type of tag on which to filter.' }),
    ]),
    value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: 'A value for a tag key on which to filter.' }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      '<p>Metadata that help you categorize IT assets.</p> <important> <p>Do not store sensitive information (like personal data) in tags.</p> </important>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagSetSchema = Type.Array(TagSchema, { ref: 'TagSet' })

export type TagSet = Static<typeof TagSetSchema>

export const CreateTagsRequestSchema = Type.Object(
  {
    configurationIds: Type.Intersect([
      ConfigurationIdListSchema,
      Type.Any({ description: 'A list of configuration items that you want to tag.' }),
    ]),
    tags: Type.Intersect([
      TagSetSchema,
      Type.Any({
        description:
          '<p>Tags that you want to associate with one or more configuration items. Specify the tags that you want to create in a <i>key</i>-<i>value</i> format. For example:</p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p>',
      }),
    ]),
  },
  { ref: 'CreateTagsRequest' },
)

export type CreateTagsRequest = Static<typeof CreateTagsRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const DeleteApplicationsResponseSchema = Type.Object(
  {},
  { ref: 'DeleteApplicationsResponse' },
)

export type DeleteApplicationsResponse = Static<typeof DeleteApplicationsResponseSchema>

export const ApplicationIdsListSchema = Type.Array(ApplicationIdSchema, {
  ref: 'ApplicationIdsList',
})

export type ApplicationIdsList = Static<typeof ApplicationIdsListSchema>

export const DeleteApplicationsRequestSchema = Type.Object(
  {
    configurationIds: Type.Intersect([
      ApplicationIdsListSchema,
      Type.Any({ description: 'Configuration ID of an application to be deleted.' }),
    ]),
  },
  { ref: 'DeleteApplicationsRequest' },
)

export type DeleteApplicationsRequest = Static<typeof DeleteApplicationsRequestSchema>

export const DeleteTagsResponseSchema = Type.Object({}, { ref: 'DeleteTagsResponse' })

export type DeleteTagsResponse = Static<typeof DeleteTagsResponseSchema>

export const DeleteTagsRequestSchema = Type.Object(
  {
    configurationIds: Type.Intersect([
      ConfigurationIdListSchema,
      Type.Any({ description: 'A list of configuration items with tags that you want to delete.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagSetSchema,
        Type.Any({
          description:
            '<p>Tags that you want to delete from one or more configuration items. Specify the tags that you want to delete in a <i>key</i>-<i>value</i> format. For example:</p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteTagsRequest' },
)

export type DeleteTagsRequest = Static<typeof DeleteTagsRequestSchema>

export const AgentIdSchema = Type.String({
  ref: 'AgentId',
  pattern: '\\S+',
  minLength: 10,
  maxLength: 20,
})

export type AgentId = Static<typeof AgentIdSchema>

export const AgentNetworkInfoSchema = Type.Object(
  {
    ipAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IP address for the host where the agent/connector resides.' }),
      ]),
    ),
    macAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The MAC address for the host where the agent/connector resides.',
        }),
      ]),
    ),
  },
  {
    ref: 'AgentNetworkInfo',
    description: 'Network details about the host where the agent/connector resides.',
  },
)

export type AgentNetworkInfo = Static<typeof AgentNetworkInfoSchema>

export const AgentNetworkInfoListSchema = Type.Array(AgentNetworkInfoSchema, {
  ref: 'AgentNetworkInfoList',
})

export type AgentNetworkInfoList = Static<typeof AgentNetworkInfoListSchema>

export const AgentStatusSchema = Type.Union(
  [
    Type.Literal('HEALTHY'),
    Type.Literal('UNHEALTHY'),
    Type.Literal('RUNNING'),
    Type.Literal('UNKNOWN'),
    Type.Literal('BLACKLISTED'),
    Type.Literal('SHUTDOWN'),
  ],
  { ref: 'AgentStatus' },
)

export type AgentStatus = Static<typeof AgentStatusSchema>

export const AgentInfoSchema = Type.Object(
  {
    agentId: Type.Optional(
      Type.Intersect([AgentIdSchema, Type.Any({ description: 'The agent or connector ID.' })]),
    ),
    hostName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the host where the agent or connector resides. The host can be a server or virtual machine.',
        }),
      ]),
    ),
    agentNetworkInfoList: Type.Optional(
      Type.Intersect([
        AgentNetworkInfoListSchema,
        Type.Any({
          description: 'Network details about the host where the agent or connector resides.',
        }),
      ]),
    ),
    connectorId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the connector.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The agent or connector version.' })]),
    ),
    health: Type.Optional(
      Type.Intersect([
        AgentStatusSchema,
        Type.Any({ description: 'The health of the agent or connector.' }),
      ]),
    ),
    lastHealthPingTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Time since agent or connector health was reported.' }),
      ]),
    ),
    collectionStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Status of the collection process for an agent or connector.' }),
      ]),
    ),
    agentType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Type of agent.' })]),
    ),
    registeredTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Agent's first registration timestamp in UTC." }),
      ]),
    ),
  },
  {
    ref: 'AgentInfo',
    description:
      'Information about agents or connectors associated with the user’s Amazon Web Services account. Information includes agent or connector IDs, IP addresses, media access control (MAC) addresses, agent or connector health, hostname where the agent or connector resides, and agent version for each agent.',
  },
)

export type AgentInfo = Static<typeof AgentInfoSchema>

export const AgentsInfoSchema = Type.Array(AgentInfoSchema, { ref: 'AgentsInfo' })

export type AgentsInfo = Static<typeof AgentsInfoSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeAgentsResponseSchema = Type.Object(
  {
    agentsInfo: Type.Optional(
      Type.Intersect([
        AgentsInfoSchema,
        Type.Any({
          description:
            'Lists agents or the Connector by ID or lists all agents/Connectors associated with your user account if you did not specify an agent/Connector ID. The output includes agent/Connector IDs, IP addresses, media access control (MAC) addresses, agent/Connector health, host name where the agent/Connector resides, and the version number of each agent/Connector.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Token to retrieve the next set of results. For example, if you specified 100 IDs for <code>DescribeAgentsRequest$agentIds</code> but set <code>DescribeAgentsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAgentsResponse' },
)

export type DescribeAgentsResponse = Static<typeof DescribeAgentsResponseSchema>

export const AgentIdsSchema = Type.Array(AgentIdSchema, { ref: 'AgentIds' })

export type AgentIds = Static<typeof AgentIdsSchema>

export const FilterValueSchema = Type.String({
  ref: 'FilterValue',
  pattern: '(^$|[\\s\\S]*\\S[\\s\\S]*)',
  maxLength: 1000,
})

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValuesSchema = Type.Array(FilterValueSchema, { ref: 'FilterValues' })

export type FilterValues = Static<typeof FilterValuesSchema>

export const ConditionSchema = Type.String({ ref: 'Condition', pattern: '\\S+', maxLength: 200 })

export type Condition = Static<typeof ConditionSchema>

export const FilterSchema = Type.Object(
  {
    name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the filter.' })]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({
        description:
          'A string value on which to filter. For example, if you choose the <code>destinationServer.osVersion</code> filter name, you could specify <code>Ubuntu</code> for the value.',
      }),
    ]),
    condition: Type.Intersect([
      ConditionSchema,
      Type.Any({
        description:
          'A conditional operator. The following operators are valid: EQUALS, NOT_EQUALS, CONTAINS, NOT_CONTAINS. If you specify multiple filters, the system utilizes all filters as though concatenated by <i>AND</i>. If you specify multiple values for a particular filter, the system differentiates the values using <i>OR</i>. Calling either <i>DescribeConfigurations</i> or <i>ListConfigurations</i> returns attributes of matching configuration items.',
      }),
    ]),
  },
  {
    ref: 'Filter',
    description:
      '<p>A filter that can use conditional operators.</p> <p>For more information about filters, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html">Querying Discovered Configuration Items</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>. </p>',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FiltersSchema = Type.Array(FilterSchema, { ref: 'Filters' })

export type Filters = Static<typeof FiltersSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const DescribeAgentsRequestSchema = Type.Object(
  {
    agentIds: Type.Optional(
      Type.Intersect([
        AgentIdsSchema,
        Type.Any({
          description:
            'The agent or the Connector IDs for which you want information. If you specify no IDs, the system returns information about all agents/Connectors associated with your Amazon Web Services user account.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>You can filter the request using various logical operators and a <i>key</i>-<i>value</i> format. For example: </p> <p> <code>{"key": "collectionStatus", "value": "STARTED"}</code> </p>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of agents/Connectors to return in a single page of output. The maximum value is 100.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Token to retrieve the next set of results. For example, if you previously specified 100 IDs for <code>DescribeAgentsRequest$agentIds</code> but set <code>DescribeAgentsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAgentsRequest' },
)

export type DescribeAgentsRequest = Static<typeof DescribeAgentsRequestSchema>

export const DescribeConfigurationsAttributeSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'DescribeConfigurationsAttribute',
})

export type DescribeConfigurationsAttribute = Static<typeof DescribeConfigurationsAttributeSchema>

export const DescribeConfigurationsAttributesSchema = Type.Array(
  DescribeConfigurationsAttributeSchema,
  { ref: 'DescribeConfigurationsAttributes' },
)

export type DescribeConfigurationsAttributes = Static<typeof DescribeConfigurationsAttributesSchema>

export const DescribeConfigurationsResponseSchema = Type.Object(
  {
    configurations: Type.Optional(
      Type.Intersect([
        DescribeConfigurationsAttributesSchema,
        Type.Any({ description: 'A key in the response map. The value is an array of data.' }),
      ]),
    ),
  },
  { ref: 'DescribeConfigurationsResponse' },
)

export type DescribeConfigurationsResponse = Static<typeof DescribeConfigurationsResponseSchema>

export const DescribeConfigurationsRequestSchema = Type.Object(
  {
    configurationIds: Type.Intersect([
      ConfigurationIdListSchema,
      Type.Any({ description: 'One or more configuration IDs.' }),
    ]),
  },
  { ref: 'DescribeConfigurationsRequest' },
)

export type DescribeConfigurationsRequest = Static<typeof DescribeConfigurationsRequestSchema>

export const ConfigurationsExportIdSchema = Type.String({
  ref: 'ConfigurationsExportId',
  pattern: '\\S*',
  maxLength: 200,
})

export type ConfigurationsExportId = Static<typeof ConfigurationsExportIdSchema>

export const ContinuousExportStatusSchema = Type.Union(
  [
    Type.Literal('START_IN_PROGRESS'),
    Type.Literal('START_FAILED'),
    Type.Literal('ACTIVE'),
    Type.Literal('ERROR'),
    Type.Literal('STOP_IN_PROGRESS'),
    Type.Literal('STOP_FAILED'),
    Type.Literal('INACTIVE'),
  ],
  { ref: 'ContinuousExportStatus' },
)

export type ContinuousExportStatus = Static<typeof ContinuousExportStatusSchema>

export const StringMax255Schema = Type.String({
  ref: 'StringMax255',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 255,
})

export type StringMax255 = Static<typeof StringMax255Schema>

export const S3BucketSchema = Type.String({ ref: 'S3Bucket' })

export type S3Bucket = Static<typeof S3BucketSchema>

export const TimeStampSchema = Type.String({ ref: 'TimeStamp', format: 'date-time' })

export type TimeStamp = Static<typeof TimeStampSchema>

export const DataSourceSchema = Type.Literal('AGENT', { ref: 'DataSource' })

export type DataSource = Static<typeof DataSourceSchema>

export const SchemaStorageConfigSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'SchemaStorageConfig',
})

export type SchemaStorageConfig = Static<typeof SchemaStorageConfigSchema>

export const ContinuousExportDescriptionSchema = Type.Object(
  {
    exportId: Type.Optional(
      Type.Intersect([
        ConfigurationsExportIdSchema,
        Type.Any({ description: 'The unique ID assigned to this export.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ContinuousExportStatusSchema,
        Type.Any({
          description:
            '<p>Describes the status of the export. Can be one of the following values:</p> <ul> <li> <p>START_IN_PROGRESS - setting up resources to start continuous export.</p> </li> <li> <p>START_FAILED - an error occurred setting up continuous export. To recover, call start-continuous-export again.</p> </li> <li> <p>ACTIVE - data is being exported to the customer bucket.</p> </li> <li> <p>ERROR - an error occurred during export. To fix the issue, call stop-continuous-export and start-continuous-export.</p> </li> <li> <p>STOP_IN_PROGRESS - stopping the export.</p> </li> <li> <p>STOP_FAILED - an error occurred stopping the export. To recover, call stop-continuous-export again.</p> </li> <li> <p>INACTIVE - the continuous export has been stopped. Data is no longer being exported to the customer bucket.</p> </li> </ul>',
        }),
      ]),
    ),
    statusDetail: Type.Optional(
      Type.Intersect([
        StringMax255Schema,
        Type.Any({
          description:
            '<p>Contains information about any errors that have occurred. This data type can have the following values:</p> <ul> <li> <p>ACCESS_DENIED - You don’t have permission to start Data Exploration in Amazon Athena. Contact your Amazon Web Services administrator for help. For more information, see <a href="http://docs.aws.amazon.com/application-discovery/latest/userguide/setting-up.html">Setting Up Amazon Web Services Application Discovery Service</a> in the Application Discovery Service User Guide.</p> </li> <li> <p>DELIVERY_STREAM_LIMIT_FAILURE - You reached the limit for Amazon Kinesis Data Firehose delivery streams. Reduce the number of streams or request a limit increase and try again. For more information, see <a href="http://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html">Kinesis Data Streams Limits</a> in the Amazon Kinesis Data Streams Developer Guide.</p> </li> <li> <p>FIREHOSE_ROLE_MISSING - The Data Exploration feature is in an error state because your IAM User is missing the AWSApplicationDiscoveryServiceFirehose role. Turn on Data Exploration in Amazon Athena and try again. For more information, see <a href="http://docs.aws.amazon.com/application-discovery/latest/userguide/setting-up.html#setting-up-user-policy">Step 3: Provide Application Discovery Service Access to Non-Administrator Users by Attaching Policies</a> in the Application Discovery Service User Guide.</p> </li> <li> <p>FIREHOSE_STREAM_DOES_NOT_EXIST - The Data Exploration feature is in an error state because your IAM User is missing one or more of the Kinesis data delivery streams.</p> </li> <li> <p>INTERNAL_FAILURE - The Data Exploration feature is in an error state because of an internal failure. Try again later. If this problem persists, contact Amazon Web Services Support.</p> </li> <li> <p>LAKE_FORMATION_ACCESS_DENIED - You don\'t have sufficient lake formation permissions to start continuous export. For more information, see <a href="http://docs.aws.amazon.com/lake-formation/latest/dg/upgrade-glue-lake-formation.html"> Upgrading Amazon Web Services Glue Data Permissions to the Amazon Web Services Lake Formation Model </a> in the Amazon Web Services <i>Lake Formation Developer Guide</i>. </p> <p>You can use one of the following two ways to resolve this issue.</p> <ol> <li> <p>If you don’t want to use the Lake Formation permission model, you can change the default Data Catalog settings to use only Amazon Web Services Identity and Access Management (IAM) access control for new databases. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#setup-change-cat-settings">Change Data Catalog Settings</a> in the <i>Lake Formation Developer Guide</i>.</p> </li> <li> <p>You can give the service-linked IAM roles AWSServiceRoleForApplicationDiscoveryServiceContinuousExport and AWSApplicationDiscoveryServiceFirehose the required Lake Formation permissions. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/granting-database-permissions.html"> Granting Database Permissions</a> in the <i>Lake Formation Developer Guide</i>. </p> <ol> <li> <p>AWSServiceRoleForApplicationDiscoveryServiceContinuousExport - Grant database creator permissions, which gives the role database creation ability and implicit permissions for any created tables. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/implicit-permissions.html"> Implicit Lake Formation Permissions </a> in the <i>Lake Formation Developer Guide</i>.</p> </li> <li> <p>AWSApplicationDiscoveryServiceFirehose - Grant describe permissions for all tables in the database.</p> </li> </ol> </li> </ol> </li> <li> <p>S3_BUCKET_LIMIT_FAILURE - You reached the limit for Amazon S3 buckets. Reduce the number of S3 buckets or request a limit increase and try again. For more information, see <a href="http://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html">Bucket Restrictions and Limitations</a> in the Amazon Simple Storage Service Developer Guide.</p> </li> <li> <p>S3_NOT_SIGNED_UP - Your account is not signed up for the Amazon S3 service. You must sign up before you can use Amazon S3. You can sign up at the following URL: <a href="https://aws.amazon.com/s3">https://aws.amazon.com/s3</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    s3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({
          description: 'The name of the s3 bucket where the export data parquet files are stored.',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description: 'The timestamp representing when the continuous export was started.',
        }),
      ]),
    ),
    stopTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description: 'The timestamp that represents when this continuous export was stopped.',
        }),
      ]),
    ),
    dataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({
          description:
            'The type of data collector used to gather this data (currently only offered for AGENT).',
        }),
      ]),
    ),
    schemaStorageConfig: Type.Optional(
      Type.Intersect([
        SchemaStorageConfigSchema,
        Type.Any({
          description:
            '<p>An object which describes how the data is stored.</p> <ul> <li> <p> <code>databaseName</code> - the name of the Glue database used to store the schema.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ContinuousExportDescription', description: 'A list of continuous export descriptions.' },
)

export type ContinuousExportDescription = Static<typeof ContinuousExportDescriptionSchema>

export const ContinuousExportDescriptionsSchema = Type.Array(ContinuousExportDescriptionSchema, {
  ref: 'ContinuousExportDescriptions',
})

export type ContinuousExportDescriptions = Static<typeof ContinuousExportDescriptionsSchema>

export const DescribeContinuousExportsResponseSchema = Type.Object(
  {
    descriptions: Type.Optional(
      Type.Intersect([
        ContinuousExportDescriptionsSchema,
        Type.Any({ description: 'A list of continuous export descriptions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token from the previous call to <code>DescribeExportTasks</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeContinuousExportsResponse' },
)

export type DescribeContinuousExportsResponse = Static<
  typeof DescribeContinuousExportsResponseSchema
>

export const ContinuousExportIdsSchema = Type.Array(ConfigurationsExportIdSchema, {
  ref: 'ContinuousExportIds',
})

export type ContinuousExportIds = Static<typeof ContinuousExportIdsSchema>

export const DescribeContinuousExportsMaxResultsSchema = Type.Integer({
  ref: 'DescribeContinuousExportsMaxResults',
  minimum: 1,
  maximum: 100,
})

export type DescribeContinuousExportsMaxResults = Static<
  typeof DescribeContinuousExportsMaxResultsSchema
>

export const DescribeContinuousExportsRequestSchema = Type.Object(
  {
    exportIds: Type.Optional(
      Type.Intersect([
        ContinuousExportIdsSchema,
        Type.Any({ description: 'The unique IDs assigned to the exports.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        DescribeContinuousExportsMaxResultsSchema,
        Type.Any({
          description:
            'A number between 1 and 100 specifying the maximum number of continuous export descriptions returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token from the previous call to <code>DescribeExportTasks</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeContinuousExportsRequest' },
)

export type DescribeContinuousExportsRequest = Static<typeof DescribeContinuousExportsRequestSchema>

export const OperationNotPermittedExceptionSchema = Type.Any({
  ref: 'OperationNotPermittedException',
})

export type OperationNotPermittedException = Static<typeof OperationNotPermittedExceptionSchema>

export const ExportStatusSchema = Type.Union(
  [Type.Literal('FAILED'), Type.Literal('SUCCEEDED'), Type.Literal('IN_PROGRESS')],
  { ref: 'ExportStatus' },
)

export type ExportStatus = Static<typeof ExportStatusSchema>

export const ExportStatusMessageSchema = Type.String({ ref: 'ExportStatusMessage' })

export type ExportStatusMessage = Static<typeof ExportStatusMessageSchema>

export const ConfigurationsDownloadUrlSchema = Type.String({ ref: 'ConfigurationsDownloadUrl' })

export type ConfigurationsDownloadUrl = Static<typeof ConfigurationsDownloadUrlSchema>

export const ExportRequestTimeSchema = Type.String({
  ref: 'ExportRequestTime',
  format: 'date-time',
})

export type ExportRequestTime = Static<typeof ExportRequestTimeSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ExportInfoSchema = Type.Object(
  {
    exportId: Type.Intersect([
      ConfigurationsExportIdSchema,
      Type.Any({ description: 'A unique identifier used to query an export.' }),
    ]),
    exportStatus: Type.Intersect([
      ExportStatusSchema,
      Type.Any({ description: 'The status of the data export job.' }),
    ]),
    statusMessage: Type.Intersect([
      ExportStatusMessageSchema,
      Type.Any({ description: 'A status message provided for API callers.' }),
    ]),
    configurationsDownloadUrl: Type.Optional(
      Type.Intersect([
        ConfigurationsDownloadUrlSchema,
        Type.Any({
          description:
            'A URL for an Amazon S3 bucket where you can review the exported data. The URL is displayed only if the export succeeded.',
        }),
      ]),
    ),
    exportRequestTime: Type.Intersect([
      ExportRequestTimeSchema,
      Type.Any({ description: 'The time that the data export was initiated.' }),
    ]),
    isTruncated: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If true, the export of agent information exceeded the size limit for a single export and the exported data is incomplete for the requested time range. To address this, select a smaller time range for the export by using <code>startDate</code> and <code>endDate</code>.',
        }),
      ]),
    ),
    requestedStartTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The value of <code>startTime</code> parameter in the <code>StartExportTask</code> request. If no <code>startTime</code> was requested, this result does not appear in <code>ExportInfo</code>.',
        }),
      ]),
    ),
    requestedEndTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The <code>endTime</code> used in the <code>StartExportTask</code> request. If no <code>endTime</code> was requested, this result does not appear in <code>ExportInfo</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportInfo',
    description:
      'Information regarding the export status of discovered data. The value is an array of objects.',
  },
)

export type ExportInfo = Static<typeof ExportInfoSchema>

export const ExportsInfoSchema = Type.Array(ExportInfoSchema, { ref: 'ExportsInfo' })

export type ExportsInfo = Static<typeof ExportsInfoSchema>

export const DescribeExportConfigurationsResponseSchema = Type.Object(
  {
    exportsInfo: Type.Optional(
      Type.Intersect([ExportsInfoSchema, Type.Any({ description: '<p/>' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token from the previous call to describe-export-tasks.' }),
      ]),
    ),
  },
  { ref: 'DescribeExportConfigurationsResponse' },
)

export type DescribeExportConfigurationsResponse = Static<
  typeof DescribeExportConfigurationsResponseSchema
>

export const ExportIdsSchema = Type.Array(ConfigurationsExportIdSchema, { ref: 'ExportIds' })

export type ExportIds = Static<typeof ExportIdsSchema>

export const DescribeExportConfigurationsRequestSchema = Type.Object(
  {
    exportIds: Type.Optional(
      Type.Intersect([
        ExportIdsSchema,
        Type.Any({ description: 'A list of continuous export IDs to search for.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'A number between 1 and 100 specifying the maximum number of continuous export descriptions returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token from the previous call to describe-export-tasks.' }),
      ]),
    ),
  },
  { ref: 'DescribeExportConfigurationsRequest' },
)

export type DescribeExportConfigurationsRequest = Static<
  typeof DescribeExportConfigurationsRequestSchema
>

export const DescribeExportTasksResponseSchema = Type.Object(
  {
    exportsInfo: Type.Optional(
      Type.Intersect([
        ExportsInfoSchema,
        Type.Any({
          description:
            'Contains one or more sets of export request details. When the status of a request is <code>SUCCEEDED</code>, the response includes a URL for an Amazon S3 bucket where you can view the data in a CSV file.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribeExportTasks</code> request. When the results of a <code>DescribeExportTasks</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeExportTasksResponse' },
)

export type DescribeExportTasksResponse = Static<typeof DescribeExportTasksResponseSchema>

export const FilterNameSchema = Type.String({
  ref: 'FilterName',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  maxLength: 1000,
})

export type FilterName = Static<typeof FilterNameSchema>

export const ExportFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      FilterNameSchema,
      Type.Any({
        description:
          'A single <code>ExportFilter</code> name. Supported filters: <code>agentIds</code>.',
      }),
    ]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({
        description:
          'A single agent ID for a Discovery Agent. An agent ID can be found using the <a href="http://docs.aws.amazon.com/application-discovery/latest/APIReference/API_DescribeAgents.html">DescribeAgents</a> action. Typically an ADS agent ID is in the form <code>o-0123456789abcdef0</code>.',
      }),
    ]),
    condition: Type.Intersect([
      ConditionSchema,
      Type.Any({ description: 'Supported condition: <code>EQUALS</code> ' }),
    ]),
  },
  {
    ref: 'ExportFilter',
    description:
      'Used to select which agent\'s data is to be exported. A single agent ID may be selected for export using the <a href="http://docs.aws.amazon.com/application-discovery/latest/APIReference/API_StartExportTask.html">StartExportTask</a> action.',
  },
)

export type ExportFilter = Static<typeof ExportFilterSchema>

export const ExportFiltersSchema = Type.Array(ExportFilterSchema, { ref: 'ExportFilters' })

export type ExportFilters = Static<typeof ExportFiltersSchema>

export const DescribeExportTasksRequestSchema = Type.Object(
  {
    exportIds: Type.Optional(
      Type.Intersect([
        ExportIdsSchema,
        Type.Any({
          description:
            'One or more unique identifiers used to query the status of an export request.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        ExportFiltersSchema,
        Type.Any({
          description:
            '<p>One or more filters.</p> <ul> <li> <p> <code>AgentId</code> - ID of the agent whose collected data will be exported</p> </li> </ul>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of volume results returned by <code>DescribeExportTasks</code> in paginated output. When this parameter is used, <code>DescribeExportTasks</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value returned from a previous paginated <code>DescribeExportTasks</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeExportTasksRequest' },
)

export type DescribeExportTasksRequest = Static<typeof DescribeExportTasksRequestSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  minLength: 1,
  maxLength: 100,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const ImportTaskNameSchema = Type.String({
  ref: 'ImportTaskName',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 255,
})

export type ImportTaskName = Static<typeof ImportTaskNameSchema>

export const ImportURLSchema = Type.String({
  ref: 'ImportURL',
  pattern: '\\S+://\\S+/[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 4000,
})

export type ImportURL = Static<typeof ImportURLSchema>

export const ImportStatusSchema = Type.Union(
  [
    Type.Literal('IMPORT_IN_PROGRESS'),
    Type.Literal('IMPORT_COMPLETE'),
    Type.Literal('IMPORT_COMPLETE_WITH_ERRORS'),
    Type.Literal('IMPORT_FAILED'),
    Type.Literal('IMPORT_FAILED_SERVER_LIMIT_EXCEEDED'),
    Type.Literal('IMPORT_FAILED_RECORD_LIMIT_EXCEEDED'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETE_COMPLETE'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('DELETE_FAILED_LIMIT_EXCEEDED'),
    Type.Literal('INTERNAL_ERROR'),
  ],
  { ref: 'ImportStatus' },
)

export type ImportStatus = Static<typeof ImportStatusSchema>

export const S3PresignedUrlSchema = Type.String({ ref: 'S3PresignedUrl' })

export type S3PresignedUrl = Static<typeof S3PresignedUrlSchema>

export const ImportTaskSchema = Type.Object(
  {
    importTaskId: Type.Optional(
      Type.Intersect([
        ImportTaskIdentifierSchema,
        Type.Any({
          description:
            "The unique ID for a specific import task. These IDs aren't globally unique, but they are unique within an Amazon Web Services account.",
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "A unique token used to prevent the same import request from occurring more than once. If you didn't provide a token, a token was automatically generated when the import task request was sent.",
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ImportTaskNameSchema,
        Type.Any({
          description:
            'A descriptive name for an import task. You can use this name to filter future requests related to this import task, such as identifying applications and servers that were included in this import task. We recommend that you use a meaningful name for each import task.',
        }),
      ]),
    ),
    importUrl: Type.Optional(
      Type.Intersect([
        ImportURLSchema,
        Type.Any({
          description: "The URL for your import file that you've uploaded to Amazon S3.",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({
          description:
            'The status of the import task. An import can have the status of <code>IMPORT_COMPLETE</code> and still have some records fail to import from the overall request. More information can be found in the downloadable archive defined in the <code>errorsAndFailedEntriesZip</code> field, or in the Migration Hub management console.',
        }),
      ]),
    ),
    importRequestTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The time that the import task request was made, presented in the Unix time stamp format.',
        }),
      ]),
    ),
    importCompletionTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The time that the import task request finished, presented in the Unix time stamp format.',
        }),
      ]),
    ),
    importDeletedTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The time that the import task request was deleted, presented in the Unix time stamp format.',
        }),
      ]),
    ),
    serverImportSuccess: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of server records in the import file that were successfully imported.',
        }),
      ]),
    ),
    serverImportFailure: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of server records in the import file that failed to be imported.',
        }),
      ]),
    ),
    applicationImportSuccess: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of application records in the import file that were successfully imported.',
        }),
      ]),
    ),
    applicationImportFailure: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of application records in the import file that failed to be imported.',
        }),
      ]),
    ),
    errorsAndFailedEntriesZip: Type.Optional(
      Type.Intersect([
        S3PresignedUrlSchema,
        Type.Any({
          description:
            '<p>A link to a compressed archive folder (in the ZIP format) that contains an error log and a file of failed records. You can use these two files to quickly identify records that failed, why they failed, and correct those records. Afterward, you can upload the corrected file to your Amazon S3 bucket and create another import task request.</p> <p>This field also includes authorization information so you can confirm the authenticity of the compressed archive before you download it.</p> <p>If some records failed to be imported we recommend that you correct the records in the failed entries file and then imports that failed entries file. This prevents you from having to correct and update the larger original file and attempt importing it again.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ImportTask',
    description:
      'An array of information related to the import task request that includes status information, times, IDs, the Amazon S3 Object URL for the import file, and more.',
  },
)

export type ImportTask = Static<typeof ImportTaskSchema>

export const ImportTaskListSchema = Type.Array(ImportTaskSchema, { ref: 'ImportTaskList' })

export type ImportTaskList = Static<typeof ImportTaskListSchema>

export const DescribeImportTasksResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to request the next page of results.' }),
      ]),
    ),
    tasks: Type.Optional(
      Type.Intersect([
        ImportTaskListSchema,
        Type.Any({
          description:
            'A returned array of import tasks that match any applied filters, up to the specified number of maximum results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeImportTasksResponse' },
)

export type DescribeImportTasksResponse = Static<typeof DescribeImportTasksResponseSchema>

export const ImportTaskFilterNameSchema = Type.Union(
  [Type.Literal('IMPORT_TASK_ID'), Type.Literal('STATUS'), Type.Literal('NAME')],
  { ref: 'ImportTaskFilterName' },
)

export type ImportTaskFilterName = Static<typeof ImportTaskFilterNameSchema>

export const ImportTaskFilterValueSchema = Type.String({
  ref: 'ImportTaskFilterValue',
  minLength: 1,
  maxLength: 255,
})

export type ImportTaskFilterValue = Static<typeof ImportTaskFilterValueSchema>

export const ImportTaskFilterValueListSchema = Type.Array(ImportTaskFilterValueSchema, {
  ref: 'ImportTaskFilterValueList',
  minItems: 1,
  maxItems: 100,
})

export type ImportTaskFilterValueList = Static<typeof ImportTaskFilterValueListSchema>

export const ImportTaskFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ImportTaskFilterNameSchema,
        Type.Any({
          description: 'The name, status, or import task ID for a specific import task.',
        }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        ImportTaskFilterValueListSchema,
        Type.Any({
          description:
            'An array of strings that you can provide to match against a specific name, status, or import task ID to filter the results for your import task queries.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImportTaskFilter',
    description:
      '<p>A name-values pair of elements you can use to filter the results when querying your import tasks. Currently, wildcards are not supported for filters.</p> <note> <p>When filtering by import status, all other filter values are ignored.</p> </note>',
  },
)

export type ImportTaskFilter = Static<typeof ImportTaskFilterSchema>

export const DescribeImportTasksFilterListSchema = Type.Array(ImportTaskFilterSchema, {
  ref: 'DescribeImportTasksFilterList',
})

export type DescribeImportTasksFilterList = Static<typeof DescribeImportTasksFilterListSchema>

export const DescribeImportTasksMaxResultsSchema = Type.Integer({
  ref: 'DescribeImportTasksMaxResults',
  minimum: 1,
  maximum: 100,
})

export type DescribeImportTasksMaxResults = Static<typeof DescribeImportTasksMaxResultsSchema>

export const DescribeImportTasksRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        DescribeImportTasksFilterListSchema,
        Type.Any({
          description:
            "An array of name-value pairs that you provide to filter the results for the <code>DescribeImportTask</code> request to a specific subset of results. Currently, wildcard values aren't supported for filters.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        DescribeImportTasksMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results that you want this request to return, up to 100.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to request a specific page of results.' }),
      ]),
    ),
  },
  { ref: 'DescribeImportTasksRequest' },
)

export type DescribeImportTasksRequest = Static<typeof DescribeImportTasksRequestSchema>

export const ConfigurationItemTypeSchema = Type.Union(
  [
    Type.Literal('SERVER'),
    Type.Literal('PROCESS'),
    Type.Literal('CONNECTION'),
    Type.Literal('APPLICATION'),
  ],
  { ref: 'ConfigurationItemType' },
)

export type ConfigurationItemType = Static<typeof ConfigurationItemTypeSchema>

export const ConfigurationTagSchema = Type.Object(
  {
    configurationType: Type.Optional(
      Type.Intersect([
        ConfigurationItemTypeSchema,
        Type.Any({ description: 'A type of IT asset to tag.' }),
      ]),
    ),
    configurationId: Type.Optional(
      Type.Intersect([
        ConfigurationIdSchema,
        Type.Any({
          description:
            'The configuration ID for the item to tag. You can specify a list of keys and values.',
        }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description: 'A type of tag on which to filter. For example, <i>serverType</i>.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'A value on which to filter. For example <i>key = serverType</i> and <i>value = web server</i>.',
        }),
      ]),
    ),
    timeOfCreation: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The time the configuration tag was created in Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationTag',
    description:
      'Tags for a configuration item. Tags are metadata that help you categorize IT assets.',
  },
)

export type ConfigurationTag = Static<typeof ConfigurationTagSchema>

export const ConfigurationTagSetSchema = Type.Array(ConfigurationTagSchema, {
  ref: 'ConfigurationTagSet',
})

export type ConfigurationTagSet = Static<typeof ConfigurationTagSetSchema>

export const DescribeTagsResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        ConfigurationTagSetSchema,
        Type.Any({
          description:
            'Depending on the input, this is a list of configuration items tagged with a specific tag, or a list of tags for a specific configuration item.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The call returns a token. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTagsResponse' },
)

export type DescribeTagsResponse = Static<typeof DescribeTagsResponseSchema>

export const TagFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      FilterNameSchema,
      Type.Any({ description: 'A name of the tag filter.' }),
    ]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({ description: 'Values for the tag filter.' }),
    ]),
  },
  {
    ref: 'TagFilter',
    description:
      'The tag filter. Valid names are: <code>tagKey</code>, <code>tagValue</code>, <code>configurationId</code>.',
  },
)

export type TagFilter = Static<typeof TagFilterSchema>

export const TagFiltersSchema = Type.Array(TagFilterSchema, { ref: 'TagFilters' })

export type TagFilters = Static<typeof TagFiltersSchema>

export const DescribeTagsRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        TagFiltersSchema,
        Type.Any({
          description:
            'You can filter the list using a <i>key</i>-<i>value</i> format. You can separate these items by using logical operators. Allowed filters include <code>tagKey</code>, <code>tagValue</code>, and <code>configurationId</code>. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of items to return in a single page of output. The maximum value is 100.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token to start the list. Use this token to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTagsRequest' },
)

export type DescribeTagsRequest = Static<typeof DescribeTagsRequestSchema>

export const DisassociateConfigurationItemsFromApplicationResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateConfigurationItemsFromApplicationResponse' },
)

export type DisassociateConfigurationItemsFromApplicationResponse = Static<
  typeof DisassociateConfigurationItemsFromApplicationResponseSchema
>

export const DisassociateConfigurationItemsFromApplicationRequestSchema = Type.Object(
  {
    applicationConfigurationId: Type.Intersect([
      ApplicationIdSchema,
      Type.Any({
        description: 'Configuration ID of an application from which each item is disassociated.',
      }),
    ]),
    configurationIds: Type.Intersect([
      ConfigurationIdListSchema,
      Type.Any({
        description: 'Configuration ID of each item to be disassociated from an application.',
      }),
    ]),
  },
  { ref: 'DisassociateConfigurationItemsFromApplicationRequest' },
)

export type DisassociateConfigurationItemsFromApplicationRequest = Static<
  typeof DisassociateConfigurationItemsFromApplicationRequestSchema
>

export const ExportConfigurationsResponseSchema = Type.Object(
  {
    exportId: Type.Optional(
      Type.Intersect([
        ConfigurationsExportIdSchema,
        Type.Any({
          description: 'A unique identifier that you can use to query the export status.',
        }),
      ]),
    ),
  },
  { ref: 'ExportConfigurationsResponse' },
)

export type ExportConfigurationsResponse = Static<typeof ExportConfigurationsResponseSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const CustomerAgentInfoSchema = Type.Object(
  {
    activeAgents: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of active discovery agents.' }),
    ]),
    healthyAgents: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of healthy discovery agents' }),
    ]),
    blackListedAgents: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of blacklisted discovery agents.' }),
    ]),
    shutdownAgents: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of discovery agents with status SHUTDOWN.' }),
    ]),
    unhealthyAgents: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of unhealthy discovery agents.' }),
    ]),
    totalAgents: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Total number of discovery agents.' }),
    ]),
    unknownAgents: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of unknown discovery agents.' }),
    ]),
  },
  { ref: 'CustomerAgentInfo', description: 'Inventory data for installed discovery agents.' },
)

export type CustomerAgentInfo = Static<typeof CustomerAgentInfoSchema>

export const CustomerConnectorInfoSchema = Type.Object(
  {
    activeConnectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of active discovery connectors.' }),
    ]),
    healthyConnectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of healthy discovery connectors.' }),
    ]),
    blackListedConnectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of blacklisted discovery connectors.' }),
    ]),
    shutdownConnectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of discovery connectors with status SHUTDOWN,' }),
    ]),
    unhealthyConnectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of unhealthy discovery connectors.' }),
    ]),
    totalConnectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Total number of discovery connectors.' }),
    ]),
    unknownConnectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Number of unknown discovery connectors.' }),
    ]),
  },
  {
    ref: 'CustomerConnectorInfo',
    description: 'Inventory data for installed discovery connectors.',
  },
)

export type CustomerConnectorInfo = Static<typeof CustomerConnectorInfoSchema>

export const CustomerMeCollectorInfoSchema = Type.Object(
  {
    activeMeCollectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: ' The number of active Migration Evaluator collectors. ' }),
    ]),
    healthyMeCollectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: ' The number of healthy Migration Evaluator collectors. ' }),
    ]),
    denyListedMeCollectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: ' The number of deny-listed Migration Evaluator collectors. ' }),
    ]),
    shutdownMeCollectors: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          ' The number of Migration Evaluator collectors with <code>SHUTDOWN</code> status. ',
      }),
    ]),
    unhealthyMeCollectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: ' The number of unhealthy Migration Evaluator collectors. ' }),
    ]),
    totalMeCollectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: ' The total number of Migration Evaluator collectors. ' }),
    ]),
    unknownMeCollectors: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: ' The number of unknown Migration Evaluator collectors. ' }),
    ]),
  },
  {
    ref: 'CustomerMeCollectorInfo',
    description: ' The inventory data for installed Migration Evaluator collectors. ',
  },
)

export type CustomerMeCollectorInfo = Static<typeof CustomerMeCollectorInfoSchema>

export const CustomerAgentlessCollectorInfoSchema = Type.Object(
  {
    activeAgentlessCollectors: IntegerSchema,
    healthyAgentlessCollectors: IntegerSchema,
    denyListedAgentlessCollectors: IntegerSchema,
    shutdownAgentlessCollectors: IntegerSchema,
    unhealthyAgentlessCollectors: IntegerSchema,
    totalAgentlessCollectors: IntegerSchema,
    unknownAgentlessCollectors: IntegerSchema,
  },
  { ref: 'CustomerAgentlessCollectorInfo' },
)

export type CustomerAgentlessCollectorInfo = Static<typeof CustomerAgentlessCollectorInfoSchema>

export const GetDiscoverySummaryResponseSchema = Type.Object(
  {
    servers: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The number of servers discovered.' })]),
    ),
    applications: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of applications discovered.' }),
      ]),
    ),
    serversMappedToApplications: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of servers mapped to applications.' }),
      ]),
    ),
    serversMappedtoTags: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of servers mapped to tags.' }),
      ]),
    ),
    agentSummary: Type.Optional(
      Type.Intersect([
        CustomerAgentInfoSchema,
        Type.Any({
          description: 'Details about discovered agents, including agent status and health.',
        }),
      ]),
    ),
    connectorSummary: Type.Optional(
      Type.Intersect([
        CustomerConnectorInfoSchema,
        Type.Any({
          description:
            'Details about discovered connectors, including connector status and health.',
        }),
      ]),
    ),
    meCollectorSummary: Type.Optional(
      Type.Intersect([
        CustomerMeCollectorInfoSchema,
        Type.Any({
          description:
            ' Details about Migration Evaluator collectors, including collector status and health. ',
        }),
      ]),
    ),
    agentlessCollectorSummary: Type.Optional(CustomerAgentlessCollectorInfoSchema),
  },
  { ref: 'GetDiscoverySummaryResponse' },
)

export type GetDiscoverySummaryResponse = Static<typeof GetDiscoverySummaryResponseSchema>

export const GetDiscoverySummaryRequestSchema = Type.Object(
  {},
  { ref: 'GetDiscoverySummaryRequest' },
)

export type GetDiscoverySummaryRequest = Static<typeof GetDiscoverySummaryRequestSchema>

export const ConfigurationSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'Configuration',
})

export type Configuration = Static<typeof ConfigurationSchema>

export const ConfigurationsSchema = Type.Array(ConfigurationSchema, { ref: 'Configurations' })

export type Configurations = Static<typeof ConfigurationsSchema>

export const ListConfigurationsResponseSchema = Type.Object(
  {
    configurations: Type.Optional(
      Type.Intersect([
        ConfigurationsSchema,
        Type.Any({
          description:
            'Returns configuration details, including the configuration ID, attribute names, and attribute values.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Token to retrieve the next set of results. For example, if your call to ListConfigurations returned 100 items, but you set <code>ListConfigurationsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
        }),
      ]),
    ),
  },
  { ref: 'ListConfigurationsResponse' },
)

export type ListConfigurationsResponse = Static<typeof ListConfigurationsResponseSchema>

export const OrderByElementFieldNameSchema = Type.String({
  ref: 'OrderByElementFieldName',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  maxLength: 1000,
})

export type OrderByElementFieldName = Static<typeof OrderByElementFieldNameSchema>

export const OrderStringSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  ref: 'orderString',
})

export type OrderString = Static<typeof OrderStringSchema>

export const OrderByElementSchema = Type.Object(
  {
    fieldName: Type.Intersect([
      OrderByElementFieldNameSchema,
      Type.Any({ description: 'The field on which to order.' }),
    ]),
    sortOrder: Type.Optional(
      Type.Intersect([OrderStringSchema, Type.Any({ description: 'Ordering direction.' })]),
    ),
  },
  { ref: 'OrderByElement', description: 'A field and direction for ordered output.' },
)

export type OrderByElement = Static<typeof OrderByElementSchema>

export const OrderByListSchema = Type.Array(OrderByElementSchema, { ref: 'OrderByList' })

export type OrderByList = Static<typeof OrderByListSchema>

export const ListConfigurationsRequestSchema = Type.Object(
  {
    configurationType: Type.Intersect([
      ConfigurationItemTypeSchema,
      Type.Any({
        description: 'A valid configuration identified by Application Discovery Service. ',
      }),
    ]),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>You can filter the request using various logical operators and a <i>key</i>-<i>value</i> format. For example: </p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p> <p>For a complete list of filter options and guidance about using them with this action, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html#ListConfigurations">Using the ListConfigurations Action</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.</p>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The total number of items to return. The maximum value is 100.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Token to retrieve the next set of results. For example, if a previous call to ListConfigurations returned 100 items, but you set <code>ListConfigurationsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
        }),
      ]),
    ),
    orderBy: Type.Optional(
      Type.Intersect([
        OrderByListSchema,
        Type.Any({
          description:
            'Certain filter criteria return output that can be sorted in ascending or descending order. For a list of output characteristics for each filter, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html#ListConfigurations">Using the ListConfigurations Action</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'ListConfigurationsRequest' },
)

export type ListConfigurationsRequest = Static<typeof ListConfigurationsRequestSchema>

export const BoxedIntegerSchema = Type.Integer({ ref: 'BoxedInteger' })

export type BoxedInteger = Static<typeof BoxedIntegerSchema>

export const NeighborConnectionDetailSchema = Type.Object(
  {
    sourceServerId: Type.Intersect([
      ConfigurationIdSchema,
      Type.Any({ description: 'The ID of the server that opened the network connection.' }),
    ]),
    destinationServerId: Type.Intersect([
      ConfigurationIdSchema,
      Type.Any({ description: 'The ID of the server that accepted the network connection.' }),
    ]),
    destinationPort: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({ description: 'The destination network port for the connection.' }),
      ]),
    ),
    transportProtocol: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The network protocol used for the connection.' }),
      ]),
    ),
    connectionsCount: Type.Intersect([
      LongSchema,
      Type.Any({
        description: 'The number of open network connections with the neighboring server.',
      }),
    ]),
  },
  { ref: 'NeighborConnectionDetail', description: 'Details about neighboring servers.' },
)

export type NeighborConnectionDetail = Static<typeof NeighborConnectionDetailSchema>

export const NeighborDetailsListSchema = Type.Array(NeighborConnectionDetailSchema, {
  ref: 'NeighborDetailsList',
})

export type NeighborDetailsList = Static<typeof NeighborDetailsListSchema>

export const ListServerNeighborsResponseSchema = Type.Object(
  {
    neighbors: Type.Intersect([
      NeighborDetailsListSchema,
      Type.Any({
        description: 'List of distinct servers that are one hop away from the given server.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Token to retrieve the next set of results. For example, if you specified 100 IDs for <code>ListServerNeighborsRequest$neighborConfigurationIds</code> but set <code>ListServerNeighborsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
        }),
      ]),
    ),
    knownDependencyCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'Count of distinct servers that are one hop away from the given server.',
        }),
      ]),
    ),
  },
  { ref: 'ListServerNeighborsResponse' },
)

export type ListServerNeighborsResponse = Static<typeof ListServerNeighborsResponseSchema>

export const ListServerNeighborsRequestSchema = Type.Object(
  {
    configurationId: Type.Intersect([
      ConfigurationIdSchema,
      Type.Any({
        description: 'Configuration ID of the server for which neighbors are being listed.',
      }),
    ]),
    portInformationNeeded: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Flag to indicate if port and protocol information is needed as part of the response.',
        }),
      ]),
    ),
    neighborConfigurationIds: Type.Optional(
      Type.Intersect([
        ConfigurationIdListSchema,
        Type.Any({ description: 'List of configuration IDs to test for one-hop-away.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'Maximum number of results to return in a single page of output.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Token to retrieve the next set of results. For example, if you previously specified 100 IDs for <code>ListServerNeighborsRequest$neighborConfigurationIds</code> but set <code>ListServerNeighborsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
        }),
      ]),
    ),
  },
  { ref: 'ListServerNeighborsRequest' },
)

export type ListServerNeighborsRequest = Static<typeof ListServerNeighborsRequestSchema>

export const StartContinuousExportResponseSchema = Type.Object(
  {
    exportId: Type.Optional(
      Type.Intersect([
        ConfigurationsExportIdSchema,
        Type.Any({ description: 'The unique ID assigned to this export.' }),
      ]),
    ),
    s3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({
          description: 'The name of the s3 bucket where the export data parquet files are stored.',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description: 'The timestamp representing when the continuous export was started.',
        }),
      ]),
    ),
    dataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({
          description:
            'The type of data collector used to gather this data (currently only offered for AGENT).',
        }),
      ]),
    ),
    schemaStorageConfig: Type.Optional(
      Type.Intersect([
        SchemaStorageConfigSchema,
        Type.Any({
          description:
            '<p>A dictionary which describes how the data is stored.</p> <ul> <li> <p> <code>databaseName</code> - the name of the Glue database used to store the schema.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StartContinuousExportResponse' },
)

export type StartContinuousExportResponse = Static<typeof StartContinuousExportResponseSchema>

export const StartContinuousExportRequestSchema = Type.Object(
  {},
  { ref: 'StartContinuousExportRequest' },
)

export type StartContinuousExportRequest = Static<typeof StartContinuousExportRequestSchema>

export const ConflictErrorExceptionSchema = Type.Any({ ref: 'ConflictErrorException' })

export type ConflictErrorException = Static<typeof ConflictErrorExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const AgentConfigurationStatusSchema = Type.Object(
  {
    agentId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The agent/connector ID.' })]),
    ),
    operationSucceeded: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Information about the status of the <code>StartDataCollection</code> and <code>StopDataCollection</code> operations. The system has recorded the data collection operation. The agent/connector receives this command the next time it polls for a new command. ',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the operation performed.' }),
      ]),
    ),
  },
  {
    ref: 'AgentConfigurationStatus',
    description:
      'Information about agents or connectors that were instructed to start collecting data. Information includes the agent/connector ID, a description of the operation, and whether the agent/connector configuration was updated.',
  },
)

export type AgentConfigurationStatus = Static<typeof AgentConfigurationStatusSchema>

export const AgentConfigurationStatusListSchema = Type.Array(AgentConfigurationStatusSchema, {
  ref: 'AgentConfigurationStatusList',
})

export type AgentConfigurationStatusList = Static<typeof AgentConfigurationStatusListSchema>

export const StartDataCollectionByAgentIdsResponseSchema = Type.Object(
  {
    agentsConfigurationStatus: Type.Optional(
      Type.Intersect([
        AgentConfigurationStatusListSchema,
        Type.Any({
          description:
            'Information about agents or the connector that were instructed to start collecting data. Information includes the agent/connector ID, a description of the operation performed, and whether the agent/connector configuration was updated.',
        }),
      ]),
    ),
  },
  { ref: 'StartDataCollectionByAgentIdsResponse' },
)

export type StartDataCollectionByAgentIdsResponse = Static<
  typeof StartDataCollectionByAgentIdsResponseSchema
>

export const StartDataCollectionByAgentIdsRequestSchema = Type.Object(
  {
    agentIds: Type.Intersect([
      AgentIdsSchema,
      Type.Any({
        description:
          'The IDs of the agents or connectors from which to start collecting data. If you send a request to an agent/connector ID that you do not have permission to contact, according to your Amazon Web Services account, the service does not throw an exception. Instead, it returns the error in the <i>Description</i> field. If you send a request to multiple agents/connectors and you do not have permission to contact some of those agents/connectors, the system does not throw an exception. Instead, the system shows <code>Failed</code> in the <i>Description</i> field.',
      }),
    ]),
  },
  { ref: 'StartDataCollectionByAgentIdsRequest' },
)

export type StartDataCollectionByAgentIdsRequest = Static<
  typeof StartDataCollectionByAgentIdsRequestSchema
>

export const StartExportTaskResponseSchema = Type.Object(
  {
    exportId: Type.Optional(
      Type.Intersect([
        ConfigurationsExportIdSchema,
        Type.Any({
          description: 'A unique identifier used to query the status of an export request.',
        }),
      ]),
    ),
  },
  { ref: 'StartExportTaskResponse' },
)

export type StartExportTaskResponse = Static<typeof StartExportTaskResponseSchema>

export const ExportDataFormatSchema = Type.Union([Type.Literal('CSV'), Type.Literal('GRAPHML')], {
  ref: 'ExportDataFormat',
})

export type ExportDataFormat = Static<typeof ExportDataFormatSchema>

export const ExportDataFormatsSchema = Type.Array(ExportDataFormatSchema, {
  ref: 'ExportDataFormats',
})

export type ExportDataFormats = Static<typeof ExportDataFormatsSchema>

export const StartExportTaskRequestSchema = Type.Object(
  {
    exportDataFormat: Type.Optional(
      Type.Intersect([
        ExportDataFormatsSchema,
        Type.Any({
          description:
            'The file format for the returned export data. Default value is <code>CSV</code>. <b>Note:</b> <i>The</i> <code>GRAPHML</code> <i>option has been deprecated.</i> ',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        ExportFiltersSchema,
        Type.Any({
          description:
            'If a filter is present, it selects the single <code>agentId</code> of the Application Discovery Agent for which data is exported. The <code>agentId</code> can be found in the results of the <code>DescribeAgents</code> API or CLI. If no filter is present, <code>startTime</code> and <code>endTime</code> are ignored and exported data includes both Agentless Discovery Connector data and summary data from Application Discovery agents. ',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The start timestamp for exported data from the single Application Discovery Agent selected in the filters. If no value is specified, data is exported starting from the first data collected by the agent.',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The end timestamp for exported data from the single Application Discovery Agent selected in the filters. If no value is specified, exported data includes the most recent data collected by the agent.',
        }),
      ]),
    ),
  },
  { ref: 'StartExportTaskRequest' },
)

export type StartExportTaskRequest = Static<typeof StartExportTaskRequestSchema>

export const StartImportTaskResponseSchema = Type.Object(
  {
    task: Type.Optional(
      Type.Intersect([
        ImportTaskSchema,
        Type.Any({
          description:
            'An array of information related to the import task request including status information, times, IDs, the Amazon S3 Object URL for the import file, and more. ',
        }),
      ]),
    ),
  },
  { ref: 'StartImportTaskResponse' },
)

export type StartImportTaskResponse = Static<typeof StartImportTaskResponseSchema>

export const StartImportTaskRequestSchema = Type.Object(
  {
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "<p>Optional. A unique token that you can provide to prevent the same import request from occurring more than once. If you don't provide a token, a token is automatically generated.</p> <p>Sending more than one <code>StartImportTask</code> request with the same client request token will return information about the original import task with that client request token.</p>",
        }),
      ]),
    ),
    name: Type.Intersect([
      ImportTaskNameSchema,
      Type.Any({
        description:
          'A descriptive name for this request. You can use this name to filter future requests related to this import task, such as identifying applications and servers that were included in this import task. We recommend that you use a meaningful name for each import task.',
      }),
    ]),
    importUrl: Type.Intersect([
      ImportURLSchema,
      Type.Any({
        description:
          "<p>The URL for your import file that you've uploaded to Amazon S3.</p> <note> <p>If you're using the Amazon Web Services CLI, this URL is structured as follows: <code>s3://BucketName/ImportFileName.CSV</code> </p> </note>",
      }),
    ]),
  },
  { ref: 'StartImportTaskRequest' },
)

export type StartImportTaskRequest = Static<typeof StartImportTaskRequestSchema>

export const StopContinuousExportResponseSchema = Type.Object(
  {
    startTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'Timestamp that represents when this continuous export started collecting data.',
        }),
      ]),
    ),
    stopTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description: 'Timestamp that represents when this continuous export was stopped.',
        }),
      ]),
    ),
  },
  { ref: 'StopContinuousExportResponse' },
)

export type StopContinuousExportResponse = Static<typeof StopContinuousExportResponseSchema>

export const StopContinuousExportRequestSchema = Type.Object(
  {
    exportId: Type.Intersect([
      ConfigurationsExportIdSchema,
      Type.Any({ description: 'The unique ID assigned to this export.' }),
    ]),
  },
  { ref: 'StopContinuousExportRequest' },
)

export type StopContinuousExportRequest = Static<typeof StopContinuousExportRequestSchema>

export const StopDataCollectionByAgentIdsResponseSchema = Type.Object(
  {
    agentsConfigurationStatus: Type.Optional(
      Type.Intersect([
        AgentConfigurationStatusListSchema,
        Type.Any({
          description:
            'Information about the agents or connector that were instructed to stop collecting data. Information includes the agent/connector ID, a description of the operation performed, and whether the agent/connector configuration was updated.',
        }),
      ]),
    ),
  },
  { ref: 'StopDataCollectionByAgentIdsResponse' },
)

export type StopDataCollectionByAgentIdsResponse = Static<
  typeof StopDataCollectionByAgentIdsResponseSchema
>

export const StopDataCollectionByAgentIdsRequestSchema = Type.Object(
  {
    agentIds: Type.Intersect([
      AgentIdsSchema,
      Type.Any({
        description: 'The IDs of the agents or connectors from which to stop collecting data.',
      }),
    ]),
  },
  { ref: 'StopDataCollectionByAgentIdsRequest' },
)

export type StopDataCollectionByAgentIdsRequest = Static<
  typeof StopDataCollectionByAgentIdsRequestSchema
>

export const UpdateApplicationResponseSchema = Type.Object({}, { ref: 'UpdateApplicationResponse' })

export type UpdateApplicationResponse = Static<typeof UpdateApplicationResponseSchema>

export const UpdateApplicationRequestSchema = Type.Object(
  {
    configurationId: Type.Intersect([
      ApplicationIdSchema,
      Type.Any({ description: 'Configuration ID of the application to be updated.' }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({ description: 'New name of the application to be updated.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ApplicationDescriptionSchema,
        Type.Any({ description: 'New description of the application to be updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateApplicationRequest' },
)

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

export const DatabaseNameSchema = Type.String({ ref: 'DatabaseName', minLength: 1, maxLength: 252 })

export type DatabaseName = Static<typeof DatabaseNameSchema>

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
