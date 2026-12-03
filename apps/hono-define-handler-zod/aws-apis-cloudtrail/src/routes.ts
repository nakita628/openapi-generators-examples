import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddTagsResponseSchema = z
  .object({})
  .meta({ description: 'Returns the objects or data if successful. Otherwise, returns an error.' })

export type AddTagsResponse = z.infer<typeof AddTagsResponseSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(1).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'The key in a key-value pair. The key must be must be no longer than 128 Unicode characters. The key must be unique for the resource to which it applies.',
        }),
    ),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'The value in a key-value pair of a tag. The value must be no longer than 256 Unicode characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A custom key-value pair associated with a resource such as a CloudTrail trail, event data store, or channel.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagsListSchema = z.array(TagSchema).max(200).meta({ description: 'A list of tags.' })

export type TagsList = z.infer<typeof TagsListSchema>

export const AddTagsRequestSchema = z
  .object({
    ResourceId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the ARN of the trail, event data store, or channel to which one or more tags will be added.</p> <p>The format of a trail ARN is: <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>The format of an event data store ARN is: <code>arn:aws:cloudtrail:us-east-2:12345678910:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE</code> </p> <p>The format of a channel ARN is: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890</code> </p>',
        }),
    ),
    TagsList: z.intersection(
      TagsListSchema,
      z.any().meta({ description: 'Contains a list of tags, up to a limit of 50' }),
    ),
  })
  .meta({ description: 'Specifies the tags to add to a trail, event data store, or channel.' })

export type AddTagsRequest = z.infer<typeof AddTagsRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const CloudTrailARNInvalidExceptionSchema = z.any()

export type CloudTrailARNInvalidException = z.infer<typeof CloudTrailARNInvalidExceptionSchema>

export const ResourceTypeNotSupportedExceptionSchema = z.any()

export type ResourceTypeNotSupportedException = z.infer<
  typeof ResourceTypeNotSupportedExceptionSchema
>

export const TagsLimitExceededExceptionSchema = z.any()

export type TagsLimitExceededException = z.infer<typeof TagsLimitExceededExceptionSchema>

export const InvalidTrailNameExceptionSchema = z.any()

export type InvalidTrailNameException = z.infer<typeof InvalidTrailNameExceptionSchema>

export const InvalidTagParameterExceptionSchema = z.any()

export type InvalidTagParameterException = z.infer<typeof InvalidTagParameterExceptionSchema>

export const InactiveEventDataStoreExceptionSchema = z.any()

export type InactiveEventDataStoreException = z.infer<typeof InactiveEventDataStoreExceptionSchema>

export const EventDataStoreNotFoundExceptionSchema = z.any()

export type EventDataStoreNotFoundException = z.infer<typeof EventDataStoreNotFoundExceptionSchema>

export const ChannelNotFoundExceptionSchema = z.any()

export type ChannelNotFoundException = z.infer<typeof ChannelNotFoundExceptionSchema>

export const UnsupportedOperationExceptionSchema = z.any()

export type UnsupportedOperationException = z.infer<typeof UnsupportedOperationExceptionSchema>

export const OperationNotPermittedExceptionSchema = z.any()

export type OperationNotPermittedException = z.infer<typeof OperationNotPermittedExceptionSchema>

export const NotOrganizationMasterAccountExceptionSchema = z.any()

export type NotOrganizationMasterAccountException = z.infer<
  typeof NotOrganizationMasterAccountExceptionSchema
>

export const NoManagementAccountSLRExistsExceptionSchema = z.any()

export type NoManagementAccountSLRExistsException = z.infer<
  typeof NoManagementAccountSLRExistsExceptionSchema
>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const UUIDSchema = z
  .string()
  .regex(/^[a-f0-9\-]+$/)
  .length(36)

export type UUID = z.infer<typeof UUIDSchema>

export const QueryStatusSchema = z.enum([
  'QUEUED',
  'RUNNING',
  'FINISHED',
  'FAILED',
  'CANCELLED',
  'TIMED_OUT',
])

export type QueryStatus = z.infer<typeof QueryStatusSchema>

export const CancelQueryResponseSchema = z.object({
  QueryId: z.intersection(
    UUIDSchema,
    z.any().meta({ description: 'The ID of the canceled query.' }),
  ),
  QueryStatus: z.intersection(
    QueryStatusSchema,
    z
      .any()
      .meta({
        description:
          'Shows the status of a query after a <code>CancelQuery</code> request. Typically, the values shown are either <code>RUNNING</code> or <code>CANCELLED</code>.',
      }),
  ),
})

export type CancelQueryResponse = z.infer<typeof CancelQueryResponseSchema>

export const EventDataStoreArnSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._\/\-:]+$/)
  .min(3)
  .max(256)

export type EventDataStoreArn = z.infer<typeof EventDataStoreArnSchema>

export const CancelQueryRequestSchema = z.object({
  EventDataStore: z
    .intersection(
      EventDataStoreArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN (or the ID suffix of the ARN) of an event data store on which the specified query is running.EventDataStore is no longer required by CancelQueryRequest',
          deprecated: true,
        }),
    )
    .exactOptional(),
  QueryId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the query that you want to cancel. The <code>QueryId</code> comes from the response of a <code>StartQuery</code> operation.',
      }),
  ),
})

export type CancelQueryRequest = z.infer<typeof CancelQueryRequestSchema>

export const EventDataStoreARNInvalidExceptionSchema = z.any()

export type EventDataStoreARNInvalidException = z.infer<
  typeof EventDataStoreARNInvalidExceptionSchema
>

export const InactiveQueryExceptionSchema = z.any()

export type InactiveQueryException = z.infer<typeof InactiveQueryExceptionSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const QueryIdNotFoundExceptionSchema = z.any()

export type QueryIdNotFoundException = z.infer<typeof QueryIdNotFoundExceptionSchema>

export const ChannelArnSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._\/\-:]+$/)
  .min(3)
  .max(256)

export type ChannelArn = z.infer<typeof ChannelArnSchema>

export const ChannelNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._\-]+$/)
  .min(3)
  .max(128)

export type ChannelName = z.infer<typeof ChannelNameSchema>

export const SourceSchema = z.string().regex(/.*/).min(1).max(256)

export type Source = z.infer<typeof SourceSchema>

export const DestinationTypeSchema = z.enum(['EVENT_DATA_STORE', 'AWS_SERVICE'])

export type DestinationType = z.infer<typeof DestinationTypeSchema>

export const LocationSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._\/\-:]+$/)
  .min(3)
  .max(1024)

export type Location = z.infer<typeof LocationSchema>

export const DestinationSchema = z
  .object({
    Type: z.intersection(
      DestinationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of destination for events arriving from a channel. For channels used for a CloudTrail Lake integration, the value is <code>EventDataStore</code>. For service-linked channels, the value is <code>AWS_SERVICE</code>. ',
        }),
    ),
    Location: z.intersection(
      LocationSchema,
      z
        .any()
        .meta({
          description:
            ' For channels used for a CloudTrail Lake integration, the location is the ARN of an event data store that receives events from a channel. For service-linked channels, the location is the name of the Amazon Web Services service.',
        }),
    ),
  })
  .meta({ description: 'Contains information about the destination receiving events.' })

export type Destination = z.infer<typeof DestinationSchema>

export const DestinationsSchema = z.array(DestinationSchema).min(1).max(200)

export type Destinations = z.infer<typeof DestinationsSchema>

export const CreateChannelResponseSchema = z.object({
  ChannelArn: z
    .intersection(
      ChannelArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the new channel.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(ChannelNameSchema, z.any().meta({ description: 'The name of the new channel.' }))
    .exactOptional(),
  Source: z
    .intersection(
      SourceSchema,
      z.any().meta({ description: 'The partner or external event source name.' }),
    )
    .exactOptional(),
  Destinations: z
    .intersection(
      DestinationsSchema,
      z
        .any()
        .meta({
          description: 'The event data stores that log the events arriving through the channel.',
        }),
    )
    .exactOptional(),
  Tags: TagsListSchema.exactOptional(),
})

export type CreateChannelResponse = z.infer<typeof CreateChannelResponseSchema>

export const CreateChannelRequestSchema = z.object({
  Name: z.intersection(
    ChannelNameSchema,
    z.any().meta({ description: 'The name of the channel.' }),
  ),
  Source: z.intersection(
    SourceSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the partner or external event source. You cannot change this name after you create the channel. A maximum of one channel is allowed per source.</p> <p> A source can be either <code>Custom</code> for all valid non-Amazon Web Services events, or the name of a partner event source. For information about the source names for available partners, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-event-data-store-integration.html#cloudtrail-lake-partner-information">Additional information about integration partners</a> in the CloudTrail User Guide. </p>',
      }),
  ),
  Destinations: z.intersection(
    DestinationsSchema,
    z
      .any()
      .meta({
        description:
          'One or more event data stores to which events arriving through a channel will be logged.',
      }),
  ),
  Tags: TagsListSchema.exactOptional(),
})

export type CreateChannelRequest = z.infer<typeof CreateChannelRequestSchema>

export const ChannelMaxLimitExceededExceptionSchema = z.any()

export type ChannelMaxLimitExceededException = z.infer<
  typeof ChannelMaxLimitExceededExceptionSchema
>

export const InvalidSourceExceptionSchema = z.any()

export type InvalidSourceException = z.infer<typeof InvalidSourceExceptionSchema>

export const ChannelAlreadyExistsExceptionSchema = z.any()

export type ChannelAlreadyExistsException = z.infer<typeof ChannelAlreadyExistsExceptionSchema>

export const InvalidEventDataStoreCategoryExceptionSchema = z.any()

export type InvalidEventDataStoreCategoryException = z.infer<
  typeof InvalidEventDataStoreCategoryExceptionSchema
>

export const EventDataStoreNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._\-]+$/)
  .min(3)
  .max(128)

export type EventDataStoreName = z.infer<typeof EventDataStoreNameSchema>

export const EventDataStoreStatusSchema = z.enum(['CREATED', 'ENABLED', 'PENDING_DELETION'])

export type EventDataStoreStatus = z.infer<typeof EventDataStoreStatusSchema>

export const SelectorNameSchema = z.string().regex(/.*/).min(0).max(1000)

export type SelectorName = z.infer<typeof SelectorNameSchema>

export const SelectorFieldSchema = z
  .string()
  .regex(/[\w|\d|\.|_]+/)
  .min(1)
  .max(1000)

export type SelectorField = z.infer<typeof SelectorFieldSchema>

export const OperatorValueSchema = z.string().regex(/.+/).min(1).max(2048)

export type OperatorValue = z.infer<typeof OperatorValueSchema>

export const OperatorSchema = z.array(OperatorValueSchema).min(1)

export type Operator = z.infer<typeof OperatorSchema>

export const AdvancedFieldSelectorSchema = z
  .object({
    Field: z.intersection(
      SelectorFieldSchema,
      z
        .any()
        .meta({
          description:
            "<p> A field in a CloudTrail event record on which to filter events to be logged. For event data stores for Config configuration items, Audit Manager evidence, or non-Amazon Web Services events, the field is used only for selecting events as filtering is not supported. </p> <p> For CloudTrail event records, supported fields include <code>readOnly</code>, <code>eventCategory</code>, <code>eventSource</code> (for management events), <code>eventName</code>, <code>resources.type</code>, and <code>resources.ARN</code>. </p> <p> For event data stores for Config configuration items, Audit Manager evidence, or non-Amazon Web Services events, the only supported field is <code>eventCategory</code>. </p> <ul> <li> <p> <b> <code>readOnly</code> </b> - Optional. Can be set to <code>Equals</code> a value of <code>true</code> or <code>false</code>. If you do not add this field, CloudTrail logs both <code>read</code> and <code>write</code> events. A value of <code>true</code> logs only <code>read</code> events. A value of <code>false</code> logs only <code>write</code> events.</p> </li> <li> <p> <b> <code>eventSource</code> </b> - For filtering management events only. This can be set only to <code>NotEquals</code> <code>kms.amazonaws.com</code>.</p> </li> <li> <p> <b> <code>eventName</code> </b> - Can use any operator. You can use it to ﬁlter in or ﬁlter out any data event logged to CloudTrail, such as <code>PutBucket</code> or <code>GetSnapshotBlock</code>. You can have multiple values for this ﬁeld, separated by commas.</p> </li> <li> <p> <b> <code>eventCategory</code> </b> - This is required and must be set to <code>Equals</code>. </p> <ul> <li> <p> For CloudTrail event records, the value must be <code>Management</code> or <code>Data</code>. </p> </li> <li> <p> For Config configuration items, the value must be <code>ConfigurationItem</code>. </p> </li> <li> <p> For Audit Manager evidence, the value must be <code>Evidence</code>. </p> </li> <li> <p> For non-Amazon Web Services events, the value must be <code>ActivityAuditLog</code>. </p> </li> </ul> </li> <li> <p> <b> <code>resources.type</code> </b> - This ﬁeld is required for CloudTrail data events. <code>resources.type</code> can only use the <code>Equals</code> operator, and the value can be one of the following:</p> <ul> <li> <p> <code>AWS::CloudTrail::Channel</code> </p> </li> <li> <p> <code>AWS::S3::Object</code> </p> </li> <li> <p> <code>AWS::Lambda::Function</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Table</code> </p> </li> <li> <p> <code>AWS::S3Outposts::Object</code> </p> </li> <li> <p> <code>AWS::ManagedBlockchain::Node</code> </p> </li> <li> <p> <code>AWS::S3ObjectLambda::AccessPoint</code> </p> </li> <li> <p> <code>AWS::EC2::Snapshot</code> </p> </li> <li> <p> <code>AWS::S3::AccessPoint</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Stream</code> </p> </li> <li> <p> <code>AWS::Glue::Table</code> </p> </li> <li> <p> <code>AWS::FinSpace::Environment</code> </p> </li> <li> <p> <code>AWS::SageMaker::ExperimentTrialComponent</code> </p> </li> <li> <p> <code>AWS::SageMaker::FeatureGroup</code> </p> </li> </ul> <p> You can have only one <code>resources.type</code> ﬁeld per selector. To log data events on more than one resource type, add another selector.</p> </li> <li> <p> <b> <code>resources.ARN</code> </b> - You can use any operator with <code>resources.ARN</code>, but if you use <code>Equals</code> or <code>NotEquals</code>, the value must exactly match the ARN of a valid resource of the type you've speciﬁed in the template as the value of resources.type. For example, if resources.type equals <code>AWS::S3::Object</code>, the ARN must be in one of the following formats. To log all data events for all objects in a specific S3 bucket, use the <code>StartsWith</code> operator, and include only the bucket ARN as the matching value.</p> <p>The trailing slash is intentional; do not exclude it. Replace the text between less than and greater than symbols (&lt;&gt;) with resource-specific information. </p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3:::&lt;bucket_name&gt;/</code> </p> </li> <li> <p> <code>arn:&lt;partition&gt;:s3:::&lt;bucket_name&gt;/&lt;object_path&gt;/</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3::AccessPoint</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in one of the following formats. To log events on all objects in an S3 access point, we recommend that you use only the access point ARN, don’t include the object path, and use the <code>StartsWith</code> or <code>NotStartsWith</code> operators.</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;</code> </p> </li> <li> <p> <code>arn:&lt;partition&gt;:s3:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;/object/&lt;object_path&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::Lambda::Function</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:lambda:&lt;region&gt;:&lt;account_ID&gt;:function:&lt;function_name&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::DynamoDB::Table</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:dynamodb:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;table_name&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::CloudTrail::Channel</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:cloudtrail:&lt;region&gt;:&lt;account_ID&gt;:channel/&lt;channel_UUID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3Outposts::Object</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3-outposts:&lt;region&gt;:&lt;account_ID&gt;:&lt;object_path&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::ManagedBlockchain::Node</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:managedblockchain:&lt;region&gt;:&lt;account_ID&gt;:nodes/&lt;node_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3ObjectLambda::AccessPoint</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3-object-lambda:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::EC2::Snapshot</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:ec2:&lt;region&gt;::snapshot/&lt;snapshot_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::DynamoDB::Stream</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:dynamodb:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;table_name&gt;/stream/&lt;date_time&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::Glue::Table</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:glue:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;database_name&gt;/&lt;table_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::FinSpace::Environment</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:finspace:&lt;region&gt;:&lt;account_ID&gt;:environment/&lt;environment_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::SageMaker::ExperimentTrialComponent</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:sagemaker:&lt;region&gt;:&lt;account_ID&gt;:experiment-trial-component/&lt;experiment_trial_component_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::SageMaker::FeatureGroup</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:sagemaker:&lt;region&gt;:&lt;account_ID&gt;:feature-group/&lt;feature_group_name&gt;</code> </p> </li> </ul> </li> </ul>",
        }),
    ),
    Equals: z
      .intersection(
        OperatorSchema,
        z
          .any()
          .meta({
            description:
              ' An operator that includes events that match the exact value of the event record field specified as the value of <code>Field</code>. This is the only valid operator that you can use with the <code>readOnly</code>, <code>eventCategory</code>, and <code>resources.type</code> fields.',
          }),
      )
      .exactOptional(),
    StartsWith: z
      .intersection(
        OperatorSchema,
        z
          .any()
          .meta({
            description:
              'An operator that includes events that match the first few characters of the event record field specified as the value of <code>Field</code>.',
          }),
      )
      .exactOptional(),
    EndsWith: z
      .intersection(
        OperatorSchema,
        z
          .any()
          .meta({
            description:
              'An operator that includes events that match the last few characters of the event record field specified as the value of <code>Field</code>.',
          }),
      )
      .exactOptional(),
    NotEquals: z
      .intersection(
        OperatorSchema,
        z
          .any()
          .meta({
            description:
              ' An operator that excludes events that match the exact value of the event record field specified as the value of <code>Field</code>. ',
          }),
      )
      .exactOptional(),
    NotStartsWith: z
      .intersection(
        OperatorSchema,
        z
          .any()
          .meta({
            description:
              ' An operator that excludes events that match the first few characters of the event record field specified as the value of <code>Field</code>. ',
          }),
      )
      .exactOptional(),
    NotEndsWith: z
      .intersection(
        OperatorSchema,
        z
          .any()
          .meta({
            description:
              ' An operator that excludes events that match the last few characters of the event record field specified as the value of <code>Field</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A single selector statement in an advanced event selector.' })

export type AdvancedFieldSelector = z.infer<typeof AdvancedFieldSelectorSchema>

export const AdvancedFieldSelectorsSchema = z.array(AdvancedFieldSelectorSchema).min(1)

export type AdvancedFieldSelectors = z.infer<typeof AdvancedFieldSelectorsSchema>

export const AdvancedEventSelectorSchema = z
  .object({
    Name: z
      .intersection(
        SelectorNameSchema,
        z
          .any()
          .meta({
            description:
              'An optional, descriptive name for an advanced event selector, such as "Log data events for only two S3 buckets".',
          }),
      )
      .exactOptional(),
    FieldSelectors: z.intersection(
      AdvancedFieldSelectorsSchema,
      z
        .any()
        .meta({ description: 'Contains all selector statements in an advanced event selector.' }),
    ),
  })
  .meta({
    description:
      '<p>Advanced event selectors let you create fine-grained selectors for the following CloudTrail event record ﬁelds. They help you control costs by logging only those events that are important to you. For more information about advanced event selectors, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails</a> in the <i>CloudTrail User Guide</i>.</p> <ul> <li> <p> <code>readOnly</code> </p> </li> <li> <p> <code>eventSource</code> </p> </li> <li> <p> <code>eventName</code> </p> </li> <li> <p> <code>eventCategory</code> </p> </li> <li> <p> <code>resources.type</code> </p> </li> <li> <p> <code>resources.ARN</code> </p> </li> </ul> <p>You cannot apply both event selectors and advanced event selectors to a trail.</p>',
  })

export type AdvancedEventSelector = z.infer<typeof AdvancedEventSelectorSchema>

export const AdvancedEventSelectorsSchema = z.array(AdvancedEventSelectorSchema)

export type AdvancedEventSelectors = z.infer<typeof AdvancedEventSelectorsSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const RetentionPeriodSchema = z.int().min(7).max(2557)

export type RetentionPeriod = z.infer<typeof RetentionPeriodSchema>

export const TerminationProtectionEnabledSchema = z.boolean()

export type TerminationProtectionEnabled = z.infer<typeof TerminationProtectionEnabledSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const EventDataStoreKmsKeyIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._\/\-:]+$/)
  .min(1)
  .max(350)

export type EventDataStoreKmsKeyId = z.infer<typeof EventDataStoreKmsKeyIdSchema>

export const CreateEventDataStoreResponseSchema = z.object({
  EventDataStoreArn: z
    .intersection(
      EventDataStoreArnSchema,
      z.any().meta({ description: 'The ARN of the event data store.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      EventDataStoreNameSchema,
      z.any().meta({ description: 'The name of the event data store.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      EventDataStoreStatusSchema,
      z.any().meta({ description: 'The status of event data store creation.' }),
    )
    .exactOptional(),
  AdvancedEventSelectors: z
    .intersection(
      AdvancedEventSelectorsSchema,
      z
        .any()
        .meta({
          description:
            'The advanced event selectors that were used to select the events for the data store.',
        }),
    )
    .exactOptional(),
  MultiRegionEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the event data store collects events from all regions, or only from the region in which it was created.',
        }),
    )
    .exactOptional(),
  OrganizationEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
        }),
    )
    .exactOptional(),
  RetentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z.any().meta({ description: 'The retention period of an event data store, in days.' }),
    )
    .exactOptional(),
  TerminationProtectionEnabled: z
    .intersection(
      TerminationProtectionEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether termination protection is enabled for the event data store.',
        }),
    )
    .exactOptional(),
  TagsList: TagsListSchema.exactOptional(),
  CreatedTimestamp: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({ description: 'The timestamp that shows when the event data store was created.' }),
    )
    .exactOptional(),
  UpdatedTimestamp: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp that shows when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
        }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      EventDataStoreKmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
    )
    .exactOptional(),
})

export type CreateEventDataStoreResponse = z.infer<typeof CreateEventDataStoreResponseSchema>

export const CreateEventDataStoreRequestSchema = z.object({
  Name: z.intersection(
    EventDataStoreNameSchema,
    z.any().meta({ description: 'The name of the event data store.' }),
  ),
  AdvancedEventSelectors: z
    .intersection(
      AdvancedEventSelectorsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The advanced event selectors to use to select the events for the data store. You can configure up to five advanced event selectors for each event data store.</p> <p> For more information about how to use advanced event selectors to log CloudTrail events, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html#creating-data-event-selectors-advanced">Log events by using advanced event selectors</a> in the CloudTrail User Guide.</p> <p>For more information about how to use advanced event selectors to include Config configuration items in your event data store, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-lake-cli.html#lake-cli-create-eds-config">Create an event data store for Config configuration items</a> in the CloudTrail User Guide.</p> <p>For more information about how to use advanced event selectors to include non-Amazon Web Services events in your event data store, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-lake-cli.html#lake-cli-create-integration">Create an integration to log events from outside Amazon Web Services</a> in the CloudTrail User Guide.</p>',
        }),
    )
    .exactOptional(),
  MultiRegionEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the event data store includes events from all regions, or only from the region in which the event data store is created.',
        }),
    )
    .exactOptional(),
  OrganizationEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether an event data store collects events logged for an organization in Organizations.',
        }),
    )
    .exactOptional(),
  RetentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z
        .any()
        .meta({
          description:
            'The retention period of the event data store, in days. You can set a retention period of up to 2557 days, the equivalent of seven years.',
        }),
    )
    .exactOptional(),
  TerminationProtectionEnabled: z
    .intersection(
      TerminationProtectionEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether termination protection is enabled for the event data store. If termination protection is enabled, you cannot delete the event data store until termination protection is disabled.',
        }),
    )
    .exactOptional(),
  TagsList: TagsListSchema.exactOptional(),
  KmsKeyId: z
    .intersection(
      EventDataStoreKmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the KMS key ID to use to encrypt the events delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <important> <p>Disabling or deleting the KMS key, or removing CloudTrail permissions on the key, prevents CloudTrail from logging events to the event data store, and prevents users from querying the data in the event data store that was encrypted with the key. After you associate an event data store with a KMS key, the KMS key cannot be removed or changed. Before you disable or delete a KMS key that you are using with an event data store, delete or back up your event data store.</p> </important> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateEventDataStoreRequest = z.infer<typeof CreateEventDataStoreRequestSchema>

export const EventDataStoreAlreadyExistsExceptionSchema = z.any()

export type EventDataStoreAlreadyExistsException = z.infer<
  typeof EventDataStoreAlreadyExistsExceptionSchema
>

export const EventDataStoreMaxLimitExceededExceptionSchema = z.any()

export type EventDataStoreMaxLimitExceededException = z.infer<
  typeof EventDataStoreMaxLimitExceededExceptionSchema
>

export const InvalidEventSelectorsExceptionSchema = z.any()

export type InvalidEventSelectorsException = z.infer<typeof InvalidEventSelectorsExceptionSchema>

export const InsufficientEncryptionPolicyExceptionSchema = z.any()

export type InsufficientEncryptionPolicyException = z.infer<
  typeof InsufficientEncryptionPolicyExceptionSchema
>

export const InvalidKmsKeyIdExceptionSchema = z.any()

export type InvalidKmsKeyIdException = z.infer<typeof InvalidKmsKeyIdExceptionSchema>

export const KmsKeyNotFoundExceptionSchema = z.any()

export type KmsKeyNotFoundException = z.infer<typeof KmsKeyNotFoundExceptionSchema>

export const KmsExceptionSchema = z.any()

export type KmsException = z.infer<typeof KmsExceptionSchema>

export const CloudTrailAccessNotEnabledExceptionSchema = z.any()

export type CloudTrailAccessNotEnabledException = z.infer<
  typeof CloudTrailAccessNotEnabledExceptionSchema
>

export const InsufficientDependencyServiceAccessPermissionExceptionSchema = z.any()

export type InsufficientDependencyServiceAccessPermissionException = z.infer<
  typeof InsufficientDependencyServiceAccessPermissionExceptionSchema
>

export const OrganizationsNotInUseExceptionSchema = z.any()

export type OrganizationsNotInUseException = z.infer<typeof OrganizationsNotInUseExceptionSchema>

export const OrganizationNotInAllFeaturesModeExceptionSchema = z.any()

export type OrganizationNotInAllFeaturesModeException = z.infer<
  typeof OrganizationNotInAllFeaturesModeExceptionSchema
>

export const CreateTrailResponseSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Specifies the name of the trail.' }))
      .exactOptional(),
    S3BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the Amazon S3 bucket designated for publishing log files.',
          }),
      )
      .exactOptional(),
    S3KeyPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>.',
          }),
      )
      .exactOptional(),
    SnsTopicName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'This field is no longer in use. Use SnsTopicARN.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    SnsTopicARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The format of a topic ARN is:</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
          }),
      )
      .exactOptional(),
    IncludeGlobalServiceEvents: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
          }),
      )
      .exactOptional(),
    IsMultiRegionTrail: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the trail exists in one region or in all regions.',
          }),
      )
      .exactOptional(),
    TrailARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the ARN of the trail that was created. The format of a trail ARN is:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
          }),
      )
      .exactOptional(),
    LogFileValidationEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Specifies whether log file integrity validation is enabled.' }),
      )
      .exactOptional(),
    CloudWatchLogsLogGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon Resource Name (ARN) of the log group to which CloudTrail logs will be delivered.',
          }),
      )
      .exactOptional(),
    CloudWatchLogsRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
          }),
      )
      .exactOptional(),
    IsOrganizationTrail: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the trail is an organization trail.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  })

export type CreateTrailResponse = z.infer<typeof CreateTrailResponseSchema>

export const CreateTrailRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the name of the trail. The name must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul>',
        }),
    ),
    S3BucketName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the name of the Amazon S3 bucket designated for publishing log files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
        }),
    ),
    S3KeyPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
          }),
      )
      .exactOptional(),
    SnsTopicName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.',
          }),
      )
      .exactOptional(),
    IncludeGlobalServiceEvents: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
          }),
      )
      .exactOptional(),
    IsMultiRegionTrail: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the trail is created in the current region or in all regions. The default is false, which creates a trail only in the region where you are signed in. As a best practice, consider creating trails that log events in all regions.',
          }),
      )
      .exactOptional(),
    EnableLogFileValidation: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether log file integrity validation is enabled. The default is false.</p> <note> <p>When you disable log file integrity validation, the chain of digest files is broken after one hour. CloudTrail does not create digest files for log files that were delivered during a period in which log file integrity validation was disabled. For example, if you enable log file integrity validation at noon on January 1, disable it at noon on January 2, and re-enable it at noon on January 10, digest files will not be created for the log files delivered from noon on January 2 to noon on January 10. The same applies whenever you stop CloudTrail logging or delete a trail.</p> </note>',
          }),
      )
      .exactOptional(),
    CloudWatchLogsLogGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered. You must use a log group that exists in your account.</p> <p>Not required unless you specify <code>CloudWatchLogsRoleArn</code>.</p>',
          }),
      )
      .exactOptional(),
    CloudWatchLogsRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group. You must use a role that exists in your account.",
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    IsOrganizationTrail: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the trail is created for all accounts in an organization in Organizations, or only for the current Amazon Web Services account. The default is false, and cannot be true unless the call is made on behalf of an Amazon Web Services account that is the management account or delegated administrator account for an organization in Organizations.',
          }),
      )
      .exactOptional(),
    TagsList: TagsListSchema.exactOptional(),
  })
  .meta({ description: 'Specifies the settings for each trail.' })

export type CreateTrailRequest = z.infer<typeof CreateTrailRequestSchema>

export const MaximumNumberOfTrailsExceededExceptionSchema = z.any()

export type MaximumNumberOfTrailsExceededException = z.infer<
  typeof MaximumNumberOfTrailsExceededExceptionSchema
>

export const TrailAlreadyExistsExceptionSchema = z.any()

export type TrailAlreadyExistsException = z.infer<typeof TrailAlreadyExistsExceptionSchema>

export const S3BucketDoesNotExistExceptionSchema = z.any()

export type S3BucketDoesNotExistException = z.infer<typeof S3BucketDoesNotExistExceptionSchema>

export const InsufficientS3BucketPolicyExceptionSchema = z.any()

export type InsufficientS3BucketPolicyException = z.infer<
  typeof InsufficientS3BucketPolicyExceptionSchema
>

export const InsufficientSnsTopicPolicyExceptionSchema = z.any()

export type InsufficientSnsTopicPolicyException = z.infer<
  typeof InsufficientSnsTopicPolicyExceptionSchema
>

export const InvalidS3BucketNameExceptionSchema = z.any()

export type InvalidS3BucketNameException = z.infer<typeof InvalidS3BucketNameExceptionSchema>

export const InvalidS3PrefixExceptionSchema = z.any()

export type InvalidS3PrefixException = z.infer<typeof InvalidS3PrefixExceptionSchema>

export const InvalidSnsTopicNameExceptionSchema = z.any()

export type InvalidSnsTopicNameException = z.infer<typeof InvalidSnsTopicNameExceptionSchema>

export const TrailNotProvidedExceptionSchema = z.any()

export type TrailNotProvidedException = z.infer<typeof TrailNotProvidedExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = z.any()

export type InvalidParameterCombinationException = z.infer<
  typeof InvalidParameterCombinationExceptionSchema
>

export const KmsKeyDisabledExceptionSchema = z.any()

export type KmsKeyDisabledException = z.infer<typeof KmsKeyDisabledExceptionSchema>

export const InvalidCloudWatchLogsLogGroupArnExceptionSchema = z.any()

export type InvalidCloudWatchLogsLogGroupArnException = z.infer<
  typeof InvalidCloudWatchLogsLogGroupArnExceptionSchema
>

export const InvalidCloudWatchLogsRoleArnExceptionSchema = z.any()

export type InvalidCloudWatchLogsRoleArnException = z.infer<
  typeof InvalidCloudWatchLogsRoleArnExceptionSchema
>

export const CloudWatchLogsDeliveryUnavailableExceptionSchema = z.any()

export type CloudWatchLogsDeliveryUnavailableException = z.infer<
  typeof CloudWatchLogsDeliveryUnavailableExceptionSchema
>

export const CloudTrailInvalidClientTokenIdExceptionSchema = z.any()

export type CloudTrailInvalidClientTokenIdException = z.infer<
  typeof CloudTrailInvalidClientTokenIdExceptionSchema
>

export const DeleteChannelResponseSchema = z.object({})

export type DeleteChannelResponse = z.infer<typeof DeleteChannelResponseSchema>

export const DeleteChannelRequestSchema = z.object({
  Channel: z.intersection(
    ChannelArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN or the <code>UUID</code> value of the channel that you want to delete.',
      }),
  ),
})

export type DeleteChannelRequest = z.infer<typeof DeleteChannelRequestSchema>

export const ChannelARNInvalidExceptionSchema = z.any()

export type ChannelARNInvalidException = z.infer<typeof ChannelARNInvalidExceptionSchema>

export const DeleteEventDataStoreResponseSchema = z.object({})

export type DeleteEventDataStoreResponse = z.infer<typeof DeleteEventDataStoreResponseSchema>

export const DeleteEventDataStoreRequestSchema = z.object({
  EventDataStore: z.intersection(
    EventDataStoreArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN (or the ID suffix of the ARN) of the event data store to delete.',
      }),
  ),
})

export type DeleteEventDataStoreRequest = z.infer<typeof DeleteEventDataStoreRequestSchema>

export const EventDataStoreTerminationProtectedExceptionSchema = z.any()

export type EventDataStoreTerminationProtectedException = z.infer<
  typeof EventDataStoreTerminationProtectedExceptionSchema
>

export const EventDataStoreHasOngoingImportExceptionSchema = z.any()

export type EventDataStoreHasOngoingImportException = z.infer<
  typeof EventDataStoreHasOngoingImportExceptionSchema
>

export const ChannelExistsForEDSExceptionSchema = z.any()

export type ChannelExistsForEDSException = z.infer<typeof ChannelExistsForEDSExceptionSchema>

export const DeleteResourcePolicyResponseSchema = z.object({})

export type DeleteResourcePolicyResponse = z.infer<typeof DeleteResourcePolicyResponseSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._\/\-:]+$/)
  .min(3)
  .max(256)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const DeleteResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          " The Amazon Resource Name (ARN) of the CloudTrail channel you're deleting the resource-based policy from. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ",
      }),
  ),
})

export type DeleteResourcePolicyRequest = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const ResourceARNNotValidExceptionSchema = z.any()

export type ResourceARNNotValidException = z.infer<typeof ResourceARNNotValidExceptionSchema>

export const ResourcePolicyNotFoundExceptionSchema = z.any()

export type ResourcePolicyNotFoundException = z.infer<typeof ResourcePolicyNotFoundExceptionSchema>

export const DeleteTrailResponseSchema = z
  .object({})
  .meta({
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  })

export type DeleteTrailResponse = z.infer<typeof DeleteTrailResponseSchema>

export const DeleteTrailRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the name or the CloudTrail ARN of the trail to be deleted. The following is the format of a trail ARN. <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> ',
        }),
    ),
  })
  .meta({ description: 'The request that specifies the name of a trail to delete.' })

export type DeleteTrailRequest = z.infer<typeof DeleteTrailRequestSchema>

export const TrailNotFoundExceptionSchema = z.any()

export type TrailNotFoundException = z.infer<typeof TrailNotFoundExceptionSchema>

export const InvalidHomeRegionExceptionSchema = z.any()

export type InvalidHomeRegionException = z.infer<typeof InvalidHomeRegionExceptionSchema>

export const DeregisterOrganizationDelegatedAdminResponseSchema = z
  .object({})
  .meta({
    description: 'Returns the following response if successful. Otherwise, returns an error.',
  })

export type DeregisterOrganizationDelegatedAdminResponse = z.infer<
  typeof DeregisterOrganizationDelegatedAdminResponseSchema
>

export const AccountIdSchema = z.string().regex(/\d+/).min(12).max(16)

export type AccountId = z.infer<typeof AccountIdSchema>

export const DeregisterOrganizationDelegatedAdminRequestSchema = z
  .object({
    DelegatedAdminAccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'A delegated administrator account ID. This is a member account in an organization that is currently designated as a delegated administrator.',
        }),
    ),
  })
  .meta({
    description:
      'Removes CloudTrail delegated administrator permissions from a specified member account in an organization that is currently designated as a delegated administrator.',
  })

export type DeregisterOrganizationDelegatedAdminRequest = z.infer<
  typeof DeregisterOrganizationDelegatedAdminRequestSchema
>

export const AccountNotFoundExceptionSchema = z.any()

export type AccountNotFoundException = z.infer<typeof AccountNotFoundExceptionSchema>

export const AccountNotRegisteredExceptionSchema = z.any()

export type AccountNotRegisteredException = z.infer<typeof AccountNotRegisteredExceptionSchema>

export const NotOrganizationManagementAccountExceptionSchema = z.any()

export type NotOrganizationManagementAccountException = z.infer<
  typeof NotOrganizationManagementAccountExceptionSchema
>

export const QueryStatementSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .min(1)
  .max(10000)

export type QueryStatement = z.infer<typeof QueryStatementSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const QueryStatisticsForDescribeQuerySchema = z
  .object({
    EventsMatched: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of events that matched a query.' }),
      )
      .exactOptional(),
    EventsScanned: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The number of events that the query scanned in the event data store.',
          }),
      )
      .exactOptional(),
    BytesScanned: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total bytes that the query scanned in the event data store. This value matches the number of bytes for which your account is billed for the query, unless the query is still running.',
          }),
      )
      .exactOptional(),
    ExecutionTimeInMillis: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: "The query's run time, in milliseconds." }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(DateSchema, z.any().meta({ description: 'The creation time of the query.' }))
      .exactOptional(),
  })
  .meta({
    description:
      "Gets metadata about a query, including the number of events that were matched, the total number of events scanned, the query run time in milliseconds, and the query's creation time.",
  })

export type QueryStatisticsForDescribeQuery = z.infer<typeof QueryStatisticsForDescribeQuerySchema>

export const ErrorMessageSchema = z.string().regex(/.*/).min(4).max(1000)

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const DeliveryS3UriSchema = z
  .string()
  .regex(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/)
  .max(1024)

export type DeliveryS3Uri = z.infer<typeof DeliveryS3UriSchema>

export const DeliveryStatusSchema = z.enum([
  'SUCCESS',
  'FAILED',
  'FAILED_SIGNING_FILE',
  'PENDING',
  'RESOURCE_NOT_FOUND',
  'ACCESS_DENIED',
  'ACCESS_DENIED_SIGNING_FILE',
  'CANCELLED',
  'UNKNOWN',
])

export type DeliveryStatus = z.infer<typeof DeliveryStatusSchema>

export const DescribeQueryResponseSchema = z.object({
  QueryId: z
    .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the query.' }))
    .exactOptional(),
  QueryString: z
    .intersection(QueryStatementSchema, z.any().meta({ description: 'The SQL code of a query.' }))
    .exactOptional(),
  QueryStatus: z
    .intersection(
      QueryStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of a query. Values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code> ',
        }),
    )
    .exactOptional(),
  QueryStatistics: z
    .intersection(
      QueryStatisticsForDescribeQuerySchema,
      z
        .any()
        .meta({
          description:
            "Metadata about a query, including the number of events that were matched, the total number of events scanned, the query run time in milliseconds, and the query's creation time.",
        }),
    )
    .exactOptional(),
  ErrorMessage: z
    .intersection(
      ErrorMessageSchema,
      z.any().meta({ description: 'The error message returned if a query failed.' }),
    )
    .exactOptional(),
  DeliveryS3Uri: z
    .intersection(
      DeliveryS3UriSchema,
      z
        .any()
        .meta({
          description:
            'The URI for the S3 bucket where CloudTrail delivered query results, if applicable.',
        }),
    )
    .exactOptional(),
  DeliveryStatus: z
    .intersection(DeliveryStatusSchema, z.any().meta({ description: 'The delivery status.' }))
    .exactOptional(),
})

export type DescribeQueryResponse = z.infer<typeof DescribeQueryResponseSchema>

export const DescribeQueryRequestSchema = z.object({
  EventDataStore: z
    .intersection(
      EventDataStoreArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN (or the ID suffix of the ARN) of an event data store on which the specified query was run.EventDataStore is no longer required by DescribeQueryRequest',
          deprecated: true,
        }),
    )
    .exactOptional(),
  QueryId: z.intersection(UUIDSchema, z.any().meta({ description: 'The query ID.' })),
})

export type DescribeQueryRequest = z.infer<typeof DescribeQueryRequestSchema>

export const TrailSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Name of the trail set by calling <a>CreateTrail</a>. The maximum length is 128 characters.',
          }),
      )
      .exactOptional(),
    S3BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Name of the Amazon S3 bucket into which CloudTrail delivers your trail files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
          }),
      )
      .exactOptional(),
    S3KeyPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
          }),
      )
      .exactOptional(),
    SnsTopicName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'This field is no longer in use. Use SnsTopicARN.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    SnsTopicARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The following is the format of a topic ARN.</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
          }),
      )
      .exactOptional(),
    IncludeGlobalServiceEvents: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set to <b>True</b> to include Amazon Web Services API calls from Amazon Web Services global services such as IAM. Otherwise, <b>False</b>.',
          }),
      )
      .exactOptional(),
    IsMultiRegionTrail: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the trail exists only in one region or exists in all regions.',
          }),
      )
      .exactOptional(),
    HomeRegion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The region in which the trail was created.' }),
      )
      .exactOptional(),
    TrailARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the ARN of the trail. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
          }),
      )
      .exactOptional(),
    LogFileValidationEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether log file validation is enabled.' }),
      )
      .exactOptional(),
    CloudWatchLogsLogGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered.',
          }),
      )
      .exactOptional(),
    CloudWatchLogsRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the KMS key ID that encrypts the logs delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
          }),
      )
      .exactOptional(),
    HasCustomEventSelectors: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies if the trail has custom event selectors.' }),
      )
      .exactOptional(),
    HasInsightSelectors: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether a trail has insight types specified in an <code>InsightSelector</code> list.',
          }),
      )
      .exactOptional(),
    IsOrganizationTrail: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the trail is an organization trail.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The settings for a trail.' })

export type Trail = z.infer<typeof TrailSchema>

export const TrailListSchema = z.array(TrailSchema)

export type TrailList = z.infer<typeof TrailListSchema>

export const DescribeTrailsResponseSchema = z
  .object({
    trailList: z
      .intersection(
        TrailListSchema,
        z
          .any()
          .meta({
            description:
              "The list of trail objects. Trail objects with string values are only returned if values for the objects exist in a trail's configuration. For example, <code>SNSTopicName</code> and <code>SNSTopicARN</code> are only returned in results if a trail is configured to send SNS notifications. Similarly, <code>KMSKeyId</code> only appears in results if a trail's log files are encrypted with KMS customer managed keys.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  })

export type DescribeTrailsResponse = z.infer<typeof DescribeTrailsResponseSchema>

export const TrailNameListSchema = z.array(StringSchema)

export type TrailNameList = z.infer<typeof TrailNameListSchema>

export const DescribeTrailsRequestSchema = z
  .object({
    trailNameList: z
      .intersection(
        TrailNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies a list of trail names, trail ARNs, or both, of the trails to describe. The format of a trail ARN is:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>If an empty list is specified, information for the trail in the current region is returned.</p> <ul> <li> <p>If an empty list is specified and <code>IncludeShadowTrails</code> is false, then information for all trails in the current region is returned.</p> </li> <li> <p>If an empty list is specified and IncludeShadowTrails is null or true, then information for all trails in the current region and any associated shadow trails in other regions is returned.</p> </li> </ul> <note> <p>If one or more trail names are specified, information is returned only if the names match the names of trails belonging only to the current region and current account. To return information about a trail in another region, you must specify its trail ARN.</p> </note>',
          }),
      )
      .exactOptional(),
    includeShadowTrails: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to include shadow trails in the response. A shadow trail is the replication in a region of a trail that was created in a different region, or in the case of an organization trail, the replication of an organization trail in member accounts. If you do not include shadow trails, organization trails in a member account and region replication trails will not be returned. The default is true.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about the trail.' })

export type DescribeTrailsRequest = z.infer<typeof DescribeTrailsRequestSchema>

export const SourceConfigSchema = z
  .object({
    ApplyToAllRegions: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies whether the channel applies to a single region or to all regions.',
          }),
      )
      .exactOptional(),
    AdvancedEventSelectors: z
      .intersection(
        AdvancedEventSelectorsSchema,
        z
          .any()
          .meta({
            description: ' The advanced event selectors that are configured for the channel.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Contains configuration information about the channel. ' })

export type SourceConfig = z.infer<typeof SourceConfigSchema>

export const IngestionStatusSchema = z
  .object({
    LatestIngestionSuccessTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time stamp of the most recent successful ingestion of events for the channel.',
          }),
      )
      .exactOptional(),
    LatestIngestionSuccessEventID: z
      .intersection(
        UUIDSchema,
        z
          .any()
          .meta({ description: 'The event ID of the most recent successful ingestion of events.' }),
      )
      .exactOptional(),
    LatestIngestionErrorCode: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({ description: 'The error code for the most recent failure to ingest events.' }),
      )
      .exactOptional(),
    LatestIngestionAttemptTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The time stamp of the most recent attempt to ingest events on the channel.',
          }),
      )
      .exactOptional(),
    LatestIngestionAttemptEventID: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: 'The event ID of the most recent attempt to ingest events.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A table showing information about the most recent successful and failed attempts to ingest events.',
  })

export type IngestionStatus = z.infer<typeof IngestionStatusSchema>

export const GetChannelResponseSchema = z.object({
  ChannelArn: z
    .intersection(
      ChannelArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of an channel returned by a <code>GetChannel</code> request.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      ChannelNameSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the CloudTrail channel. For service-linked channels, the name is <code>aws-service-channel/service-name/custom-suffix</code> where <code>service-name</code> represents the name of the Amazon Web Services service that created the channel and <code>custom-suffix</code> represents the suffix generated by the Amazon Web Services service. ',
        }),
    )
    .exactOptional(),
  Source: z
    .intersection(
      SourceSchema,
      z.any().meta({ description: 'The source for the CloudTrail channel.' }),
    )
    .exactOptional(),
  SourceConfig: z
    .intersection(
      SourceConfigSchema,
      z
        .any()
        .meta({
          description:
            ' Provides information about the advanced event selectors configured for the channel, and whether the channel applies to all regions or a single region. ',
        }),
    )
    .exactOptional(),
  Destinations: z
    .intersection(
      DestinationsSchema,
      z
        .any()
        .meta({
          description:
            'The destinations for the channel. For channels created for integrations, the destinations are the event data stores that log events arriving through the channel. For service-linked channels, the destination is the Amazon Web Services service that created the service-linked channel to receive events.',
        }),
    )
    .exactOptional(),
  IngestionStatus: z
    .intersection(
      IngestionStatusSchema,
      z
        .any()
        .meta({
          description:
            'A table showing information about the most recent successful and failed attempts to ingest events.',
        }),
    )
    .exactOptional(),
})

export type GetChannelResponse = z.infer<typeof GetChannelResponseSchema>

export const GetChannelRequestSchema = z.object({
  Channel: z.intersection(
    ChannelArnSchema,
    z.any().meta({ description: 'The ARN or <code>UUID</code> of a channel.' }),
  ),
})

export type GetChannelRequest = z.infer<typeof GetChannelRequestSchema>

export const GetEventDataStoreResponseSchema = z.object({
  EventDataStoreArn: z
    .intersection(
      EventDataStoreArnSchema,
      z.any().meta({ description: 'The event data store Amazon Resource Number (ARN).' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      EventDataStoreNameSchema,
      z.any().meta({ description: 'The name of the event data store.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      EventDataStoreStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of an event data store. Values can be <code>ENABLED</code> and <code>PENDING_DELETION</code>.',
        }),
    )
    .exactOptional(),
  AdvancedEventSelectors: z
    .intersection(
      AdvancedEventSelectorsSchema,
      z
        .any()
        .meta({
          description: 'The advanced event selectors used to select events for the data store.',
        }),
    )
    .exactOptional(),
  MultiRegionEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.',
        }),
    )
    .exactOptional(),
  OrganizationEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
        }),
    )
    .exactOptional(),
  RetentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z.any().meta({ description: 'The retention period of the event data store, in days.' }),
    )
    .exactOptional(),
  TerminationProtectionEnabled: z
    .intersection(
      TerminationProtectionEnabledSchema,
      z.any().meta({ description: 'Indicates that termination protection is enabled.' }),
    )
    .exactOptional(),
  CreatedTimestamp: z
    .intersection(
      DateSchema,
      z.any().meta({ description: "The timestamp of the event data store's creation." }),
    )
    .exactOptional(),
  UpdatedTimestamp: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            'Shows the time that an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
        }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      EventDataStoreKmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
    )
    .exactOptional(),
})

export type GetEventDataStoreResponse = z.infer<typeof GetEventDataStoreResponseSchema>

export const GetEventDataStoreRequestSchema = z.object({
  EventDataStore: z.intersection(
    EventDataStoreArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN (or ID suffix of the ARN) of the event data store about which you want information.',
      }),
  ),
})

export type GetEventDataStoreRequest = z.infer<typeof GetEventDataStoreRequestSchema>

export const ReadWriteTypeSchema = z.enum(['ReadOnly', 'WriteOnly', 'All'])

export type ReadWriteType = z.infer<typeof ReadWriteTypeSchema>

export const DataResourceValuesSchema = z.array(StringSchema)

export type DataResourceValues = z.infer<typeof DataResourceValuesSchema>

export const DataResourceSchema = z
  .object({
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The resource type in which you want to log data events. You can specify the following <i>basic</i> event selector resource types:</p> <ul> <li> <p> <code>AWS::S3::Object</code> </p> </li> <li> <p> <code>AWS::Lambda::Function</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Table</code> </p> </li> </ul> <p>The following resource types are also available through <i>advanced</i> event selectors. Basic event selector resource types are valid in advanced event selectors, but advanced event selector resource types are not valid in basic event selectors. For more information, see <a>AdvancedFieldSelector$Field</a>.</p> <ul> <li> <p> <code>AWS::CloudTrail::Channel</code> </p> </li> <li> <p> <code>AWS::S3Outposts::Object</code> </p> </li> <li> <p> <code>AWS::ManagedBlockchain::Node</code> </p> </li> <li> <p> <code>AWS::S3ObjectLambda::AccessPoint</code> </p> </li> <li> <p> <code>AWS::EC2::Snapshot</code> </p> </li> <li> <p> <code>AWS::S3::AccessPoint</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Stream</code> </p> </li> <li> <p> <code>AWS::Glue::Table</code> </p> </li> <li> <p> <code>AWS::FinSpace::Environment</code> </p> </li> <li> <p> <code>AWS::SageMaker::ExperimentTrialComponent</code> </p> </li> <li> <p> <code>AWS::SageMaker::FeatureGroup</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        DataResourceValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of Amazon Resource Name (ARN) strings or partial ARN strings for the specified objects.</p> <ul> <li> <p>To log data events for all objects in all S3 buckets in your Amazon Web Services account, specify the prefix as <code>arn:aws:s3</code>.</p> <note> <p>This also enables logging of data event activity performed by any user or role in your Amazon Web Services account, even if that activity is performed on a bucket that belongs to another Amazon Web Services account.</p> </note> </li> <li> <p>To log data events for all objects in an S3 bucket, specify the bucket and an empty object prefix such as <code>arn:aws:s3:::bucket-1/</code>. The trail logs data events for all objects in this S3 bucket.</p> </li> <li> <p>To log data events for specific objects, specify the S3 bucket and object prefix such as <code>arn:aws:s3:::bucket-1/example-images</code>. The trail logs data events for objects in this S3 bucket that match the prefix.</p> </li> <li> <p>To log data events for all Lambda functions in your Amazon Web Services account, specify the prefix as <code>arn:aws:lambda</code>.</p> <note> <p>This also enables logging of <code>Invoke</code> activity performed by any user or role in your Amazon Web Services account, even if that activity is performed on a function that belongs to another Amazon Web Services account. </p> </note> </li> <li> <p>To log data events for a specific Lambda function, specify the function ARN.</p> <note> <p>Lambda function ARNs are exact. For example, if you specify a function ARN <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld</i>, data events will only be logged for <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld</i>. They will not be logged for <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld2</i>.</p> </note> </li> <li> <p>To log data events for all DynamoDB tables in your Amazon Web Services account, specify the prefix as <code>arn:aws:dynamodb</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The Amazon S3 buckets, Lambda functions, or Amazon DynamoDB tables that you specify in your event selectors for your trail to log data events. Data events provide information about the resource operations performed on or within a resource itself. These are also known as data plane operations. You can specify up to 250 data resources for a trail.</p> <note> <p>The total number of allowed data resources is 250. This number can be distributed between 1 and 5 event selectors, but the total cannot exceed 250 across all selectors for the trail.</p> <p>If you are using advanced event selectors, the maximum total number of values for all conditions, across all advanced event selectors for the trail, is 500.</p> </note> <p>The following example demonstrates how logging works when you configure logging of all data events for an S3 bucket named <code>bucket-1</code>. In this example, the CloudTrail user specified an empty prefix, and the option to log both <code>Read</code> and <code>Write</code> data events.</p> <ol> <li> <p>A user uploads an image file to <code>bucket-1</code>.</p> </li> <li> <p>The <code>PutObject</code> API operation is an Amazon S3 object-level API. It is recorded as a data event in CloudTrail. Because the CloudTrail user specified an S3 bucket with an empty prefix, events that occur on any object in that bucket are logged. The trail processes and logs the event.</p> </li> <li> <p>A user uploads an object to an Amazon S3 bucket named <code>arn:aws:s3:::bucket-2</code>.</p> </li> <li> <p>The <code>PutObject</code> API operation occurred for an object in an S3 bucket that the CloudTrail user didn't specify for the trail. The trail doesn’t log the event.</p> </li> </ol> <p>The following example demonstrates how logging works when you configure logging of Lambda data events for a Lambda function named <i>MyLambdaFunction</i>, but not for all Lambda functions.</p> <ol> <li> <p>A user runs a script that includes a call to the <i>MyLambdaFunction</i> function and the <i>MyOtherLambdaFunction</i> function.</p> </li> <li> <p>The <code>Invoke</code> API operation on <i>MyLambdaFunction</i> is an Lambda API. It is recorded as a data event in CloudTrail. Because the CloudTrail user specified logging data events for <i>MyLambdaFunction</i>, any invocations of that function are logged. The trail processes and logs the event.</p> </li> <li> <p>The <code>Invoke</code> API operation on <i>MyOtherLambdaFunction</i> is an Lambda API. Because the CloudTrail user did not specify logging data events for all Lambda functions, the <code>Invoke</code> operation for <i>MyOtherLambdaFunction</i> does not match the function specified for the trail. The trail doesn’t log the event. </p> </li> </ol>",
  })

export type DataResource = z.infer<typeof DataResourceSchema>

export const DataResourcesSchema = z.array(DataResourceSchema)

export type DataResources = z.infer<typeof DataResourcesSchema>

export const ExcludeManagementEventSourcesSchema = z.array(StringSchema)

export type ExcludeManagementEventSources = z.infer<typeof ExcludeManagementEventSourcesSchema>

export const EventSelectorSchema = z
  .object({
    ReadWriteType: z
      .intersection(
        ReadWriteTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify if you want your trail to log read-only events, write-only events, or all. For example, the EC2 <code>GetConsoleOutput</code> is a read-only API operation and <code>RunInstances</code> is a write-only API operation.</p> <p> By default, the value is <code>All</code>.</p>',
          }),
      )
      .exactOptional(),
    IncludeManagementEvents: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify if you want your event selector to include management events for your trail.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html">Management Events</a> in the <i>CloudTrail User Guide</i>.</p> <p>By default, the value is <code>true</code>.</p> <p>The first copy of management events is free. You are charged for additional copies of management events that you are logging on any subsequent trail in the same region. For more information about CloudTrail pricing, see <a href="http://aws.amazon.com/cloudtrail/pricing/">CloudTrail Pricing</a>.</p>',
          }),
      )
      .exactOptional(),
    DataResources: z
      .intersection(
        DataResourcesSchema,
        z
          .any()
          .meta({
            description:
              '<p>CloudTrail supports data event logging for Amazon S3 objects, Lambda functions, and Amazon DynamoDB tables with basic event selectors. You can specify up to 250 resources for an individual event selector, but the total number of data resources cannot exceed 250 across all event selectors in a trail. This limit does not apply if you configure resource logging for all data events.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Data Events</a> and <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/WhatIsCloudTrail-Limits.html">Limits in CloudTrail</a> in the <i>CloudTrail User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExcludeManagementEventSources: z
      .intersection(
        ExcludeManagementEventSourcesSchema,
        z
          .any()
          .meta({
            description:
              'An optional list of service event sources from which you do not want management events to be logged on your trail. In this release, the list can be empty (disables the filter), or it can filter out Key Management Service or Amazon RDS Data API events by containing <code>kms.amazonaws.com</code> or <code>rdsdata.amazonaws.com</code>. By default, <code>ExcludeManagementEventSources</code> is empty, and KMS and Amazon RDS Data API events are logged to your trail. You can exclude management event sources only in regions that support the event source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Use event selectors to further specify the management and data event settings for your trail. By default, trails created without specific event selectors will be configured to log all read and write management events, and no data events. When an event occurs in your account, CloudTrail evaluates the event selector for all trails. For each trail, if the event matches any event selector, the trail processes and logs the event. If the event doesn't match any event selector, the trail doesn't log the event.</p> <p>You can configure up to five event selectors for a trail.</p> <p>You cannot apply both event selectors and advanced event selectors to a trail.</p>",
  })

export type EventSelector = z.infer<typeof EventSelectorSchema>

export const EventSelectorsSchema = z.array(EventSelectorSchema)

export type EventSelectors = z.infer<typeof EventSelectorsSchema>

export const GetEventSelectorsResponseSchema = z.object({
  TrailARN: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The specified trail ARN that has the event selectors.' }),
    )
    .exactOptional(),
  EventSelectors: z
    .intersection(
      EventSelectorsSchema,
      z.any().meta({ description: 'The event selectors that are configured for the trail.' }),
    )
    .exactOptional(),
  AdvancedEventSelectors: z
    .intersection(
      AdvancedEventSelectorsSchema,
      z
        .any()
        .meta({ description: ' The advanced event selectors that are configured for the trail. ' }),
    )
    .exactOptional(),
})

export type GetEventSelectorsResponse = z.infer<typeof GetEventSelectorsResponseSchema>

export const GetEventSelectorsRequestSchema = z.object({
  TrailName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the format:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
      }),
  ),
})

export type GetEventSelectorsRequest = z.infer<typeof GetEventSelectorsRequestSchema>

export const ImportDestinationsSchema = z.array(EventDataStoreArnSchema).length(1)

export type ImportDestinations = z.infer<typeof ImportDestinationsSchema>

export const S3ImportSourceSchema = z
  .object({
    S3LocationUri: z.intersection(
      StringSchema,
      z.any().meta({ description: ' The URI for the source S3 bucket. ' }),
    ),
    S3BucketRegion: z.intersection(
      StringSchema,
      z.any().meta({ description: ' The region associated with the source S3 bucket. ' }),
    ),
    S3BucketAccessRoleArn: z.intersection(
      StringSchema,
      z.any().meta({ description: ' The IAM ARN role used to access the source S3 bucket. ' }),
    ),
  })
  .meta({ description: ' The settings for the source S3 bucket. ' })

export type S3ImportSource = z.infer<typeof S3ImportSourceSchema>

export const ImportSourceSchema = z
  .object({
    S3: z.intersection(
      S3ImportSourceSchema,
      z.any().meta({ description: ' The source S3 bucket. ' }),
    ),
  })
  .meta({ description: ' The import source. ' })

export type ImportSource = z.infer<typeof ImportSourceSchema>

export const ImportStatusSchema = z.enum([
  'INITIALIZING',
  'IN_PROGRESS',
  'FAILED',
  'STOPPED',
  'COMPLETED',
])

export type ImportStatus = z.infer<typeof ImportStatusSchema>

export const ImportStatisticsSchema = z
  .object({
    PrefixesFound: z
      .intersection(
        LongSchema,
        z.any().meta({ description: ' The number of S3 prefixes found for the import. ' }),
      )
      .exactOptional(),
    PrefixesCompleted: z
      .intersection(
        LongSchema,
        z.any().meta({ description: ' The number of S3 prefixes that completed import. ' }),
      )
      .exactOptional(),
    FilesCompleted: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of log files that completed import.' }),
      )
      .exactOptional(),
    EventsCompleted: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: ' The number of trail events imported into the event data store. ',
          }),
      )
      .exactOptional(),
    FailedEntries: z
      .intersection(LongSchema, z.any().meta({ description: ' The number of failed entries. ' }))
      .exactOptional(),
  })
  .meta({
    description:
      ' Provides statistics for the specified <code>ImportID</code>. CloudTrail does not update import statistics in real-time. Returned values for parameters such as <code>EventsCompleted</code> may be lower than the actual value, because CloudTrail updates statistics incrementally over the course of the import. ',
  })

export type ImportStatistics = z.infer<typeof ImportStatisticsSchema>

export const GetImportResponseSchema = z.object({
  ImportId: z
    .intersection(UUIDSchema, z.any().meta({ description: ' The ID of the import. ' }))
    .exactOptional(),
  Destinations: z
    .intersection(
      ImportDestinationsSchema,
      z.any().meta({ description: ' The ARN of the destination event data store. ' }),
    )
    .exactOptional(),
  ImportSource: z
    .intersection(ImportSourceSchema, z.any().meta({ description: ' The source S3 bucket. ' }))
    .exactOptional(),
  StartEventTime: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
    )
    .exactOptional(),
  EndEventTime: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
    )
    .exactOptional(),
  ImportStatus: z
    .intersection(ImportStatusSchema, z.any().meta({ description: ' The status of the import. ' }))
    .exactOptional(),
  CreatedTimestamp: z
    .intersection(
      DateSchema,
      z.any().meta({ description: " The timestamp of the import's creation. " }),
    )
    .exactOptional(),
  UpdatedTimestamp: z
    .intersection(
      DateSchema,
      z.any().meta({ description: ' The timestamp of when the import was updated. ' }),
    )
    .exactOptional(),
  ImportStatistics: z
    .intersection(
      ImportStatisticsSchema,
      z
        .any()
        .meta({
          description:
            ' Provides statistics for the import. CloudTrail does not update import statistics in real-time. Returned values for parameters such as <code>EventsCompleted</code> may be lower than the actual value, because CloudTrail updates statistics incrementally over the course of the import. ',
        }),
    )
    .exactOptional(),
})

export type GetImportResponse = z.infer<typeof GetImportResponseSchema>

export const GetImportRequestSchema = z.object({
  ImportId: z.intersection(UUIDSchema, z.any().meta({ description: ' The ID for the import. ' })),
})

export type GetImportRequest = z.infer<typeof GetImportRequestSchema>

export const ImportNotFoundExceptionSchema = z.any()

export type ImportNotFoundException = z.infer<typeof ImportNotFoundExceptionSchema>

export const InsightTypeSchema = z.enum(['ApiCallRateInsight', 'ApiErrorRateInsight'])

export type InsightType = z.infer<typeof InsightTypeSchema>

export const InsightSelectorSchema = z
  .object({
    InsightType: z
      .intersection(
        InsightTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of insights to log on a trail. <code>ApiCallRateInsight</code> and <code>ApiErrorRateInsight</code> are valid insight types.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A JSON string that contains a list of insight types that are logged on a trail.',
  })

export type InsightSelector = z.infer<typeof InsightSelectorSchema>

export const InsightSelectorsSchema = z.array(InsightSelectorSchema)

export type InsightSelectors = z.infer<typeof InsightSelectorsSchema>

export const GetInsightSelectorsResponseSchema = z.object({
  TrailARN: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a trail for which you want to get Insights selectors.',
        }),
    )
    .exactOptional(),
  InsightSelectors: z
    .intersection(
      InsightSelectorsSchema,
      z
        .any()
        .meta({
          description:
            'A JSON string that contains the insight types you want to log on a trail. In this release, <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code> are supported as insight types.',
        }),
    )
    .exactOptional(),
})

export type GetInsightSelectorsResponse = z.infer<typeof GetInsightSelectorsResponseSchema>

export const GetInsightSelectorsRequestSchema = z.object({
  TrailName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the format:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
      }),
  ),
})

export type GetInsightSelectorsRequest = z.infer<typeof GetInsightSelectorsRequestSchema>

export const InsightNotEnabledExceptionSchema = z.any()

export type InsightNotEnabledException = z.infer<typeof InsightNotEnabledExceptionSchema>

export const QueryStatisticsSchema = z
  .object({
    ResultsCount: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of results returned.' }))
      .exactOptional(),
    TotalResultsCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The total number of results returned by a query.' }),
      )
      .exactOptional(),
    BytesScanned: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total bytes that the query scanned in the event data store. This value matches the number of bytes for which your account is billed for the query, unless the query is still running.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata about a query, such as the number of results.' })

export type QueryStatistics = z.infer<typeof QueryStatisticsSchema>

export const QueryResultValueSchema = z.string()

export type QueryResultValue = z.infer<typeof QueryResultValueSchema>

export const QueryResultColumnSchema = z.record(z.string(), QueryResultValueSchema)

export type QueryResultColumn = z.infer<typeof QueryResultColumnSchema>

export const QueryResultRowSchema = z.array(QueryResultColumnSchema)

export type QueryResultRow = z.infer<typeof QueryResultRowSchema>

export const QueryResultRowsSchema = z.array(QueryResultRowSchema)

export type QueryResultRows = z.infer<typeof QueryResultRowsSchema>

export const PaginationTokenSchema = z.string().regex(/.*/).min(4).max(1000)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const GetQueryResultsResponseSchema = z.object({
  QueryStatus: z
    .intersection(
      QueryStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the query. Values include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
        }),
    )
    .exactOptional(),
  QueryStatistics: z
    .intersection(
      QueryStatisticsSchema,
      z.any().meta({ description: 'Shows the count of query results.' }),
    )
    .exactOptional(),
  QueryResultRows: z
    .intersection(
      QueryResultRowsSchema,
      z.any().meta({ description: 'Contains the individual event results of the query.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A token you can use to get the next page of query results.' }),
    )
    .exactOptional(),
  ErrorMessage: z
    .intersection(
      ErrorMessageSchema,
      z.any().meta({ description: 'The error message returned if a query failed.' }),
    )
    .exactOptional(),
})

export type GetQueryResultsResponse = z.infer<typeof GetQueryResultsResponseSchema>

export const MaxQueryResultsSchema = z.int().min(1).max(1000)

export type MaxQueryResults = z.infer<typeof MaxQueryResultsSchema>

export const GetQueryResultsRequestSchema = z.object({
  EventDataStore: z
    .intersection(
      EventDataStoreArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN (or ID suffix of the ARN) of the event data store against which the query was run.EventDataStore is no longer required by GetQueryResultsRequest',
          deprecated: true,
        }),
    )
    .exactOptional(),
  QueryId: z.intersection(
    UUIDSchema,
    z.any().meta({ description: 'The ID of the query for which you want to get results.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A token you can use to get the next page of query results.' }),
    )
    .exactOptional(),
  MaxQueryResults: z
    .intersection(
      MaxQueryResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of query results to display on a single page.' }),
    )
    .exactOptional(),
})

export type GetQueryResultsRequest = z.infer<typeof GetQueryResultsRequestSchema>

export const InvalidMaxResultsExceptionSchema = z.any()

export type InvalidMaxResultsException = z.infer<typeof InvalidMaxResultsExceptionSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ResourcePolicySchema = z.string().min(1).max(8192)

export type ResourcePolicy = z.infer<typeof ResourcePolicySchema>

export const GetResourcePolicyResponseSchema = z.object({
  ResourceArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to resource-based policy. ',
        }),
    )
    .exactOptional(),
  ResourcePolicy: z
    .intersection(
      ResourcePolicySchema,
      z
        .any()
        .meta({
          description:
            ' A JSON-formatted string that contains the resource-based policy attached to the CloudTrail channel. ',
        }),
    )
    .exactOptional(),
})

export type GetResourcePolicyResponse = z.infer<typeof GetResourcePolicyResponseSchema>

export const GetResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ',
      }),
  ),
})

export type GetResourcePolicyRequest = z.infer<typeof GetResourcePolicyRequestSchema>

export const GetTrailResponseSchema = z.object({ Trail: TrailSchema.exactOptional() })

export type GetTrailResponse = z.infer<typeof GetTrailResponseSchema>

export const GetTrailRequestSchema = z.object({
  Name: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name or the Amazon Resource Name (ARN) of the trail for which you want to retrieve settings information.',
      }),
  ),
})

export type GetTrailRequest = z.infer<typeof GetTrailRequestSchema>

export const GetTrailStatusResponseSchema = z
  .object({
    IsLogging: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether the CloudTrail trail is currently logging Amazon Web Services API calls.',
          }),
      )
      .exactOptional(),
    LatestDeliveryError: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Displays any Amazon S3 error that CloudTrail encountered when attempting to deliver log files to the designated bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error Responses</a> in the Amazon S3 API Reference. </p> <note> <p>This error occurs only when there is a problem with the destination S3 bucket, and does not occur for requests that time out. To resolve the issue, create a new bucket, and then call <code>UpdateTrail</code> to specify the new bucket; or fix the existing objects so that CloudTrail can again write to the bucket.</p> </note>',
          }),
      )
      .exactOptional(),
    LatestNotificationError: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Displays any Amazon SNS error that CloudTrail encountered when attempting to send a notification. For more information about Amazon SNS errors, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon SNS Developer Guide</a>. ',
          }),
      )
      .exactOptional(),
    LatestDeliveryTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the date and time that CloudTrail last delivered log files to an account's Amazon S3 bucket.",
          }),
      )
      .exactOptional(),
    LatestNotificationTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the date and time of the most recent Amazon SNS notification that CloudTrail has written a new log file to an account's Amazon S3 bucket.",
          }),
      )
      .exactOptional(),
    StartLoggingTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the most recent date and time when CloudTrail started recording API calls for an Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    StopLoggingTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the most recent date and time when CloudTrail stopped recording API calls for an Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    LatestCloudWatchLogsDeliveryError: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Displays any CloudWatch Logs error that CloudTrail encountered when attempting to deliver logs to CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    LatestCloudWatchLogsDeliveryTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Displays the most recent date and time when CloudTrail delivered logs to CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    LatestDigestDeliveryTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the date and time that CloudTrail last delivered a digest file to an account's Amazon S3 bucket.",
          }),
      )
      .exactOptional(),
    LatestDigestDeliveryError: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Displays any Amazon S3 error that CloudTrail encountered when attempting to deliver a digest file to the designated bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error Responses</a> in the Amazon S3 API Reference. </p> <note> <p>This error occurs only when there is a problem with the destination S3 bucket, and does not occur for requests that time out. To resolve the issue, create a new bucket, and then call <code>UpdateTrail</code> to specify the new bucket; or fix the existing objects so that CloudTrail can again write to the bucket.</p> </note>',
          }),
      )
      .exactOptional(),
    LatestDeliveryAttemptTime: z
      .intersection(StringSchema, z.any().meta({ description: 'This field is no longer in use.' }))
      .exactOptional(),
    LatestNotificationAttemptTime: z
      .intersection(StringSchema, z.any().meta({ description: 'This field is no longer in use.' }))
      .exactOptional(),
    LatestNotificationAttemptSucceeded: z
      .intersection(StringSchema, z.any().meta({ description: 'This field is no longer in use.' }))
      .exactOptional(),
    LatestDeliveryAttemptSucceeded: z
      .intersection(StringSchema, z.any().meta({ description: 'This field is no longer in use.' }))
      .exactOptional(),
    TimeLoggingStarted: z
      .intersection(StringSchema, z.any().meta({ description: 'This field is no longer in use.' }))
      .exactOptional(),
    TimeLoggingStopped: z
      .intersection(StringSchema, z.any().meta({ description: 'This field is no longer in use.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  })

export type GetTrailStatusResponse = z.infer<typeof GetTrailStatusResponseSchema>

export const GetTrailStatusRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the name or the CloudTrail ARN of the trail for which you are requesting status. To get the status of a shadow trail (a replication of the trail in another region), you must specify its ARN. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        }),
    ),
  })
  .meta({ description: 'The name of a trail about which you want the current status.' })

export type GetTrailStatusRequest = z.infer<typeof GetTrailStatusRequestSchema>

export const ChannelSchema = z
  .object({
    ChannelArn: z
      .intersection(
        ChannelArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of a channel.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ChannelNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the CloudTrail channel. For service-linked channels, the name is <code>aws-service-channel/service-name/custom-suffix</code> where <code>service-name</code> represents the name of the Amazon Web Services service that created the channel and <code>custom-suffix</code> represents the suffix created by the Amazon Web Services service. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a returned CloudTrail channel.' })

export type Channel = z.infer<typeof ChannelSchema>

export const ChannelsSchema = z.array(ChannelSchema)

export type Channels = z.infer<typeof ChannelsSchema>

export const ListChannelsResponseSchema = z.object({
  Channels: z
    .intersection(
      ChannelsSchema,
      z.any().meta({ description: ' The list of channels in the account. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next page of results after a previous API call.',
        }),
    )
    .exactOptional(),
})

export type ListChannelsResponse = z.infer<typeof ListChannelsResponseSchema>

export const ListChannelsMaxResultsCountSchema = z.int().min(1).max(1000)

export type ListChannelsMaxResultsCount = z.infer<typeof ListChannelsMaxResultsCountSchema>

export const ListChannelsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListChannelsMaxResultsCountSchema,
      z
        .any()
        .meta({
          description: ' The maximum number of CloudTrail channels to display on a single page. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
        }),
    )
    .exactOptional(),
})

export type ListChannelsRequest = z.infer<typeof ListChannelsRequestSchema>

export const EventDataStoreSchema = z
  .object({
    EventDataStoreArn: z
      .intersection(
        EventDataStoreArnSchema,
        z.any().meta({ description: 'The ARN of the event data store.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        EventDataStoreNameSchema,
        z.any().meta({ description: 'The name of the event data store.' }),
      )
      .exactOptional(),
    TerminationProtectionEnabled: z
      .intersection(
        TerminationProtectionEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the event data store is protected from termination.TerminationProtectionEnabled is no longer returned by ListEventDataStores',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EventDataStoreStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of an event data store. Values are <code>ENABLED</code> and <code>PENDING_DELETION</code>.Status is no longer returned by ListEventDataStores',
            deprecated: true,
          }),
      )
      .exactOptional(),
    AdvancedEventSelectors: z
      .intersection(
        AdvancedEventSelectorsSchema,
        z
          .any()
          .meta({
            description:
              'The advanced event selectors that were used to select events for the data store.AdvancedEventSelectors is no longer returned by ListEventDataStores',
            deprecated: true,
          }),
      )
      .exactOptional(),
    MultiRegionEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.MultiRegionEnabled is no longer returned by ListEventDataStores',
            deprecated: true,
          }),
      )
      .exactOptional(),
    OrganizationEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that an event data store is collecting logged events for an organization.OrganizationEnabled is no longer returned by ListEventDataStores',
            deprecated: true,
          }),
      )
      .exactOptional(),
    RetentionPeriod: z
      .intersection(
        RetentionPeriodSchema,
        z
          .any()
          .meta({
            description:
              'The retention period, in days.RetentionPeriod is no longer returned by ListEventDataStores',
            deprecated: true,
          }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              "The timestamp of the event data store's creation.CreatedTimestamp is no longer returned by ListEventDataStores",
            deprecated: true,
          }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp showing when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.UpdatedTimestamp is no longer returned by ListEventDataStores',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A storage lake of event data against which you can run complex SQL-based queries. An event data store can include events that you have logged on your account from the last 90 to 2557 days (about three months to up to seven years). To select events for an event data store, use <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html#creating-data-event-selectors-advanced">advanced event selectors</a>.',
  })

export type EventDataStore = z.infer<typeof EventDataStoreSchema>

export const EventDataStoresSchema = z.array(EventDataStoreSchema)

export type EventDataStores = z.infer<typeof EventDataStoresSchema>

export const ListEventDataStoresResponseSchema = z.object({
  EventDataStores: z
    .intersection(
      EventDataStoresSchema,
      z
        .any()
        .meta({
          description:
            'Contains information about event data stores in the account, in the current region.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A token you can use to get the next page of results.' }),
    )
    .exactOptional(),
})

export type ListEventDataStoresResponse = z.infer<typeof ListEventDataStoresResponseSchema>

export const ListEventDataStoresMaxResultsCountSchema = z.int().min(1).max(1000)

export type ListEventDataStoresMaxResultsCount = z.infer<
  typeof ListEventDataStoresMaxResultsCountSchema
>

export const ListEventDataStoresRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'A token you can use to get the next page of event data store results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListEventDataStoresMaxResultsCountSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of event data stores to display on a single page.',
        }),
    )
    .exactOptional(),
})

export type ListEventDataStoresRequest = z.infer<typeof ListEventDataStoresRequestSchema>

export const ImportFailureStatusSchema = z.enum(['FAILED', 'RETRY', 'SUCCEEDED'])

export type ImportFailureStatus = z.infer<typeof ImportFailureStatusSchema>

export const ImportFailureListItemSchema = z
  .object({
    Location: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The location of the failure in the S3 bucket. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ImportFailureStatusSchema,
        z.any().meta({ description: ' The status of the import. ' }),
      )
      .exactOptional(),
    ErrorType: z
      .intersection(StringSchema, z.any().meta({ description: ' The type of import error. ' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' Provides the reason the import failed. ' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: ' When the import was last updated. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Provides information about an import failure. ' })

export type ImportFailureListItem = z.infer<typeof ImportFailureListItemSchema>

export const ImportFailureListSchema = z.array(ImportFailureListItemSchema)

export type ImportFailureList = z.infer<typeof ImportFailureListSchema>

export const ListImportFailuresResponseSchema = z.object({
  Failures: z
    .intersection(
      ImportFailureListSchema,
      z.any().meta({ description: ' Contains information about the import failures. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: ' A token you can use to get the next page of results. ' }),
    )
    .exactOptional(),
})

export type ListImportFailuresResponse = z.infer<typeof ListImportFailuresResponseSchema>

export const ListImportFailuresMaxResultsCountSchema = z.int().min(1).max(1000)

export type ListImportFailuresMaxResultsCount = z.infer<
  typeof ListImportFailuresMaxResultsCountSchema
>

export const ListImportFailuresRequestSchema = z.object({
  ImportId: z.intersection(UUIDSchema, z.any().meta({ description: ' The ID of the import. ' })),
  MaxResults: z
    .intersection(
      ListImportFailuresMaxResultsCountSchema,
      z
        .any()
        .meta({ description: ' The maximum number of failures to display on a single page. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({ description: ' A token you can use to get the next page of import failures. ' }),
    )
    .exactOptional(),
})

export type ListImportFailuresRequest = z.infer<typeof ListImportFailuresRequestSchema>

export const ImportsListItemSchema = z
  .object({
    ImportId: z
      .intersection(UUIDSchema, z.any().meta({ description: ' The ID of the import. ' }))
      .exactOptional(),
    ImportStatus: z
      .intersection(
        ImportStatusSchema,
        z.any().meta({ description: ' The status of the import. ' }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        ImportDestinationsSchema,
        z.any().meta({ description: ' The ARN of the destination event data store. ' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        DateSchema,
        z.any().meta({ description: " The timestamp of the import's creation. " }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        DateSchema,
        z.any().meta({ description: " The timestamp of the import's last update. " }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Contains information about an import that was returned by a lookup request. ',
  })

export type ImportsListItem = z.infer<typeof ImportsListItemSchema>

export const ImportsListSchema = z.array(ImportsListItemSchema)

export type ImportsList = z.infer<typeof ImportsListSchema>

export const ListImportsResponseSchema = z.object({
  Imports: z
    .intersection(
      ImportsListSchema,
      z.any().meta({ description: ' The list of returned imports. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({ description: ' A token you can use to get the next page of import results. ' }),
    )
    .exactOptional(),
})

export type ListImportsResponse = z.infer<typeof ListImportsResponseSchema>

export const ListImportsMaxResultsCountSchema = z.int().min(1).max(1000)

export type ListImportsMaxResultsCount = z.infer<typeof ListImportsMaxResultsCountSchema>

export const ListImportsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      ListImportsMaxResultsCountSchema,
      z.any().meta({ description: ' The maximum number of imports to display on a single page. ' }),
    )
    .exactOptional(),
  Destination: z
    .intersection(
      EventDataStoreArnSchema,
      z.any().meta({ description: ' The ARN of the destination event data store. ' }),
    )
    .exactOptional(),
  ImportStatus: z
    .intersection(ImportStatusSchema, z.any().meta({ description: ' The status of the import. ' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({ description: ' A token you can use to get the next page of import results. ' }),
    )
    .exactOptional(),
})

export type ListImportsRequest = z.infer<typeof ListImportsRequestSchema>

export const ByteBufferSchema = z.string()

export type ByteBuffer = z.infer<typeof ByteBufferSchema>

export const PublicKeySchema = z
  .object({
    Value: z
      .intersection(
        ByteBufferSchema,
        z.any().meta({ description: 'The DER encoded public key value in PKCS#1 format.' }),
      )
      .exactOptional(),
    ValidityStartTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The starting time of validity of the public key.' }),
      )
      .exactOptional(),
    ValidityEndTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The ending time of validity of the public key.' }),
      )
      .exactOptional(),
    Fingerprint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The fingerprint of the public key.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a returned public key.' })

export type PublicKey = z.infer<typeof PublicKeySchema>

export const PublicKeyListSchema = z.array(PublicKeySchema)

export type PublicKeyList = z.infer<typeof PublicKeyListSchema>

export const ListPublicKeysResponseSchema = z
  .object({
    PublicKeyList: z
      .intersection(
        PublicKeyListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains an array of PublicKey objects.</p> <note> <p>The returned public keys may have validity time ranges that overlap.</p> </note>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(StringSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  })

export type ListPublicKeysResponse = z.infer<typeof ListPublicKeysResponseSchema>

export const ListPublicKeysRequestSchema = z
  .object({
    StartTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Optionally specifies, in UTC, the start of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used, and the current public key is returned.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Optionally specifies, in UTC, the end of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(StringSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
  })
  .meta({ description: 'Requests the public keys for a specified time range.' })

export type ListPublicKeysRequest = z.infer<typeof ListPublicKeysRequestSchema>

export const InvalidTimeRangeExceptionSchema = z.any()

export type InvalidTimeRangeException = z.infer<typeof InvalidTimeRangeExceptionSchema>

export const InvalidTokenExceptionSchema = z.any()

export type InvalidTokenException = z.infer<typeof InvalidTokenExceptionSchema>

export const QuerySchema = z
  .object({
    QueryId: z
      .intersection(UUIDSchema, z.any().meta({ description: 'The ID of a query.' }))
      .exactOptional(),
    QueryStatus: z
      .intersection(
        QueryStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the query. This can be <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(DateSchema, z.any().meta({ description: 'The creation time of a query.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'A SQL string of criteria about events that you want to collect in an event data store.',
  })

export type Query = z.infer<typeof QuerySchema>

export const QueriesSchema = z.array(QuerySchema)

export type Queries = z.infer<typeof QueriesSchema>

export const ListQueriesResponseSchema = z.object({
  Queries: z
    .intersection(
      QueriesSchema,
      z
        .any()
        .meta({
          description:
            'Lists matching query results, and shows query ID, status, and creation time of each query.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A token you can use to get the next page of results.' }),
    )
    .exactOptional(),
})

export type ListQueriesResponse = z.infer<typeof ListQueriesResponseSchema>

export const ListQueriesMaxResultsCountSchema = z.int().min(1).max(1000)

export type ListQueriesMaxResultsCount = z.infer<typeof ListQueriesMaxResultsCountSchema>

export const ListQueriesRequestSchema = z.object({
  EventDataStore: z.intersection(
    EventDataStoreArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN (or the ID suffix of the ARN) of an event data store on which queries were run.',
      }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A token you can use to get the next page of results.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListQueriesMaxResultsCountSchema,
      z.any().meta({ description: 'The maximum number of queries to show on a page.' }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            'Use with <code>EndTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
        }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            'Use with <code>StartTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
        }),
    )
    .exactOptional(),
  QueryStatus: z
    .intersection(
      QueryStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of queries that you want to return in results. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
        }),
    )
    .exactOptional(),
})

export type ListQueriesRequest = z.infer<typeof ListQueriesRequestSchema>

export const InvalidDateRangeExceptionSchema = z.any()

export type InvalidDateRangeException = z.infer<typeof InvalidDateRangeExceptionSchema>

export const InvalidQueryStatusExceptionSchema = z.any()

export type InvalidQueryStatusException = z.infer<typeof InvalidQueryStatusExceptionSchema>

export const ResourceTagSchema = z
  .object({
    ResourceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the ARN of the resource.' }),
      )
      .exactOptional(),
    TagsList: z
      .intersection(TagsListSchema, z.any().meta({ description: 'A list of tags.' }))
      .exactOptional(),
  })
  .meta({ description: 'A resource tag.' })

export type ResourceTag = z.infer<typeof ResourceTagSchema>

export const ResourceTagListSchema = z.array(ResourceTagSchema)

export type ResourceTagList = z.infer<typeof ResourceTagListSchema>

export const ListTagsResponseSchema = z
  .object({
    ResourceTagList: z
      .intersection(
        ResourceTagListSchema,
        z.any().meta({ description: 'A list of resource tags.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(StringSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  })

export type ListTagsResponse = z.infer<typeof ListTagsResponseSchema>

export const ResourceIdListSchema = z.array(StringSchema)

export type ResourceIdList = z.infer<typeof ResourceIdListSchema>

export const ListTagsRequestSchema = z
  .object({
    ResourceIdList: z.intersection(
      ResourceIdListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a list of trail, event data store, or channel ARNs whose tags will be listed. The list has a limit of 20 ARNs.',
        }),
    ),
    NextToken: z
      .intersection(StringSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
  })
  .meta({ description: 'Specifies a list of tags to return.' })

export type ListTagsRequest = z.infer<typeof ListTagsRequestSchema>

export const TrailInfoSchema = z
  .object({
    TrailARN: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of a trail.' }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a trail.' }))
      .exactOptional(),
    HomeRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region in which a trail was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Information about a CloudTrail trail, including the trail's name, home region, and Amazon Resource Name (ARN).",
  })

export type TrailInfo = z.infer<typeof TrailInfoSchema>

export const TrailsSchema = z.array(TrailInfoSchema)

export type Trails = z.infer<typeof TrailsSchema>

export const ListTrailsResponseSchema = z.object({
  Trails: z
    .intersection(
      TrailsSchema,
      z
        .any()
        .meta({
          description: 'Returns the name, ARN, and home region of trails in the current account.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The token to use to get the next page of results after a previous API call. If the token does not appear, there are no more results to return. The token must be passed in with the same parameters as the previous call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
        }),
    )
    .exactOptional(),
})

export type ListTrailsResponse = z.infer<typeof ListTrailsResponseSchema>

export const ListTrailsRequestSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
        }),
    )
    .exactOptional(),
})

export type ListTrailsRequest = z.infer<typeof ListTrailsRequestSchema>

export const ResourceSchema = z
  .object({
    ResourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of a resource referenced by the event returned. When the resource type cannot be determined, null is returned. Some examples of resource types are: <b>Instance</b> for EC2, <b>Trail</b> for CloudTrail, <b>DBInstance</b> for Amazon RDS, and <b>AccessKey</b> for IAM. To learn more about how to look up and filter events by the resource types supported for a service, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html#filtering-cloudtrail-events">Filtering CloudTrail Events</a>.',
          }),
      )
      .exactOptional(),
    ResourceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the resource referenced by the event returned. These are user-created names whose values will depend on the environment. For example, the resource name might be "auto-scaling-test-group" for an Auto Scaling Group or "i-1234567" for an EC2 Instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the type and name of a resource referenced by an event.' })

export type Resource = z.infer<typeof ResourceSchema>

export const ResourceListSchema = z
  .array(ResourceSchema)
  .meta({ description: 'A list of resources referenced by the event returned.' })

export type ResourceList = z.infer<typeof ResourceListSchema>

export const EventSchema = z
  .object({
    EventId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The CloudTrail ID of the event returned.' }),
      )
      .exactOptional(),
    EventName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the event returned.' }))
      .exactOptional(),
    ReadOnly: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Information about whether the event is a write event or a read event. ',
          }),
      )
      .exactOptional(),
    AccessKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services access key ID that was used to sign the request. If the request was made with temporary security credentials, this is the access key ID of the temporary credentials.',
          }),
      )
      .exactOptional(),
    EventTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time of the event returned.' }),
      )
      .exactOptional(),
    EventSource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services service to which the request was made.' }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A user name or role name of the requester that called the API in the event returned.',
          }),
      )
      .exactOptional(),
    Resources: z
      .intersection(
        ResourceListSchema,
        z.any().meta({ description: 'A list of resources referenced by the event returned.' }),
      )
      .exactOptional(),
    CloudTrailEvent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A JSON string that contains a representation of the event returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about an event that was returned by a lookup request. The result includes a representation of a CloudTrail event.',
  })

export type Event = z.infer<typeof EventSchema>

export const EventsListSchema = z.array(EventSchema)

export type EventsList = z.infer<typeof EventsListSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const LookupEventsResponseSchema = z
  .object({
    Events: z
      .intersection(
        EventsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of events returned based on the lookup attributes specified and the CloudTrail event. The events list is sorted by time. The most recent event is listed first.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              "The token to use to get the next page of results after a previous API call. If the token does not appear, there are no more results to return. The token must be passed in with the same parameters as the previous call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a response to a LookupEvents action.' })

export type LookupEventsResponse = z.infer<typeof LookupEventsResponseSchema>

export const LookupAttributeKeySchema = z.enum([
  'EventId',
  'EventName',
  'ReadOnly',
  'Username',
  'ResourceType',
  'ResourceName',
  'EventSource',
  'AccessKeyId',
])

export type LookupAttributeKey = z.infer<typeof LookupAttributeKeySchema>

export const LookupAttributeValueSchema = z.string().min(1).max(2000)

export type LookupAttributeValue = z.infer<typeof LookupAttributeValueSchema>

export const LookupAttributeSchema = z
  .object({
    AttributeKey: z.intersection(
      LookupAttributeKeySchema,
      z
        .any()
        .meta({ description: 'Specifies an attribute on which to filter the events returned.' }),
    ),
    AttributeValue: z.intersection(
      LookupAttributeValueSchema,
      z.any().meta({ description: 'Specifies a value for the specified AttributeKey.' }),
    ),
  })
  .meta({ description: 'Specifies an attribute and value that filter the events returned.' })

export type LookupAttribute = z.infer<typeof LookupAttributeSchema>

export const LookupAttributesListSchema = z.array(LookupAttributeSchema)

export type LookupAttributesList = z.infer<typeof LookupAttributesListSchema>

export const EventCategorySchema = z.literal('insight')

export type EventCategory = z.infer<typeof EventCategorySchema>

export const MaxResultsSchema = z.int().min(1).max(50)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const LookupEventsRequestSchema = z
  .object({
    LookupAttributes: z
      .intersection(
        LookupAttributesListSchema,
        z
          .any()
          .meta({
            description:
              'Contains a list of lookup attributes. Currently the list can contain only one item.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that only events that occur after or at the specified time are returned. If the specified start time is after the specified end time, an error is returned.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that only events that occur before or at the specified time are returned. If the specified end time is before the specified start time, an error is returned.',
          }),
      )
      .exactOptional(),
    EventCategory: z
      .intersection(
        EventCategorySchema,
        z
          .any()
          .meta({
            description:
              'Specifies the event category. If you do not specify an event category, events of the category are not returned in the response. For example, if you do not specify <code>insight</code> as the value of <code>EventCategory</code>, no Insights events are returned.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The number of events to return. Possible values are 1 through 50. The default is 50.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a request for LookupEvents.' })

export type LookupEventsRequest = z.infer<typeof LookupEventsRequestSchema>

export const InvalidLookupAttributesExceptionSchema = z.any()

export type InvalidLookupAttributesException = z.infer<
  typeof InvalidLookupAttributesExceptionSchema
>

export const InvalidEventCategoryExceptionSchema = z.any()

export type InvalidEventCategoryException = z.infer<typeof InvalidEventCategoryExceptionSchema>

export const PutEventSelectorsResponseSchema = z.object({
  TrailARN: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the ARN of the trail that was updated with event selectors. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        }),
    )
    .exactOptional(),
  EventSelectors: z
    .intersection(
      EventSelectorsSchema,
      z.any().meta({ description: 'Specifies the event selectors configured for your trail.' }),
    )
    .exactOptional(),
  AdvancedEventSelectors: z
    .intersection(
      AdvancedEventSelectorsSchema,
      z
        .any()
        .meta({ description: 'Specifies the advanced event selectors configured for your trail.' }),
    )
    .exactOptional(),
})

export type PutEventSelectorsResponse = z.infer<typeof PutEventSelectorsResponseSchema>

export const PutEventSelectorsRequestSchema = z.object({
  TrailName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the following format.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
      }),
  ),
  EventSelectors: z
    .intersection(
      EventSelectorsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the settings for your event selectors. You can configure up to five event selectors for a trail. You can use either <code>EventSelectors</code> or <code>AdvancedEventSelectors</code> in a <code>PutEventSelectors</code> request, but not both. If you apply <code>EventSelectors</code> to a trail, any existing <code>AdvancedEventSelectors</code> are overwritten.',
        }),
    )
    .exactOptional(),
  AdvancedEventSelectors: z
    .intersection(
      AdvancedEventSelectorsSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the settings for advanced event selectors. You can add advanced event selectors, and conditions for your advanced event selectors, up to a maximum of 500 values for all conditions and selectors on a trail. You can use either <code>AdvancedEventSelectors</code> or <code>EventSelectors</code>, but not both. If you apply <code>AdvancedEventSelectors</code> to a trail, any existing <code>EventSelectors</code> are overwritten. For more information about advanced event selectors, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails</a> in the <i>CloudTrail User Guide</i>. ',
        }),
    )
    .exactOptional(),
})

export type PutEventSelectorsRequest = z.infer<typeof PutEventSelectorsRequestSchema>

export const PutInsightSelectorsResponseSchema = z.object({
  TrailARN: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a trail for which you want to change or add Insights selectors.',
        }),
    )
    .exactOptional(),
  InsightSelectors: z
    .intersection(
      InsightSelectorsSchema,
      z
        .any()
        .meta({
          description:
            'A JSON string that contains the Insights event types that you want to log on a trail. The valid Insights types in this release are <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code>.',
        }),
    )
    .exactOptional(),
})

export type PutInsightSelectorsResponse = z.infer<typeof PutInsightSelectorsResponseSchema>

export const PutInsightSelectorsRequestSchema = z.object({
  TrailName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the CloudTrail trail for which you want to change or add Insights selectors.',
      }),
  ),
  InsightSelectors: z.intersection(
    InsightSelectorsSchema,
    z
      .any()
      .meta({
        description:
          'A JSON string that contains the insight types you want to log on a trail. <code>ApiCallRateInsight</code> and <code>ApiErrorRateInsight</code> are valid insight types.',
      }),
  ),
})

export type PutInsightSelectorsRequest = z.infer<typeof PutInsightSelectorsRequestSchema>

export const InvalidInsightSelectorsExceptionSchema = z.any()

export type InvalidInsightSelectorsException = z.infer<
  typeof InvalidInsightSelectorsExceptionSchema
>

export const PutResourcePolicyResponseSchema = z.object({
  ResourceArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. ',
        }),
    )
    .exactOptional(),
  ResourcePolicy: z
    .intersection(
      ResourcePolicySchema,
      z
        .any()
        .meta({
          description:
            ' The JSON-formatted string of the Amazon Web Services resource-based policy attached to the CloudTrail channel. ',
        }),
    )
    .exactOptional(),
})

export type PutResourcePolicyResponse = z.infer<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ',
      }),
  ),
  ResourcePolicy: z.intersection(
    ResourcePolicySchema,
    z
      .any()
      .meta({
        description:
          '<p> A JSON-formatted string for an Amazon Web Services resource-based policy. </p> <p>The following are requirements for the resource policy:</p> <ul> <li> <p> Contains only one action: cloudtrail-data:PutAuditEvents </p> </li> <li> <p> Contains at least one statement. The policy can have a maximum of 20 statements. </p> </li> <li> <p> Each statement contains at least one principal. A statement can have a maximum of 50 principals. </p> </li> </ul>',
      }),
  ),
})

export type PutResourcePolicyRequest = z.infer<typeof PutResourcePolicyRequestSchema>

export const ResourcePolicyNotValidExceptionSchema = z.any()

export type ResourcePolicyNotValidException = z.infer<typeof ResourcePolicyNotValidExceptionSchema>

export const RegisterOrganizationDelegatedAdminResponseSchema = z
  .object({})
  .meta({
    description: 'Returns the following response if successful. Otherwise, returns an error.',
  })

export type RegisterOrganizationDelegatedAdminResponse = z.infer<
  typeof RegisterOrganizationDelegatedAdminResponseSchema
>

export const RegisterOrganizationDelegatedAdminRequestSchema = z
  .object({
    MemberAccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'An organization member account ID that you want to designate as a delegated administrator.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies an organization member account ID as a CloudTrail delegated administrator.',
  })

export type RegisterOrganizationDelegatedAdminRequest = z.infer<
  typeof RegisterOrganizationDelegatedAdminRequestSchema
>

export const AccountRegisteredExceptionSchema = z.any()

export type AccountRegisteredException = z.infer<typeof AccountRegisteredExceptionSchema>

export const CannotDelegateManagementAccountExceptionSchema = z.any()

export type CannotDelegateManagementAccountException = z.infer<
  typeof CannotDelegateManagementAccountExceptionSchema
>

export const DelegatedAdminAccountLimitExceededExceptionSchema = z.any()

export type DelegatedAdminAccountLimitExceededException = z.infer<
  typeof DelegatedAdminAccountLimitExceededExceptionSchema
>

export const RemoveTagsResponseSchema = z
  .object({})
  .meta({
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  })

export type RemoveTagsResponse = z.infer<typeof RemoveTagsResponseSchema>

export const RemoveTagsRequestSchema = z
  .object({
    ResourceId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the ARN of the trail, event data store, or channel from which tags should be removed.</p> <p> Example trail ARN format: <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>Example event data store ARN format: <code>arn:aws:cloudtrail:us-east-2:12345678910:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE</code> </p> <p>Example channel ARN format: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890</code> </p>',
        }),
    ),
    TagsList: z.intersection(
      TagsListSchema,
      z.any().meta({ description: 'Specifies a list of tags to be removed.' }),
    ),
  })
  .meta({ description: 'Specifies the tags to remove from a trail, event data store, or channel.' })

export type RemoveTagsRequest = z.infer<typeof RemoveTagsRequestSchema>

export const RestoreEventDataStoreResponseSchema = z.object({
  EventDataStoreArn: z
    .intersection(
      EventDataStoreArnSchema,
      z.any().meta({ description: 'The event data store ARN.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      EventDataStoreNameSchema,
      z.any().meta({ description: 'The name of the event data store.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      EventDataStoreStatusSchema,
      z.any().meta({ description: 'The status of the event data store.' }),
    )
    .exactOptional(),
  AdvancedEventSelectors: z
    .intersection(
      AdvancedEventSelectorsSchema,
      z
        .any()
        .meta({ description: 'The advanced event selectors that were used to select events.' }),
    )
    .exactOptional(),
  MultiRegionEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the event data store is collecting events from all regions, or only from the region in which the event data store was created.',
        }),
    )
    .exactOptional(),
  OrganizationEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
        }),
    )
    .exactOptional(),
  RetentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z.any().meta({ description: 'The retention period, in days.' }),
    )
    .exactOptional(),
  TerminationProtectionEnabled: z
    .intersection(
      TerminationProtectionEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Indicates that termination protection is enabled and the event data store cannot be automatically deleted.',
        }),
    )
    .exactOptional(),
  CreatedTimestamp: z
    .intersection(
      DateSchema,
      z.any().meta({ description: "The timestamp of an event data store's creation." }),
    )
    .exactOptional(),
  UpdatedTimestamp: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp that shows when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
        }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      EventDataStoreKmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
    )
    .exactOptional(),
})

export type RestoreEventDataStoreResponse = z.infer<typeof RestoreEventDataStoreResponseSchema>

export const RestoreEventDataStoreRequestSchema = z.object({
  EventDataStore: z.intersection(
    EventDataStoreArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN (or the ID suffix of the ARN) of the event data store that you want to restore.',
      }),
  ),
})

export type RestoreEventDataStoreRequest = z.infer<typeof RestoreEventDataStoreRequestSchema>

export const InvalidEventDataStoreStatusExceptionSchema = z.any()

export type InvalidEventDataStoreStatusException = z.infer<
  typeof InvalidEventDataStoreStatusExceptionSchema
>

export const StartImportResponseSchema = z.object({
  ImportId: z
    .intersection(UUIDSchema, z.any().meta({ description: ' The ID of the import. ' }))
    .exactOptional(),
  Destinations: z
    .intersection(
      ImportDestinationsSchema,
      z.any().meta({ description: ' The ARN of the destination event data store. ' }),
    )
    .exactOptional(),
  ImportSource: z
    .intersection(
      ImportSourceSchema,
      z.any().meta({ description: ' The source S3 bucket for the import. ' }),
    )
    .exactOptional(),
  StartEventTime: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
    )
    .exactOptional(),
  EndEventTime: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
    )
    .exactOptional(),
  ImportStatus: z
    .intersection(
      ImportStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Shows the status of the import after a <code>StartImport</code> request. An import finishes with a status of <code>COMPLETED</code> if there were no failures, or <code>FAILED</code> if there were failures. ',
        }),
    )
    .exactOptional(),
  CreatedTimestamp: z
    .intersection(
      DateSchema,
      z.any().meta({ description: " The timestamp for the import's creation. " }),
    )
    .exactOptional(),
  UpdatedTimestamp: z
    .intersection(
      DateSchema,
      z.any().meta({ description: " The timestamp of the import's last update, if applicable. " }),
    )
    .exactOptional(),
})

export type StartImportResponse = z.infer<typeof StartImportResponseSchema>

export const StartImportRequestSchema = z.object({
  Destinations: z
    .intersection(
      ImportDestinationsSchema,
      z
        .any()
        .meta({
          description:
            ' The ARN of the destination event data store. Use this parameter for a new import. ',
        }),
    )
    .exactOptional(),
  ImportSource: z
    .intersection(
      ImportSourceSchema,
      z
        .any()
        .meta({
          description:
            ' The source S3 bucket for the import. Use this parameter for a new import. ',
        }),
    )
    .exactOptional(),
  StartEventTime: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            ' Use with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. When you specify a time range, CloudTrail checks the prefix and log file names to verify the names contain a date between the specified <code>StartEventTime</code> and <code>EndEventTime</code> before attempting to import events. ',
        }),
    )
    .exactOptional(),
  EndEventTime: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            ' Use with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. When you specify a time range, CloudTrail checks the prefix and log file names to verify the names contain a date between the specified <code>StartEventTime</code> and <code>EndEventTime</code> before attempting to import events. ',
        }),
    )
    .exactOptional(),
  ImportId: z
    .intersection(
      UUIDSchema,
      z
        .any()
        .meta({
          description:
            ' The ID of the import. Use this parameter when you are retrying an import. ',
        }),
    )
    .exactOptional(),
})

export type StartImportRequest = z.infer<typeof StartImportRequestSchema>

export const AccountHasOngoingImportExceptionSchema = z.any()

export type AccountHasOngoingImportException = z.infer<
  typeof AccountHasOngoingImportExceptionSchema
>

export const InvalidImportSourceExceptionSchema = z.any()

export type InvalidImportSourceException = z.infer<typeof InvalidImportSourceExceptionSchema>

export const StartLoggingResponseSchema = z
  .object({})
  .meta({
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  })

export type StartLoggingResponse = z.infer<typeof StartLoggingResponseSchema>

export const StartLoggingRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the name or the CloudTrail ARN of the trail for which CloudTrail logs Amazon Web Services API calls. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        }),
    ),
  })
  .meta({
    description:
      'The request to CloudTrail to start logging Amazon Web Services API calls for an account.',
  })

export type StartLoggingRequest = z.infer<typeof StartLoggingRequestSchema>

export const StartQueryResponseSchema = z.object({
  QueryId: z
    .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the started query.' }))
    .exactOptional(),
})

export type StartQueryResponse = z.infer<typeof StartQueryResponseSchema>

export const StartQueryRequestSchema = z.object({
  QueryStatement: z.intersection(
    QueryStatementSchema,
    z.any().meta({ description: 'The SQL code of your query.' }),
  ),
  DeliveryS3Uri: z
    .intersection(
      DeliveryS3UriSchema,
      z
        .any()
        .meta({
          description: ' The URI for the S3 bucket where CloudTrail delivers the query results. ',
        }),
    )
    .exactOptional(),
})

export type StartQueryRequest = z.infer<typeof StartQueryRequestSchema>

export const InvalidQueryStatementExceptionSchema = z.any()

export type InvalidQueryStatementException = z.infer<typeof InvalidQueryStatementExceptionSchema>

export const MaxConcurrentQueriesExceptionSchema = z.any()

export type MaxConcurrentQueriesException = z.infer<typeof MaxConcurrentQueriesExceptionSchema>

export const StopImportResponseSchema = z.object({
  ImportId: z
    .intersection(UUIDSchema, z.any().meta({ description: ' The ID for the import. ' }))
    .exactOptional(),
  ImportSource: z
    .intersection(
      ImportSourceSchema,
      z.any().meta({ description: ' The source S3 bucket for the import. ' }),
    )
    .exactOptional(),
  Destinations: z
    .intersection(
      ImportDestinationsSchema,
      z.any().meta({ description: ' The ARN of the destination event data store. ' }),
    )
    .exactOptional(),
  ImportStatus: z
    .intersection(ImportStatusSchema, z.any().meta({ description: ' The status of the import. ' }))
    .exactOptional(),
  CreatedTimestamp: z
    .intersection(
      DateSchema,
      z.any().meta({ description: " The timestamp of the import's creation. " }),
    )
    .exactOptional(),
  UpdatedTimestamp: z
    .intersection(
      DateSchema,
      z.any().meta({ description: " The timestamp of the import's last update. " }),
    )
    .exactOptional(),
  StartEventTime: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
    )
    .exactOptional(),
  EndEventTime: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
    )
    .exactOptional(),
  ImportStatistics: z
    .intersection(
      ImportStatisticsSchema,
      z.any().meta({ description: ' Returns information on the stopped import. ' }),
    )
    .exactOptional(),
})

export type StopImportResponse = z.infer<typeof StopImportResponseSchema>

export const StopImportRequestSchema = z.object({
  ImportId: z.intersection(UUIDSchema, z.any().meta({ description: ' The ID of the import. ' })),
})

export type StopImportRequest = z.infer<typeof StopImportRequestSchema>

export const StopLoggingResponseSchema = z
  .object({})
  .meta({
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  })

export type StopLoggingResponse = z.infer<typeof StopLoggingResponseSchema>

export const StopLoggingRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the name or the CloudTrail ARN of the trail for which CloudTrail will stop logging Amazon Web Services API calls. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        }),
    ),
  })
  .meta({
    description:
      'Passes the request to CloudTrail to stop logging Amazon Web Services API calls for the specified account.',
  })

export type StopLoggingRequest = z.infer<typeof StopLoggingRequestSchema>

export const UpdateChannelResponseSchema = z.object({
  ChannelArn: z
    .intersection(
      ChannelArnSchema,
      z.any().meta({ description: 'The ARN of the channel that was updated.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      ChannelNameSchema,
      z.any().meta({ description: 'The name of the channel that was updated.' }),
    )
    .exactOptional(),
  Source: z
    .intersection(
      SourceSchema,
      z.any().meta({ description: 'The event source of the channel that was updated.' }),
    )
    .exactOptional(),
  Destinations: z
    .intersection(
      DestinationsSchema,
      z
        .any()
        .meta({
          description: 'The event data stores that log events arriving through the channel.',
        }),
    )
    .exactOptional(),
})

export type UpdateChannelResponse = z.infer<typeof UpdateChannelResponseSchema>

export const UpdateChannelRequestSchema = z.object({
  Channel: z.intersection(
    ChannelArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN or ID (the ARN suffix) of the channel that you want to update.',
      }),
  ),
  Destinations: z
    .intersection(
      DestinationsSchema,
      z
        .any()
        .meta({
          description:
            'The ARNs of event data stores that you want to log events arriving through the channel.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      ChannelNameSchema,
      z.any().meta({ description: ' Changes the name of the channel. ' }),
    )
    .exactOptional(),
})

export type UpdateChannelRequest = z.infer<typeof UpdateChannelRequestSchema>

export const UpdateEventDataStoreResponseSchema = z.object({
  EventDataStoreArn: z
    .intersection(
      EventDataStoreArnSchema,
      z.any().meta({ description: 'The ARN of the event data store.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      EventDataStoreNameSchema,
      z.any().meta({ description: 'The name of the event data store.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      EventDataStoreStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of an event data store. Values can be <code>ENABLED</code> and <code>PENDING_DELETION</code>.',
        }),
    )
    .exactOptional(),
  AdvancedEventSelectors: z
    .intersection(
      AdvancedEventSelectorsSchema,
      z
        .any()
        .meta({
          description: 'The advanced event selectors that are applied to the event data store.',
        }),
    )
    .exactOptional(),
  MultiRegionEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.',
        }),
    )
    .exactOptional(),
  OrganizationEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
        }),
    )
    .exactOptional(),
  RetentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z.any().meta({ description: 'The retention period, in days.' }),
    )
    .exactOptional(),
  TerminationProtectionEnabled: z
    .intersection(
      TerminationProtectionEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether termination protection is enabled for the event data store.',
        }),
    )
    .exactOptional(),
  CreatedTimestamp: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description: 'The timestamp that shows when an event data store was first created.',
        }),
    )
    .exactOptional(),
  UpdatedTimestamp: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp that shows when the event data store was last updated. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
        }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      EventDataStoreKmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
    )
    .exactOptional(),
})

export type UpdateEventDataStoreResponse = z.infer<typeof UpdateEventDataStoreResponseSchema>

export const UpdateEventDataStoreRequestSchema = z.object({
  EventDataStore: z.intersection(
    EventDataStoreArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN (or the ID suffix of the ARN) of the event data store that you want to update.',
      }),
  ),
  Name: z
    .intersection(
      EventDataStoreNameSchema,
      z.any().meta({ description: 'The event data store name.' }),
    )
    .exactOptional(),
  AdvancedEventSelectors: z
    .intersection(
      AdvancedEventSelectorsSchema,
      z
        .any()
        .meta({
          description:
            'The advanced event selectors used to select events for the event data store. You can configure up to five advanced event selectors for each event data store.',
        }),
    )
    .exactOptional(),
  MultiRegionEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether an event data store collects events from all regions, or only from the region in which it was created.',
        }),
    )
    .exactOptional(),
  OrganizationEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether an event data store collects events logged for an organization in Organizations.',
        }),
    )
    .exactOptional(),
  RetentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z.any().meta({ description: 'The retention period, in days.' }),
    )
    .exactOptional(),
  TerminationProtectionEnabled: z
    .intersection(
      TerminationProtectionEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Indicates that termination protection is enabled and the event data store cannot be automatically deleted.',
        }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      EventDataStoreKmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the KMS key ID to use to encrypt the events delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <important> <p>Disabling or deleting the KMS key, or removing CloudTrail permissions on the key, prevents CloudTrail from logging events to the event data store, and prevents users from querying the data in the event data store that was encrypted with the key. After you associate an event data store with a KMS key, the KMS key cannot be removed or changed. Before you disable or delete a KMS key that you are using with an event data store, delete or back up your event data store.</p> </important> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateEventDataStoreRequest = z.infer<typeof UpdateEventDataStoreRequestSchema>

export const UpdateTrailResponseSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Specifies the name of the trail.' }))
      .exactOptional(),
    S3BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the Amazon S3 bucket designated for publishing log files.',
          }),
      )
      .exactOptional(),
    S3KeyPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your IAM Log Files</a>.',
          }),
      )
      .exactOptional(),
    SnsTopicName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This field is no longer in use. Use <a>UpdateTrailResponse$SnsTopicARN</a>.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    SnsTopicARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The following is the format of a topic ARN.</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
          }),
      )
      .exactOptional(),
    IncludeGlobalServiceEvents: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
          }),
      )
      .exactOptional(),
    IsMultiRegionTrail: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the trail exists in one region or in all regions.',
          }),
      )
      .exactOptional(),
    TrailARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the ARN of the trail that was updated. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
          }),
      )
      .exactOptional(),
    LogFileValidationEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Specifies whether log file integrity validation is enabled.' }),
      )
      .exactOptional(),
    CloudWatchLogsLogGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon Resource Name (ARN) of the log group to which CloudTrail logs are delivered.',
          }),
      )
      .exactOptional(),
    CloudWatchLogsRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the KMS key ID that encrypts the logs delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
          }),
      )
      .exactOptional(),
    IsOrganizationTrail: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the trail is an organization trail.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  })

export type UpdateTrailResponse = z.infer<typeof UpdateTrailResponseSchema>

export const UpdateTrailRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the name of the trail or trail ARN. If <code>Name</code> is a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If <code>Name</code> is a trail ARN, it must be in the following format.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        }),
    ),
    S3BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the Amazon S3 bucket designated for publishing log files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
          }),
      )
      .exactOptional(),
    S3KeyPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
          }),
      )
      .exactOptional(),
    SnsTopicName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.',
          }),
      )
      .exactOptional(),
    IncludeGlobalServiceEvents: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
          }),
      )
      .exactOptional(),
    IsMultiRegionTrail: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the trail applies only to the current region or to all regions. The default is false. If the trail exists only in the current region and this value is set to true, shadow trails (replications of the trail) will be created in the other regions. If the trail exists in all regions and this value is set to false, the trail will remain in the region where it was created, and its shadow trails in other regions will be deleted. As a best practice, consider using trails that log events in all regions.',
          }),
      )
      .exactOptional(),
    EnableLogFileValidation: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether log file validation is enabled. The default is false.</p> <note> <p>When you disable log file integrity validation, the chain of digest files is broken after one hour. CloudTrail does not create digest files for log files that were delivered during a period in which log file integrity validation was disabled. For example, if you enable log file integrity validation at noon on January 1, disable it at noon on January 2, and re-enable it at noon on January 10, digest files will not be created for the log files delivered from noon on January 2 to noon on January 10. The same applies whenever you stop CloudTrail logging or delete a trail.</p> </note>',
          }),
      )
      .exactOptional(),
    CloudWatchLogsLogGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs are delivered. You must use a log group that exists in your account.</p> <p>Not required unless you specify <code>CloudWatchLogsRoleArn</code>.</p>',
          }),
      )
      .exactOptional(),
    CloudWatchLogsRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group. You must use a role that exists in your account.",
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by "alias/", a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p>alias/MyAliasName</p> </li> <li> <p>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</p> </li> <li> <p>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</p> </li> <li> <p>12345678-1234-1234-1234-123456789012</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    IsOrganizationTrail: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the trail is applied to all accounts in an organization in Organizations, or only for the current Amazon Web Services account. The default is false, and cannot be true unless the call is made on behalf of an Amazon Web Services account that is the management account or delegated administrator account for an organization in Organizations. If the trail is not an organization trail and this is set to <code>true</code>, the trail will be created in all Amazon Web Services accounts that belong to the organization. If the trail is an organization trail and this is set to <code>false</code>, the trail will remain in the current Amazon Web Services account but be deleted from all member accounts in the organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies settings to update for the trail.' })

export type UpdateTrailRequest = z.infer<typeof UpdateTrailRequestSchema>

export const QueryResultKeySchema = z.string()

export type QueryResultKey = z.infer<typeof QueryResultKeySchema>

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

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101AddTagsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.AddTags'),
    }),
    json: AddTagsRequestSchema,
    response: AddTagsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CancelQueryHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CancelQuery',
      ),
    }),
    json: CancelQueryRequestSchema,
    response: CancelQueryResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateChannelHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateChannel',
      ),
    }),
    json: CreateChannelRequestSchema,
    response: CreateChannelResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateEventDataStoreHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateEventDataStore',
      ),
    }),
    json: CreateEventDataStoreRequestSchema,
    response: CreateEventDataStoreResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateTrailHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateTrail',
      ),
    }),
    json: CreateTrailRequestSchema,
    response: CreateTrailResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteChannelHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteChannel',
      ),
    }),
    json: DeleteChannelRequestSchema,
    response: DeleteChannelResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteEventDataStoreHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteEventDataStore',
      ),
    }),
    json: DeleteEventDataStoreRequestSchema,
    response: DeleteEventDataStoreResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteResourcePolicyHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteResourcePolicy',
      ),
    }),
    json: DeleteResourcePolicyRequestSchema,
    response: DeleteResourcePolicyResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteTrailHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteTrail',
      ),
    }),
    json: DeleteTrailRequestSchema,
    response: DeleteTrailResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeregisterOrganizationDelegatedAdminHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeregisterOrganizationDelegatedAdmin',
      ),
    }),
    json: DeregisterOrganizationDelegatedAdminRequestSchema,
    response: DeregisterOrganizationDelegatedAdminResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeQueryHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeQuery',
      ),
    }),
    json: DescribeQueryRequestSchema,
    response: DescribeQueryResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeTrailsHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeTrails',
      ),
    }),
    json: DescribeTrailsRequestSchema,
    response: DescribeTrailsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetChannelHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetChannel',
      ),
    }),
    json: GetChannelRequestSchema,
    response: GetChannelResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventDataStoreHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetEventDataStore',
      ),
    }),
    json: GetEventDataStoreRequestSchema,
    response: GetEventDataStoreResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventSelectorsHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetEventSelectors',
      ),
    }),
    json: GetEventSelectorsRequestSchema,
    response: GetEventSelectorsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetImportHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetImport'),
    }),
    json: GetImportRequestSchema,
    response: GetImportResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetInsightSelectorsHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetInsightSelectors',
      ),
    }),
    json: GetInsightSelectorsRequestSchema,
    response: GetInsightSelectorsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetQueryResultsHandler =
  defineHandler({
    query: z.object({ NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetQueryResults',
      ),
    }),
    json: GetQueryResultsRequestSchema,
    response: GetQueryResultsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetResourcePolicyHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetResourcePolicy',
      ),
    }),
    json: GetResourcePolicyRequestSchema,
    response: GetResourcePolicyResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrail'),
    }),
    json: GetTrailRequestSchema,
    response: GetTrailResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailStatusHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrailStatus',
      ),
    }),
    json: GetTrailStatusRequestSchema,
    response: GetTrailStatusResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannelsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListChannels',
      ),
    }),
    json: ListChannelsRequestSchema,
    response: ListChannelsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStoresHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListEventDataStores',
      ),
    }),
    json: ListEventDataStoresRequestSchema,
    response: ListEventDataStoresResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailuresHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImportFailures',
      ),
    }),
    json: ListImportFailuresRequestSchema,
    response: ListImportFailuresResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImports',
      ),
    }),
    json: ListImportsRequestSchema,
    response: ListImportsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListPublicKeysHandler =
  defineHandler({
    query: z.object({ NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListPublicKeys',
      ),
    }),
    json: ListPublicKeysRequestSchema,
    response: ListPublicKeysResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListQueriesHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListQueries',
      ),
    }),
    json: ListQueriesRequestSchema,
    response: ListQueriesResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTagsHandler =
  defineHandler({
    query: z.object({ NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTags'),
    }),
    json: ListTagsRequestSchema,
    response: ListTagsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrailsHandler =
  defineHandler({
    query: z.object({ NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTrails',
      ),
    }),
    json: ListTrailsRequestSchema,
    response: ListTrailsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101LookupEventsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.LookupEvents',
      ),
    }),
    json: LookupEventsRequestSchema,
    response: LookupEventsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutEventSelectorsHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutEventSelectors',
      ),
    }),
    json: PutEventSelectorsRequestSchema,
    response: PutEventSelectorsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutInsightSelectorsHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutInsightSelectors',
      ),
    }),
    json: PutInsightSelectorsRequestSchema,
    response: PutInsightSelectorsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutResourcePolicyHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutResourcePolicy',
      ),
    }),
    json: PutResourcePolicyRequestSchema,
    response: PutResourcePolicyResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RegisterOrganizationDelegatedAdminHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RegisterOrganizationDelegatedAdmin',
      ),
    }),
    json: RegisterOrganizationDelegatedAdminRequestSchema,
    response: RegisterOrganizationDelegatedAdminResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RemoveTagsHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RemoveTags',
      ),
    }),
    json: RemoveTagsRequestSchema,
    response: RemoveTagsResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RestoreEventDataStoreHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RestoreEventDataStore',
      ),
    }),
    json: RestoreEventDataStoreRequestSchema,
    response: RestoreEventDataStoreResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartImportHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartImport',
      ),
    }),
    json: StartImportRequestSchema,
    response: StartImportResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartLoggingHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartLogging',
      ),
    }),
    json: StartLoggingRequestSchema,
    response: StartLoggingResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartQueryHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartQuery',
      ),
    }),
    json: StartQueryRequestSchema,
    response: StartQueryResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopImportHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopImport',
      ),
    }),
    json: StopImportRequestSchema,
    response: StopImportResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopLoggingHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopLogging',
      ),
    }),
    json: StopLoggingRequestSchema,
    response: StopLoggingResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannelHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateChannel',
      ),
    }),
    json: UpdateChannelRequestSchema,
    response: UpdateChannelResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateEventDataStoreHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateEventDataStore',
      ),
    }),
    json: UpdateEventDataStoreRequestSchema,
    response: UpdateEventDataStoreResponseSchema,
  })

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateTrailHandler =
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
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateTrail',
      ),
    }),
    json: UpdateTrailRequestSchema,
    response: UpdateTrailResponseSchema,
  })
