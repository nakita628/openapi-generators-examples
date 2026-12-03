import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociateConfigurationItemsToApplicationResponseSchema = z.object({})

export type AssociateConfigurationItemsToApplicationResponse = z.infer<
  typeof AssociateConfigurationItemsToApplicationResponseSchema
>

export const ApplicationIdSchema = z.string().regex(/\S+/).max(200)

export type ApplicationId = z.infer<typeof ApplicationIdSchema>

export const ConfigurationIdSchema = z.string().regex(/\S*/).max(200)

export type ConfigurationId = z.infer<typeof ConfigurationIdSchema>

export const ConfigurationIdListSchema = z.array(ConfigurationIdSchema)

export type ConfigurationIdList = z.infer<typeof ConfigurationIdListSchema>

export const AssociateConfigurationItemsToApplicationRequestSchema = z.object({
  applicationConfigurationId: z.intersection(
    ApplicationIdSchema,
    z
      .any()
      .meta({
        description:
          'The configuration ID of an application with which items are to be associated.',
      }),
  ),
  configurationIds: z.intersection(
    ConfigurationIdListSchema,
    z
      .any()
      .meta({
        description: 'The ID of each configuration item to be associated with an application.',
      }),
  ),
})

export type AssociateConfigurationItemsToApplicationRequest = z.infer<
  typeof AssociateConfigurationItemsToApplicationRequestSchema
>

export const AuthorizationErrorExceptionSchema = z.any()

export type AuthorizationErrorException = z.infer<typeof AuthorizationErrorExceptionSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const InvalidParameterValueExceptionSchema = z.any()

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const ServerInternalErrorExceptionSchema = z.any()

export type ServerInternalErrorException = z.infer<typeof ServerInternalErrorExceptionSchema>

export const HomeRegionNotSetExceptionSchema = z.any()

export type HomeRegionNotSetException = z.infer<typeof HomeRegionNotSetExceptionSchema>

export const ImportTaskIdentifierSchema = z.string().regex(/\S*/).max(200)

export type ImportTaskIdentifier = z.infer<typeof ImportTaskIdentifierSchema>

export const BatchDeleteImportDataErrorCodeSchema = z.enum([
  'NOT_FOUND',
  'INTERNAL_SERVER_ERROR',
  'OVER_LIMIT',
])

export type BatchDeleteImportDataErrorCode = z.infer<typeof BatchDeleteImportDataErrorCodeSchema>

export const BatchDeleteImportDataErrorDescriptionSchema = z.string()

export type BatchDeleteImportDataErrorDescription = z.infer<
  typeof BatchDeleteImportDataErrorDescriptionSchema
>

export const BatchDeleteImportDataErrorSchema = z
  .object({
    importTaskId: z
      .intersection(
        ImportTaskIdentifierSchema,
        z
          .any()
          .meta({ description: 'The unique import ID associated with the error that occurred.' }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        BatchDeleteImportDataErrorCodeSchema,
        z
          .any()
          .meta({ description: 'The type of error that occurred for a specific import task.' }),
      )
      .exactOptional(),
    errorDescription: z
      .intersection(
        BatchDeleteImportDataErrorDescriptionSchema,
        z
          .any()
          .meta({
            description: 'The description of the error that occurred for a specific import task.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Error messages returned for each import task that you deleted as a response for this command.',
  })

export type BatchDeleteImportDataError = z.infer<typeof BatchDeleteImportDataErrorSchema>

export const BatchDeleteImportDataErrorListSchema = z.array(BatchDeleteImportDataErrorSchema)

export type BatchDeleteImportDataErrorList = z.infer<typeof BatchDeleteImportDataErrorListSchema>

export const BatchDeleteImportDataResponseSchema = z.object({
  errors: z
    .intersection(
      BatchDeleteImportDataErrorListSchema,
      z
        .any()
        .meta({
          description:
            'Error messages returned for each import task that you deleted as a response for this command.',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteImportDataResponse = z.infer<typeof BatchDeleteImportDataResponseSchema>

export const ToDeleteIdentifierListSchema = z.array(ImportTaskIdentifierSchema).min(1).max(10)

export type ToDeleteIdentifierList = z.infer<typeof ToDeleteIdentifierListSchema>

export const BatchDeleteImportDataRequestSchema = z.object({
  importTaskIds: z.intersection(
    ToDeleteIdentifierListSchema,
    z.any().meta({ description: 'The IDs for the import tasks that you want to delete.' }),
  ),
})

export type BatchDeleteImportDataRequest = z.infer<typeof BatchDeleteImportDataRequestSchema>

export const StringSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(10000)

export type String = z.infer<typeof StringSchema>

export const CreateApplicationResponseSchema = z.object({
  configurationId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Configuration ID of an application to be created.' }),
    )
    .exactOptional(),
})

export type CreateApplicationResponse = z.infer<typeof CreateApplicationResponseSchema>

export const ApplicationNameSchema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .max(127)

export type ApplicationName = z.infer<typeof ApplicationNameSchema>

export const ApplicationDescriptionSchema = z
  .string()
  .regex(/(^$|[\s\S]*\S[\s\S]*)/)
  .max(1000)

export type ApplicationDescription = z.infer<typeof ApplicationDescriptionSchema>

export const CreateApplicationRequestSchema = z.object({
  name: z.intersection(
    ApplicationNameSchema,
    z.any().meta({ description: 'Name of the application to be created.' }),
  ),
  description: z
    .intersection(
      ApplicationDescriptionSchema,
      z.any().meta({ description: 'Description of the application to be created.' }),
    )
    .exactOptional(),
})

export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequestSchema>

export const CreateTagsResponseSchema = z.object({})

export type CreateTagsResponse = z.infer<typeof CreateTagsResponseSchema>

export const TagKeySchema = z.string()

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string()

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The type of tag on which to filter.' }),
    ),
    value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: 'A value for a tag key on which to filter.' }),
    ),
  })
  .meta({
    description:
      '<p>Metadata that help you categorize IT assets.</p> <important> <p>Do not store sensitive information (like personal data) in tags.</p> </important>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagSetSchema = z.array(TagSchema)

export type TagSet = z.infer<typeof TagSetSchema>

export const CreateTagsRequestSchema = z.object({
  configurationIds: z.intersection(
    ConfigurationIdListSchema,
    z.any().meta({ description: 'A list of configuration items that you want to tag.' }),
  ),
  tags: z.intersection(
    TagSetSchema,
    z
      .any()
      .meta({
        description:
          '<p>Tags that you want to associate with one or more configuration items. Specify the tags that you want to create in a <i>key</i>-<i>value</i> format. For example:</p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p>',
      }),
  ),
})

export type CreateTagsRequest = z.infer<typeof CreateTagsRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DeleteApplicationsResponseSchema = z.object({})

export type DeleteApplicationsResponse = z.infer<typeof DeleteApplicationsResponseSchema>

export const ApplicationIdsListSchema = z.array(ApplicationIdSchema)

export type ApplicationIdsList = z.infer<typeof ApplicationIdsListSchema>

export const DeleteApplicationsRequestSchema = z.object({
  configurationIds: z.intersection(
    ApplicationIdsListSchema,
    z.any().meta({ description: 'Configuration ID of an application to be deleted.' }),
  ),
})

export type DeleteApplicationsRequest = z.infer<typeof DeleteApplicationsRequestSchema>

export const DeleteTagsResponseSchema = z.object({})

export type DeleteTagsResponse = z.infer<typeof DeleteTagsResponseSchema>

export const DeleteTagsRequestSchema = z.object({
  configurationIds: z.intersection(
    ConfigurationIdListSchema,
    z
      .any()
      .meta({ description: 'A list of configuration items with tags that you want to delete.' }),
  ),
  tags: z
    .intersection(
      TagSetSchema,
      z
        .any()
        .meta({
          description:
            '<p>Tags that you want to delete from one or more configuration items. Specify the tags that you want to delete in a <i>key</i>-<i>value</i> format. For example:</p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p>',
        }),
    )
    .exactOptional(),
})

export type DeleteTagsRequest = z.infer<typeof DeleteTagsRequestSchema>

export const AgentIdSchema = z.string().regex(/\S+/).min(10).max(20)

export type AgentId = z.infer<typeof AgentIdSchema>

export const AgentNetworkInfoSchema = z
  .object({
    ipAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The IP address for the host where the agent/connector resides.' }),
      )
      .exactOptional(),
    macAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The MAC address for the host where the agent/connector resides.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Network details about the host where the agent/connector resides.' })

export type AgentNetworkInfo = z.infer<typeof AgentNetworkInfoSchema>

export const AgentNetworkInfoListSchema = z.array(AgentNetworkInfoSchema)

export type AgentNetworkInfoList = z.infer<typeof AgentNetworkInfoListSchema>

export const AgentStatusSchema = z.enum([
  'HEALTHY',
  'UNHEALTHY',
  'RUNNING',
  'UNKNOWN',
  'BLACKLISTED',
  'SHUTDOWN',
])

export type AgentStatus = z.infer<typeof AgentStatusSchema>

export const AgentInfoSchema = z
  .object({
    agentId: z
      .intersection(AgentIdSchema, z.any().meta({ description: 'The agent or connector ID.' }))
      .exactOptional(),
    hostName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the host where the agent or connector resides. The host can be a server or virtual machine.',
          }),
      )
      .exactOptional(),
    agentNetworkInfoList: z
      .intersection(
        AgentNetworkInfoListSchema,
        z
          .any()
          .meta({
            description: 'Network details about the host where the agent or connector resides.',
          }),
      )
      .exactOptional(),
    connectorId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the connector.' }))
      .exactOptional(),
    version: z
      .intersection(StringSchema, z.any().meta({ description: 'The agent or connector version.' }))
      .exactOptional(),
    health: z
      .intersection(
        AgentStatusSchema,
        z.any().meta({ description: 'The health of the agent or connector.' }),
      )
      .exactOptional(),
    lastHealthPingTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Time since agent or connector health was reported.' }),
      )
      .exactOptional(),
    collectionStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Status of the collection process for an agent or connector.' }),
      )
      .exactOptional(),
    agentType: z
      .intersection(StringSchema, z.any().meta({ description: 'Type of agent.' }))
      .exactOptional(),
    registeredTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Agent's first registration timestamp in UTC." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about agents or connectors associated with the user’s Amazon Web Services account. Information includes agent or connector IDs, IP addresses, media access control (MAC) addresses, agent or connector health, hostname where the agent or connector resides, and agent version for each agent.',
  })

export type AgentInfo = z.infer<typeof AgentInfoSchema>

export const AgentsInfoSchema = z.array(AgentInfoSchema)

export type AgentsInfo = z.infer<typeof AgentsInfoSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeAgentsResponseSchema = z.object({
  agentsInfo: z
    .intersection(
      AgentsInfoSchema,
      z
        .any()
        .meta({
          description:
            'Lists agents or the Connector by ID or lists all agents/Connectors associated with your user account if you did not specify an agent/Connector ID. The output includes agent/Connector IDs, IP addresses, media access control (MAC) addresses, agent/Connector health, host name where the agent/Connector resides, and the version number of each agent/Connector.',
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
            'Token to retrieve the next set of results. For example, if you specified 100 IDs for <code>DescribeAgentsRequest$agentIds</code> but set <code>DescribeAgentsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
        }),
    )
    .exactOptional(),
})

export type DescribeAgentsResponse = z.infer<typeof DescribeAgentsResponseSchema>

export const AgentIdsSchema = z.array(AgentIdSchema)

export type AgentIds = z.infer<typeof AgentIdsSchema>

export const FilterValueSchema = z
  .string()
  .regex(/(^$|[\s\S]*\S[\s\S]*)/)
  .max(1000)

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValuesSchema = z.array(FilterValueSchema)

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const ConditionSchema = z.string().regex(/\S+/).max(200)

export type Condition = z.infer<typeof ConditionSchema>

export const FilterSchema = z
  .object({
    name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the filter.' })),
    values: z.intersection(
      FilterValuesSchema,
      z
        .any()
        .meta({
          description:
            'A string value on which to filter. For example, if you choose the <code>destinationServer.osVersion</code> filter name, you could specify <code>Ubuntu</code> for the value.',
        }),
    ),
    condition: z.intersection(
      ConditionSchema,
      z
        .any()
        .meta({
          description:
            'A conditional operator. The following operators are valid: EQUALS, NOT_EQUALS, CONTAINS, NOT_CONTAINS. If you specify multiple filters, the system utilizes all filters as though concatenated by <i>AND</i>. If you specify multiple values for a particular filter, the system differentiates the values using <i>OR</i>. Calling either <i>DescribeConfigurations</i> or <i>ListConfigurations</i> returns attributes of matching configuration items.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A filter that can use conditional operators.</p> <p>For more information about filters, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html">Querying Discovered Configuration Items</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>. </p>',
  })

export type Filter = z.infer<typeof FilterSchema>

export const FiltersSchema = z.array(FilterSchema)

export type Filters = z.infer<typeof FiltersSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const DescribeAgentsRequestSchema = z.object({
  agentIds: z
    .intersection(
      AgentIdsSchema,
      z
        .any()
        .meta({
          description:
            'The agent or the Connector IDs for which you want information. If you specify no IDs, the system returns information about all agents/Connectors associated with your Amazon Web Services user account.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>You can filter the request using various logical operators and a <i>key</i>-<i>value</i> format. For example: </p> <p> <code>{"key": "collectionStatus", "value": "STARTED"}</code> </p>',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The total number of agents/Connectors to return in a single page of output. The maximum value is 100.',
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
            'Token to retrieve the next set of results. For example, if you previously specified 100 IDs for <code>DescribeAgentsRequest$agentIds</code> but set <code>DescribeAgentsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
        }),
    )
    .exactOptional(),
})

export type DescribeAgentsRequest = z.infer<typeof DescribeAgentsRequestSchema>

export const DescribeConfigurationsAttributeSchema = z.record(z.string(), StringSchema)

export type DescribeConfigurationsAttribute = z.infer<typeof DescribeConfigurationsAttributeSchema>

export const DescribeConfigurationsAttributesSchema = z.array(DescribeConfigurationsAttributeSchema)

export type DescribeConfigurationsAttributes = z.infer<
  typeof DescribeConfigurationsAttributesSchema
>

export const DescribeConfigurationsResponseSchema = z.object({
  configurations: z
    .intersection(
      DescribeConfigurationsAttributesSchema,
      z.any().meta({ description: 'A key in the response map. The value is an array of data.' }),
    )
    .exactOptional(),
})

export type DescribeConfigurationsResponse = z.infer<typeof DescribeConfigurationsResponseSchema>

export const DescribeConfigurationsRequestSchema = z.object({
  configurationIds: z.intersection(
    ConfigurationIdListSchema,
    z.any().meta({ description: 'One or more configuration IDs.' }),
  ),
})

export type DescribeConfigurationsRequest = z.infer<typeof DescribeConfigurationsRequestSchema>

export const ConfigurationsExportIdSchema = z.string().regex(/\S*/).max(200)

export type ConfigurationsExportId = z.infer<typeof ConfigurationsExportIdSchema>

export const ContinuousExportStatusSchema = z.enum([
  'START_IN_PROGRESS',
  'START_FAILED',
  'ACTIVE',
  'ERROR',
  'STOP_IN_PROGRESS',
  'STOP_FAILED',
  'INACTIVE',
])

export type ContinuousExportStatus = z.infer<typeof ContinuousExportStatusSchema>

export const StringMax255Schema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .min(1)
  .max(255)

export type StringMax255 = z.infer<typeof StringMax255Schema>

export const S3BucketSchema = z.string()

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const TimeStampSchema = z.iso.datetime({ offset: true })

export type TimeStamp = z.infer<typeof TimeStampSchema>

export const DataSourceSchema = z.literal('AGENT')

export type DataSource = z.infer<typeof DataSourceSchema>

export const SchemaStorageConfigSchema = z.record(z.string(), StringSchema)

export type SchemaStorageConfig = z.infer<typeof SchemaStorageConfigSchema>

export const ContinuousExportDescriptionSchema = z
  .object({
    exportId: z
      .intersection(
        ConfigurationsExportIdSchema,
        z.any().meta({ description: 'The unique ID assigned to this export.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ContinuousExportStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the status of the export. Can be one of the following values:</p> <ul> <li> <p>START_IN_PROGRESS - setting up resources to start continuous export.</p> </li> <li> <p>START_FAILED - an error occurred setting up continuous export. To recover, call start-continuous-export again.</p> </li> <li> <p>ACTIVE - data is being exported to the customer bucket.</p> </li> <li> <p>ERROR - an error occurred during export. To fix the issue, call stop-continuous-export and start-continuous-export.</p> </li> <li> <p>STOP_IN_PROGRESS - stopping the export.</p> </li> <li> <p>STOP_FAILED - an error occurred stopping the export. To recover, call stop-continuous-export again.</p> </li> <li> <p>INACTIVE - the continuous export has been stopped. Data is no longer being exported to the customer bucket.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    statusDetail: z
      .intersection(
        StringMax255Schema,
        z
          .any()
          .meta({
            description:
              '<p>Contains information about any errors that have occurred. This data type can have the following values:</p> <ul> <li> <p>ACCESS_DENIED - You don’t have permission to start Data Exploration in Amazon Athena. Contact your Amazon Web Services administrator for help. For more information, see <a href="http://docs.aws.amazon.com/application-discovery/latest/userguide/setting-up.html">Setting Up Amazon Web Services Application Discovery Service</a> in the Application Discovery Service User Guide.</p> </li> <li> <p>DELIVERY_STREAM_LIMIT_FAILURE - You reached the limit for Amazon Kinesis Data Firehose delivery streams. Reduce the number of streams or request a limit increase and try again. For more information, see <a href="http://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html">Kinesis Data Streams Limits</a> in the Amazon Kinesis Data Streams Developer Guide.</p> </li> <li> <p>FIREHOSE_ROLE_MISSING - The Data Exploration feature is in an error state because your IAM User is missing the AWSApplicationDiscoveryServiceFirehose role. Turn on Data Exploration in Amazon Athena and try again. For more information, see <a href="http://docs.aws.amazon.com/application-discovery/latest/userguide/setting-up.html#setting-up-user-policy">Step 3: Provide Application Discovery Service Access to Non-Administrator Users by Attaching Policies</a> in the Application Discovery Service User Guide.</p> </li> <li> <p>FIREHOSE_STREAM_DOES_NOT_EXIST - The Data Exploration feature is in an error state because your IAM User is missing one or more of the Kinesis data delivery streams.</p> </li> <li> <p>INTERNAL_FAILURE - The Data Exploration feature is in an error state because of an internal failure. Try again later. If this problem persists, contact Amazon Web Services Support.</p> </li> <li> <p>LAKE_FORMATION_ACCESS_DENIED - You don\'t have sufficient lake formation permissions to start continuous export. For more information, see <a href="http://docs.aws.amazon.com/lake-formation/latest/dg/upgrade-glue-lake-formation.html"> Upgrading Amazon Web Services Glue Data Permissions to the Amazon Web Services Lake Formation Model </a> in the Amazon Web Services <i>Lake Formation Developer Guide</i>. </p> <p>You can use one of the following two ways to resolve this issue.</p> <ol> <li> <p>If you don’t want to use the Lake Formation permission model, you can change the default Data Catalog settings to use only Amazon Web Services Identity and Access Management (IAM) access control for new databases. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#setup-change-cat-settings">Change Data Catalog Settings</a> in the <i>Lake Formation Developer Guide</i>.</p> </li> <li> <p>You can give the service-linked IAM roles AWSServiceRoleForApplicationDiscoveryServiceContinuousExport and AWSApplicationDiscoveryServiceFirehose the required Lake Formation permissions. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/granting-database-permissions.html"> Granting Database Permissions</a> in the <i>Lake Formation Developer Guide</i>. </p> <ol> <li> <p>AWSServiceRoleForApplicationDiscoveryServiceContinuousExport - Grant database creator permissions, which gives the role database creation ability and implicit permissions for any created tables. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/implicit-permissions.html"> Implicit Lake Formation Permissions </a> in the <i>Lake Formation Developer Guide</i>.</p> </li> <li> <p>AWSApplicationDiscoveryServiceFirehose - Grant describe permissions for all tables in the database.</p> </li> </ol> </li> </ol> </li> <li> <p>S3_BUCKET_LIMIT_FAILURE - You reached the limit for Amazon S3 buckets. Reduce the number of S3 buckets or request a limit increase and try again. For more information, see <a href="http://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html">Bucket Restrictions and Limitations</a> in the Amazon Simple Storage Service Developer Guide.</p> </li> <li> <p>S3_NOT_SIGNED_UP - Your account is not signed up for the Amazon S3 service. You must sign up before you can use Amazon S3. You can sign up at the following URL: <a href="https://aws.amazon.com/s3">https://aws.amazon.com/s3</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    s3Bucket: z
      .intersection(
        S3BucketSchema,
        z
          .any()
          .meta({
            description:
              'The name of the s3 bucket where the export data parquet files are stored.',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp representing when the continuous export was started.',
          }),
      )
      .exactOptional(),
    stopTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that represents when this continuous export was stopped.',
          }),
      )
      .exactOptional(),
    dataSource: z
      .intersection(
        DataSourceSchema,
        z
          .any()
          .meta({
            description:
              'The type of data collector used to gather this data (currently only offered for AGENT).',
          }),
      )
      .exactOptional(),
    schemaStorageConfig: z
      .intersection(
        SchemaStorageConfigSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object which describes how the data is stored.</p> <ul> <li> <p> <code>databaseName</code> - the name of the Glue database used to store the schema.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of continuous export descriptions.' })

export type ContinuousExportDescription = z.infer<typeof ContinuousExportDescriptionSchema>

export const ContinuousExportDescriptionsSchema = z.array(ContinuousExportDescriptionSchema)

export type ContinuousExportDescriptions = z.infer<typeof ContinuousExportDescriptionsSchema>

export const DescribeContinuousExportsResponseSchema = z.object({
  descriptions: z
    .intersection(
      ContinuousExportDescriptionsSchema,
      z.any().meta({ description: 'A list of continuous export descriptions.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token from the previous call to <code>DescribeExportTasks</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeContinuousExportsResponse = z.infer<
  typeof DescribeContinuousExportsResponseSchema
>

export const ContinuousExportIdsSchema = z.array(ConfigurationsExportIdSchema)

export type ContinuousExportIds = z.infer<typeof ContinuousExportIdsSchema>

export const DescribeContinuousExportsMaxResultsSchema = z.int().min(1).max(100)

export type DescribeContinuousExportsMaxResults = z.infer<
  typeof DescribeContinuousExportsMaxResultsSchema
>

export const DescribeContinuousExportsRequestSchema = z.object({
  exportIds: z
    .intersection(
      ContinuousExportIdsSchema,
      z.any().meta({ description: 'The unique IDs assigned to the exports.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      DescribeContinuousExportsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'A number between 1 and 100 specifying the maximum number of continuous export descriptions returned.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token from the previous call to <code>DescribeExportTasks</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeContinuousExportsRequest = z.infer<
  typeof DescribeContinuousExportsRequestSchema
>

export const OperationNotPermittedExceptionSchema = z.any()

export type OperationNotPermittedException = z.infer<typeof OperationNotPermittedExceptionSchema>

export const ExportStatusSchema = z.enum(['FAILED', 'SUCCEEDED', 'IN_PROGRESS'])

export type ExportStatus = z.infer<typeof ExportStatusSchema>

export const ExportStatusMessageSchema = z.string()

export type ExportStatusMessage = z.infer<typeof ExportStatusMessageSchema>

export const ConfigurationsDownloadUrlSchema = z.string()

export type ConfigurationsDownloadUrl = z.infer<typeof ConfigurationsDownloadUrlSchema>

export const ExportRequestTimeSchema = z.iso.datetime({ offset: true })

export type ExportRequestTime = z.infer<typeof ExportRequestTimeSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ExportInfoSchema = z
  .object({
    exportId: z.intersection(
      ConfigurationsExportIdSchema,
      z.any().meta({ description: 'A unique identifier used to query an export.' }),
    ),
    exportStatus: z.intersection(
      ExportStatusSchema,
      z.any().meta({ description: 'The status of the data export job.' }),
    ),
    statusMessage: z.intersection(
      ExportStatusMessageSchema,
      z.any().meta({ description: 'A status message provided for API callers.' }),
    ),
    configurationsDownloadUrl: z
      .intersection(
        ConfigurationsDownloadUrlSchema,
        z
          .any()
          .meta({
            description:
              'A URL for an Amazon S3 bucket where you can review the exported data. The URL is displayed only if the export succeeded.',
          }),
      )
      .exactOptional(),
    exportRequestTime: z.intersection(
      ExportRequestTimeSchema,
      z.any().meta({ description: 'The time that the data export was initiated.' }),
    ),
    isTruncated: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'If true, the export of agent information exceeded the size limit for a single export and the exported data is incomplete for the requested time range. To address this, select a smaller time range for the export by using <code>startDate</code> and <code>endDate</code>.',
          }),
      )
      .exactOptional(),
    requestedStartTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The value of <code>startTime</code> parameter in the <code>StartExportTask</code> request. If no <code>startTime</code> was requested, this result does not appear in <code>ExportInfo</code>.',
          }),
      )
      .exactOptional(),
    requestedEndTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The <code>endTime</code> used in the <code>StartExportTask</code> request. If no <code>endTime</code> was requested, this result does not appear in <code>ExportInfo</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information regarding the export status of discovered data. The value is an array of objects.',
  })

export type ExportInfo = z.infer<typeof ExportInfoSchema>

export const ExportsInfoSchema = z.array(ExportInfoSchema)

export type ExportsInfo = z.infer<typeof ExportsInfoSchema>

export const DescribeExportConfigurationsResponseSchema = z.object({
  exportsInfo: z
    .intersection(ExportsInfoSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token from the previous call to describe-export-tasks.' }),
    )
    .exactOptional(),
})

export type DescribeExportConfigurationsResponse = z.infer<
  typeof DescribeExportConfigurationsResponseSchema
>

export const ExportIdsSchema = z.array(ConfigurationsExportIdSchema)

export type ExportIds = z.infer<typeof ExportIdsSchema>

export const DescribeExportConfigurationsRequestSchema = z.object({
  exportIds: z
    .intersection(
      ExportIdsSchema,
      z.any().meta({ description: 'A list of continuous export IDs to search for.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'A number between 1 and 100 specifying the maximum number of continuous export descriptions returned.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token from the previous call to describe-export-tasks.' }),
    )
    .exactOptional(),
})

export type DescribeExportConfigurationsRequest = z.infer<
  typeof DescribeExportConfigurationsRequestSchema
>

export const DescribeExportTasksResponseSchema = z.object({
  exportsInfo: z
    .intersection(
      ExportsInfoSchema,
      z
        .any()
        .meta({
          description:
            'Contains one or more sets of export request details. When the status of a request is <code>SUCCEEDED</code>, the response includes a URL for an Amazon S3 bucket where you can view the data in a CSV file.',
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
            'The <code>nextToken</code> value to include in a future <code>DescribeExportTasks</code> request. When the results of a <code>DescribeExportTasks</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type DescribeExportTasksResponse = z.infer<typeof DescribeExportTasksResponseSchema>

export const FilterNameSchema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .max(1000)

export type FilterName = z.infer<typeof FilterNameSchema>

export const ExportFilterSchema = z
  .object({
    name: z.intersection(
      FilterNameSchema,
      z
        .any()
        .meta({
          description:
            'A single <code>ExportFilter</code> name. Supported filters: <code>agentIds</code>.',
        }),
    ),
    values: z.intersection(
      FilterValuesSchema,
      z
        .any()
        .meta({
          description:
            'A single agent ID for a Discovery Agent. An agent ID can be found using the <a href="http://docs.aws.amazon.com/application-discovery/latest/APIReference/API_DescribeAgents.html">DescribeAgents</a> action. Typically an ADS agent ID is in the form <code>o-0123456789abcdef0</code>.',
        }),
    ),
    condition: z.intersection(
      ConditionSchema,
      z.any().meta({ description: 'Supported condition: <code>EQUALS</code> ' }),
    ),
  })
  .meta({
    description:
      'Used to select which agent\'s data is to be exported. A single agent ID may be selected for export using the <a href="http://docs.aws.amazon.com/application-discovery/latest/APIReference/API_StartExportTask.html">StartExportTask</a> action.',
  })

export type ExportFilter = z.infer<typeof ExportFilterSchema>

export const ExportFiltersSchema = z.array(ExportFilterSchema)

export type ExportFilters = z.infer<typeof ExportFiltersSchema>

export const DescribeExportTasksRequestSchema = z.object({
  exportIds: z
    .intersection(
      ExportIdsSchema,
      z
        .any()
        .meta({
          description:
            'One or more unique identifiers used to query the status of an export request.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      ExportFiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>One or more filters.</p> <ul> <li> <p> <code>AgentId</code> - ID of the agent whose collected data will be exported</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of volume results returned by <code>DescribeExportTasks</code> in paginated output. When this parameter is used, <code>DescribeExportTasks</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element.',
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
            'The <code>nextToken</code> value returned from a previous paginated <code>DescribeExportTasks</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type DescribeExportTasksRequest = z.infer<typeof DescribeExportTasksRequestSchema>

export const ClientRequestTokenSchema = z.string().min(1).max(100)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const ImportTaskNameSchema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .min(1)
  .max(255)

export type ImportTaskName = z.infer<typeof ImportTaskNameSchema>

export const ImportURLSchema = z
  .string()
  .regex(/\S+:\/\/\S+\/[\s\S]*\S[\s\S]*/)
  .min(1)
  .max(4000)

export type ImportURL = z.infer<typeof ImportURLSchema>

export const ImportStatusSchema = z.enum([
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

export type ImportStatus = z.infer<typeof ImportStatusSchema>

export const S3PresignedUrlSchema = z.string()

export type S3PresignedUrl = z.infer<typeof S3PresignedUrlSchema>

export const ImportTaskSchema = z
  .object({
    importTaskId: z
      .intersection(
        ImportTaskIdentifierSchema,
        z
          .any()
          .meta({
            description:
              "The unique ID for a specific import task. These IDs aren't globally unique, but they are unique within an Amazon Web Services account.",
          }),
      )
      .exactOptional(),
    clientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              "A unique token used to prevent the same import request from occurring more than once. If you didn't provide a token, a token was automatically generated when the import task request was sent.",
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ImportTaskNameSchema,
        z
          .any()
          .meta({
            description:
              'A descriptive name for an import task. You can use this name to filter future requests related to this import task, such as identifying applications and servers that were included in this import task. We recommend that you use a meaningful name for each import task.',
          }),
      )
      .exactOptional(),
    importUrl: z
      .intersection(
        ImportURLSchema,
        z
          .any()
          .meta({ description: "The URL for your import file that you've uploaded to Amazon S3." }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ImportStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the import task. An import can have the status of <code>IMPORT_COMPLETE</code> and still have some records fail to import from the overall request. More information can be found in the downloadable archive defined in the <code>errorsAndFailedEntriesZip</code> field, or in the Migration Hub management console.',
          }),
      )
      .exactOptional(),
    importRequestTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the import task request was made, presented in the Unix time stamp format.',
          }),
      )
      .exactOptional(),
    importCompletionTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the import task request finished, presented in the Unix time stamp format.',
          }),
      )
      .exactOptional(),
    importDeletedTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the import task request was deleted, presented in the Unix time stamp format.',
          }),
      )
      .exactOptional(),
    serverImportSuccess: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of server records in the import file that were successfully imported.',
          }),
      )
      .exactOptional(),
    serverImportFailure: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of server records in the import file that failed to be imported.',
          }),
      )
      .exactOptional(),
    applicationImportSuccess: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of application records in the import file that were successfully imported.',
          }),
      )
      .exactOptional(),
    applicationImportFailure: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of application records in the import file that failed to be imported.',
          }),
      )
      .exactOptional(),
    errorsAndFailedEntriesZip: z
      .intersection(
        S3PresignedUrlSchema,
        z
          .any()
          .meta({
            description:
              '<p>A link to a compressed archive folder (in the ZIP format) that contains an error log and a file of failed records. You can use these two files to quickly identify records that failed, why they failed, and correct those records. Afterward, you can upload the corrected file to your Amazon S3 bucket and create another import task request.</p> <p>This field also includes authorization information so you can confirm the authenticity of the compressed archive before you download it.</p> <p>If some records failed to be imported we recommend that you correct the records in the failed entries file and then imports that failed entries file. This prevents you from having to correct and update the larger original file and attempt importing it again.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An array of information related to the import task request that includes status information, times, IDs, the Amazon S3 Object URL for the import file, and more.',
  })

export type ImportTask = z.infer<typeof ImportTaskSchema>

export const ImportTaskListSchema = z.array(ImportTaskSchema)

export type ImportTaskList = z.infer<typeof ImportTaskListSchema>

export const DescribeImportTasksResponseSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
  tasks: z
    .intersection(
      ImportTaskListSchema,
      z
        .any()
        .meta({
          description:
            'A returned array of import tasks that match any applied filters, up to the specified number of maximum results.',
        }),
    )
    .exactOptional(),
})

export type DescribeImportTasksResponse = z.infer<typeof DescribeImportTasksResponseSchema>

export const ImportTaskFilterNameSchema = z.enum(['IMPORT_TASK_ID', 'STATUS', 'NAME'])

export type ImportTaskFilterName = z.infer<typeof ImportTaskFilterNameSchema>

export const ImportTaskFilterValueSchema = z.string().min(1).max(255)

export type ImportTaskFilterValue = z.infer<typeof ImportTaskFilterValueSchema>

export const ImportTaskFilterValueListSchema = z.array(ImportTaskFilterValueSchema).min(1).max(100)

export type ImportTaskFilterValueList = z.infer<typeof ImportTaskFilterValueListSchema>

export const ImportTaskFilterSchema = z
  .object({
    name: z
      .intersection(
        ImportTaskFilterNameSchema,
        z
          .any()
          .meta({ description: 'The name, status, or import task ID for a specific import task.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        ImportTaskFilterValueListSchema,
        z
          .any()
          .meta({
            description:
              'An array of strings that you can provide to match against a specific name, status, or import task ID to filter the results for your import task queries.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A name-values pair of elements you can use to filter the results when querying your import tasks. Currently, wildcards are not supported for filters.</p> <note> <p>When filtering by import status, all other filter values are ignored.</p> </note>',
  })

export type ImportTaskFilter = z.infer<typeof ImportTaskFilterSchema>

export const DescribeImportTasksFilterListSchema = z.array(ImportTaskFilterSchema)

export type DescribeImportTasksFilterList = z.infer<typeof DescribeImportTasksFilterListSchema>

export const DescribeImportTasksMaxResultsSchema = z.int().min(1).max(100)

export type DescribeImportTasksMaxResults = z.infer<typeof DescribeImportTasksMaxResultsSchema>

export const DescribeImportTasksRequestSchema = z.object({
  filters: z
    .intersection(
      DescribeImportTasksFilterListSchema,
      z
        .any()
        .meta({
          description:
            "An array of name-value pairs that you provide to filter the results for the <code>DescribeImportTask</code> request to a specific subset of results. Currently, wildcard values aren't supported for filters.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      DescribeImportTasksMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results that you want this request to return, up to 100.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to request a specific page of results.' }),
    )
    .exactOptional(),
})

export type DescribeImportTasksRequest = z.infer<typeof DescribeImportTasksRequestSchema>

export const ConfigurationItemTypeSchema = z.enum([
  'SERVER',
  'PROCESS',
  'CONNECTION',
  'APPLICATION',
])

export type ConfigurationItemType = z.infer<typeof ConfigurationItemTypeSchema>

export const ConfigurationTagSchema = z
  .object({
    configurationType: z
      .intersection(
        ConfigurationItemTypeSchema,
        z.any().meta({ description: 'A type of IT asset to tag.' }),
      )
      .exactOptional(),
    configurationId: z
      .intersection(
        ConfigurationIdSchema,
        z
          .any()
          .meta({
            description:
              'The configuration ID for the item to tag. You can specify a list of keys and values.',
          }),
      )
      .exactOptional(),
    key: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description: 'A type of tag on which to filter. For example, <i>serverType</i>.',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'A value on which to filter. For example <i>key = serverType</i> and <i>value = web server</i>.',
          }),
      )
      .exactOptional(),
    timeOfCreation: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The time the configuration tag was created in Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Tags for a configuration item. Tags are metadata that help you categorize IT assets.',
  })

export type ConfigurationTag = z.infer<typeof ConfigurationTagSchema>

export const ConfigurationTagSetSchema = z.array(ConfigurationTagSchema)

export type ConfigurationTagSet = z.infer<typeof ConfigurationTagSetSchema>

export const DescribeTagsResponseSchema = z.object({
  tags: z
    .intersection(
      ConfigurationTagSetSchema,
      z
        .any()
        .meta({
          description:
            'Depending on the input, this is a list of configuration items tagged with a specific tag, or a list of tags for a specific configuration item.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The call returns a token. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeTagsResponse = z.infer<typeof DescribeTagsResponseSchema>

export const TagFilterSchema = z
  .object({
    name: z.intersection(
      FilterNameSchema,
      z.any().meta({ description: 'A name of the tag filter.' }),
    ),
    values: z.intersection(
      FilterValuesSchema,
      z.any().meta({ description: 'Values for the tag filter.' }),
    ),
  })
  .meta({
    description:
      'The tag filter. Valid names are: <code>tagKey</code>, <code>tagValue</code>, <code>configurationId</code>.',
  })

export type TagFilter = z.infer<typeof TagFilterSchema>

export const TagFiltersSchema = z.array(TagFilterSchema)

export type TagFilters = z.infer<typeof TagFiltersSchema>

export const DescribeTagsRequestSchema = z.object({
  filters: z
    .intersection(
      TagFiltersSchema,
      z
        .any()
        .meta({
          description:
            'You can filter the list using a <i>key</i>-<i>value</i> format. You can separate these items by using logical operators. Allowed filters include <code>tagKey</code>, <code>tagValue</code>, and <code>configurationId</code>. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The total number of items to return in a single page of output. The maximum value is 100.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token to start the list. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeTagsRequest = z.infer<typeof DescribeTagsRequestSchema>

export const DisassociateConfigurationItemsFromApplicationResponseSchema = z.object({})

export type DisassociateConfigurationItemsFromApplicationResponse = z.infer<
  typeof DisassociateConfigurationItemsFromApplicationResponseSchema
>

export const DisassociateConfigurationItemsFromApplicationRequestSchema = z.object({
  applicationConfigurationId: z.intersection(
    ApplicationIdSchema,
    z
      .any()
      .meta({
        description: 'Configuration ID of an application from which each item is disassociated.',
      }),
  ),
  configurationIds: z.intersection(
    ConfigurationIdListSchema,
    z
      .any()
      .meta({
        description: 'Configuration ID of each item to be disassociated from an application.',
      }),
  ),
})

export type DisassociateConfigurationItemsFromApplicationRequest = z.infer<
  typeof DisassociateConfigurationItemsFromApplicationRequestSchema
>

export const ExportConfigurationsResponseSchema = z.object({
  exportId: z
    .intersection(
      ConfigurationsExportIdSchema,
      z
        .any()
        .meta({ description: 'A unique identifier that you can use to query the export status.' }),
    )
    .exactOptional(),
})

export type ExportConfigurationsResponse = z.infer<typeof ExportConfigurationsResponseSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const CustomerAgentInfoSchema = z
  .object({
    activeAgents: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of active discovery agents.' }),
    ),
    healthyAgents: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of healthy discovery agents' }),
    ),
    blackListedAgents: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of blacklisted discovery agents.' }),
    ),
    shutdownAgents: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of discovery agents with status SHUTDOWN.' }),
    ),
    unhealthyAgents: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of unhealthy discovery agents.' }),
    ),
    totalAgents: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Total number of discovery agents.' }),
    ),
    unknownAgents: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of unknown discovery agents.' }),
    ),
  })
  .meta({ description: 'Inventory data for installed discovery agents.' })

export type CustomerAgentInfo = z.infer<typeof CustomerAgentInfoSchema>

export const CustomerConnectorInfoSchema = z
  .object({
    activeConnectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of active discovery connectors.' }),
    ),
    healthyConnectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of healthy discovery connectors.' }),
    ),
    blackListedConnectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of blacklisted discovery connectors.' }),
    ),
    shutdownConnectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of discovery connectors with status SHUTDOWN,' }),
    ),
    unhealthyConnectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of unhealthy discovery connectors.' }),
    ),
    totalConnectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Total number of discovery connectors.' }),
    ),
    unknownConnectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Number of unknown discovery connectors.' }),
    ),
  })
  .meta({ description: 'Inventory data for installed discovery connectors.' })

export type CustomerConnectorInfo = z.infer<typeof CustomerConnectorInfoSchema>

export const CustomerMeCollectorInfoSchema = z
  .object({
    activeMeCollectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: ' The number of active Migration Evaluator collectors. ' }),
    ),
    healthyMeCollectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: ' The number of healthy Migration Evaluator collectors. ' }),
    ),
    denyListedMeCollectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: ' The number of deny-listed Migration Evaluator collectors. ' }),
    ),
    shutdownMeCollectors: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The number of Migration Evaluator collectors with <code>SHUTDOWN</code> status. ',
        }),
    ),
    unhealthyMeCollectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: ' The number of unhealthy Migration Evaluator collectors. ' }),
    ),
    totalMeCollectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: ' The total number of Migration Evaluator collectors. ' }),
    ),
    unknownMeCollectors: z.intersection(
      IntegerSchema,
      z.any().meta({ description: ' The number of unknown Migration Evaluator collectors. ' }),
    ),
  })
  .meta({ description: ' The inventory data for installed Migration Evaluator collectors. ' })

export type CustomerMeCollectorInfo = z.infer<typeof CustomerMeCollectorInfoSchema>

export const CustomerAgentlessCollectorInfoSchema = z.object({
  activeAgentlessCollectors: IntegerSchema,
  healthyAgentlessCollectors: IntegerSchema,
  denyListedAgentlessCollectors: IntegerSchema,
  shutdownAgentlessCollectors: IntegerSchema,
  unhealthyAgentlessCollectors: IntegerSchema,
  totalAgentlessCollectors: IntegerSchema,
  unknownAgentlessCollectors: IntegerSchema,
})

export type CustomerAgentlessCollectorInfo = z.infer<typeof CustomerAgentlessCollectorInfoSchema>

export const GetDiscoverySummaryResponseSchema = z.object({
  servers: z
    .intersection(LongSchema, z.any().meta({ description: 'The number of servers discovered.' }))
    .exactOptional(),
  applications: z
    .intersection(
      LongSchema,
      z.any().meta({ description: 'The number of applications discovered.' }),
    )
    .exactOptional(),
  serversMappedToApplications: z
    .intersection(
      LongSchema,
      z.any().meta({ description: 'The number of servers mapped to applications.' }),
    )
    .exactOptional(),
  serversMappedtoTags: z
    .intersection(
      LongSchema,
      z.any().meta({ description: 'The number of servers mapped to tags.' }),
    )
    .exactOptional(),
  agentSummary: z
    .intersection(
      CustomerAgentInfoSchema,
      z
        .any()
        .meta({
          description: 'Details about discovered agents, including agent status and health.',
        }),
    )
    .exactOptional(),
  connectorSummary: z
    .intersection(
      CustomerConnectorInfoSchema,
      z
        .any()
        .meta({
          description:
            'Details about discovered connectors, including connector status and health.',
        }),
    )
    .exactOptional(),
  meCollectorSummary: z
    .intersection(
      CustomerMeCollectorInfoSchema,
      z
        .any()
        .meta({
          description:
            ' Details about Migration Evaluator collectors, including collector status and health. ',
        }),
    )
    .exactOptional(),
  agentlessCollectorSummary: CustomerAgentlessCollectorInfoSchema.exactOptional(),
})

export type GetDiscoverySummaryResponse = z.infer<typeof GetDiscoverySummaryResponseSchema>

export const GetDiscoverySummaryRequestSchema = z.object({})

export type GetDiscoverySummaryRequest = z.infer<typeof GetDiscoverySummaryRequestSchema>

export const ConfigurationSchema = z.record(z.string(), StringSchema)

export type Configuration = z.infer<typeof ConfigurationSchema>

export const ConfigurationsSchema = z.array(ConfigurationSchema)

export type Configurations = z.infer<typeof ConfigurationsSchema>

export const ListConfigurationsResponseSchema = z.object({
  configurations: z
    .intersection(
      ConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'Returns configuration details, including the configuration ID, attribute names, and attribute values.',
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
            'Token to retrieve the next set of results. For example, if your call to ListConfigurations returned 100 items, but you set <code>ListConfigurationsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
        }),
    )
    .exactOptional(),
})

export type ListConfigurationsResponse = z.infer<typeof ListConfigurationsResponseSchema>

export const OrderByElementFieldNameSchema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .max(1000)

export type OrderByElementFieldName = z.infer<typeof OrderByElementFieldNameSchema>

export const OrderStringSchema = z.enum(['ASC', 'DESC'])

export type OrderString = z.infer<typeof OrderStringSchema>

export const OrderByElementSchema = z
  .object({
    fieldName: z.intersection(
      OrderByElementFieldNameSchema,
      z.any().meta({ description: 'The field on which to order.' }),
    ),
    sortOrder: z
      .intersection(OrderStringSchema, z.any().meta({ description: 'Ordering direction.' }))
      .exactOptional(),
  })
  .meta({ description: 'A field and direction for ordered output.' })

export type OrderByElement = z.infer<typeof OrderByElementSchema>

export const OrderByListSchema = z.array(OrderByElementSchema)

export type OrderByList = z.infer<typeof OrderByListSchema>

export const ListConfigurationsRequestSchema = z.object({
  configurationType: z.intersection(
    ConfigurationItemTypeSchema,
    z
      .any()
      .meta({ description: 'A valid configuration identified by Application Discovery Service. ' }),
  ),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>You can filter the request using various logical operators and a <i>key</i>-<i>value</i> format. For example: </p> <p> <code>{"key": "serverType", "value": "webServer"}</code> </p> <p>For a complete list of filter options and guidance about using them with this action, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html#ListConfigurations">Using the ListConfigurations Action</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The total number of items to return. The maximum value is 100.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Token to retrieve the next set of results. For example, if a previous call to ListConfigurations returned 100 items, but you set <code>ListConfigurationsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
        }),
    )
    .exactOptional(),
  orderBy: z
    .intersection(
      OrderByListSchema,
      z
        .any()
        .meta({
          description:
            'Certain filter criteria return output that can be sorted in ascending or descending order. For a list of output characteristics for each filter, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html#ListConfigurations">Using the ListConfigurations Action</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type ListConfigurationsRequest = z.infer<typeof ListConfigurationsRequestSchema>

export const BoxedIntegerSchema = z.int()

export type BoxedInteger = z.infer<typeof BoxedIntegerSchema>

export const NeighborConnectionDetailSchema = z
  .object({
    sourceServerId: z.intersection(
      ConfigurationIdSchema,
      z.any().meta({ description: 'The ID of the server that opened the network connection.' }),
    ),
    destinationServerId: z.intersection(
      ConfigurationIdSchema,
      z.any().meta({ description: 'The ID of the server that accepted the network connection.' }),
    ),
    destinationPort: z
      .intersection(
        BoxedIntegerSchema,
        z.any().meta({ description: 'The destination network port for the connection.' }),
      )
      .exactOptional(),
    transportProtocol: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The network protocol used for the connection.' }),
      )
      .exactOptional(),
    connectionsCount: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description: 'The number of open network connections with the neighboring server.',
        }),
    ),
  })
  .meta({ description: 'Details about neighboring servers.' })

export type NeighborConnectionDetail = z.infer<typeof NeighborConnectionDetailSchema>

export const NeighborDetailsListSchema = z.array(NeighborConnectionDetailSchema)

export type NeighborDetailsList = z.infer<typeof NeighborDetailsListSchema>

export const ListServerNeighborsResponseSchema = z.object({
  neighbors: z.intersection(
    NeighborDetailsListSchema,
    z
      .any()
      .meta({
        description: 'List of distinct servers that are one hop away from the given server.',
      }),
  ),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Token to retrieve the next set of results. For example, if you specified 100 IDs for <code>ListServerNeighborsRequest$neighborConfigurationIds</code> but set <code>ListServerNeighborsRequest$maxResults</code> to 10, you received a set of 10 results along with this token. Use this token in the next query to retrieve the next set of 10.',
        }),
    )
    .exactOptional(),
  knownDependencyCount: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description: 'Count of distinct servers that are one hop away from the given server.',
        }),
    )
    .exactOptional(),
})

export type ListServerNeighborsResponse = z.infer<typeof ListServerNeighborsResponseSchema>

export const ListServerNeighborsRequestSchema = z.object({
  configurationId: z.intersection(
    ConfigurationIdSchema,
    z
      .any()
      .meta({
        description: 'Configuration ID of the server for which neighbors are being listed.',
      }),
  ),
  portInformationNeeded: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Flag to indicate if port and protocol information is needed as part of the response.',
        }),
    )
    .exactOptional(),
  neighborConfigurationIds: z
    .intersection(
      ConfigurationIdListSchema,
      z.any().meta({ description: 'List of configuration IDs to test for one-hop-away.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'Maximum number of results to return in a single page of output.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Token to retrieve the next set of results. For example, if you previously specified 100 IDs for <code>ListServerNeighborsRequest$neighborConfigurationIds</code> but set <code>ListServerNeighborsRequest$maxResults</code> to 10, you received a set of 10 results along with a token. Use that token in this query to get the next set of 10.',
        }),
    )
    .exactOptional(),
})

export type ListServerNeighborsRequest = z.infer<typeof ListServerNeighborsRequestSchema>

export const StartContinuousExportResponseSchema = z.object({
  exportId: z
    .intersection(
      ConfigurationsExportIdSchema,
      z.any().meta({ description: 'The unique ID assigned to this export.' }),
    )
    .exactOptional(),
  s3Bucket: z
    .intersection(
      S3BucketSchema,
      z
        .any()
        .meta({
          description: 'The name of the s3 bucket where the export data parquet files are stored.',
        }),
    )
    .exactOptional(),
  startTime: z
    .intersection(
      TimeStampSchema,
      z
        .any()
        .meta({
          description: 'The timestamp representing when the continuous export was started.',
        }),
    )
    .exactOptional(),
  dataSource: z
    .intersection(
      DataSourceSchema,
      z
        .any()
        .meta({
          description:
            'The type of data collector used to gather this data (currently only offered for AGENT).',
        }),
    )
    .exactOptional(),
  schemaStorageConfig: z
    .intersection(
      SchemaStorageConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p>A dictionary which describes how the data is stored.</p> <ul> <li> <p> <code>databaseName</code> - the name of the Glue database used to store the schema.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type StartContinuousExportResponse = z.infer<typeof StartContinuousExportResponseSchema>

export const StartContinuousExportRequestSchema = z.object({})

export type StartContinuousExportRequest = z.infer<typeof StartContinuousExportRequestSchema>

export const ConflictErrorExceptionSchema = z.any()

export type ConflictErrorException = z.infer<typeof ConflictErrorExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const AgentConfigurationStatusSchema = z
  .object({
    agentId: z
      .intersection(StringSchema, z.any().meta({ description: 'The agent/connector ID.' }))
      .exactOptional(),
    operationSucceeded: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Information about the status of the <code>StartDataCollection</code> and <code>StopDataCollection</code> operations. The system has recorded the data collection operation. The agent/connector receives this command the next time it polls for a new command. ',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the operation performed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about agents or connectors that were instructed to start collecting data. Information includes the agent/connector ID, a description of the operation, and whether the agent/connector configuration was updated.',
  })

export type AgentConfigurationStatus = z.infer<typeof AgentConfigurationStatusSchema>

export const AgentConfigurationStatusListSchema = z.array(AgentConfigurationStatusSchema)

export type AgentConfigurationStatusList = z.infer<typeof AgentConfigurationStatusListSchema>

export const StartDataCollectionByAgentIdsResponseSchema = z.object({
  agentsConfigurationStatus: z
    .intersection(
      AgentConfigurationStatusListSchema,
      z
        .any()
        .meta({
          description:
            'Information about agents or the connector that were instructed to start collecting data. Information includes the agent/connector ID, a description of the operation performed, and whether the agent/connector configuration was updated.',
        }),
    )
    .exactOptional(),
})

export type StartDataCollectionByAgentIdsResponse = z.infer<
  typeof StartDataCollectionByAgentIdsResponseSchema
>

export const StartDataCollectionByAgentIdsRequestSchema = z.object({
  agentIds: z.intersection(
    AgentIdsSchema,
    z
      .any()
      .meta({
        description:
          'The IDs of the agents or connectors from which to start collecting data. If you send a request to an agent/connector ID that you do not have permission to contact, according to your Amazon Web Services account, the service does not throw an exception. Instead, it returns the error in the <i>Description</i> field. If you send a request to multiple agents/connectors and you do not have permission to contact some of those agents/connectors, the system does not throw an exception. Instead, the system shows <code>Failed</code> in the <i>Description</i> field.',
      }),
  ),
})

export type StartDataCollectionByAgentIdsRequest = z.infer<
  typeof StartDataCollectionByAgentIdsRequestSchema
>

export const StartExportTaskResponseSchema = z.object({
  exportId: z
    .intersection(
      ConfigurationsExportIdSchema,
      z
        .any()
        .meta({
          description: 'A unique identifier used to query the status of an export request.',
        }),
    )
    .exactOptional(),
})

export type StartExportTaskResponse = z.infer<typeof StartExportTaskResponseSchema>

export const ExportDataFormatSchema = z.enum(['CSV', 'GRAPHML'])

export type ExportDataFormat = z.infer<typeof ExportDataFormatSchema>

export const ExportDataFormatsSchema = z.array(ExportDataFormatSchema)

export type ExportDataFormats = z.infer<typeof ExportDataFormatsSchema>

export const StartExportTaskRequestSchema = z.object({
  exportDataFormat: z
    .intersection(
      ExportDataFormatsSchema,
      z
        .any()
        .meta({
          description:
            'The file format for the returned export data. Default value is <code>CSV</code>. <b>Note:</b> <i>The</i> <code>GRAPHML</code> <i>option has been deprecated.</i> ',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      ExportFiltersSchema,
      z
        .any()
        .meta({
          description:
            'If a filter is present, it selects the single <code>agentId</code> of the Application Discovery Agent for which data is exported. The <code>agentId</code> can be found in the results of the <code>DescribeAgents</code> API or CLI. If no filter is present, <code>startTime</code> and <code>endTime</code> are ignored and exported data includes both Agentless Discovery Connector data and summary data from Application Discovery agents. ',
        }),
    )
    .exactOptional(),
  startTime: z
    .intersection(
      TimeStampSchema,
      z
        .any()
        .meta({
          description:
            'The start timestamp for exported data from the single Application Discovery Agent selected in the filters. If no value is specified, data is exported starting from the first data collected by the agent.',
        }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      TimeStampSchema,
      z
        .any()
        .meta({
          description:
            'The end timestamp for exported data from the single Application Discovery Agent selected in the filters. If no value is specified, exported data includes the most recent data collected by the agent.',
        }),
    )
    .exactOptional(),
})

export type StartExportTaskRequest = z.infer<typeof StartExportTaskRequestSchema>

export const StartImportTaskResponseSchema = z.object({
  task: z
    .intersection(
      ImportTaskSchema,
      z
        .any()
        .meta({
          description:
            'An array of information related to the import task request including status information, times, IDs, the Amazon S3 Object URL for the import file, and more. ',
        }),
    )
    .exactOptional(),
})

export type StartImportTaskResponse = z.infer<typeof StartImportTaskResponseSchema>

export const StartImportTaskRequestSchema = z.object({
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>Optional. A unique token that you can provide to prevent the same import request from occurring more than once. If you don't provide a token, a token is automatically generated.</p> <p>Sending more than one <code>StartImportTask</code> request with the same client request token will return information about the original import task with that client request token.</p>",
        }),
    )
    .exactOptional(),
  name: z.intersection(
    ImportTaskNameSchema,
    z
      .any()
      .meta({
        description:
          'A descriptive name for this request. You can use this name to filter future requests related to this import task, such as identifying applications and servers that were included in this import task. We recommend that you use a meaningful name for each import task.',
      }),
  ),
  importUrl: z.intersection(
    ImportURLSchema,
    z
      .any()
      .meta({
        description:
          "<p>The URL for your import file that you've uploaded to Amazon S3.</p> <note> <p>If you're using the Amazon Web Services CLI, this URL is structured as follows: <code>s3://BucketName/ImportFileName.CSV</code> </p> </note>",
      }),
  ),
})

export type StartImportTaskRequest = z.infer<typeof StartImportTaskRequestSchema>

export const StopContinuousExportResponseSchema = z.object({
  startTime: z
    .intersection(
      TimeStampSchema,
      z
        .any()
        .meta({
          description:
            'Timestamp that represents when this continuous export started collecting data.',
        }),
    )
    .exactOptional(),
  stopTime: z
    .intersection(
      TimeStampSchema,
      z
        .any()
        .meta({
          description: 'Timestamp that represents when this continuous export was stopped.',
        }),
    )
    .exactOptional(),
})

export type StopContinuousExportResponse = z.infer<typeof StopContinuousExportResponseSchema>

export const StopContinuousExportRequestSchema = z.object({
  exportId: z.intersection(
    ConfigurationsExportIdSchema,
    z.any().meta({ description: 'The unique ID assigned to this export.' }),
  ),
})

export type StopContinuousExportRequest = z.infer<typeof StopContinuousExportRequestSchema>

export const StopDataCollectionByAgentIdsResponseSchema = z.object({
  agentsConfigurationStatus: z
    .intersection(
      AgentConfigurationStatusListSchema,
      z
        .any()
        .meta({
          description:
            'Information about the agents or connector that were instructed to stop collecting data. Information includes the agent/connector ID, a description of the operation performed, and whether the agent/connector configuration was updated.',
        }),
    )
    .exactOptional(),
})

export type StopDataCollectionByAgentIdsResponse = z.infer<
  typeof StopDataCollectionByAgentIdsResponseSchema
>

export const StopDataCollectionByAgentIdsRequestSchema = z.object({
  agentIds: z.intersection(
    AgentIdsSchema,
    z
      .any()
      .meta({
        description: 'The IDs of the agents or connectors from which to stop collecting data.',
      }),
  ),
})

export type StopDataCollectionByAgentIdsRequest = z.infer<
  typeof StopDataCollectionByAgentIdsRequestSchema
>

export const UpdateApplicationResponseSchema = z.object({})

export type UpdateApplicationResponse = z.infer<typeof UpdateApplicationResponseSchema>

export const UpdateApplicationRequestSchema = z.object({
  configurationId: z.intersection(
    ApplicationIdSchema,
    z.any().meta({ description: 'Configuration ID of the application to be updated.' }),
  ),
  name: z
    .intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'New name of the application to be updated.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      ApplicationDescriptionSchema,
      z.any().meta({ description: 'New description of the application to be updated.' }),
    )
    .exactOptional(),
})

export type UpdateApplicationRequest = z.infer<typeof UpdateApplicationRequestSchema>

export const DatabaseNameSchema = z.string().min(1).max(252)

export type DatabaseName = z.infer<typeof DatabaseNameSchema>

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

export const postXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication',
      ),
    }),
    json: AssociateConfigurationItemsToApplicationRequestSchema,
    response: AssociateConfigurationItemsToApplicationResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.BatchDeleteImportData'),
  }),
  json: BatchDeleteImportDataRequestSchema,
  response: BatchDeleteImportDataResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101CreateApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.CreateApplication'),
  }),
  json: CreateApplicationRequestSchema,
  response: CreateApplicationResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101CreateTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.CreateTags'),
  }),
  json: CreateTagsRequestSchema,
  response: CreateTagsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.DeleteApplications'),
  }),
  json: DeleteApplicationsRequestSchema,
  response: DeleteApplicationsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DeleteTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.DeleteTags'),
  }),
  json: DeleteTagsRequestSchema,
  response: DeleteTagsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeAgentsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.DescribeAgents'),
  }),
  json: DescribeAgentsRequestSchema,
  response: DescribeAgentsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.DescribeConfigurations'),
    }),
    json: DescribeConfigurationsRequestSchema,
    response: DescribeConfigurationsResponseSchema,
  },
)

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsHandler =
  defineHandler({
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
      'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.DescribeContinuousExports'),
    }),
    json: DescribeContinuousExportsRequestSchema,
    response: DescribeContinuousExportsResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.DescribeExportConfigurations'),
    }),
    json: DescribeExportConfigurationsRequestSchema,
    response: DescribeExportConfigurationsResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.DescribeExportTasks'),
  }),
  json: DescribeExportTasksRequestSchema,
  response: DescribeExportTasksResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasksHandler = defineHandler({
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
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.DescribeImportTasks'),
  }),
  json: DescribeImportTasksRequestSchema,
  response: DescribeImportTasksResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.DescribeTags'),
  }),
  json: DescribeTagsRequestSchema,
  response: DescribeTagsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
      ),
    }),
    json: DisassociateConfigurationItemsFromApplicationRequestSchema,
    response: DisassociateConfigurationItemsFromApplicationResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.ExportConfigurations'),
  }),
  response: ExportConfigurationsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.GetDiscoverySummary'),
  }),
  json: GetDiscoverySummaryRequestSchema,
  response: GetDiscoverySummaryResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101ListConfigurationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.ListConfigurations'),
  }),
  json: ListConfigurationsRequestSchema,
  response: ListConfigurationsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.ListServerNeighbors'),
  }),
  json: ListServerNeighborsRequestSchema,
  response: ListServerNeighborsResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101StartContinuousExportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.StartContinuousExport'),
  }),
  json: StartContinuousExportRequestSchema,
  response: StartContinuousExportResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds'),
    }),
    json: StartDataCollectionByAgentIdsRequestSchema,
    response: StartDataCollectionByAgentIdsResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101StartExportTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.StartExportTask'),
  }),
  json: StartExportTaskRequestSchema,
  response: StartExportTaskResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101StartImportTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.StartImportTask'),
  }),
  json: StartImportTaskRequestSchema,
  response: StartImportTaskResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101StopContinuousExportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.StopContinuousExport'),
  }),
  json: StopContinuousExportRequestSchema,
  response: StopContinuousExportResponseSchema,
})

export const postXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds'),
    }),
    json: StopDataCollectionByAgentIdsRequestSchema,
    response: StopDataCollectionByAgentIdsResponseSchema,
  })

export const postXAmzTargetAWSPoseidonServiceV20151101UpdateApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.UpdateApplication'),
  }),
  json: UpdateApplicationRequestSchema,
  response: UpdateApplicationResponseSchema,
})
