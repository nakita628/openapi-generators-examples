import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociateConfigurationItemsToApplicationResponseSchema = v.partial(v.object({}))

export type AssociateConfigurationItemsToApplicationResponse = v.InferOutput<
  typeof AssociateConfigurationItemsToApplicationResponseSchema
>

export const ApplicationIdSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(200))

export type ApplicationId = v.InferOutput<typeof ApplicationIdSchema>

export const ConfigurationIdSchema = v.pipe(v.string(), v.regex(/\S*/), v.maxCodePoints(200))

export type ConfigurationId = v.InferOutput<typeof ConfigurationIdSchema>

export const ConfigurationIdListSchema = v.array(ConfigurationIdSchema)

export type ConfigurationIdList = v.InferOutput<typeof ConfigurationIdListSchema>

export const AssociateConfigurationItemsToApplicationRequestSchema = v.object({
  applicationConfigurationId: v.intersect([
    ApplicationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The configuration ID of an application with which items are to be associated.',
      ),
    ),
  ]),
  configurationIds: v.intersect([
    ConfigurationIdListSchema,
    v.pipe(
      v.any(),
      v.description('The ID of each configuration item to be associated with an application.'),
    ),
  ]),
})

export type AssociateConfigurationItemsToApplicationRequest = v.InferOutput<
  typeof AssociateConfigurationItemsToApplicationRequestSchema
>

export const AuthorizationErrorExceptionSchema = v.any()

export type AuthorizationErrorException = v.InferOutput<typeof AuthorizationErrorExceptionSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const InvalidParameterValueExceptionSchema = v.any()

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const ServerInternalErrorExceptionSchema = v.any()

export type ServerInternalErrorException = v.InferOutput<typeof ServerInternalErrorExceptionSchema>

export const HomeRegionNotSetExceptionSchema = v.any()

export type HomeRegionNotSetException = v.InferOutput<typeof HomeRegionNotSetExceptionSchema>

export const ImportTaskIdentifierSchema = v.pipe(v.string(), v.regex(/\S*/), v.maxCodePoints(200))

export type ImportTaskIdentifier = v.InferOutput<typeof ImportTaskIdentifierSchema>

export const BatchDeleteImportDataErrorCodeSchema = v.picklist([
  'NOT_FOUND',
  'INTERNAL_SERVER_ERROR',
  'OVER_LIMIT',
])

export type BatchDeleteImportDataErrorCode = v.InferOutput<
  typeof BatchDeleteImportDataErrorCodeSchema
>

export const BatchDeleteImportDataErrorDescriptionSchema = v.string()

export type BatchDeleteImportDataErrorDescription = v.InferOutput<
  typeof BatchDeleteImportDataErrorDescriptionSchema
>

export const BatchDeleteImportDataErrorSchema = v.pipe(
  v.partial(
    v.object({
      importTaskId: v.intersect([
        ImportTaskIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The unique import ID associated with the error that occurred.'),
        ),
      ]),
      errorCode: v.intersect([
        BatchDeleteImportDataErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description('The type of error that occurred for a specific import task.'),
        ),
      ]),
      errorDescription: v.intersect([
        BatchDeleteImportDataErrorDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the error that occurred for a specific import task.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Error messages returned for each import task that you deleted as a response for this command.',
  ),
)

export type BatchDeleteImportDataError = v.InferOutput<typeof BatchDeleteImportDataErrorSchema>

export const BatchDeleteImportDataErrorListSchema = v.array(BatchDeleteImportDataErrorSchema)

export type BatchDeleteImportDataErrorList = v.InferOutput<
  typeof BatchDeleteImportDataErrorListSchema
>

export const BatchDeleteImportDataResponseSchema = v.partial(
  v.object({
    errors: v.intersect([
      BatchDeleteImportDataErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Error messages returned for each import task that you deleted as a response for this command.',
        ),
      ),
    ]),
  }),
)

export type BatchDeleteImportDataResponse = v.InferOutput<
  typeof BatchDeleteImportDataResponseSchema
>

export const ToDeleteIdentifierListSchema = v.pipe(
  v.array(ImportTaskIdentifierSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type ToDeleteIdentifierList = v.InferOutput<typeof ToDeleteIdentifierListSchema>

export const BatchDeleteImportDataRequestSchema = v.object({
  importTaskIds: v.intersect([
    ToDeleteIdentifierListSchema,
    v.pipe(v.any(), v.description('The IDs for the import tasks that you want to delete.')),
  ]),
})

export type BatchDeleteImportDataRequest = v.InferOutput<typeof BatchDeleteImportDataRequestSchema>

export const StringSchema = v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(10000))

export type String = v.InferOutput<typeof StringSchema>

export const CreateApplicationResponseSchema = v.partial(
  v.object({
    configurationId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Configuration ID of an application to be created.')),
    ]),
  }),
)

export type CreateApplicationResponse = v.InferOutput<typeof CreateApplicationResponseSchema>

export const ApplicationNameSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*\S[\s\S]*/),
  v.maxCodePoints(127),
)

export type ApplicationName = v.InferOutput<typeof ApplicationNameSchema>

export const ApplicationDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/(^$|[\s\S]*\S[\s\S]*)/),
  v.maxCodePoints(1000),
)

export type ApplicationDescription = v.InferOutput<typeof ApplicationDescriptionSchema>

export const CreateApplicationRequestSchema = v.object({
  name: v.intersect([
    ApplicationNameSchema,
    v.pipe(v.any(), v.description('Name of the application to be created.')),
  ]),
  description: v.optional(
    v.intersect([
      ApplicationDescriptionSchema,
      v.pipe(v.any(), v.description('Description of the application to be created.')),
    ]),
  ),
})

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const CreateTagsResponseSchema = v.partial(v.object({}))

export type CreateTagsResponse = v.InferOutput<typeof CreateTagsResponseSchema>

export const TagKeySchema = v.string()

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.string()

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([
      TagKeySchema,
      v.pipe(v.any(), v.description('The type of tag on which to filter.')),
    ]),
    value: v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('A value for a tag key on which to filter.')),
    ]),
  }),
  v.description(
    '<p>Metadata that help you categorize IT assets.</p> <important> <p>Do not store sensitive information (like personal data) in tags.</p> </important>',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagSetSchema = v.array(TagSchema)

export type TagSet = v.InferOutput<typeof TagSetSchema>

export const CreateTagsRequestSchema = v.object({
  configurationIds: v.intersect([
    ConfigurationIdListSchema,
    v.pipe(v.any(), v.description('A list of configuration items that you want to tag.')),
  ]),
  tags: v.intersect([
    TagSetSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Tags that you want to associate with one or more configuration items. Specify the tags that you want to create in a <i>key</i>-<i>value</i> format. For example:</p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p>',
      ),
    ),
  ]),
})

export type CreateTagsRequest = v.InferOutput<typeof CreateTagsRequestSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DeleteApplicationsResponseSchema = v.partial(v.object({}))

export type DeleteApplicationsResponse = v.InferOutput<typeof DeleteApplicationsResponseSchema>

export const ApplicationIdsListSchema = v.array(ApplicationIdSchema)

export type ApplicationIdsList = v.InferOutput<typeof ApplicationIdsListSchema>

export const DeleteApplicationsRequestSchema = v.object({
  configurationIds: v.intersect([
    ApplicationIdsListSchema,
    v.pipe(v.any(), v.description('Configuration ID of an application to be deleted.')),
  ]),
})

export type DeleteApplicationsRequest = v.InferOutput<typeof DeleteApplicationsRequestSchema>

export const DeleteTagsResponseSchema = v.partial(v.object({}))

export type DeleteTagsResponse = v.InferOutput<typeof DeleteTagsResponseSchema>

export const DeleteTagsRequestSchema = v.object({
  configurationIds: v.intersect([
    ConfigurationIdListSchema,
    v.pipe(
      v.any(),
      v.description('A list of configuration items with tags that you want to delete.'),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagSetSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Tags that you want to delete from one or more configuration items. Specify the tags that you want to delete in a <i>key</i>-<i>value</i> format. For example:</p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p>',
        ),
      ),
    ]),
  ),
})

export type DeleteTagsRequest = v.InferOutput<typeof DeleteTagsRequestSchema>

export const AgentIdSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(10),
  v.maxCodePoints(20),
)

export type AgentId = v.InferOutput<typeof AgentIdSchema>

export const AgentNetworkInfoSchema = v.pipe(
  v.partial(
    v.object({
      ipAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The IP address for the host where the agent/connector resides.'),
        ),
      ]),
      macAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The MAC address for the host where the agent/connector resides.'),
        ),
      ]),
    }),
  ),
  v.description('Network details about the host where the agent/connector resides.'),
)

export type AgentNetworkInfo = v.InferOutput<typeof AgentNetworkInfoSchema>

export const AgentNetworkInfoListSchema = v.array(AgentNetworkInfoSchema)

export type AgentNetworkInfoList = v.InferOutput<typeof AgentNetworkInfoListSchema>

export const AgentStatusSchema = v.picklist([
  'HEALTHY',
  'UNHEALTHY',
  'RUNNING',
  'UNKNOWN',
  'BLACKLISTED',
  'SHUTDOWN',
])

export type AgentStatus = v.InferOutput<typeof AgentStatusSchema>

export const AgentInfoSchema = v.pipe(
  v.partial(
    v.object({
      agentId: v.intersect([
        AgentIdSchema,
        v.pipe(v.any(), v.description('The agent or connector ID.')),
      ]),
      hostName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the host where the agent or connector resides. The host can be a server or virtual machine.',
          ),
        ),
      ]),
      agentNetworkInfoList: v.intersect([
        AgentNetworkInfoListSchema,
        v.pipe(
          v.any(),
          v.description('Network details about the host where the agent or connector resides.'),
        ),
      ]),
      connectorId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the connector.')),
      ]),
      version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The agent or connector version.')),
      ]),
      health: v.intersect([
        AgentStatusSchema,
        v.pipe(v.any(), v.description('The health of the agent or connector.')),
      ]),
      lastHealthPingTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Time since agent or connector health was reported.')),
      ]),
      collectionStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Status of the collection process for an agent or connector.'),
        ),
      ]),
      agentType: v.intersect([StringSchema, v.pipe(v.any(), v.description('Type of agent.'))]),
      registeredTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Agent's first registration timestamp in UTC.")),
      ]),
    }),
  ),
  v.description(
    'Information about agents or connectors associated with the user’s Amazon Web Services account. Information includes agent or connector IDs, IP addresses, media access control (MAC) addresses, agent or connector health, hostname where the agent or connector resides, and agent version for each agent.',
  ),
)

export type AgentInfo = v.InferOutput<typeof AgentInfoSchema>

export const AgentsInfoSchema = v.array(AgentInfoSchema)

export type AgentsInfo = v.InferOutput<typeof AgentsInfoSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeAgentsResponseSchema = v.partial(
  v.object({
    agentsInfo: v.intersect([
      AgentsInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'Lists agents or the Connector by ID or lists all agents/Connectors associated with your user account if you did not specify an agent/Connector ID. The output includes agent/Connector IDs, IP addresses, media access control (MAC) addresses, agent/Connector health, host name where the agent/Connector resides, and the version number of each agent/Connector.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Token to retrieve the next set of results. For example, if you specified 100 IDs for <code>DescribeAgentsRequest$agentIds</code> but set <code>DescribeAgentsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
        ),
      ),
    ]),
  }),
)

export type DescribeAgentsResponse = v.InferOutput<typeof DescribeAgentsResponseSchema>

export const AgentIdsSchema = v.array(AgentIdSchema)

export type AgentIds = v.InferOutput<typeof AgentIdsSchema>

export const FilterValueSchema = v.pipe(
  v.string(),
  v.regex(/(^$|[\s\S]*\S[\s\S]*)/),
  v.maxCodePoints(1000),
)

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValuesSchema = v.array(FilterValueSchema)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const ConditionSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(200))

export type Condition = v.InferOutput<typeof ConditionSchema>

export const FilterSchema = v.pipe(
  v.object({
    name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the filter.'))]),
    values: v.intersect([
      FilterValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string value on which to filter. For example, if you choose the <code>destinationServer.osVersion</code> filter name, you could specify <code>Ubuntu</code> for the value.',
        ),
      ),
    ]),
    condition: v.intersect([
      ConditionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A conditional operator. The following operators are valid: EQUALS, NOT_EQUALS, CONTAINS, NOT_CONTAINS. If you specify multiple filters, the system utilizes all filters as though concatenated by <i>AND</i>. If you specify multiple values for a particular filter, the system differentiates the values using <i>OR</i>. Calling either <i>DescribeConfigurations</i> or <i>ListConfigurations</i> returns attributes of matching configuration items.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A filter that can use conditional operators.</p> <p>For more information about filters, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html">Querying Discovered Configuration Items</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>. </p>',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FiltersSchema = v.array(FilterSchema)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DescribeAgentsRequestSchema = v.partial(
  v.object({
    agentIds: v.intersect([
      AgentIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The agent or the Connector IDs for which you want information. If you specify no IDs, the system returns information about all agents/Connectors associated with your Amazon Web Services user account.',
        ),
      ),
    ]),
    filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>You can filter the request using various logical operators and a <i>key</i>-<i>value</i> format. For example: </p> <p> <code>{"key": "collectionStatus", "value": "STARTED"}</code> </p>',
        ),
      ),
    ]),
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of agents/Connectors to return in a single page of output. The maximum value is 100.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Token to retrieve the next set of results. For example, if you previously specified 100 IDs for <code>DescribeAgentsRequest$agentIds</code> but set <code>DescribeAgentsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
        ),
      ),
    ]),
  }),
)

export type DescribeAgentsRequest = v.InferOutput<typeof DescribeAgentsRequestSchema>

export const DescribeConfigurationsAttributeSchema = v.record(v.string(), StringSchema)

export type DescribeConfigurationsAttribute = v.InferOutput<
  typeof DescribeConfigurationsAttributeSchema
>

export const DescribeConfigurationsAttributesSchema = v.array(DescribeConfigurationsAttributeSchema)

export type DescribeConfigurationsAttributes = v.InferOutput<
  typeof DescribeConfigurationsAttributesSchema
>

export const DescribeConfigurationsResponseSchema = v.partial(
  v.object({
    configurations: v.intersect([
      DescribeConfigurationsAttributesSchema,
      v.pipe(v.any(), v.description('A key in the response map. The value is an array of data.')),
    ]),
  }),
)

export type DescribeConfigurationsResponse = v.InferOutput<
  typeof DescribeConfigurationsResponseSchema
>

export const DescribeConfigurationsRequestSchema = v.object({
  configurationIds: v.intersect([
    ConfigurationIdListSchema,
    v.pipe(v.any(), v.description('One or more configuration IDs.')),
  ]),
})

export type DescribeConfigurationsRequest = v.InferOutput<
  typeof DescribeConfigurationsRequestSchema
>

export const ConfigurationsExportIdSchema = v.pipe(v.string(), v.regex(/\S*/), v.maxCodePoints(200))

export type ConfigurationsExportId = v.InferOutput<typeof ConfigurationsExportIdSchema>

export const ContinuousExportStatusSchema = v.picklist([
  'START_IN_PROGRESS',
  'START_FAILED',
  'ACTIVE',
  'ERROR',
  'STOP_IN_PROGRESS',
  'STOP_FAILED',
  'INACTIVE',
])

export type ContinuousExportStatus = v.InferOutput<typeof ContinuousExportStatusSchema>

export const StringMax255Schema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*\S[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type StringMax255 = v.InferOutput<typeof StringMax255Schema>

export const S3BucketSchema = v.string()

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const TimeStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeStamp = v.InferOutput<typeof TimeStampSchema>

export const DataSourceSchema = v.literal('AGENT')

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const SchemaStorageConfigSchema = v.record(v.string(), StringSchema)

export type SchemaStorageConfig = v.InferOutput<typeof SchemaStorageConfigSchema>

export const ContinuousExportDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      exportId: v.intersect([
        ConfigurationsExportIdSchema,
        v.pipe(v.any(), v.description('The unique ID assigned to this export.')),
      ]),
      status: v.intersect([
        ContinuousExportStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the status of the export. Can be one of the following values:</p> <ul> <li> <p>START_IN_PROGRESS - setting up resources to start continuous export.</p> </li> <li> <p>START_FAILED - an error occurred setting up continuous export. To recover, call start-continuous-export again.</p> </li> <li> <p>ACTIVE - data is being exported to the customer bucket.</p> </li> <li> <p>ERROR - an error occurred during export. To fix the issue, call stop-continuous-export and start-continuous-export.</p> </li> <li> <p>STOP_IN_PROGRESS - stopping the export.</p> </li> <li> <p>STOP_FAILED - an error occurred stopping the export. To recover, call stop-continuous-export again.</p> </li> <li> <p>INACTIVE - the continuous export has been stopped. Data is no longer being exported to the customer bucket.</p> </li> </ul>',
          ),
        ),
      ]),
      statusDetail: v.intersect([
        StringMax255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains information about any errors that have occurred. This data type can have the following values:</p> <ul> <li> <p>ACCESS_DENIED - You don’t have permission to start Data Exploration in Amazon Athena. Contact your Amazon Web Services administrator for help. For more information, see <a href="http://docs.aws.amazon.com/application-discovery/latest/userguide/setting-up.html">Setting Up Amazon Web Services Application Discovery Service</a> in the Application Discovery Service User Guide.</p> </li> <li> <p>DELIVERY_STREAM_LIMIT_FAILURE - You reached the limit for Amazon Kinesis Data Firehose delivery streams. Reduce the number of streams or request a limit increase and try again. For more information, see <a href="http://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html">Kinesis Data Streams Limits</a> in the Amazon Kinesis Data Streams Developer Guide.</p> </li> <li> <p>FIREHOSE_ROLE_MISSING - The Data Exploration feature is in an error state because your IAM User is missing the AWSApplicationDiscoveryServiceFirehose role. Turn on Data Exploration in Amazon Athena and try again. For more information, see <a href="http://docs.aws.amazon.com/application-discovery/latest/userguide/setting-up.html#setting-up-user-policy">Step 3: Provide Application Discovery Service Access to Non-Administrator Users by Attaching Policies</a> in the Application Discovery Service User Guide.</p> </li> <li> <p>FIREHOSE_STREAM_DOES_NOT_EXIST - The Data Exploration feature is in an error state because your IAM User is missing one or more of the Kinesis data delivery streams.</p> </li> <li> <p>INTERNAL_FAILURE - The Data Exploration feature is in an error state because of an internal failure. Try again later. If this problem persists, contact Amazon Web Services Support.</p> </li> <li> <p>LAKE_FORMATION_ACCESS_DENIED - You don\'t have sufficient lake formation permissions to start continuous export. For more information, see <a href="http://docs.aws.amazon.com/lake-formation/latest/dg/upgrade-glue-lake-formation.html"> Upgrading Amazon Web Services Glue Data Permissions to the Amazon Web Services Lake Formation Model </a> in the Amazon Web Services <i>Lake Formation Developer Guide</i>. </p> <p>You can use one of the following two ways to resolve this issue.</p> <ol> <li> <p>If you don’t want to use the Lake Formation permission model, you can change the default Data Catalog settings to use only Amazon Web Services Identity and Access Management (IAM) access control for new databases. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#setup-change-cat-settings">Change Data Catalog Settings</a> in the <i>Lake Formation Developer Guide</i>.</p> </li> <li> <p>You can give the service-linked IAM roles AWSServiceRoleForApplicationDiscoveryServiceContinuousExport and AWSApplicationDiscoveryServiceFirehose the required Lake Formation permissions. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/granting-database-permissions.html"> Granting Database Permissions</a> in the <i>Lake Formation Developer Guide</i>. </p> <ol> <li> <p>AWSServiceRoleForApplicationDiscoveryServiceContinuousExport - Grant database creator permissions, which gives the role database creation ability and implicit permissions for any created tables. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/implicit-permissions.html"> Implicit Lake Formation Permissions </a> in the <i>Lake Formation Developer Guide</i>.</p> </li> <li> <p>AWSApplicationDiscoveryServiceFirehose - Grant describe permissions for all tables in the database.</p> </li> </ol> </li> </ol> </li> <li> <p>S3_BUCKET_LIMIT_FAILURE - You reached the limit for Amazon S3 buckets. Reduce the number of S3 buckets or request a limit increase and try again. For more information, see <a href="http://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html">Bucket Restrictions and Limitations</a> in the Amazon Simple Storage Service Developer Guide.</p> </li> <li> <p>S3_NOT_SIGNED_UP - Your account is not signed up for the Amazon S3 service. You must sign up before you can use Amazon S3. You can sign up at the following URL: <a href="https://aws.amazon.com/s3">https://aws.amazon.com/s3</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      s3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the s3 bucket where the export data parquet files are stored.',
          ),
        ),
      ]),
      startTime: v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp representing when the continuous export was started.'),
        ),
      ]),
      stopTime: v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp that represents when this continuous export was stopped.'),
        ),
      ]),
      dataSource: v.intersect([
        DataSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of data collector used to gather this data (currently only offered for AGENT).',
          ),
        ),
      ]),
      schemaStorageConfig: v.intersect([
        SchemaStorageConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object which describes how the data is stored.</p> <ul> <li> <p> <code>databaseName</code> - the name of the Glue database used to store the schema.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A list of continuous export descriptions.'),
)

export type ContinuousExportDescription = v.InferOutput<typeof ContinuousExportDescriptionSchema>

export const ContinuousExportDescriptionsSchema = v.array(ContinuousExportDescriptionSchema)

export type ContinuousExportDescriptions = v.InferOutput<typeof ContinuousExportDescriptionsSchema>

export const DescribeContinuousExportsResponseSchema = v.partial(
  v.object({
    descriptions: v.intersect([
      ContinuousExportDescriptionsSchema,
      v.pipe(v.any(), v.description('A list of continuous export descriptions.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token from the previous call to <code>DescribeExportTasks</code>.'),
      ),
    ]),
  }),
)

export type DescribeContinuousExportsResponse = v.InferOutput<
  typeof DescribeContinuousExportsResponseSchema
>

export const ContinuousExportIdsSchema = v.array(ConfigurationsExportIdSchema)

export type ContinuousExportIds = v.InferOutput<typeof ContinuousExportIdsSchema>

export const DescribeContinuousExportsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type DescribeContinuousExportsMaxResults = v.InferOutput<
  typeof DescribeContinuousExportsMaxResultsSchema
>

export const DescribeContinuousExportsRequestSchema = v.partial(
  v.object({
    exportIds: v.intersect([
      ContinuousExportIdsSchema,
      v.pipe(v.any(), v.description('The unique IDs assigned to the exports.')),
    ]),
    maxResults: v.intersect([
      DescribeContinuousExportsMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A number between 1 and 100 specifying the maximum number of continuous export descriptions returned.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token from the previous call to <code>DescribeExportTasks</code>.'),
      ),
    ]),
  }),
)

export type DescribeContinuousExportsRequest = v.InferOutput<
  typeof DescribeContinuousExportsRequestSchema
>

export const OperationNotPermittedExceptionSchema = v.any()

export type OperationNotPermittedException = v.InferOutput<
  typeof OperationNotPermittedExceptionSchema
>

export const ExportStatusSchema = v.picklist(['FAILED', 'SUCCEEDED', 'IN_PROGRESS'])

export type ExportStatus = v.InferOutput<typeof ExportStatusSchema>

export const ExportStatusMessageSchema = v.string()

export type ExportStatusMessage = v.InferOutput<typeof ExportStatusMessageSchema>

export const ConfigurationsDownloadUrlSchema = v.string()

export type ConfigurationsDownloadUrl = v.InferOutput<typeof ConfigurationsDownloadUrlSchema>

export const ExportRequestTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ExportRequestTime = v.InferOutput<typeof ExportRequestTimeSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ExportInfoSchema = v.pipe(
  v.object({
    exportId: v.intersect([
      ConfigurationsExportIdSchema,
      v.pipe(v.any(), v.description('A unique identifier used to query an export.')),
    ]),
    exportStatus: v.intersect([
      ExportStatusSchema,
      v.pipe(v.any(), v.description('The status of the data export job.')),
    ]),
    statusMessage: v.intersect([
      ExportStatusMessageSchema,
      v.pipe(v.any(), v.description('A status message provided for API callers.')),
    ]),
    configurationsDownloadUrl: v.optional(
      v.intersect([
        ConfigurationsDownloadUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A URL for an Amazon S3 bucket where you can review the exported data. The URL is displayed only if the export succeeded.',
          ),
        ),
      ]),
    ),
    exportRequestTime: v.intersect([
      ExportRequestTimeSchema,
      v.pipe(v.any(), v.description('The time that the data export was initiated.')),
    ]),
    isTruncated: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If true, the export of agent information exceeded the size limit for a single export and the exported data is incomplete for the requested time range. To address this, select a smaller time range for the export by using <code>startDate</code> and <code>endDate</code>.',
          ),
        ),
      ]),
    ),
    requestedStartTime: v.optional(
      v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of <code>startTime</code> parameter in the <code>StartExportTask</code> request. If no <code>startTime</code> was requested, this result does not appear in <code>ExportInfo</code>.',
          ),
        ),
      ]),
    ),
    requestedEndTime: v.optional(
      v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>endTime</code> used in the <code>StartExportTask</code> request. If no <code>endTime</code> was requested, this result does not appear in <code>ExportInfo</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Information regarding the export status of discovered data. The value is an array of objects.',
  ),
)

export type ExportInfo = v.InferOutput<typeof ExportInfoSchema>

export const ExportsInfoSchema = v.array(ExportInfoSchema)

export type ExportsInfo = v.InferOutput<typeof ExportsInfoSchema>

export const DescribeExportConfigurationsResponseSchema = v.partial(
  v.object({
    exportsInfo: v.intersect([ExportsInfoSchema, v.pipe(v.any(), v.description('<p/>'))]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token from the previous call to describe-export-tasks.')),
    ]),
  }),
)

export type DescribeExportConfigurationsResponse = v.InferOutput<
  typeof DescribeExportConfigurationsResponseSchema
>

export const ExportIdsSchema = v.array(ConfigurationsExportIdSchema)

export type ExportIds = v.InferOutput<typeof ExportIdsSchema>

export const DescribeExportConfigurationsRequestSchema = v.partial(
  v.object({
    exportIds: v.intersect([
      ExportIdsSchema,
      v.pipe(v.any(), v.description('A list of continuous export IDs to search for.')),
    ]),
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'A number between 1 and 100 specifying the maximum number of continuous export descriptions returned.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token from the previous call to describe-export-tasks.')),
    ]),
  }),
)

export type DescribeExportConfigurationsRequest = v.InferOutput<
  typeof DescribeExportConfigurationsRequestSchema
>

export const DescribeExportTasksResponseSchema = v.partial(
  v.object({
    exportsInfo: v.intersect([
      ExportsInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains one or more sets of export request details. When the status of a request is <code>SUCCEEDED</code>, the response includes a URL for an Amazon S3 bucket where you can view the data in a CSV file.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value to include in a future <code>DescribeExportTasks</code> request. When the results of a <code>DescribeExportTasks</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeExportTasksResponse = v.InferOutput<typeof DescribeExportTasksResponseSchema>

export const FilterNameSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*\S[\s\S]*/),
  v.maxCodePoints(1000),
)

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const ExportFilterSchema = v.pipe(
  v.object({
    name: v.intersect([
      FilterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A single <code>ExportFilter</code> name. Supported filters: <code>agentIds</code>.',
        ),
      ),
    ]),
    values: v.intersect([
      FilterValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A single agent ID for a Discovery Agent. An agent ID can be found using the <a href="http://docs.aws.amazon.com/application-discovery/latest/APIReference/API_DescribeAgents.html">DescribeAgents</a> action. Typically an ADS agent ID is in the form <code>o-0123456789abcdef0</code>.',
        ),
      ),
    ]),
    condition: v.intersect([
      ConditionSchema,
      v.pipe(v.any(), v.description('Supported condition: <code>EQUALS</code> ')),
    ]),
  }),
  v.description(
    'Used to select which agent\'s data is to be exported. A single agent ID may be selected for export using the <a href="http://docs.aws.amazon.com/application-discovery/latest/APIReference/API_StartExportTask.html">StartExportTask</a> action.',
  ),
)

export type ExportFilter = v.InferOutput<typeof ExportFilterSchema>

export const ExportFiltersSchema = v.array(ExportFilterSchema)

export type ExportFilters = v.InferOutput<typeof ExportFiltersSchema>

export const DescribeExportTasksRequestSchema = v.partial(
  v.object({
    exportIds: v.intersect([
      ExportIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more unique identifiers used to query the status of an export request.',
        ),
      ),
    ]),
    filters: v.intersect([
      ExportFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One or more filters.</p> <ul> <li> <p> <code>AgentId</code> - ID of the agent whose collected data will be exported</p> </li> </ul>',
        ),
      ),
    ]),
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of volume results returned by <code>DescribeExportTasks</code> in paginated output. When this parameter is used, <code>DescribeExportTasks</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value returned from a previous paginated <code>DescribeExportTasks</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeExportTasksRequest = v.InferOutput<typeof DescribeExportTasksRequestSchema>

export const ClientRequestTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const ImportTaskNameSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*\S[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ImportTaskName = v.InferOutput<typeof ImportTaskNameSchema>

export const ImportURLSchema = v.pipe(
  v.string(),
  v.regex(/\S+:\/\/\S+\/[\s\S]*\S[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(4000),
)

export type ImportURL = v.InferOutput<typeof ImportURLSchema>

export const ImportStatusSchema = v.picklist([
  'IMPORT_IN_PROGRESS',
  'IMPORT_COMPLETE',
  'IMPORT_COMPLETE_WITH_ERRORS',
  'IMPORT_FAILED',
  'IMPORT_FAILED_SERVER_LIMIT_EXCEEDED',
  'IMPORT_FAILED_RECORD_LIMIT_EXCEEDED',
  'DELETE_IN_PROGRESS',
  'DELETE_COMPLETE',
  'DELETE_FAILED',
  'DELETE_FAILED_LIMIT_EXCEEDED',
  'INTERNAL_ERROR',
])

export type ImportStatus = v.InferOutput<typeof ImportStatusSchema>

export const S3PresignedUrlSchema = v.string()

export type S3PresignedUrl = v.InferOutput<typeof S3PresignedUrlSchema>

export const ImportTaskSchema = v.pipe(
  v.partial(
    v.object({
      importTaskId: v.intersect([
        ImportTaskIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique ID for a specific import task. These IDs aren't globally unique, but they are unique within an Amazon Web Services account.",
          ),
        ),
      ]),
      clientRequestToken: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique token used to prevent the same import request from occurring more than once. If you didn't provide a token, a token was automatically generated when the import task request was sent.",
          ),
        ),
      ]),
      name: v.intersect([
        ImportTaskNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A descriptive name for an import task. You can use this name to filter future requests related to this import task, such as identifying applications and servers that were included in this import task. We recommend that you use a meaningful name for each import task.',
          ),
        ),
      ]),
      importUrl: v.intersect([
        ImportURLSchema,
        v.pipe(
          v.any(),
          v.description("The URL for your import file that you've uploaded to Amazon S3."),
        ),
      ]),
      status: v.intersect([
        ImportStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the import task. An import can have the status of <code>IMPORT_COMPLETE</code> and still have some records fail to import from the overall request. More information can be found in the downloadable archive defined in the <code>errorsAndFailedEntriesZip</code> field, or in the Migration Hub management console.',
          ),
        ),
      ]),
      importRequestTime: v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the import task request was made, presented in the Unix time stamp format.',
          ),
        ),
      ]),
      importCompletionTime: v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the import task request finished, presented in the Unix time stamp format.',
          ),
        ),
      ]),
      importDeletedTime: v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the import task request was deleted, presented in the Unix time stamp format.',
          ),
        ),
      ]),
      serverImportSuccess: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of server records in the import file that were successfully imported.',
          ),
        ),
      ]),
      serverImportFailure: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of server records in the import file that failed to be imported.',
          ),
        ),
      ]),
      applicationImportSuccess: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of application records in the import file that were successfully imported.',
          ),
        ),
      ]),
      applicationImportFailure: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of application records in the import file that failed to be imported.',
          ),
        ),
      ]),
      errorsAndFailedEntriesZip: v.intersect([
        S3PresignedUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to a compressed archive folder (in the ZIP format) that contains an error log and a file of failed records. You can use these two files to quickly identify records that failed, why they failed, and correct those records. Afterward, you can upload the corrected file to your Amazon S3 bucket and create another import task request.</p> <p>This field also includes authorization information so you can confirm the authenticity of the compressed archive before you download it.</p> <p>If some records failed to be imported we recommend that you correct the records in the failed entries file and then imports that failed entries file. This prevents you from having to correct and update the larger original file and attempt importing it again.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An array of information related to the import task request that includes status information, times, IDs, the Amazon S3 Object URL for the import file, and more.',
  ),
)

export type ImportTask = v.InferOutput<typeof ImportTaskSchema>

export const ImportTaskListSchema = v.array(ImportTaskSchema)

export type ImportTaskList = v.InferOutput<typeof ImportTaskListSchema>

export const DescribeImportTasksResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to request the next page of results.')),
    ]),
    tasks: v.intersect([
      ImportTaskListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A returned array of import tasks that match any applied filters, up to the specified number of maximum results.',
        ),
      ),
    ]),
  }),
)

export type DescribeImportTasksResponse = v.InferOutput<typeof DescribeImportTasksResponseSchema>

export const ImportTaskFilterNameSchema = v.picklist(['IMPORT_TASK_ID', 'STATUS', 'NAME'])

export type ImportTaskFilterName = v.InferOutput<typeof ImportTaskFilterNameSchema>

export const ImportTaskFilterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ImportTaskFilterValue = v.InferOutput<typeof ImportTaskFilterValueSchema>

export const ImportTaskFilterValueListSchema = v.pipe(
  v.array(ImportTaskFilterValueSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ImportTaskFilterValueList = v.InferOutput<typeof ImportTaskFilterValueListSchema>

export const ImportTaskFilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ImportTaskFilterNameSchema,
        v.pipe(
          v.any(),
          v.description('The name, status, or import task ID for a specific import task.'),
        ),
      ]),
      values: v.intersect([
        ImportTaskFilterValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of strings that you can provide to match against a specific name, status, or import task ID to filter the results for your import task queries.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A name-values pair of elements you can use to filter the results when querying your import tasks. Currently, wildcards are not supported for filters.</p> <note> <p>When filtering by import status, all other filter values are ignored.</p> </note>',
  ),
)

export type ImportTaskFilter = v.InferOutput<typeof ImportTaskFilterSchema>

export const DescribeImportTasksFilterListSchema = v.array(ImportTaskFilterSchema)

export type DescribeImportTasksFilterList = v.InferOutput<
  typeof DescribeImportTasksFilterListSchema
>

export const DescribeImportTasksMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type DescribeImportTasksMaxResults = v.InferOutput<
  typeof DescribeImportTasksMaxResultsSchema
>

export const DescribeImportTasksRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      DescribeImportTasksFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of name-value pairs that you provide to filter the results for the <code>DescribeImportTask</code> request to a specific subset of results. Currently, wildcard values aren't supported for filters.",
        ),
      ),
    ]),
    maxResults: v.intersect([
      DescribeImportTasksMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results that you want this request to return, up to 100.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to request a specific page of results.')),
    ]),
  }),
)

export type DescribeImportTasksRequest = v.InferOutput<typeof DescribeImportTasksRequestSchema>

export const ConfigurationItemTypeSchema = v.picklist([
  'SERVER',
  'PROCESS',
  'CONNECTION',
  'APPLICATION',
])

export type ConfigurationItemType = v.InferOutput<typeof ConfigurationItemTypeSchema>

export const ConfigurationTagSchema = v.pipe(
  v.partial(
    v.object({
      configurationType: v.intersect([
        ConfigurationItemTypeSchema,
        v.pipe(v.any(), v.description('A type of IT asset to tag.')),
      ]),
      configurationId: v.intersect([
        ConfigurationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration ID for the item to tag. You can specify a list of keys and values.',
          ),
        ),
      ]),
      key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description('A type of tag on which to filter. For example, <i>serverType</i>.'),
        ),
      ]),
      value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value on which to filter. For example <i>key = serverType</i> and <i>value = web server</i>.',
          ),
        ),
      ]),
      timeOfCreation: v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the configuration tag was created in Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Tags for a configuration item. Tags are metadata that help you categorize IT assets.',
  ),
)

export type ConfigurationTag = v.InferOutput<typeof ConfigurationTagSchema>

export const ConfigurationTagSetSchema = v.array(ConfigurationTagSchema)

export type ConfigurationTagSet = v.InferOutput<typeof ConfigurationTagSetSchema>

export const DescribeTagsResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      ConfigurationTagSetSchema,
      v.pipe(
        v.any(),
        v.description(
          'Depending on the input, this is a list of configuration items tagged with a specific tag, or a list of tags for a specific configuration item.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The call returns a token. Use this token to get the next set of results.'),
      ),
    ]),
  }),
)

export type DescribeTagsResponse = v.InferOutput<typeof DescribeTagsResponseSchema>

export const TagFilterSchema = v.pipe(
  v.object({
    name: v.intersect([
      FilterNameSchema,
      v.pipe(v.any(), v.description('A name of the tag filter.')),
    ]),
    values: v.intersect([
      FilterValuesSchema,
      v.pipe(v.any(), v.description('Values for the tag filter.')),
    ]),
  }),
  v.description(
    'The tag filter. Valid names are: <code>tagKey</code>, <code>tagValue</code>, <code>configurationId</code>.',
  ),
)

export type TagFilter = v.InferOutput<typeof TagFilterSchema>

export const TagFiltersSchema = v.array(TagFilterSchema)

export type TagFilters = v.InferOutput<typeof TagFiltersSchema>

export const DescribeTagsRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      TagFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can filter the list using a <i>key</i>-<i>value</i> format. You can separate these items by using logical operators. Allowed filters include <code>tagKey</code>, <code>tagValue</code>, and <code>configurationId</code>. ',
        ),
      ),
    ]),
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of items to return in a single page of output. The maximum value is 100.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to start the list. Use this token to get the next set of results.'),
      ),
    ]),
  }),
)

export type DescribeTagsRequest = v.InferOutput<typeof DescribeTagsRequestSchema>

export const DisassociateConfigurationItemsFromApplicationResponseSchema = v.partial(v.object({}))

export type DisassociateConfigurationItemsFromApplicationResponse = v.InferOutput<
  typeof DisassociateConfigurationItemsFromApplicationResponseSchema
>

export const DisassociateConfigurationItemsFromApplicationRequestSchema = v.object({
  applicationConfigurationId: v.intersect([
    ApplicationIdSchema,
    v.pipe(
      v.any(),
      v.description('Configuration ID of an application from which each item is disassociated.'),
    ),
  ]),
  configurationIds: v.intersect([
    ConfigurationIdListSchema,
    v.pipe(
      v.any(),
      v.description('Configuration ID of each item to be disassociated from an application.'),
    ),
  ]),
})

export type DisassociateConfigurationItemsFromApplicationRequest = v.InferOutput<
  typeof DisassociateConfigurationItemsFromApplicationRequestSchema
>

export const ExportConfigurationsResponseSchema = v.partial(
  v.object({
    exportId: v.intersect([
      ConfigurationsExportIdSchema,
      v.pipe(
        v.any(),
        v.description('A unique identifier that you can use to query the export status.'),
      ),
    ]),
  }),
)

export type ExportConfigurationsResponse = v.InferOutput<typeof ExportConfigurationsResponseSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const CustomerAgentInfoSchema = v.pipe(
  v.object({
    activeAgents: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of active discovery agents.')),
    ]),
    healthyAgents: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of healthy discovery agents')),
    ]),
    blackListedAgents: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of blacklisted discovery agents.')),
    ]),
    shutdownAgents: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of discovery agents with status SHUTDOWN.')),
    ]),
    unhealthyAgents: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of unhealthy discovery agents.')),
    ]),
    totalAgents: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Total number of discovery agents.')),
    ]),
    unknownAgents: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of unknown discovery agents.')),
    ]),
  }),
  v.description('Inventory data for installed discovery agents.'),
)

export type CustomerAgentInfo = v.InferOutput<typeof CustomerAgentInfoSchema>

export const CustomerConnectorInfoSchema = v.pipe(
  v.object({
    activeConnectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of active discovery connectors.')),
    ]),
    healthyConnectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of healthy discovery connectors.')),
    ]),
    blackListedConnectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of blacklisted discovery connectors.')),
    ]),
    shutdownConnectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of discovery connectors with status SHUTDOWN,')),
    ]),
    unhealthyConnectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of unhealthy discovery connectors.')),
    ]),
    totalConnectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Total number of discovery connectors.')),
    ]),
    unknownConnectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Number of unknown discovery connectors.')),
    ]),
  }),
  v.description('Inventory data for installed discovery connectors.'),
)

export type CustomerConnectorInfo = v.InferOutput<typeof CustomerConnectorInfoSchema>

export const CustomerMeCollectorInfoSchema = v.pipe(
  v.object({
    activeMeCollectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description(' The number of active Migration Evaluator collectors. ')),
    ]),
    healthyMeCollectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description(' The number of healthy Migration Evaluator collectors. ')),
    ]),
    denyListedMeCollectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description(' The number of deny-listed Migration Evaluator collectors. ')),
    ]),
    shutdownMeCollectors: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of Migration Evaluator collectors with <code>SHUTDOWN</code> status. ',
        ),
      ),
    ]),
    unhealthyMeCollectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description(' The number of unhealthy Migration Evaluator collectors. ')),
    ]),
    totalMeCollectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description(' The total number of Migration Evaluator collectors. ')),
    ]),
    unknownMeCollectors: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description(' The number of unknown Migration Evaluator collectors. ')),
    ]),
  }),
  v.description(' The inventory data for installed Migration Evaluator collectors. '),
)

export type CustomerMeCollectorInfo = v.InferOutput<typeof CustomerMeCollectorInfoSchema>

export const CustomerAgentlessCollectorInfoSchema = v.object({
  activeAgentlessCollectors: IntegerSchema,
  healthyAgentlessCollectors: IntegerSchema,
  denyListedAgentlessCollectors: IntegerSchema,
  shutdownAgentlessCollectors: IntegerSchema,
  unhealthyAgentlessCollectors: IntegerSchema,
  totalAgentlessCollectors: IntegerSchema,
  unknownAgentlessCollectors: IntegerSchema,
})

export type CustomerAgentlessCollectorInfo = v.InferOutput<
  typeof CustomerAgentlessCollectorInfoSchema
>

export const GetDiscoverySummaryResponseSchema = v.partial(
  v.object({
    servers: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The number of servers discovered.')),
    ]),
    applications: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The number of applications discovered.')),
    ]),
    serversMappedToApplications: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The number of servers mapped to applications.')),
    ]),
    serversMappedtoTags: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The number of servers mapped to tags.')),
    ]),
    agentSummary: v.intersect([
      CustomerAgentInfoSchema,
      v.pipe(
        v.any(),
        v.description('Details about discovered agents, including agent status and health.'),
      ),
    ]),
    connectorSummary: v.intersect([
      CustomerConnectorInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'Details about discovered connectors, including connector status and health.',
        ),
      ),
    ]),
    meCollectorSummary: v.intersect([
      CustomerMeCollectorInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Details about Migration Evaluator collectors, including collector status and health. ',
        ),
      ),
    ]),
    agentlessCollectorSummary: CustomerAgentlessCollectorInfoSchema,
  }),
)

export type GetDiscoverySummaryResponse = v.InferOutput<typeof GetDiscoverySummaryResponseSchema>

export const GetDiscoverySummaryRequestSchema = v.partial(v.object({}))

export type GetDiscoverySummaryRequest = v.InferOutput<typeof GetDiscoverySummaryRequestSchema>

export const ConfigurationSchema = v.record(v.string(), StringSchema)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const ConfigurationsSchema = v.array(ConfigurationSchema)

export type Configurations = v.InferOutput<typeof ConfigurationsSchema>

export const ListConfigurationsResponseSchema = v.partial(
  v.object({
    configurations: v.intersect([
      ConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns configuration details, including the configuration ID, attribute names, and attribute values.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Token to retrieve the next set of results. For example, if your call to ListConfigurations returned 100 items, but you set <code>ListConfigurationsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
        ),
      ),
    ]),
  }),
)

export type ListConfigurationsResponse = v.InferOutput<typeof ListConfigurationsResponseSchema>

export const OrderByElementFieldNameSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*\S[\s\S]*/),
  v.maxCodePoints(1000),
)

export type OrderByElementFieldName = v.InferOutput<typeof OrderByElementFieldNameSchema>

export const OrderStringSchema = v.picklist(['ASC', 'DESC'])

export type OrderString = v.InferOutput<typeof OrderStringSchema>

export const OrderByElementSchema = v.pipe(
  v.object({
    fieldName: v.intersect([
      OrderByElementFieldNameSchema,
      v.pipe(v.any(), v.description('The field on which to order.')),
    ]),
    sortOrder: v.optional(
      v.intersect([OrderStringSchema, v.pipe(v.any(), v.description('Ordering direction.'))]),
    ),
  }),
  v.description('A field and direction for ordered output.'),
)

export type OrderByElement = v.InferOutput<typeof OrderByElementSchema>

export const OrderByListSchema = v.array(OrderByElementSchema)

export type OrderByList = v.InferOutput<typeof OrderByListSchema>

export const ListConfigurationsRequestSchema = v.object({
  configurationType: v.intersect([
    ConfigurationItemTypeSchema,
    v.pipe(
      v.any(),
      v.description('A valid configuration identified by Application Discovery Service. '),
    ),
  ]),
  filters: v.optional(
    v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>You can filter the request using various logical operators and a <i>key</i>-<i>value</i> format. For example: </p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p> <p>For a complete list of filter options and guidance about using them with this action, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html#ListConfigurations">Using the ListConfigurations Action</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The total number of items to return. The maximum value is 100.'),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Token to retrieve the next set of results. For example, if a previous call to ListConfigurations returned 100 items, but you set <code>ListConfigurationsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
        ),
      ),
    ]),
  ),
  orderBy: v.optional(
    v.intersect([
      OrderByListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Certain filter criteria return output that can be sorted in ascending or descending order. For a list of output characteristics for each filter, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html#ListConfigurations">Using the ListConfigurations Action</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type ListConfigurationsRequest = v.InferOutput<typeof ListConfigurationsRequestSchema>

export const BoxedIntegerSchema = v.pipe(v.number(), v.integer())

export type BoxedInteger = v.InferOutput<typeof BoxedIntegerSchema>

export const NeighborConnectionDetailSchema = v.pipe(
  v.object({
    sourceServerId: v.intersect([
      ConfigurationIdSchema,
      v.pipe(v.any(), v.description('The ID of the server that opened the network connection.')),
    ]),
    destinationServerId: v.intersect([
      ConfigurationIdSchema,
      v.pipe(v.any(), v.description('The ID of the server that accepted the network connection.')),
    ]),
    destinationPort: v.optional(
      v.intersect([
        BoxedIntegerSchema,
        v.pipe(v.any(), v.description('The destination network port for the connection.')),
      ]),
    ),
    transportProtocol: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network protocol used for the connection.')),
      ]),
    ),
    connectionsCount: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description('The number of open network connections with the neighboring server.'),
      ),
    ]),
  }),
  v.description('Details about neighboring servers.'),
)

export type NeighborConnectionDetail = v.InferOutput<typeof NeighborConnectionDetailSchema>

export const NeighborDetailsListSchema = v.array(NeighborConnectionDetailSchema)

export type NeighborDetailsList = v.InferOutput<typeof NeighborDetailsListSchema>

export const ListServerNeighborsResponseSchema = v.object({
  neighbors: v.intersect([
    NeighborDetailsListSchema,
    v.pipe(
      v.any(),
      v.description('List of distinct servers that are one hop away from the given server.'),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Token to retrieve the next set of results. For example, if you specified 100 IDs for <code>ListServerNeighborsRequest$neighborConfigurationIds</code> but set <code>ListServerNeighborsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
        ),
      ),
    ]),
  ),
  knownDependencyCount: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description('Count of distinct servers that are one hop away from the given server.'),
      ),
    ]),
  ),
})

export type ListServerNeighborsResponse = v.InferOutput<typeof ListServerNeighborsResponseSchema>

export const ListServerNeighborsRequestSchema = v.object({
  configurationId: v.intersect([
    ConfigurationIdSchema,
    v.pipe(
      v.any(),
      v.description('Configuration ID of the server for which neighbors are being listed.'),
    ),
  ]),
  portInformationNeeded: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Flag to indicate if port and protocol information is needed as part of the response.',
        ),
      ),
    ]),
  ),
  neighborConfigurationIds: v.optional(
    v.intersect([
      ConfigurationIdListSchema,
      v.pipe(v.any(), v.description('List of configuration IDs to test for one-hop-away.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('Maximum number of results to return in a single page of output.'),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Token to retrieve the next set of results. For example, if you previously specified 100 IDs for <code>ListServerNeighborsRequest$neighborConfigurationIds</code> but set <code>ListServerNeighborsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
        ),
      ),
    ]),
  ),
})

export type ListServerNeighborsRequest = v.InferOutput<typeof ListServerNeighborsRequestSchema>

export const StartContinuousExportResponseSchema = v.partial(
  v.object({
    exportId: v.intersect([
      ConfigurationsExportIdSchema,
      v.pipe(v.any(), v.description('The unique ID assigned to this export.')),
    ]),
    s3Bucket: v.intersect([
      S3BucketSchema,
      v.pipe(
        v.any(),
        v.description('The name of the s3 bucket where the export data parquet files are stored.'),
      ),
    ]),
    startTime: v.intersect([
      TimeStampSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp representing when the continuous export was started.'),
      ),
    ]),
    dataSource: v.intersect([
      DataSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of data collector used to gather this data (currently only offered for AGENT).',
        ),
      ),
    ]),
    schemaStorageConfig: v.intersect([
      SchemaStorageConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A dictionary which describes how the data is stored.</p> <ul> <li> <p> <code>databaseName</code> - the name of the Glue database used to store the schema.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type StartContinuousExportResponse = v.InferOutput<
  typeof StartContinuousExportResponseSchema
>

export const StartContinuousExportRequestSchema = v.partial(v.object({}))

export type StartContinuousExportRequest = v.InferOutput<typeof StartContinuousExportRequestSchema>

export const ConflictErrorExceptionSchema = v.any()

export type ConflictErrorException = v.InferOutput<typeof ConflictErrorExceptionSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const AgentConfigurationStatusSchema = v.pipe(
  v.partial(
    v.object({
      agentId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The agent/connector ID.')),
      ]),
      operationSucceeded: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the status of the <code>StartDataCollection</code> and <code>StopDataCollection</code> operations. The system has recorded the data collection operation. The agent/connector receives this command the next time it polls for a new command. ',
          ),
        ),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the operation performed.')),
      ]),
    }),
  ),
  v.description(
    'Information about agents or connectors that were instructed to start collecting data. Information includes the agent/connector ID, a description of the operation, and whether the agent/connector configuration was updated.',
  ),
)

export type AgentConfigurationStatus = v.InferOutput<typeof AgentConfigurationStatusSchema>

export const AgentConfigurationStatusListSchema = v.array(AgentConfigurationStatusSchema)

export type AgentConfigurationStatusList = v.InferOutput<typeof AgentConfigurationStatusListSchema>

export const StartDataCollectionByAgentIdsResponseSchema = v.partial(
  v.object({
    agentsConfigurationStatus: v.intersect([
      AgentConfigurationStatusListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about agents or the connector that were instructed to start collecting data. Information includes the agent/connector ID, a description of the operation performed, and whether the agent/connector configuration was updated.',
        ),
      ),
    ]),
  }),
)

export type StartDataCollectionByAgentIdsResponse = v.InferOutput<
  typeof StartDataCollectionByAgentIdsResponseSchema
>

export const StartDataCollectionByAgentIdsRequestSchema = v.object({
  agentIds: v.intersect([
    AgentIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IDs of the agents or connectors from which to start collecting data. If you send a request to an agent/connector ID that you do not have permission to contact, according to your Amazon Web Services account, the service does not throw an exception. Instead, it returns the error in the <i>Description</i> field. If you send a request to multiple agents/connectors and you do not have permission to contact some of those agents/connectors, the system does not throw an exception. Instead, the system shows <code>Failed</code> in the <i>Description</i> field.',
      ),
    ),
  ]),
})

export type StartDataCollectionByAgentIdsRequest = v.InferOutput<
  typeof StartDataCollectionByAgentIdsRequestSchema
>

export const StartExportTaskResponseSchema = v.partial(
  v.object({
    exportId: v.intersect([
      ConfigurationsExportIdSchema,
      v.pipe(
        v.any(),
        v.description('A unique identifier used to query the status of an export request.'),
      ),
    ]),
  }),
)

export type StartExportTaskResponse = v.InferOutput<typeof StartExportTaskResponseSchema>

export const ExportDataFormatSchema = v.picklist(['CSV', 'GRAPHML'])

export type ExportDataFormat = v.InferOutput<typeof ExportDataFormatSchema>

export const ExportDataFormatsSchema = v.array(ExportDataFormatSchema)

export type ExportDataFormats = v.InferOutput<typeof ExportDataFormatsSchema>

export const StartExportTaskRequestSchema = v.partial(
  v.object({
    exportDataFormat: v.intersect([
      ExportDataFormatsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The file format for the returned export data. Default value is <code>CSV</code>. <b>Note:</b> <i>The</i> <code>GRAPHML</code> <i>option has been deprecated.</i> ',
        ),
      ),
    ]),
    filters: v.intersect([
      ExportFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a filter is present, it selects the single <code>agentId</code> of the Application Discovery Agent for which data is exported. The <code>agentId</code> can be found in the results of the <code>DescribeAgents</code> API or CLI. If no filter is present, <code>startTime</code> and <code>endTime</code> are ignored and exported data includes both Agentless Discovery Connector data and summary data from Application Discovery agents. ',
        ),
      ),
    ]),
    startTime: v.intersect([
      TimeStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start timestamp for exported data from the single Application Discovery Agent selected in the filters. If no value is specified, data is exported starting from the first data collected by the agent.',
        ),
      ),
    ]),
    endTime: v.intersect([
      TimeStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end timestamp for exported data from the single Application Discovery Agent selected in the filters. If no value is specified, exported data includes the most recent data collected by the agent.',
        ),
      ),
    ]),
  }),
)

export type StartExportTaskRequest = v.InferOutput<typeof StartExportTaskRequestSchema>

export const StartImportTaskResponseSchema = v.partial(
  v.object({
    task: v.intersect([
      ImportTaskSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of information related to the import task request including status information, times, IDs, the Amazon S3 Object URL for the import file, and more. ',
        ),
      ),
    ]),
  }),
)

export type StartImportTaskResponse = v.InferOutput<typeof StartImportTaskResponseSchema>

export const StartImportTaskRequestSchema = v.object({
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Optional. A unique token that you can provide to prevent the same import request from occurring more than once. If you don't provide a token, a token is automatically generated.</p> <p>Sending more than one <code>StartImportTask</code> request with the same client request token will return information about the original import task with that client request token.</p>",
        ),
      ),
    ]),
  ),
  name: v.intersect([
    ImportTaskNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A descriptive name for this request. You can use this name to filter future requests related to this import task, such as identifying applications and servers that were included in this import task. We recommend that you use a meaningful name for each import task.',
      ),
    ),
  ]),
  importUrl: v.intersect([
    ImportURLSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The URL for your import file that you've uploaded to Amazon S3.</p> <note> <p>If you're using the Amazon Web Services CLI, this URL is structured as follows: <code>s3://BucketName/ImportFileName.CSV</code> </p> </note>",
      ),
    ),
  ]),
})

export type StartImportTaskRequest = v.InferOutput<typeof StartImportTaskRequestSchema>

export const StopContinuousExportResponseSchema = v.partial(
  v.object({
    startTime: v.intersect([
      TimeStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Timestamp that represents when this continuous export started collecting data.',
        ),
      ),
    ]),
    stopTime: v.intersect([
      TimeStampSchema,
      v.pipe(
        v.any(),
        v.description('Timestamp that represents when this continuous export was stopped.'),
      ),
    ]),
  }),
)

export type StopContinuousExportResponse = v.InferOutput<typeof StopContinuousExportResponseSchema>

export const StopContinuousExportRequestSchema = v.object({
  exportId: v.intersect([
    ConfigurationsExportIdSchema,
    v.pipe(v.any(), v.description('The unique ID assigned to this export.')),
  ]),
})

export type StopContinuousExportRequest = v.InferOutput<typeof StopContinuousExportRequestSchema>

export const StopDataCollectionByAgentIdsResponseSchema = v.partial(
  v.object({
    agentsConfigurationStatus: v.intersect([
      AgentConfigurationStatusListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the agents or connector that were instructed to stop collecting data. Information includes the agent/connector ID, a description of the operation performed, and whether the agent/connector configuration was updated.',
        ),
      ),
    ]),
  }),
)

export type StopDataCollectionByAgentIdsResponse = v.InferOutput<
  typeof StopDataCollectionByAgentIdsResponseSchema
>

export const StopDataCollectionByAgentIdsRequestSchema = v.object({
  agentIds: v.intersect([
    AgentIdsSchema,
    v.pipe(
      v.any(),
      v.description('The IDs of the agents or connectors from which to stop collecting data.'),
    ),
  ]),
})

export type StopDataCollectionByAgentIdsRequest = v.InferOutput<
  typeof StopDataCollectionByAgentIdsRequestSchema
>

export const UpdateApplicationResponseSchema = v.partial(v.object({}))

export type UpdateApplicationResponse = v.InferOutput<typeof UpdateApplicationResponseSchema>

export const UpdateApplicationRequestSchema = v.object({
  configurationId: v.intersect([
    ApplicationIdSchema,
    v.pipe(v.any(), v.description('Configuration ID of the application to be updated.')),
  ]),
  name: v.optional(
    v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('New name of the application to be updated.')),
    ]),
  ),
  description: v.optional(
    v.intersect([
      ApplicationDescriptionSchema,
      v.pipe(v.any(), v.description('New description of the application to be updated.')),
    ]),
  ),
})

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const DatabaseNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(252))

export type DatabaseName = v.InferOutput<typeof DatabaseNameSchema>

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

export const postXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication',
      ),
    }),
    json: AssociateConfigurationItemsToApplicationRequestSchema,
    response: AssociateConfigurationItemsToApplicationResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.BatchDeleteImportData'),
  }),
  json: BatchDeleteImportDataRequestSchema,
  response: BatchDeleteImportDataResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101CreateApplicationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.CreateApplication'),
  }),
  json: CreateApplicationRequestSchema,
  response: CreateApplicationResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101CreateTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.CreateTags'),
  }),
  json: CreateTagsRequestSchema,
  response: CreateTagsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.DeleteApplications'),
  }),
  json: DeleteApplicationsRequestSchema,
  response: DeleteApplicationsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DeleteTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.DeleteTags'),
  }),
  json: DeleteTagsRequestSchema,
  response: DeleteTagsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeAgentsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.DescribeAgents'),
  }),
  json: DescribeAgentsRequestSchema,
  response: DescribeAgentsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.DescribeConfigurations'),
    }),
    json: DescribeConfigurationsRequestSchema,
    response: DescribeConfigurationsResponseSchema,
  },
)

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsHandler =
  defineHandler({
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.DescribeContinuousExports'),
    }),
    json: DescribeContinuousExportsRequestSchema,
    response: DescribeContinuousExportsResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.DescribeExportConfigurations'),
    }),
    json: DescribeExportConfigurationsRequestSchema,
    response: DescribeExportConfigurationsResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.DescribeExportTasks'),
  }),
  json: DescribeExportTasksRequestSchema,
  response: DescribeExportTasksResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.DescribeImportTasks'),
  }),
  json: DescribeImportTasksRequestSchema,
  response: DescribeImportTasksResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.DescribeTags'),
  }),
  json: DescribeTagsRequestSchema,
  response: DescribeTagsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
      ),
    }),
    json: DisassociateConfigurationItemsFromApplicationRequestSchema,
    response: DisassociateConfigurationItemsFromApplicationResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.ExportConfigurations'),
  }),
  response: ExportConfigurationsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.GetDiscoverySummary'),
  }),
  json: GetDiscoverySummaryRequestSchema,
  response: GetDiscoverySummaryResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101ListConfigurationsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.ListConfigurations'),
  }),
  json: ListConfigurationsRequestSchema,
  response: ListConfigurationsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.ListServerNeighbors'),
  }),
  json: ListServerNeighborsRequestSchema,
  response: ListServerNeighborsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101StartContinuousExportHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.StartContinuousExport'),
  }),
  json: StartContinuousExportRequestSchema,
  response: StartContinuousExportResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds'),
    }),
    json: StartDataCollectionByAgentIdsRequestSchema,
    response: StartDataCollectionByAgentIdsResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101StartExportTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.StartExportTask'),
  }),
  json: StartExportTaskRequestSchema,
  response: StartExportTaskResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101StartImportTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.StartImportTask'),
  }),
  json: StartImportTaskRequestSchema,
  response: StartImportTaskResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101StopContinuousExportHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.StopContinuousExport'),
  }),
  json: StopContinuousExportRequestSchema,
  response: StopContinuousExportResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds'),
    }),
    json: StopDataCollectionByAgentIdsRequestSchema,
    response: StopDataCollectionByAgentIdsResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101UpdateApplicationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.UpdateApplication'),
  }),
  json: UpdateApplicationRequestSchema,
  response: UpdateApplicationResponseSchema,
})
