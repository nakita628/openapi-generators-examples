import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AssociateConfigurationItemsToApplicationResponseSchema = type({}).configure({
  ref: 'AssociateConfigurationItemsToApplicationResponse',
})

export type AssociateConfigurationItemsToApplicationResponse =
  typeof AssociateConfigurationItemsToApplicationResponseSchema.infer

export const ApplicationIdSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'ApplicationId' })

export type ApplicationId = typeof ApplicationIdSchema.infer

export const ConfigurationIdSchema = type('string')
  .and(/\S*/)
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'ConfigurationId' })

export type ConfigurationId = typeof ConfigurationIdSchema.infer

export const ConfigurationIdListSchema = type(ConfigurationIdSchema)
  .array()
  .configure({ ref: 'ConfigurationIdList' })

export type ConfigurationIdList = typeof ConfigurationIdListSchema.infer

export const AssociateConfigurationItemsToApplicationRequestSchema = type({
  applicationConfigurationId: type(ApplicationIdSchema).and(
    type('unknown').describe(
      'The configuration ID of an application with which items are to be associated.',
    ),
  ),
  configurationIds: type(ConfigurationIdListSchema).and(
    type('unknown').describe(
      'The ID of each configuration item to be associated with an application.',
    ),
  ),
}).configure({ ref: 'AssociateConfigurationItemsToApplicationRequest' })

export type AssociateConfigurationItemsToApplicationRequest =
  typeof AssociateConfigurationItemsToApplicationRequestSchema.infer

export const AuthorizationErrorExceptionSchema = type('unknown').configure({
  ref: 'AuthorizationErrorException',
})

export type AuthorizationErrorException = typeof AuthorizationErrorExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown').configure({
  ref: 'InvalidParameterException',
})

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown').configure({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const ServerInternalErrorExceptionSchema = type('unknown').configure({
  ref: 'ServerInternalErrorException',
})

export type ServerInternalErrorException = typeof ServerInternalErrorExceptionSchema.infer

export const HomeRegionNotSetExceptionSchema = type('unknown').configure({
  ref: 'HomeRegionNotSetException',
})

export type HomeRegionNotSetException = typeof HomeRegionNotSetExceptionSchema.infer

export const ImportTaskIdentifierSchema = type('string')
  .and(/\S*/)
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'ImportTaskIdentifier' })

export type ImportTaskIdentifier = typeof ImportTaskIdentifierSchema.infer

export const BatchDeleteImportDataErrorCodeSchema = type(
  "'NOT_FOUND' | 'INTERNAL_SERVER_ERROR' | 'OVER_LIMIT'",
).configure({ ref: 'BatchDeleteImportDataErrorCode' })

export type BatchDeleteImportDataErrorCode = typeof BatchDeleteImportDataErrorCodeSchema.infer

export const BatchDeleteImportDataErrorDescriptionSchema = type('string').configure({
  ref: 'BatchDeleteImportDataErrorDescription',
})

export type BatchDeleteImportDataErrorDescription =
  typeof BatchDeleteImportDataErrorDescriptionSchema.infer

export const BatchDeleteImportDataErrorSchema = type({
  'importTaskId?': type(ImportTaskIdentifierSchema).and(
    type('unknown').describe('The unique import ID associated with the error that occurred.'),
  ),
  'errorCode?': type(BatchDeleteImportDataErrorCodeSchema).and(
    type('unknown').describe('The type of error that occurred for a specific import task.'),
  ),
  'errorDescription?': type(BatchDeleteImportDataErrorDescriptionSchema).and(
    type('unknown').describe(
      'The description of the error that occurred for a specific import task.',
    ),
  ),
})
  .describe(
    'Error messages returned for each import task that you deleted as a response for this command.',
  )
  .configure({ ref: 'BatchDeleteImportDataError' })

export type BatchDeleteImportDataError = typeof BatchDeleteImportDataErrorSchema.infer

export const BatchDeleteImportDataErrorListSchema = type(BatchDeleteImportDataErrorSchema)
  .array()
  .configure({ ref: 'BatchDeleteImportDataErrorList' })

export type BatchDeleteImportDataErrorList = typeof BatchDeleteImportDataErrorListSchema.infer

export const BatchDeleteImportDataResponseSchema = type({
  'errors?': type(BatchDeleteImportDataErrorListSchema).and(
    type('unknown').describe(
      'Error messages returned for each import task that you deleted as a response for this command.',
    ),
  ),
}).configure({ ref: 'BatchDeleteImportDataResponse' })

export type BatchDeleteImportDataResponse = typeof BatchDeleteImportDataResponseSchema.infer

export const ToDeleteIdentifierListSchema = type(type(ImportTaskIdentifierSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'ToDeleteIdentifierList' })

export type ToDeleteIdentifierList = typeof ToDeleteIdentifierListSchema.infer

export const BatchDeleteImportDataRequestSchema = type({
  importTaskIds: type(ToDeleteIdentifierListSchema).and(
    type('unknown').describe('The IDs for the import tasks that you want to delete.'),
  ),
}).configure({ ref: 'BatchDeleteImportDataRequest' })

export type BatchDeleteImportDataRequest = typeof BatchDeleteImportDataRequestSchema.infer

export const StringSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const CreateApplicationResponseSchema = type({
  'configurationId?': type(StringSchema).and(
    type('unknown').describe('Configuration ID of an application to be created.'),
  ),
}).configure({ ref: 'CreateApplicationResponse' })

export type CreateApplicationResponse = typeof CreateApplicationResponseSchema.infer

export const ApplicationNameSchema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
  .configure({ ref: 'ApplicationName' })

export type ApplicationName = typeof ApplicationNameSchema.infer

export const ApplicationDescriptionSchema = type('string')
  .and(/(^$|[\s\S]*\S[\s\S]*)/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'ApplicationDescription' })

export type ApplicationDescription = typeof ApplicationDescriptionSchema.infer

export const CreateApplicationRequestSchema = type({
  name: type(ApplicationNameSchema).and(
    type('unknown').describe('Name of the application to be created.'),
  ),
  'description?': type(ApplicationDescriptionSchema).and(
    type('unknown').describe('Description of the application to be created.'),
  ),
}).configure({ ref: 'CreateApplicationRequest' })

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const CreateTagsResponseSchema = type({}).configure({ ref: 'CreateTagsResponse' })

export type CreateTagsResponse = typeof CreateTagsResponseSchema.infer

export const TagKeySchema = type('string').configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string').configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe('The type of tag on which to filter.')),
  value: type(TagValueSchema).and(
    type('unknown').describe('A value for a tag key on which to filter.'),
  ),
})
  .describe(
    '<p>Metadata that help you categorize IT assets.</p> <important> <p>Do not store sensitive information (like personal data) in tags.</p> </important>',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagSetSchema = type(TagSchema).array().configure({ ref: 'TagSet' })

export type TagSet = typeof TagSetSchema.infer

export const CreateTagsRequestSchema = type({
  configurationIds: type(ConfigurationIdListSchema).and(
    type('unknown').describe('A list of configuration items that you want to tag.'),
  ),
  tags: type(TagSetSchema).and(
    type('unknown').describe(
      '<p>Tags that you want to associate with one or more configuration items. Specify the tags that you want to create in a <i>key</i>-<i>value</i> format. For example:</p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p>',
    ),
  ),
}).configure({ ref: 'CreateTagsRequest' })

export type CreateTagsRequest = typeof CreateTagsRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const DeleteApplicationsResponseSchema = type({}).configure({
  ref: 'DeleteApplicationsResponse',
})

export type DeleteApplicationsResponse = typeof DeleteApplicationsResponseSchema.infer

export const ApplicationIdsListSchema = type(ApplicationIdSchema)
  .array()
  .configure({ ref: 'ApplicationIdsList' })

export type ApplicationIdsList = typeof ApplicationIdsListSchema.infer

export const DeleteApplicationsRequestSchema = type({
  configurationIds: type(ApplicationIdsListSchema).and(
    type('unknown').describe('Configuration ID of an application to be deleted.'),
  ),
}).configure({ ref: 'DeleteApplicationsRequest' })

export type DeleteApplicationsRequest = typeof DeleteApplicationsRequestSchema.infer

export const DeleteTagsResponseSchema = type({}).configure({ ref: 'DeleteTagsResponse' })

export type DeleteTagsResponse = typeof DeleteTagsResponseSchema.infer

export const DeleteTagsRequestSchema = type({
  configurationIds: type(ConfigurationIdListSchema).and(
    type('unknown').describe('A list of configuration items with tags that you want to delete.'),
  ),
  'tags?': type(TagSetSchema).and(
    type('unknown').describe(
      '<p>Tags that you want to delete from one or more configuration items. Specify the tags that you want to delete in a <i>key</i>-<i>value</i> format. For example:</p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p>',
    ),
  ),
}).configure({ ref: 'DeleteTagsRequest' })

export type DeleteTagsRequest = typeof DeleteTagsRequestSchema.infer

export const AgentIdSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .configure({ ref: 'AgentId' })

export type AgentId = typeof AgentIdSchema.infer

export const AgentNetworkInfoSchema = type({
  'ipAddress?': type(StringSchema).and(
    type('unknown').describe('The IP address for the host where the agent/connector resides.'),
  ),
  'macAddress?': type(StringSchema).and(
    type('unknown').describe('The MAC address for the host where the agent/connector resides.'),
  ),
})
  .describe('Network details about the host where the agent/connector resides.')
  .configure({ ref: 'AgentNetworkInfo' })

export type AgentNetworkInfo = typeof AgentNetworkInfoSchema.infer

export const AgentNetworkInfoListSchema = type(AgentNetworkInfoSchema)
  .array()
  .configure({ ref: 'AgentNetworkInfoList' })

export type AgentNetworkInfoList = typeof AgentNetworkInfoListSchema.infer

export const AgentStatusSchema = type(
  "'HEALTHY' | 'UNHEALTHY' | 'RUNNING' | 'UNKNOWN' | 'BLACKLISTED' | 'SHUTDOWN'",
).configure({ ref: 'AgentStatus' })

export type AgentStatus = typeof AgentStatusSchema.infer

export const AgentInfoSchema = type({
  'agentId?': type(AgentIdSchema).and(type('unknown').describe('The agent or connector ID.')),
  'hostName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the host where the agent or connector resides. The host can be a server or virtual machine.',
    ),
  ),
  'agentNetworkInfoList?': type(AgentNetworkInfoListSchema).and(
    type('unknown').describe(
      'Network details about the host where the agent or connector resides.',
    ),
  ),
  'connectorId?': type(StringSchema).and(type('unknown').describe('The ID of the connector.')),
  'version?': type(StringSchema).and(type('unknown').describe('The agent or connector version.')),
  'health?': type(AgentStatusSchema).and(
    type('unknown').describe('The health of the agent or connector.'),
  ),
  'lastHealthPingTime?': type(StringSchema).and(
    type('unknown').describe('Time since agent or connector health was reported.'),
  ),
  'collectionStatus?': type(StringSchema).and(
    type('unknown').describe('Status of the collection process for an agent or connector.'),
  ),
  'agentType?': type(StringSchema).and(type('unknown').describe('Type of agent.')),
  'registeredTime?': type(StringSchema).and(
    type('unknown').describe("Agent's first registration timestamp in UTC."),
  ),
})
  .describe(
    'Information about agents or connectors associated with the user’s Amazon Web Services account. Information includes agent or connector IDs, IP addresses, media access control (MAC) addresses, agent or connector health, hostname where the agent or connector resides, and agent version for each agent.',
  )
  .configure({ ref: 'AgentInfo' })

export type AgentInfo = typeof AgentInfoSchema.infer

export const AgentsInfoSchema = type(AgentInfoSchema).array().configure({ ref: 'AgentsInfo' })

export type AgentsInfo = typeof AgentsInfoSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const DescribeAgentsResponseSchema = type({
  'agentsInfo?': type(AgentsInfoSchema).and(
    type('unknown').describe(
      'Lists agents or the Connector by ID or lists all agents/Connectors associated with your user account if you did not specify an agent/Connector ID. The output includes agent/Connector IDs, IP addresses, media access control (MAC) addresses, agent/Connector health, host name where the agent/Connector resides, and the version number of each agent/Connector.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Token to retrieve the next set of results. For example, if you specified 100 IDs for <code>DescribeAgentsRequest$agentIds</code> but set <code>DescribeAgentsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
    ),
  ),
}).configure({ ref: 'DescribeAgentsResponse' })

export type DescribeAgentsResponse = typeof DescribeAgentsResponseSchema.infer

export const AgentIdsSchema = type(AgentIdSchema).array().configure({ ref: 'AgentIds' })

export type AgentIds = typeof AgentIdsSchema.infer

export const FilterValueSchema = type('string')
  .and(/(^$|[\s\S]*\S[\s\S]*)/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'FilterValue' })

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValuesSchema = type(FilterValueSchema).array().configure({ ref: 'FilterValues' })

export type FilterValues = typeof FilterValuesSchema.infer

export const ConditionSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'Condition' })

export type Condition = typeof ConditionSchema.infer

export const FilterSchema = type({
  name: type(StringSchema).and(type('unknown').describe('The name of the filter.')),
  values: type(FilterValuesSchema).and(
    type('unknown').describe(
      'A string value on which to filter. For example, if you choose the <code>destinationServer.osVersion</code> filter name, you could specify <code>Ubuntu</code> for the value.',
    ),
  ),
  condition: type(ConditionSchema).and(
    type('unknown').describe(
      'A conditional operator. The following operators are valid: EQUALS, NOT_EQUALS, CONTAINS, NOT_CONTAINS. If you specify multiple filters, the system utilizes all filters as though concatenated by <i>AND</i>. If you specify multiple values for a particular filter, the system differentiates the values using <i>OR</i>. Calling either <i>DescribeConfigurations</i> or <i>ListConfigurations</i> returns attributes of matching configuration items.',
    ),
  ),
})
  .describe(
    '<p>A filter that can use conditional operators.</p> <p>For more information about filters, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html">Querying Discovered Configuration Items</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>. </p>',
  )
  .configure({ ref: 'Filter' })

export type Filter = typeof FilterSchema.infer

export const FiltersSchema = type(FilterSchema).array().configure({ ref: 'Filters' })

export type Filters = typeof FiltersSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const DescribeAgentsRequestSchema = type({
  'agentIds?': type(AgentIdsSchema).and(
    type('unknown').describe(
      'The agent or the Connector IDs for which you want information. If you specify no IDs, the system returns information about all agents/Connectors associated with your Amazon Web Services user account.',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>You can filter the request using various logical operators and a <i>key</i>-<i>value</i> format. For example: </p> <p> <code>{"key": "collectionStatus", "value": "STARTED"}</code> </p>',
    ),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of agents/Connectors to return in a single page of output. The maximum value is 100.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Token to retrieve the next set of results. For example, if you previously specified 100 IDs for <code>DescribeAgentsRequest$agentIds</code> but set <code>DescribeAgentsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
    ),
  ),
}).configure({ ref: 'DescribeAgentsRequest' })

export type DescribeAgentsRequest = typeof DescribeAgentsRequestSchema.infer

export const DescribeConfigurationsAttributeSchema = type({ '[string]': StringSchema }).configure({
  ref: 'DescribeConfigurationsAttribute',
})

export type DescribeConfigurationsAttribute = typeof DescribeConfigurationsAttributeSchema.infer

export const DescribeConfigurationsAttributesSchema = type(DescribeConfigurationsAttributeSchema)
  .array()
  .configure({ ref: 'DescribeConfigurationsAttributes' })

export type DescribeConfigurationsAttributes = typeof DescribeConfigurationsAttributesSchema.infer

export const DescribeConfigurationsResponseSchema = type({
  'configurations?': type(DescribeConfigurationsAttributesSchema).and(
    type('unknown').describe('A key in the response map. The value is an array of data.'),
  ),
}).configure({ ref: 'DescribeConfigurationsResponse' })

export type DescribeConfigurationsResponse = typeof DescribeConfigurationsResponseSchema.infer

export const DescribeConfigurationsRequestSchema = type({
  configurationIds: type(ConfigurationIdListSchema).and(
    type('unknown').describe('One or more configuration IDs.'),
  ),
}).configure({ ref: 'DescribeConfigurationsRequest' })

export type DescribeConfigurationsRequest = typeof DescribeConfigurationsRequestSchema.infer

export const ConfigurationsExportIdSchema = type('string')
  .and(/\S*/)
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'ConfigurationsExportId' })

export type ConfigurationsExportId = typeof ConfigurationsExportIdSchema.infer

export const ContinuousExportStatusSchema = type(
  "'START_IN_PROGRESS' | 'START_FAILED' | 'ACTIVE' | 'ERROR' | 'STOP_IN_PROGRESS' | 'STOP_FAILED' | 'INACTIVE'",
).configure({ ref: 'ContinuousExportStatus' })

export type ContinuousExportStatus = typeof ContinuousExportStatusSchema.infer

export const StringMax255Schema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'StringMax255' })

export type StringMax255 = typeof StringMax255Schema.infer

export const S3BucketSchema = type('string').configure({ ref: 'S3Bucket' })

export type S3Bucket = typeof S3BucketSchema.infer

export const TimeStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'TimeStamp' })

export type TimeStamp = typeof TimeStampSchema.infer

export const DataSourceSchema = type("'AGENT'").configure({ ref: 'DataSource' })

export type DataSource = typeof DataSourceSchema.infer

export const SchemaStorageConfigSchema = type({ '[string]': StringSchema }).configure({
  ref: 'SchemaStorageConfig',
})

export type SchemaStorageConfig = typeof SchemaStorageConfigSchema.infer

export const ContinuousExportDescriptionSchema = type({
  'exportId?': type(ConfigurationsExportIdSchema).and(
    type('unknown').describe('The unique ID assigned to this export.'),
  ),
  'status?': type(ContinuousExportStatusSchema).and(
    type('unknown').describe(
      '<p>Describes the status of the export. Can be one of the following values:</p> <ul> <li> <p>START_IN_PROGRESS - setting up resources to start continuous export.</p> </li> <li> <p>START_FAILED - an error occurred setting up continuous export. To recover, call start-continuous-export again.</p> </li> <li> <p>ACTIVE - data is being exported to the customer bucket.</p> </li> <li> <p>ERROR - an error occurred during export. To fix the issue, call stop-continuous-export and start-continuous-export.</p> </li> <li> <p>STOP_IN_PROGRESS - stopping the export.</p> </li> <li> <p>STOP_FAILED - an error occurred stopping the export. To recover, call stop-continuous-export again.</p> </li> <li> <p>INACTIVE - the continuous export has been stopped. Data is no longer being exported to the customer bucket.</p> </li> </ul>',
    ),
  ),
  'statusDetail?': type(StringMax255Schema).and(
    type('unknown').describe(
      '<p>Contains information about any errors that have occurred. This data type can have the following values:</p> <ul> <li> <p>ACCESS_DENIED - You don’t have permission to start Data Exploration in Amazon Athena. Contact your Amazon Web Services administrator for help. For more information, see <a href="http://docs.aws.amazon.com/application-discovery/latest/userguide/setting-up.html">Setting Up Amazon Web Services Application Discovery Service</a> in the Application Discovery Service User Guide.</p> </li> <li> <p>DELIVERY_STREAM_LIMIT_FAILURE - You reached the limit for Amazon Kinesis Data Firehose delivery streams. Reduce the number of streams or request a limit increase and try again. For more information, see <a href="http://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html">Kinesis Data Streams Limits</a> in the Amazon Kinesis Data Streams Developer Guide.</p> </li> <li> <p>FIREHOSE_ROLE_MISSING - The Data Exploration feature is in an error state because your IAM User is missing the AWSApplicationDiscoveryServiceFirehose role. Turn on Data Exploration in Amazon Athena and try again. For more information, see <a href="http://docs.aws.amazon.com/application-discovery/latest/userguide/setting-up.html#setting-up-user-policy">Step 3: Provide Application Discovery Service Access to Non-Administrator Users by Attaching Policies</a> in the Application Discovery Service User Guide.</p> </li> <li> <p>FIREHOSE_STREAM_DOES_NOT_EXIST - The Data Exploration feature is in an error state because your IAM User is missing one or more of the Kinesis data delivery streams.</p> </li> <li> <p>INTERNAL_FAILURE - The Data Exploration feature is in an error state because of an internal failure. Try again later. If this problem persists, contact Amazon Web Services Support.</p> </li> <li> <p>LAKE_FORMATION_ACCESS_DENIED - You don\'t have sufficient lake formation permissions to start continuous export. For more information, see <a href="http://docs.aws.amazon.com/lake-formation/latest/dg/upgrade-glue-lake-formation.html"> Upgrading Amazon Web Services Glue Data Permissions to the Amazon Web Services Lake Formation Model </a> in the Amazon Web Services <i>Lake Formation Developer Guide</i>. </p> <p>You can use one of the following two ways to resolve this issue.</p> <ol> <li> <p>If you don’t want to use the Lake Formation permission model, you can change the default Data Catalog settings to use only Amazon Web Services Identity and Access Management (IAM) access control for new databases. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#setup-change-cat-settings">Change Data Catalog Settings</a> in the <i>Lake Formation Developer Guide</i>.</p> </li> <li> <p>You can give the service-linked IAM roles AWSServiceRoleForApplicationDiscoveryServiceContinuousExport and AWSApplicationDiscoveryServiceFirehose the required Lake Formation permissions. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/granting-database-permissions.html"> Granting Database Permissions</a> in the <i>Lake Formation Developer Guide</i>. </p> <ol> <li> <p>AWSServiceRoleForApplicationDiscoveryServiceContinuousExport - Grant database creator permissions, which gives the role database creation ability and implicit permissions for any created tables. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/implicit-permissions.html"> Implicit Lake Formation Permissions </a> in the <i>Lake Formation Developer Guide</i>.</p> </li> <li> <p>AWSApplicationDiscoveryServiceFirehose - Grant describe permissions for all tables in the database.</p> </li> </ol> </li> </ol> </li> <li> <p>S3_BUCKET_LIMIT_FAILURE - You reached the limit for Amazon S3 buckets. Reduce the number of S3 buckets or request a limit increase and try again. For more information, see <a href="http://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html">Bucket Restrictions and Limitations</a> in the Amazon Simple Storage Service Developer Guide.</p> </li> <li> <p>S3_NOT_SIGNED_UP - Your account is not signed up for the Amazon S3 service. You must sign up before you can use Amazon S3. You can sign up at the following URL: <a href="https://aws.amazon.com/s3">https://aws.amazon.com/s3</a>.</p> </li> </ul>',
    ),
  ),
  's3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe(
      'The name of the s3 bucket where the export data parquet files are stored.',
    ),
  ),
  'startTime?': type(TimeStampSchema).and(
    type('unknown').describe('The timestamp representing when the continuous export was started.'),
  ),
  'stopTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The timestamp that represents when this continuous export was stopped.',
    ),
  ),
  'dataSource?': type(DataSourceSchema).and(
    type('unknown').describe(
      'The type of data collector used to gather this data (currently only offered for AGENT).',
    ),
  ),
  'schemaStorageConfig?': type(SchemaStorageConfigSchema).and(
    type('unknown').describe(
      '<p>An object which describes how the data is stored.</p> <ul> <li> <p> <code>databaseName</code> - the name of the Glue database used to store the schema.</p> </li> </ul>',
    ),
  ),
})
  .describe('A list of continuous export descriptions.')
  .configure({ ref: 'ContinuousExportDescription' })

export type ContinuousExportDescription = typeof ContinuousExportDescriptionSchema.infer

export const ContinuousExportDescriptionsSchema = type(ContinuousExportDescriptionSchema)
  .array()
  .configure({ ref: 'ContinuousExportDescriptions' })

export type ContinuousExportDescriptions = typeof ContinuousExportDescriptionsSchema.infer

export const DescribeContinuousExportsResponseSchema = type({
  'descriptions?': type(ContinuousExportDescriptionsSchema).and(
    type('unknown').describe('A list of continuous export descriptions.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token from the previous call to <code>DescribeExportTasks</code>.',
    ),
  ),
}).configure({ ref: 'DescribeContinuousExportsResponse' })

export type DescribeContinuousExportsResponse = typeof DescribeContinuousExportsResponseSchema.infer

export const ContinuousExportIdsSchema = type(ConfigurationsExportIdSchema)
  .array()
  .configure({ ref: 'ContinuousExportIds' })

export type ContinuousExportIds = typeof ContinuousExportIdsSchema.infer

export const DescribeContinuousExportsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'DescribeContinuousExportsMaxResults' })

export type DescribeContinuousExportsMaxResults =
  typeof DescribeContinuousExportsMaxResultsSchema.infer

export const DescribeContinuousExportsRequestSchema = type({
  'exportIds?': type(ContinuousExportIdsSchema).and(
    type('unknown').describe('The unique IDs assigned to the exports.'),
  ),
  'maxResults?': type(DescribeContinuousExportsMaxResultsSchema).and(
    type('unknown').describe(
      'A number between 1 and 100 specifying the maximum number of continuous export descriptions returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token from the previous call to <code>DescribeExportTasks</code>.',
    ),
  ),
}).configure({ ref: 'DescribeContinuousExportsRequest' })

export type DescribeContinuousExportsRequest = typeof DescribeContinuousExportsRequestSchema.infer

export const OperationNotPermittedExceptionSchema = type('unknown').configure({
  ref: 'OperationNotPermittedException',
})

export type OperationNotPermittedException = typeof OperationNotPermittedExceptionSchema.infer

export const ExportStatusSchema = type("'FAILED' | 'SUCCEEDED' | 'IN_PROGRESS'").configure({
  ref: 'ExportStatus',
})

export type ExportStatus = typeof ExportStatusSchema.infer

export const ExportStatusMessageSchema = type('string').configure({ ref: 'ExportStatusMessage' })

export type ExportStatusMessage = typeof ExportStatusMessageSchema.infer

export const ConfigurationsDownloadUrlSchema = type('string').configure({
  ref: 'ConfigurationsDownloadUrl',
})

export type ConfigurationsDownloadUrl = typeof ConfigurationsDownloadUrlSchema.infer

export const ExportRequestTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'ExportRequestTime' })

export type ExportRequestTime = typeof ExportRequestTimeSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const ExportInfoSchema = type({
  exportId: type(ConfigurationsExportIdSchema).and(
    type('unknown').describe('A unique identifier used to query an export.'),
  ),
  exportStatus: type(ExportStatusSchema).and(
    type('unknown').describe('The status of the data export job.'),
  ),
  statusMessage: type(ExportStatusMessageSchema).and(
    type('unknown').describe('A status message provided for API callers.'),
  ),
  'configurationsDownloadUrl?': type(ConfigurationsDownloadUrlSchema).and(
    type('unknown').describe(
      'A URL for an Amazon S3 bucket where you can review the exported data. The URL is displayed only if the export succeeded.',
    ),
  ),
  exportRequestTime: type(ExportRequestTimeSchema).and(
    type('unknown').describe('The time that the data export was initiated.'),
  ),
  'isTruncated?': type(BooleanSchema).and(
    type('unknown').describe(
      'If true, the export of agent information exceeded the size limit for a single export and the exported data is incomplete for the requested time range. To address this, select a smaller time range for the export by using <code>startDate</code> and <code>endDate</code>.',
    ),
  ),
  'requestedStartTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The value of <code>startTime</code> parameter in the <code>StartExportTask</code> request. If no <code>startTime</code> was requested, this result does not appear in <code>ExportInfo</code>.',
    ),
  ),
  'requestedEndTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The <code>endTime</code> used in the <code>StartExportTask</code> request. If no <code>endTime</code> was requested, this result does not appear in <code>ExportInfo</code>.',
    ),
  ),
})
  .describe(
    'Information regarding the export status of discovered data. The value is an array of objects.',
  )
  .configure({ ref: 'ExportInfo' })

export type ExportInfo = typeof ExportInfoSchema.infer

export const ExportsInfoSchema = type(ExportInfoSchema).array().configure({ ref: 'ExportsInfo' })

export type ExportsInfo = typeof ExportsInfoSchema.infer

export const DescribeExportConfigurationsResponseSchema = type({
  'exportsInfo?': type(ExportsInfoSchema).and(type('unknown').describe('<p/>')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token from the previous call to describe-export-tasks.'),
  ),
}).configure({ ref: 'DescribeExportConfigurationsResponse' })

export type DescribeExportConfigurationsResponse =
  typeof DescribeExportConfigurationsResponseSchema.infer

export const ExportIdsSchema = type(ConfigurationsExportIdSchema)
  .array()
  .configure({ ref: 'ExportIds' })

export type ExportIds = typeof ExportIdsSchema.infer

export const DescribeExportConfigurationsRequestSchema = type({
  'exportIds?': type(ExportIdsSchema).and(
    type('unknown').describe('A list of continuous export IDs to search for.'),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'A number between 1 and 100 specifying the maximum number of continuous export descriptions returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token from the previous call to describe-export-tasks.'),
  ),
}).configure({ ref: 'DescribeExportConfigurationsRequest' })

export type DescribeExportConfigurationsRequest =
  typeof DescribeExportConfigurationsRequestSchema.infer

export const DescribeExportTasksResponseSchema = type({
  'exportsInfo?': type(ExportsInfoSchema).and(
    type('unknown').describe(
      'Contains one or more sets of export request details. When the status of a request is <code>SUCCEEDED</code>, the response includes a URL for an Amazon S3 bucket where you can view the data in a CSV file.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>DescribeExportTasks</code> request. When the results of a <code>DescribeExportTasks</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'DescribeExportTasksResponse' })

export type DescribeExportTasksResponse = typeof DescribeExportTasksResponseSchema.infer

export const FilterNameSchema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'FilterName' })

export type FilterName = typeof FilterNameSchema.infer

export const ExportFilterSchema = type({
  name: type(FilterNameSchema).and(
    type('unknown').describe(
      'A single <code>ExportFilter</code> name. Supported filters: <code>agentIds</code>.',
    ),
  ),
  values: type(FilterValuesSchema).and(
    type('unknown').describe(
      'A single agent ID for a Discovery Agent. An agent ID can be found using the <a href="http://docs.aws.amazon.com/application-discovery/latest/APIReference/API_DescribeAgents.html">DescribeAgents</a> action. Typically an ADS agent ID is in the form <code>o-0123456789abcdef0</code>.',
    ),
  ),
  condition: type(ConditionSchema).and(
    type('unknown').describe('Supported condition: <code>EQUALS</code> '),
  ),
})
  .describe(
    'Used to select which agent\'s data is to be exported. A single agent ID may be selected for export using the <a href="http://docs.aws.amazon.com/application-discovery/latest/APIReference/API_StartExportTask.html">StartExportTask</a> action.',
  )
  .configure({ ref: 'ExportFilter' })

export type ExportFilter = typeof ExportFilterSchema.infer

export const ExportFiltersSchema = type(ExportFilterSchema)
  .array()
  .configure({ ref: 'ExportFilters' })

export type ExportFilters = typeof ExportFiltersSchema.infer

export const DescribeExportTasksRequestSchema = type({
  'exportIds?': type(ExportIdsSchema).and(
    type('unknown').describe(
      'One or more unique identifiers used to query the status of an export request.',
    ),
  ),
  'filters?': type(ExportFiltersSchema).and(
    type('unknown').describe(
      '<p>One or more filters.</p> <ul> <li> <p> <code>AgentId</code> - ID of the agent whose collected data will be exported</p> </li> </ul>',
    ),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of volume results returned by <code>DescribeExportTasks</code> in paginated output. When this parameter is used, <code>DescribeExportTasks</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value returned from a previous paginated <code>DescribeExportTasks</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'DescribeExportTasksRequest' })

export type DescribeExportTasksRequest = typeof DescribeExportTasksRequestSchema.infer

export const ClientRequestTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'ClientRequestToken' })

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const ImportTaskNameSchema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ImportTaskName' })

export type ImportTaskName = typeof ImportTaskNameSchema.infer

export const ImportURLSchema = type('string')
  .and(/\S+:\/\/\S+\/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
  .configure({ ref: 'ImportURL' })

export type ImportURL = typeof ImportURLSchema.infer

export const ImportStatusSchema = type(
  "'IMPORT_IN_PROGRESS' | 'IMPORT_COMPLETE' | 'IMPORT_COMPLETE_WITH_ERRORS' | 'IMPORT_FAILED' | 'IMPORT_FAILED_SERVER_LIMIT_EXCEEDED' | 'IMPORT_FAILED_RECORD_LIMIT_EXCEEDED' | 'DELETE_IN_PROGRESS' | 'DELETE_COMPLETE' | 'DELETE_FAILED' | 'DELETE_FAILED_LIMIT_EXCEEDED' | 'INTERNAL_ERROR'",
).configure({ ref: 'ImportStatus' })

export type ImportStatus = typeof ImportStatusSchema.infer

export const S3PresignedUrlSchema = type('string').configure({ ref: 'S3PresignedUrl' })

export type S3PresignedUrl = typeof S3PresignedUrlSchema.infer

export const ImportTaskSchema = type({
  'importTaskId?': type(ImportTaskIdentifierSchema).and(
    type('unknown').describe(
      "The unique ID for a specific import task. These IDs aren't globally unique, but they are unique within an Amazon Web Services account.",
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "A unique token used to prevent the same import request from occurring more than once. If you didn't provide a token, a token was automatically generated when the import task request was sent.",
    ),
  ),
  'name?': type(ImportTaskNameSchema).and(
    type('unknown').describe(
      'A descriptive name for an import task. You can use this name to filter future requests related to this import task, such as identifying applications and servers that were included in this import task. We recommend that you use a meaningful name for each import task.',
    ),
  ),
  'importUrl?': type(ImportURLSchema).and(
    type('unknown').describe("The URL for your import file that you've uploaded to Amazon S3."),
  ),
  'status?': type(ImportStatusSchema).and(
    type('unknown').describe(
      'The status of the import task. An import can have the status of <code>IMPORT_COMPLETE</code> and still have some records fail to import from the overall request. More information can be found in the downloadable archive defined in the <code>errorsAndFailedEntriesZip</code> field, or in the Migration Hub management console.',
    ),
  ),
  'importRequestTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time that the import task request was made, presented in the Unix time stamp format.',
    ),
  ),
  'importCompletionTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time that the import task request finished, presented in the Unix time stamp format.',
    ),
  ),
  'importDeletedTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time that the import task request was deleted, presented in the Unix time stamp format.',
    ),
  ),
  'serverImportSuccess?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of server records in the import file that were successfully imported.',
    ),
  ),
  'serverImportFailure?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of server records in the import file that failed to be imported.',
    ),
  ),
  'applicationImportSuccess?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of application records in the import file that were successfully imported.',
    ),
  ),
  'applicationImportFailure?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of application records in the import file that failed to be imported.',
    ),
  ),
  'errorsAndFailedEntriesZip?': type(S3PresignedUrlSchema).and(
    type('unknown').describe(
      '<p>A link to a compressed archive folder (in the ZIP format) that contains an error log and a file of failed records. You can use these two files to quickly identify records that failed, why they failed, and correct those records. Afterward, you can upload the corrected file to your Amazon S3 bucket and create another import task request.</p> <p>This field also includes authorization information so you can confirm the authenticity of the compressed archive before you download it.</p> <p>If some records failed to be imported we recommend that you correct the records in the failed entries file and then imports that failed entries file. This prevents you from having to correct and update the larger original file and attempt importing it again.</p>',
    ),
  ),
})
  .describe(
    'An array of information related to the import task request that includes status information, times, IDs, the Amazon S3 Object URL for the import file, and more.',
  )
  .configure({ ref: 'ImportTask' })

export type ImportTask = typeof ImportTaskSchema.infer

export const ImportTaskListSchema = type(ImportTaskSchema)
  .array()
  .configure({ ref: 'ImportTaskList' })

export type ImportTaskList = typeof ImportTaskListSchema.infer

export const DescribeImportTasksResponseSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
  'tasks?': type(ImportTaskListSchema).and(
    type('unknown').describe(
      'A returned array of import tasks that match any applied filters, up to the specified number of maximum results.',
    ),
  ),
}).configure({ ref: 'DescribeImportTasksResponse' })

export type DescribeImportTasksResponse = typeof DescribeImportTasksResponseSchema.infer

export const ImportTaskFilterNameSchema = type("'IMPORT_TASK_ID' | 'STATUS' | 'NAME'").configure({
  ref: 'ImportTaskFilterName',
})

export type ImportTaskFilterName = typeof ImportTaskFilterNameSchema.infer

export const ImportTaskFilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ImportTaskFilterValue' })

export type ImportTaskFilterValue = typeof ImportTaskFilterValueSchema.infer

export const ImportTaskFilterValueListSchema = type(type(ImportTaskFilterValueSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'ImportTaskFilterValueList' })

export type ImportTaskFilterValueList = typeof ImportTaskFilterValueListSchema.infer

export const ImportTaskFilterSchema = type({
  'name?': type(ImportTaskFilterNameSchema).and(
    type('unknown').describe('The name, status, or import task ID for a specific import task.'),
  ),
  'values?': type(ImportTaskFilterValueListSchema).and(
    type('unknown').describe(
      'An array of strings that you can provide to match against a specific name, status, or import task ID to filter the results for your import task queries.',
    ),
  ),
})
  .describe(
    '<p>A name-values pair of elements you can use to filter the results when querying your import tasks. Currently, wildcards are not supported for filters.</p> <note> <p>When filtering by import status, all other filter values are ignored.</p> </note>',
  )
  .configure({ ref: 'ImportTaskFilter' })

export type ImportTaskFilter = typeof ImportTaskFilterSchema.infer

export const DescribeImportTasksFilterListSchema = type(ImportTaskFilterSchema)
  .array()
  .configure({ ref: 'DescribeImportTasksFilterList' })

export type DescribeImportTasksFilterList = typeof DescribeImportTasksFilterListSchema.infer

export const DescribeImportTasksMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'DescribeImportTasksMaxResults' })

export type DescribeImportTasksMaxResults = typeof DescribeImportTasksMaxResultsSchema.infer

export const DescribeImportTasksRequestSchema = type({
  'filters?': type(DescribeImportTasksFilterListSchema).and(
    type('unknown').describe(
      "An array of name-value pairs that you provide to filter the results for the <code>DescribeImportTask</code> request to a specific subset of results. Currently, wildcard values aren't supported for filters.",
    ),
  ),
  'maxResults?': type(DescribeImportTasksMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results that you want this request to return, up to 100.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to request a specific page of results.'),
  ),
}).configure({ ref: 'DescribeImportTasksRequest' })

export type DescribeImportTasksRequest = typeof DescribeImportTasksRequestSchema.infer

export const ConfigurationItemTypeSchema = type(
  "'SERVER' | 'PROCESS' | 'CONNECTION' | 'APPLICATION'",
).configure({ ref: 'ConfigurationItemType' })

export type ConfigurationItemType = typeof ConfigurationItemTypeSchema.infer

export const ConfigurationTagSchema = type({
  'configurationType?': type(ConfigurationItemTypeSchema).and(
    type('unknown').describe('A type of IT asset to tag.'),
  ),
  'configurationId?': type(ConfigurationIdSchema).and(
    type('unknown').describe(
      'The configuration ID for the item to tag. You can specify a list of keys and values.',
    ),
  ),
  'key?': type(TagKeySchema).and(
    type('unknown').describe('A type of tag on which to filter. For example, <i>serverType</i>.'),
  ),
  'value?': type(TagValueSchema).and(
    type('unknown').describe(
      'A value on which to filter. For example <i>key = serverType</i> and <i>value = web server</i>.',
    ),
  ),
  'timeOfCreation?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time the configuration tag was created in Coordinated Universal Time (UTC).',
    ),
  ),
})
  .describe('Tags for a configuration item. Tags are metadata that help you categorize IT assets.')
  .configure({ ref: 'ConfigurationTag' })

export type ConfigurationTag = typeof ConfigurationTagSchema.infer

export const ConfigurationTagSetSchema = type(ConfigurationTagSchema)
  .array()
  .configure({ ref: 'ConfigurationTagSet' })

export type ConfigurationTagSet = typeof ConfigurationTagSetSchema.infer

export const DescribeTagsResponseSchema = type({
  'tags?': type(ConfigurationTagSetSchema).and(
    type('unknown').describe(
      'Depending on the input, this is a list of configuration items tagged with a specific tag, or a list of tags for a specific configuration item.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The call returns a token. Use this token to get the next set of results.',
    ),
  ),
}).configure({ ref: 'DescribeTagsResponse' })

export type DescribeTagsResponse = typeof DescribeTagsResponseSchema.infer

export const TagFilterSchema = type({
  name: type(FilterNameSchema).and(type('unknown').describe('A name of the tag filter.')),
  values: type(FilterValuesSchema).and(type('unknown').describe('Values for the tag filter.')),
})
  .describe(
    'The tag filter. Valid names are: <code>tagKey</code>, <code>tagValue</code>, <code>configurationId</code>.',
  )
  .configure({ ref: 'TagFilter' })

export type TagFilter = typeof TagFilterSchema.infer

export const TagFiltersSchema = type(TagFilterSchema).array().configure({ ref: 'TagFilters' })

export type TagFilters = typeof TagFiltersSchema.infer

export const DescribeTagsRequestSchema = type({
  'filters?': type(TagFiltersSchema).and(
    type('unknown').describe(
      'You can filter the list using a <i>key</i>-<i>value</i> format. You can separate these items by using logical operators. Allowed filters include <code>tagKey</code>, <code>tagValue</code>, and <code>configurationId</code>. ',
    ),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of items to return in a single page of output. The maximum value is 100.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token to start the list. Use this token to get the next set of results.',
    ),
  ),
}).configure({ ref: 'DescribeTagsRequest' })

export type DescribeTagsRequest = typeof DescribeTagsRequestSchema.infer

export const DisassociateConfigurationItemsFromApplicationResponseSchema = type({}).configure({
  ref: 'DisassociateConfigurationItemsFromApplicationResponse',
})

export type DisassociateConfigurationItemsFromApplicationResponse =
  typeof DisassociateConfigurationItemsFromApplicationResponseSchema.infer

export const DisassociateConfigurationItemsFromApplicationRequestSchema = type({
  applicationConfigurationId: type(ApplicationIdSchema).and(
    type('unknown').describe(
      'Configuration ID of an application from which each item is disassociated.',
    ),
  ),
  configurationIds: type(ConfigurationIdListSchema).and(
    type('unknown').describe(
      'Configuration ID of each item to be disassociated from an application.',
    ),
  ),
}).configure({ ref: 'DisassociateConfigurationItemsFromApplicationRequest' })

export type DisassociateConfigurationItemsFromApplicationRequest =
  typeof DisassociateConfigurationItemsFromApplicationRequestSchema.infer

export const ExportConfigurationsResponseSchema = type({
  'exportId?': type(ConfigurationsExportIdSchema).and(
    type('unknown').describe('A unique identifier that you can use to query the export status.'),
  ),
}).configure({ ref: 'ExportConfigurationsResponse' })

export type ExportConfigurationsResponse = typeof ExportConfigurationsResponseSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'Long' })

export type Long = typeof LongSchema.infer

export const CustomerAgentInfoSchema = type({
  activeAgents: type(IntegerSchema).and(
    type('unknown').describe('Number of active discovery agents.'),
  ),
  healthyAgents: type(IntegerSchema).and(
    type('unknown').describe('Number of healthy discovery agents'),
  ),
  blackListedAgents: type(IntegerSchema).and(
    type('unknown').describe('Number of blacklisted discovery agents.'),
  ),
  shutdownAgents: type(IntegerSchema).and(
    type('unknown').describe('Number of discovery agents with status SHUTDOWN.'),
  ),
  unhealthyAgents: type(IntegerSchema).and(
    type('unknown').describe('Number of unhealthy discovery agents.'),
  ),
  totalAgents: type(IntegerSchema).and(
    type('unknown').describe('Total number of discovery agents.'),
  ),
  unknownAgents: type(IntegerSchema).and(
    type('unknown').describe('Number of unknown discovery agents.'),
  ),
})
  .describe('Inventory data for installed discovery agents.')
  .configure({ ref: 'CustomerAgentInfo' })

export type CustomerAgentInfo = typeof CustomerAgentInfoSchema.infer

export const CustomerConnectorInfoSchema = type({
  activeConnectors: type(IntegerSchema).and(
    type('unknown').describe('Number of active discovery connectors.'),
  ),
  healthyConnectors: type(IntegerSchema).and(
    type('unknown').describe('Number of healthy discovery connectors.'),
  ),
  blackListedConnectors: type(IntegerSchema).and(
    type('unknown').describe('Number of blacklisted discovery connectors.'),
  ),
  shutdownConnectors: type(IntegerSchema).and(
    type('unknown').describe('Number of discovery connectors with status SHUTDOWN,'),
  ),
  unhealthyConnectors: type(IntegerSchema).and(
    type('unknown').describe('Number of unhealthy discovery connectors.'),
  ),
  totalConnectors: type(IntegerSchema).and(
    type('unknown').describe('Total number of discovery connectors.'),
  ),
  unknownConnectors: type(IntegerSchema).and(
    type('unknown').describe('Number of unknown discovery connectors.'),
  ),
})
  .describe('Inventory data for installed discovery connectors.')
  .configure({ ref: 'CustomerConnectorInfo' })

export type CustomerConnectorInfo = typeof CustomerConnectorInfoSchema.infer

export const CustomerMeCollectorInfoSchema = type({
  activeMeCollectors: type(IntegerSchema).and(
    type('unknown').describe(' The number of active Migration Evaluator collectors. '),
  ),
  healthyMeCollectors: type(IntegerSchema).and(
    type('unknown').describe(' The number of healthy Migration Evaluator collectors. '),
  ),
  denyListedMeCollectors: type(IntegerSchema).and(
    type('unknown').describe(' The number of deny-listed Migration Evaluator collectors. '),
  ),
  shutdownMeCollectors: type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of Migration Evaluator collectors with <code>SHUTDOWN</code> status. ',
    ),
  ),
  unhealthyMeCollectors: type(IntegerSchema).and(
    type('unknown').describe(' The number of unhealthy Migration Evaluator collectors. '),
  ),
  totalMeCollectors: type(IntegerSchema).and(
    type('unknown').describe(' The total number of Migration Evaluator collectors. '),
  ),
  unknownMeCollectors: type(IntegerSchema).and(
    type('unknown').describe(' The number of unknown Migration Evaluator collectors. '),
  ),
})
  .describe(' The inventory data for installed Migration Evaluator collectors. ')
  .configure({ ref: 'CustomerMeCollectorInfo' })

export type CustomerMeCollectorInfo = typeof CustomerMeCollectorInfoSchema.infer

export const CustomerAgentlessCollectorInfoSchema = type({
  activeAgentlessCollectors: IntegerSchema,
  healthyAgentlessCollectors: IntegerSchema,
  denyListedAgentlessCollectors: IntegerSchema,
  shutdownAgentlessCollectors: IntegerSchema,
  unhealthyAgentlessCollectors: IntegerSchema,
  totalAgentlessCollectors: IntegerSchema,
  unknownAgentlessCollectors: IntegerSchema,
}).configure({ ref: 'CustomerAgentlessCollectorInfo' })

export type CustomerAgentlessCollectorInfo = typeof CustomerAgentlessCollectorInfoSchema.infer

export const GetDiscoverySummaryResponseSchema = type({
  'servers?': type(LongSchema).and(type('unknown').describe('The number of servers discovered.')),
  'applications?': type(LongSchema).and(
    type('unknown').describe('The number of applications discovered.'),
  ),
  'serversMappedToApplications?': type(LongSchema).and(
    type('unknown').describe('The number of servers mapped to applications.'),
  ),
  'serversMappedtoTags?': type(LongSchema).and(
    type('unknown').describe('The number of servers mapped to tags.'),
  ),
  'agentSummary?': type(CustomerAgentInfoSchema).and(
    type('unknown').describe('Details about discovered agents, including agent status and health.'),
  ),
  'connectorSummary?': type(CustomerConnectorInfoSchema).and(
    type('unknown').describe(
      'Details about discovered connectors, including connector status and health.',
    ),
  ),
  'meCollectorSummary?': type(CustomerMeCollectorInfoSchema).and(
    type('unknown').describe(
      ' Details about Migration Evaluator collectors, including collector status and health. ',
    ),
  ),
  'agentlessCollectorSummary?': CustomerAgentlessCollectorInfoSchema,
}).configure({ ref: 'GetDiscoverySummaryResponse' })

export type GetDiscoverySummaryResponse = typeof GetDiscoverySummaryResponseSchema.infer

export const GetDiscoverySummaryRequestSchema = type({}).configure({
  ref: 'GetDiscoverySummaryRequest',
})

export type GetDiscoverySummaryRequest = typeof GetDiscoverySummaryRequestSchema.infer

export const ConfigurationSchema = type({ '[string]': StringSchema }).configure({
  ref: 'Configuration',
})

export type Configuration = typeof ConfigurationSchema.infer

export const ConfigurationsSchema = type(ConfigurationSchema)
  .array()
  .configure({ ref: 'Configurations' })

export type Configurations = typeof ConfigurationsSchema.infer

export const ListConfigurationsResponseSchema = type({
  'configurations?': type(ConfigurationsSchema).and(
    type('unknown').describe(
      'Returns configuration details, including the configuration ID, attribute names, and attribute values.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Token to retrieve the next set of results. For example, if your call to ListConfigurations returned 100 items, but you set <code>ListConfigurationsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
    ),
  ),
}).configure({ ref: 'ListConfigurationsResponse' })

export type ListConfigurationsResponse = typeof ListConfigurationsResponseSchema.infer

export const OrderByElementFieldNameSchema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'OrderByElementFieldName' })

export type OrderByElementFieldName = typeof OrderByElementFieldNameSchema.infer

export const OrderStringSchema = type("'ASC' | 'DESC'").configure({ ref: 'orderString' })

export type OrderString = typeof OrderStringSchema.infer

export const OrderByElementSchema = type({
  fieldName: type(OrderByElementFieldNameSchema).and(
    type('unknown').describe('The field on which to order.'),
  ),
  'sortOrder?': type(OrderStringSchema).and(type('unknown').describe('Ordering direction.')),
})
  .describe('A field and direction for ordered output.')
  .configure({ ref: 'OrderByElement' })

export type OrderByElement = typeof OrderByElementSchema.infer

export const OrderByListSchema = type(OrderByElementSchema)
  .array()
  .configure({ ref: 'OrderByList' })

export type OrderByList = typeof OrderByListSchema.infer

export const ListConfigurationsRequestSchema = type({
  configurationType: type(ConfigurationItemTypeSchema).and(
    type('unknown').describe('A valid configuration identified by Application Discovery Service. '),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>You can filter the request using various logical operators and a <i>key</i>-<i>value</i> format. For example: </p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p> <p>For a complete list of filter options and guidance about using them with this action, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html#ListConfigurations">Using the ListConfigurations Action</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.</p>',
    ),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe('The total number of items to return. The maximum value is 100.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Token to retrieve the next set of results. For example, if a previous call to ListConfigurations returned 100 items, but you set <code>ListConfigurationsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
    ),
  ),
  'orderBy?': type(OrderByListSchema).and(
    type('unknown').describe(
      'Certain filter criteria return output that can be sorted in ascending or descending order. For a list of output characteristics for each filter, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html#ListConfigurations">Using the ListConfigurations Action</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.',
    ),
  ),
}).configure({ ref: 'ListConfigurationsRequest' })

export type ListConfigurationsRequest = typeof ListConfigurationsRequestSchema.infer

export const BoxedIntegerSchema = type('number.integer').configure({ ref: 'BoxedInteger' })

export type BoxedInteger = typeof BoxedIntegerSchema.infer

export const NeighborConnectionDetailSchema = type({
  sourceServerId: type(ConfigurationIdSchema).and(
    type('unknown').describe('The ID of the server that opened the network connection.'),
  ),
  destinationServerId: type(ConfigurationIdSchema).and(
    type('unknown').describe('The ID of the server that accepted the network connection.'),
  ),
  'destinationPort?': type(BoxedIntegerSchema).and(
    type('unknown').describe('The destination network port for the connection.'),
  ),
  'transportProtocol?': type(StringSchema).and(
    type('unknown').describe('The network protocol used for the connection.'),
  ),
  connectionsCount: type(LongSchema).and(
    type('unknown').describe('The number of open network connections with the neighboring server.'),
  ),
})
  .describe('Details about neighboring servers.')
  .configure({ ref: 'NeighborConnectionDetail' })

export type NeighborConnectionDetail = typeof NeighborConnectionDetailSchema.infer

export const NeighborDetailsListSchema = type(NeighborConnectionDetailSchema)
  .array()
  .configure({ ref: 'NeighborDetailsList' })

export type NeighborDetailsList = typeof NeighborDetailsListSchema.infer

export const ListServerNeighborsResponseSchema = type({
  neighbors: type(NeighborDetailsListSchema).and(
    type('unknown').describe(
      'List of distinct servers that are one hop away from the given server.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Token to retrieve the next set of results. For example, if you specified 100 IDs for <code>ListServerNeighborsRequest$neighborConfigurationIds</code> but set <code>ListServerNeighborsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
    ),
  ),
  'knownDependencyCount?': type(LongSchema).and(
    type('unknown').describe(
      'Count of distinct servers that are one hop away from the given server.',
    ),
  ),
}).configure({ ref: 'ListServerNeighborsResponse' })

export type ListServerNeighborsResponse = typeof ListServerNeighborsResponseSchema.infer

export const ListServerNeighborsRequestSchema = type({
  configurationId: type(ConfigurationIdSchema).and(
    type('unknown').describe(
      'Configuration ID of the server for which neighbors are being listed.',
    ),
  ),
  'portInformationNeeded?': type(BooleanSchema).and(
    type('unknown').describe(
      'Flag to indicate if port and protocol information is needed as part of the response.',
    ),
  ),
  'neighborConfigurationIds?': type(ConfigurationIdListSchema).and(
    type('unknown').describe('List of configuration IDs to test for one-hop-away.'),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe('Maximum number of results to return in a single page of output.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Token to retrieve the next set of results. For example, if you previously specified 100 IDs for <code>ListServerNeighborsRequest$neighborConfigurationIds</code> but set <code>ListServerNeighborsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
    ),
  ),
}).configure({ ref: 'ListServerNeighborsRequest' })

export type ListServerNeighborsRequest = typeof ListServerNeighborsRequestSchema.infer

export const StartContinuousExportResponseSchema = type({
  'exportId?': type(ConfigurationsExportIdSchema).and(
    type('unknown').describe('The unique ID assigned to this export.'),
  ),
  's3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe(
      'The name of the s3 bucket where the export data parquet files are stored.',
    ),
  ),
  'startTime?': type(TimeStampSchema).and(
    type('unknown').describe('The timestamp representing when the continuous export was started.'),
  ),
  'dataSource?': type(DataSourceSchema).and(
    type('unknown').describe(
      'The type of data collector used to gather this data (currently only offered for AGENT).',
    ),
  ),
  'schemaStorageConfig?': type(SchemaStorageConfigSchema).and(
    type('unknown').describe(
      '<p>A dictionary which describes how the data is stored.</p> <ul> <li> <p> <code>databaseName</code> - the name of the Glue database used to store the schema.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'StartContinuousExportResponse' })

export type StartContinuousExportResponse = typeof StartContinuousExportResponseSchema.infer

export const StartContinuousExportRequestSchema = type({}).configure({
  ref: 'StartContinuousExportRequest',
})

export type StartContinuousExportRequest = typeof StartContinuousExportRequestSchema.infer

export const ConflictErrorExceptionSchema = type('unknown').configure({
  ref: 'ConflictErrorException',
})

export type ConflictErrorException = typeof ConflictErrorExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown').configure({
  ref: 'ResourceInUseException',
})

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const AgentConfigurationStatusSchema = type({
  'agentId?': type(StringSchema).and(type('unknown').describe('The agent/connector ID.')),
  'operationSucceeded?': type(BooleanSchema).and(
    type('unknown').describe(
      'Information about the status of the <code>StartDataCollection</code> and <code>StopDataCollection</code> operations. The system has recorded the data collection operation. The agent/connector receives this command the next time it polls for a new command. ',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('A description of the operation performed.'),
  ),
})
  .describe(
    'Information about agents or connectors that were instructed to start collecting data. Information includes the agent/connector ID, a description of the operation, and whether the agent/connector configuration was updated.',
  )
  .configure({ ref: 'AgentConfigurationStatus' })

export type AgentConfigurationStatus = typeof AgentConfigurationStatusSchema.infer

export const AgentConfigurationStatusListSchema = type(AgentConfigurationStatusSchema)
  .array()
  .configure({ ref: 'AgentConfigurationStatusList' })

export type AgentConfigurationStatusList = typeof AgentConfigurationStatusListSchema.infer

export const StartDataCollectionByAgentIdsResponseSchema = type({
  'agentsConfigurationStatus?': type(AgentConfigurationStatusListSchema).and(
    type('unknown').describe(
      'Information about agents or the connector that were instructed to start collecting data. Information includes the agent/connector ID, a description of the operation performed, and whether the agent/connector configuration was updated.',
    ),
  ),
}).configure({ ref: 'StartDataCollectionByAgentIdsResponse' })

export type StartDataCollectionByAgentIdsResponse =
  typeof StartDataCollectionByAgentIdsResponseSchema.infer

export const StartDataCollectionByAgentIdsRequestSchema = type({
  agentIds: type(AgentIdsSchema).and(
    type('unknown').describe(
      'The IDs of the agents or connectors from which to start collecting data. If you send a request to an agent/connector ID that you do not have permission to contact, according to your Amazon Web Services account, the service does not throw an exception. Instead, it returns the error in the <i>Description</i> field. If you send a request to multiple agents/connectors and you do not have permission to contact some of those agents/connectors, the system does not throw an exception. Instead, the system shows <code>Failed</code> in the <i>Description</i> field.',
    ),
  ),
}).configure({ ref: 'StartDataCollectionByAgentIdsRequest' })

export type StartDataCollectionByAgentIdsRequest =
  typeof StartDataCollectionByAgentIdsRequestSchema.infer

export const StartExportTaskResponseSchema = type({
  'exportId?': type(ConfigurationsExportIdSchema).and(
    type('unknown').describe('A unique identifier used to query the status of an export request.'),
  ),
}).configure({ ref: 'StartExportTaskResponse' })

export type StartExportTaskResponse = typeof StartExportTaskResponseSchema.infer

export const ExportDataFormatSchema = type("'CSV' | 'GRAPHML'").configure({
  ref: 'ExportDataFormat',
})

export type ExportDataFormat = typeof ExportDataFormatSchema.infer

export const ExportDataFormatsSchema = type(ExportDataFormatSchema)
  .array()
  .configure({ ref: 'ExportDataFormats' })

export type ExportDataFormats = typeof ExportDataFormatsSchema.infer

export const StartExportTaskRequestSchema = type({
  'exportDataFormat?': type(ExportDataFormatsSchema).and(
    type('unknown').describe(
      'The file format for the returned export data. Default value is <code>CSV</code>. <b>Note:</b> <i>The</i> <code>GRAPHML</code> <i>option has been deprecated.</i> ',
    ),
  ),
  'filters?': type(ExportFiltersSchema).and(
    type('unknown').describe(
      'If a filter is present, it selects the single <code>agentId</code> of the Application Discovery Agent for which data is exported. The <code>agentId</code> can be found in the results of the <code>DescribeAgents</code> API or CLI. If no filter is present, <code>startTime</code> and <code>endTime</code> are ignored and exported data includes both Agentless Discovery Connector data and summary data from Application Discovery agents. ',
    ),
  ),
  'startTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The start timestamp for exported data from the single Application Discovery Agent selected in the filters. If no value is specified, data is exported starting from the first data collected by the agent.',
    ),
  ),
  'endTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The end timestamp for exported data from the single Application Discovery Agent selected in the filters. If no value is specified, exported data includes the most recent data collected by the agent.',
    ),
  ),
}).configure({ ref: 'StartExportTaskRequest' })

export type StartExportTaskRequest = typeof StartExportTaskRequestSchema.infer

export const StartImportTaskResponseSchema = type({
  'task?': type(ImportTaskSchema).and(
    type('unknown').describe(
      'An array of information related to the import task request including status information, times, IDs, the Amazon S3 Object URL for the import file, and more. ',
    ),
  ),
}).configure({ ref: 'StartImportTaskResponse' })

export type StartImportTaskResponse = typeof StartImportTaskResponseSchema.infer

export const StartImportTaskRequestSchema = type({
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "<p>Optional. A unique token that you can provide to prevent the same import request from occurring more than once. If you don't provide a token, a token is automatically generated.</p> <p>Sending more than one <code>StartImportTask</code> request with the same client request token will return information about the original import task with that client request token.</p>",
    ),
  ),
  name: type(ImportTaskNameSchema).and(
    type('unknown').describe(
      'A descriptive name for this request. You can use this name to filter future requests related to this import task, such as identifying applications and servers that were included in this import task. We recommend that you use a meaningful name for each import task.',
    ),
  ),
  importUrl: type(ImportURLSchema).and(
    type('unknown').describe(
      "<p>The URL for your import file that you've uploaded to Amazon S3.</p> <note> <p>If you're using the Amazon Web Services CLI, this URL is structured as follows: <code>s3://BucketName/ImportFileName.CSV</code> </p> </note>",
    ),
  ),
}).configure({ ref: 'StartImportTaskRequest' })

export type StartImportTaskRequest = typeof StartImportTaskRequestSchema.infer

export const StopContinuousExportResponseSchema = type({
  'startTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'Timestamp that represents when this continuous export started collecting data.',
    ),
  ),
  'stopTime?': type(TimeStampSchema).and(
    type('unknown').describe('Timestamp that represents when this continuous export was stopped.'),
  ),
}).configure({ ref: 'StopContinuousExportResponse' })

export type StopContinuousExportResponse = typeof StopContinuousExportResponseSchema.infer

export const StopContinuousExportRequestSchema = type({
  exportId: type(ConfigurationsExportIdSchema).and(
    type('unknown').describe('The unique ID assigned to this export.'),
  ),
}).configure({ ref: 'StopContinuousExportRequest' })

export type StopContinuousExportRequest = typeof StopContinuousExportRequestSchema.infer

export const StopDataCollectionByAgentIdsResponseSchema = type({
  'agentsConfigurationStatus?': type(AgentConfigurationStatusListSchema).and(
    type('unknown').describe(
      'Information about the agents or connector that were instructed to stop collecting data. Information includes the agent/connector ID, a description of the operation performed, and whether the agent/connector configuration was updated.',
    ),
  ),
}).configure({ ref: 'StopDataCollectionByAgentIdsResponse' })

export type StopDataCollectionByAgentIdsResponse =
  typeof StopDataCollectionByAgentIdsResponseSchema.infer

export const StopDataCollectionByAgentIdsRequestSchema = type({
  agentIds: type(AgentIdsSchema).and(
    type('unknown').describe(
      'The IDs of the agents or connectors from which to stop collecting data.',
    ),
  ),
}).configure({ ref: 'StopDataCollectionByAgentIdsRequest' })

export type StopDataCollectionByAgentIdsRequest =
  typeof StopDataCollectionByAgentIdsRequestSchema.infer

export const UpdateApplicationResponseSchema = type({}).configure({
  ref: 'UpdateApplicationResponse',
})

export type UpdateApplicationResponse = typeof UpdateApplicationResponseSchema.infer

export const UpdateApplicationRequestSchema = type({
  configurationId: type(ApplicationIdSchema).and(
    type('unknown').describe('Configuration ID of the application to be updated.'),
  ),
  'name?': type(ApplicationNameSchema).and(
    type('unknown').describe('New name of the application to be updated.'),
  ),
  'description?': type(ApplicationDescriptionSchema).and(
    type('unknown').describe('New description of the application to be updated.'),
  ),
}).configure({ ref: 'UpdateApplicationRequest' })

export type UpdateApplicationRequest = typeof UpdateApplicationRequestSchema.infer

export const DatabaseNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 252 || ctx.mustBe('at most 252 characters'))
  .configure({ ref: 'DatabaseName' })

export type DatabaseName = typeof DatabaseNameSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
