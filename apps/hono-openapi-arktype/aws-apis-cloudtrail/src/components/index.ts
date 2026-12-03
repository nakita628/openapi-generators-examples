import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddTagsResponseSchema = type({})
  .describe('Returns the objects or data if successful. Otherwise, returns an error.')
  .configure({ ref: 'AddTagsResponse' })

export type AddTagsResponse = typeof AddTagsResponseSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'The key in a key-value pair. The key must be must be no longer than 128 Unicode characters. The key must be unique for the resource to which it applies.',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'The value in a key-value pair of a tag. The value must be no longer than 256 Unicode characters.',
    ),
  ),
})
  .describe(
    'A custom key-value pair associated with a resource such as a CloudTrail trail, event data store, or channel.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagsListSchema = type(type(TagSchema).array())
  .and(type('unknown[] <= 200'))
  .describe('A list of tags.')
  .configure({ ref: 'TagsList' })

export type TagsList = typeof TagsListSchema.infer

export const AddTagsRequestSchema = type({
  ResourceId: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the ARN of the trail, event data store, or channel to which one or more tags will be added.</p> <p>The format of a trail ARN is: <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>The format of an event data store ARN is: <code>arn:aws:cloudtrail:us-east-2:12345678910:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE</code> </p> <p>The format of a channel ARN is: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890</code> </p>',
    ),
  ),
  TagsList: type(TagsListSchema).and(
    type('unknown').describe('Contains a list of tags, up to a limit of 50'),
  ),
})
  .describe('Specifies the tags to add to a trail, event data store, or channel.')
  .configure({ ref: 'AddTagsRequest' })

export type AddTagsRequest = typeof AddTagsRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const CloudTrailARNInvalidExceptionSchema = type('unknown').configure({
  ref: 'CloudTrailARNInvalidException',
})

export type CloudTrailARNInvalidException = typeof CloudTrailARNInvalidExceptionSchema.infer

export const ResourceTypeNotSupportedExceptionSchema = type('unknown').configure({
  ref: 'ResourceTypeNotSupportedException',
})

export type ResourceTypeNotSupportedException = typeof ResourceTypeNotSupportedExceptionSchema.infer

export const TagsLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'TagsLimitExceededException',
})

export type TagsLimitExceededException = typeof TagsLimitExceededExceptionSchema.infer

export const InvalidTrailNameExceptionSchema = type('unknown').configure({
  ref: 'InvalidTrailNameException',
})

export type InvalidTrailNameException = typeof InvalidTrailNameExceptionSchema.infer

export const InvalidTagParameterExceptionSchema = type('unknown').configure({
  ref: 'InvalidTagParameterException',
})

export type InvalidTagParameterException = typeof InvalidTagParameterExceptionSchema.infer

export const InactiveEventDataStoreExceptionSchema = type('unknown').configure({
  ref: 'InactiveEventDataStoreException',
})

export type InactiveEventDataStoreException = typeof InactiveEventDataStoreExceptionSchema.infer

export const EventDataStoreNotFoundExceptionSchema = type('unknown').configure({
  ref: 'EventDataStoreNotFoundException',
})

export type EventDataStoreNotFoundException = typeof EventDataStoreNotFoundExceptionSchema.infer

export const ChannelNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ChannelNotFoundException',
})

export type ChannelNotFoundException = typeof ChannelNotFoundExceptionSchema.infer

export const UnsupportedOperationExceptionSchema = type('unknown').configure({
  ref: 'UnsupportedOperationException',
})

export type UnsupportedOperationException = typeof UnsupportedOperationExceptionSchema.infer

export const OperationNotPermittedExceptionSchema = type('unknown').configure({
  ref: 'OperationNotPermittedException',
})

export type OperationNotPermittedException = typeof OperationNotPermittedExceptionSchema.infer

export const NotOrganizationMasterAccountExceptionSchema = type('unknown').configure({
  ref: 'NotOrganizationMasterAccountException',
})

export type NotOrganizationMasterAccountException =
  typeof NotOrganizationMasterAccountExceptionSchema.infer

export const NoManagementAccountSLRExistsExceptionSchema = type('unknown').configure({
  ref: 'NoManagementAccountSLRExistsException',
})

export type NoManagementAccountSLRExistsException =
  typeof NoManagementAccountSLRExistsExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const UUIDSchema = type('string')
  .and(/^[a-f0-9\-]+$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
  .configure({ ref: 'UUID' })

export type UUID = typeof UUIDSchema.infer

export const QueryStatusSchema = type(
  "'QUEUED' | 'RUNNING' | 'FINISHED' | 'FAILED' | 'CANCELLED' | 'TIMED_OUT'",
).configure({ ref: 'QueryStatus' })

export type QueryStatus = typeof QueryStatusSchema.infer

export const CancelQueryResponseSchema = type({
  QueryId: type(UUIDSchema).and(type('unknown').describe('The ID of the canceled query.')),
  QueryStatus: type(QueryStatusSchema).and(
    type('unknown').describe(
      'Shows the status of a query after a <code>CancelQuery</code> request. Typically, the values shown are either <code>RUNNING</code> or <code>CANCELLED</code>.',
    ),
  ),
}).configure({ ref: 'CancelQueryResponse' })

export type CancelQueryResponse = typeof CancelQueryResponseSchema.infer

export const EventDataStoreArnSchema = type('string')
  .and(/^[a-zA-Z0-9._\/\-:]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'EventDataStoreArn' })

export type EventDataStoreArn = typeof EventDataStoreArnSchema.infer

export const CancelQueryRequestSchema = type({
  'EventDataStore?': type(EventDataStoreArnSchema).and(
    type('unknown').describe(
      'The ARN (or the ID suffix of the ARN) of an event data store on which the specified query is running.EventDataStore is no longer required by CancelQueryRequest',
    ),
  ),
  QueryId: type(UUIDSchema).and(
    type('unknown').describe(
      'The ID of the query that you want to cancel. The <code>QueryId</code> comes from the response of a <code>StartQuery</code> operation.',
    ),
  ),
}).configure({ ref: 'CancelQueryRequest' })

export type CancelQueryRequest = typeof CancelQueryRequestSchema.infer

export const EventDataStoreARNInvalidExceptionSchema = type('unknown').configure({
  ref: 'EventDataStoreARNInvalidException',
})

export type EventDataStoreARNInvalidException = typeof EventDataStoreARNInvalidExceptionSchema.infer

export const InactiveQueryExceptionSchema = type('unknown').configure({
  ref: 'InactiveQueryException',
})

export type InactiveQueryException = typeof InactiveQueryExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown').configure({
  ref: 'InvalidParameterException',
})

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const QueryIdNotFoundExceptionSchema = type('unknown').configure({
  ref: 'QueryIdNotFoundException',
})

export type QueryIdNotFoundException = typeof QueryIdNotFoundExceptionSchema.infer

export const ChannelArnSchema = type('string')
  .and(/^[a-zA-Z0-9._\/\-:]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ChannelArn' })

export type ChannelArn = typeof ChannelArnSchema.infer

export const ChannelNameSchema = type('string')
  .and(/^[a-zA-Z0-9._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ChannelName' })

export type ChannelName = typeof ChannelNameSchema.infer

export const SourceSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const DestinationTypeSchema = type("'EVENT_DATA_STORE' | 'AWS_SERVICE'").configure({
  ref: 'DestinationType',
})

export type DestinationType = typeof DestinationTypeSchema.infer

export const LocationSchema = type('string')
  .and(/^[a-zA-Z0-9._\/\-:]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const DestinationSchema = type({
  Type: type(DestinationTypeSchema).and(
    type('unknown').describe(
      'The type of destination for events arriving from a channel. For channels used for a CloudTrail Lake integration, the value is <code>EventDataStore</code>. For service-linked channels, the value is <code>AWS_SERVICE</code>. ',
    ),
  ),
  Location: type(LocationSchema).and(
    type('unknown').describe(
      ' For channels used for a CloudTrail Lake integration, the location is the ARN of an event data store that receives events from a channel. For service-linked channels, the location is the name of the Amazon Web Services service.',
    ),
  ),
})
  .describe('Contains information about the destination receiving events.')
  .configure({ ref: 'Destination' })

export type Destination = typeof DestinationSchema.infer

export const DestinationsSchema = type(type(DestinationSchema).array())
  .and(type('1 <= unknown[] <= 200'))
  .configure({ ref: 'Destinations' })

export type Destinations = typeof DestinationsSchema.infer

export const CreateChannelResponseSchema = type({
  'ChannelArn?': type(ChannelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the new channel.'),
  ),
  'Name?': type(ChannelNameSchema).and(type('unknown').describe('The name of the new channel.')),
  'Source?': type(SourceSchema).and(
    type('unknown').describe('The partner or external event source name.'),
  ),
  'Destinations?': type(DestinationsSchema).and(
    type('unknown').describe(
      'The event data stores that log the events arriving through the channel.',
    ),
  ),
  'Tags?': TagsListSchema,
}).configure({ ref: 'CreateChannelResponse' })

export type CreateChannelResponse = typeof CreateChannelResponseSchema.infer

export const CreateChannelRequestSchema = type({
  Name: type(ChannelNameSchema).and(type('unknown').describe('The name of the channel.')),
  Source: type(SourceSchema).and(
    type('unknown').describe(
      '<p>The name of the partner or external event source. You cannot change this name after you create the channel. A maximum of one channel is allowed per source.</p> <p> A source can be either <code>Custom</code> for all valid non-Amazon Web Services events, or the name of a partner event source. For information about the source names for available partners, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-event-data-store-integration.html#cloudtrail-lake-partner-information">Additional information about integration partners</a> in the CloudTrail User Guide. </p>',
    ),
  ),
  Destinations: type(DestinationsSchema).and(
    type('unknown').describe(
      'One or more event data stores to which events arriving through a channel will be logged.',
    ),
  ),
  'Tags?': TagsListSchema,
}).configure({ ref: 'CreateChannelRequest' })

export type CreateChannelRequest = typeof CreateChannelRequestSchema.infer

export const ChannelMaxLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'ChannelMaxLimitExceededException',
})

export type ChannelMaxLimitExceededException = typeof ChannelMaxLimitExceededExceptionSchema.infer

export const InvalidSourceExceptionSchema = type('unknown').configure({
  ref: 'InvalidSourceException',
})

export type InvalidSourceException = typeof InvalidSourceExceptionSchema.infer

export const ChannelAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ChannelAlreadyExistsException',
})

export type ChannelAlreadyExistsException = typeof ChannelAlreadyExistsExceptionSchema.infer

export const InvalidEventDataStoreCategoryExceptionSchema = type('unknown').configure({
  ref: 'InvalidEventDataStoreCategoryException',
})

export type InvalidEventDataStoreCategoryException =
  typeof InvalidEventDataStoreCategoryExceptionSchema.infer

export const EventDataStoreNameSchema = type('string')
  .and(/^[a-zA-Z0-9._\-]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'EventDataStoreName' })

export type EventDataStoreName = typeof EventDataStoreNameSchema.infer

export const EventDataStoreStatusSchema = type(
  "'CREATED' | 'ENABLED' | 'PENDING_DELETION'",
).configure({ ref: 'EventDataStoreStatus' })

export type EventDataStoreStatus = typeof EventDataStoreStatusSchema.infer

export const SelectorNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'SelectorName' })

export type SelectorName = typeof SelectorNameSchema.infer

export const SelectorFieldSchema = type('string')
  .and(/[\w|\d|\.|_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'SelectorField' })

export type SelectorField = typeof SelectorFieldSchema.infer

export const OperatorValueSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'OperatorValue' })

export type OperatorValue = typeof OperatorValueSchema.infer

export const OperatorSchema = type(type(OperatorValueSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'Operator' })

export type Operator = typeof OperatorSchema.infer

export const AdvancedFieldSelectorSchema = type({
  Field: type(SelectorFieldSchema).and(
    type('unknown').describe(
      "<p> A field in a CloudTrail event record on which to filter events to be logged. For event data stores for Config configuration items, Audit Manager evidence, or non-Amazon Web Services events, the field is used only for selecting events as filtering is not supported. </p> <p> For CloudTrail event records, supported fields include <code>readOnly</code>, <code>eventCategory</code>, <code>eventSource</code> (for management events), <code>eventName</code>, <code>resources.type</code>, and <code>resources.ARN</code>. </p> <p> For event data stores for Config configuration items, Audit Manager evidence, or non-Amazon Web Services events, the only supported field is <code>eventCategory</code>. </p> <ul> <li> <p> <b> <code>readOnly</code> </b> - Optional. Can be set to <code>Equals</code> a value of <code>true</code> or <code>false</code>. If you do not add this field, CloudTrail logs both <code>read</code> and <code>write</code> events. A value of <code>true</code> logs only <code>read</code> events. A value of <code>false</code> logs only <code>write</code> events.</p> </li> <li> <p> <b> <code>eventSource</code> </b> - For filtering management events only. This can be set only to <code>NotEquals</code> <code>kms.amazonaws.com</code>.</p> </li> <li> <p> <b> <code>eventName</code> </b> - Can use any operator. You can use it to ﬁlter in or ﬁlter out any data event logged to CloudTrail, such as <code>PutBucket</code> or <code>GetSnapshotBlock</code>. You can have multiple values for this ﬁeld, separated by commas.</p> </li> <li> <p> <b> <code>eventCategory</code> </b> - This is required and must be set to <code>Equals</code>. </p> <ul> <li> <p> For CloudTrail event records, the value must be <code>Management</code> or <code>Data</code>. </p> </li> <li> <p> For Config configuration items, the value must be <code>ConfigurationItem</code>. </p> </li> <li> <p> For Audit Manager evidence, the value must be <code>Evidence</code>. </p> </li> <li> <p> For non-Amazon Web Services events, the value must be <code>ActivityAuditLog</code>. </p> </li> </ul> </li> <li> <p> <b> <code>resources.type</code> </b> - This ﬁeld is required for CloudTrail data events. <code>resources.type</code> can only use the <code>Equals</code> operator, and the value can be one of the following:</p> <ul> <li> <p> <code>AWS::CloudTrail::Channel</code> </p> </li> <li> <p> <code>AWS::S3::Object</code> </p> </li> <li> <p> <code>AWS::Lambda::Function</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Table</code> </p> </li> <li> <p> <code>AWS::S3Outposts::Object</code> </p> </li> <li> <p> <code>AWS::ManagedBlockchain::Node</code> </p> </li> <li> <p> <code>AWS::S3ObjectLambda::AccessPoint</code> </p> </li> <li> <p> <code>AWS::EC2::Snapshot</code> </p> </li> <li> <p> <code>AWS::S3::AccessPoint</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Stream</code> </p> </li> <li> <p> <code>AWS::Glue::Table</code> </p> </li> <li> <p> <code>AWS::FinSpace::Environment</code> </p> </li> <li> <p> <code>AWS::SageMaker::ExperimentTrialComponent</code> </p> </li> <li> <p> <code>AWS::SageMaker::FeatureGroup</code> </p> </li> </ul> <p> You can have only one <code>resources.type</code> ﬁeld per selector. To log data events on more than one resource type, add another selector.</p> </li> <li> <p> <b> <code>resources.ARN</code> </b> - You can use any operator with <code>resources.ARN</code>, but if you use <code>Equals</code> or <code>NotEquals</code>, the value must exactly match the ARN of a valid resource of the type you've speciﬁed in the template as the value of resources.type. For example, if resources.type equals <code>AWS::S3::Object</code>, the ARN must be in one of the following formats. To log all data events for all objects in a specific S3 bucket, use the <code>StartsWith</code> operator, and include only the bucket ARN as the matching value.</p> <p>The trailing slash is intentional; do not exclude it. Replace the text between less than and greater than symbols (&lt;&gt;) with resource-specific information. </p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3:::&lt;bucket_name&gt;/</code> </p> </li> <li> <p> <code>arn:&lt;partition&gt;:s3:::&lt;bucket_name&gt;/&lt;object_path&gt;/</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3::AccessPoint</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in one of the following formats. To log events on all objects in an S3 access point, we recommend that you use only the access point ARN, don’t include the object path, and use the <code>StartsWith</code> or <code>NotStartsWith</code> operators.</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;</code> </p> </li> <li> <p> <code>arn:&lt;partition&gt;:s3:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;/object/&lt;object_path&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::Lambda::Function</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:lambda:&lt;region&gt;:&lt;account_ID&gt;:function:&lt;function_name&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::DynamoDB::Table</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:dynamodb:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;table_name&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::CloudTrail::Channel</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:cloudtrail:&lt;region&gt;:&lt;account_ID&gt;:channel/&lt;channel_UUID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3Outposts::Object</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3-outposts:&lt;region&gt;:&lt;account_ID&gt;:&lt;object_path&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::ManagedBlockchain::Node</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:managedblockchain:&lt;region&gt;:&lt;account_ID&gt;:nodes/&lt;node_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3ObjectLambda::AccessPoint</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3-object-lambda:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::EC2::Snapshot</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:ec2:&lt;region&gt;::snapshot/&lt;snapshot_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::DynamoDB::Stream</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:dynamodb:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;table_name&gt;/stream/&lt;date_time&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::Glue::Table</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:glue:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;database_name&gt;/&lt;table_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::FinSpace::Environment</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:finspace:&lt;region&gt;:&lt;account_ID&gt;:environment/&lt;environment_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::SageMaker::ExperimentTrialComponent</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:sagemaker:&lt;region&gt;:&lt;account_ID&gt;:experiment-trial-component/&lt;experiment_trial_component_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::SageMaker::FeatureGroup</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:sagemaker:&lt;region&gt;:&lt;account_ID&gt;:feature-group/&lt;feature_group_name&gt;</code> </p> </li> </ul> </li> </ul>",
    ),
  ),
  'Equals?': type(OperatorSchema).and(
    type('unknown').describe(
      ' An operator that includes events that match the exact value of the event record field specified as the value of <code>Field</code>. This is the only valid operator that you can use with the <code>readOnly</code>, <code>eventCategory</code>, and <code>resources.type</code> fields.',
    ),
  ),
  'StartsWith?': type(OperatorSchema).and(
    type('unknown').describe(
      'An operator that includes events that match the first few characters of the event record field specified as the value of <code>Field</code>.',
    ),
  ),
  'EndsWith?': type(OperatorSchema).and(
    type('unknown').describe(
      'An operator that includes events that match the last few characters of the event record field specified as the value of <code>Field</code>.',
    ),
  ),
  'NotEquals?': type(OperatorSchema).and(
    type('unknown').describe(
      ' An operator that excludes events that match the exact value of the event record field specified as the value of <code>Field</code>. ',
    ),
  ),
  'NotStartsWith?': type(OperatorSchema).and(
    type('unknown').describe(
      ' An operator that excludes events that match the first few characters of the event record field specified as the value of <code>Field</code>. ',
    ),
  ),
  'NotEndsWith?': type(OperatorSchema).and(
    type('unknown').describe(
      ' An operator that excludes events that match the last few characters of the event record field specified as the value of <code>Field</code>. ',
    ),
  ),
})
  .describe('A single selector statement in an advanced event selector.')
  .configure({ ref: 'AdvancedFieldSelector' })

export type AdvancedFieldSelector = typeof AdvancedFieldSelectorSchema.infer

export const AdvancedFieldSelectorsSchema = type(type(AdvancedFieldSelectorSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'AdvancedFieldSelectors' })

export type AdvancedFieldSelectors = typeof AdvancedFieldSelectorsSchema.infer

export const AdvancedEventSelectorSchema = type({
  'Name?': type(SelectorNameSchema).and(
    type('unknown').describe(
      'An optional, descriptive name for an advanced event selector, such as "Log data events for only two S3 buckets".',
    ),
  ),
  FieldSelectors: type(AdvancedFieldSelectorsSchema).and(
    type('unknown').describe('Contains all selector statements in an advanced event selector.'),
  ),
})
  .describe(
    '<p>Advanced event selectors let you create fine-grained selectors for the following CloudTrail event record ﬁelds. They help you control costs by logging only those events that are important to you. For more information about advanced event selectors, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails</a> in the <i>CloudTrail User Guide</i>.</p> <ul> <li> <p> <code>readOnly</code> </p> </li> <li> <p> <code>eventSource</code> </p> </li> <li> <p> <code>eventName</code> </p> </li> <li> <p> <code>eventCategory</code> </p> </li> <li> <p> <code>resources.type</code> </p> </li> <li> <p> <code>resources.ARN</code> </p> </li> </ul> <p>You cannot apply both event selectors and advanced event selectors to a trail.</p>',
  )
  .configure({ ref: 'AdvancedEventSelector' })

export type AdvancedEventSelector = typeof AdvancedEventSelectorSchema.infer

export const AdvancedEventSelectorsSchema = type(AdvancedEventSelectorSchema)
  .array()
  .configure({ ref: 'AdvancedEventSelectors' })

export type AdvancedEventSelectors = typeof AdvancedEventSelectorsSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const RetentionPeriodSchema = type('number.integer >= 7 & number.integer <= 2557').configure(
  { ref: 'RetentionPeriod' },
)

export type RetentionPeriod = typeof RetentionPeriodSchema.infer

export const TerminationProtectionEnabledSchema = type('boolean').configure({
  ref: 'TerminationProtectionEnabled',
})

export type TerminationProtectionEnabled = typeof TerminationProtectionEnabledSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Date' })

export type Date = typeof DateSchema.infer

export const EventDataStoreKmsKeyIdSchema = type('string')
  .and(/^[a-zA-Z0-9._\/\-:]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
  .configure({ ref: 'EventDataStoreKmsKeyId' })

export type EventDataStoreKmsKeyId = typeof EventDataStoreKmsKeyIdSchema.infer

export const CreateEventDataStoreResponseSchema = type({
  'EventDataStoreArn?': type(EventDataStoreArnSchema).and(
    type('unknown').describe('The ARN of the event data store.'),
  ),
  'Name?': type(EventDataStoreNameSchema).and(
    type('unknown').describe('The name of the event data store.'),
  ),
  'Status?': type(EventDataStoreStatusSchema).and(
    type('unknown').describe('The status of event data store creation.'),
  ),
  'AdvancedEventSelectors?': type(AdvancedEventSelectorsSchema).and(
    type('unknown').describe(
      'The advanced event selectors that were used to select the events for the data store.',
    ),
  ),
  'MultiRegionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the event data store collects events from all regions, or only from the region in which it was created.',
    ),
  ),
  'OrganizationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
    ),
  ),
  'RetentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe('The retention period of an event data store, in days.'),
  ),
  'TerminationProtectionEnabled?': type(TerminationProtectionEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether termination protection is enabled for the event data store.',
    ),
  ),
  'TagsList?': TagsListSchema,
  'CreatedTimestamp?': type(DateSchema).and(
    type('unknown').describe('The timestamp that shows when the event data store was created.'),
  ),
  'UpdatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(
      'The timestamp that shows when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
    ),
  ),
  'KmsKeyId?': type(EventDataStoreKmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
}).configure({ ref: 'CreateEventDataStoreResponse' })

export type CreateEventDataStoreResponse = typeof CreateEventDataStoreResponseSchema.infer

export const CreateEventDataStoreRequestSchema = type({
  Name: type(EventDataStoreNameSchema).and(
    type('unknown').describe('The name of the event data store.'),
  ),
  'AdvancedEventSelectors?': type(AdvancedEventSelectorsSchema).and(
    type('unknown').describe(
      '<p>The advanced event selectors to use to select the events for the data store. You can configure up to five advanced event selectors for each event data store.</p> <p> For more information about how to use advanced event selectors to log CloudTrail events, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html#creating-data-event-selectors-advanced">Log events by using advanced event selectors</a> in the CloudTrail User Guide.</p> <p>For more information about how to use advanced event selectors to include Config configuration items in your event data store, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-lake-cli.html#lake-cli-create-eds-config">Create an event data store for Config configuration items</a> in the CloudTrail User Guide.</p> <p>For more information about how to use advanced event selectors to include non-Amazon Web Services events in your event data store, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-lake-cli.html#lake-cli-create-integration">Create an integration to log events from outside Amazon Web Services</a> in the CloudTrail User Guide.</p>',
    ),
  ),
  'MultiRegionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the event data store includes events from all regions, or only from the region in which the event data store is created.',
    ),
  ),
  'OrganizationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether an event data store collects events logged for an organization in Organizations.',
    ),
  ),
  'RetentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      'The retention period of the event data store, in days. You can set a retention period of up to 2557 days, the equivalent of seven years.',
    ),
  ),
  'TerminationProtectionEnabled?': type(TerminationProtectionEnabledSchema).and(
    type('unknown').describe(
      'Specifies whether termination protection is enabled for the event data store. If termination protection is enabled, you cannot delete the event data store until termination protection is disabled.',
    ),
  ),
  'TagsList?': TagsListSchema,
  'KmsKeyId?': type(EventDataStoreKmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the KMS key ID to use to encrypt the events delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <important> <p>Disabling or deleting the KMS key, or removing CloudTrail permissions on the key, prevents CloudTrail from logging events to the event data store, and prevents users from querying the data in the event data store that was encrypted with the key. After you associate an event data store with a KMS key, the KMS key cannot be removed or changed. Before you disable or delete a KMS key that you are using with an event data store, delete or back up your event data store.</p> </important> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'CreateEventDataStoreRequest' })

export type CreateEventDataStoreRequest = typeof CreateEventDataStoreRequestSchema.infer

export const EventDataStoreAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'EventDataStoreAlreadyExistsException',
})

export type EventDataStoreAlreadyExistsException =
  typeof EventDataStoreAlreadyExistsExceptionSchema.infer

export const EventDataStoreMaxLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'EventDataStoreMaxLimitExceededException',
})

export type EventDataStoreMaxLimitExceededException =
  typeof EventDataStoreMaxLimitExceededExceptionSchema.infer

export const InvalidEventSelectorsExceptionSchema = type('unknown').configure({
  ref: 'InvalidEventSelectorsException',
})

export type InvalidEventSelectorsException = typeof InvalidEventSelectorsExceptionSchema.infer

export const InsufficientEncryptionPolicyExceptionSchema = type('unknown').configure({
  ref: 'InsufficientEncryptionPolicyException',
})

export type InsufficientEncryptionPolicyException =
  typeof InsufficientEncryptionPolicyExceptionSchema.infer

export const InvalidKmsKeyIdExceptionSchema = type('unknown').configure({
  ref: 'InvalidKmsKeyIdException',
})

export type InvalidKmsKeyIdException = typeof InvalidKmsKeyIdExceptionSchema.infer

export const KmsKeyNotFoundExceptionSchema = type('unknown').configure({
  ref: 'KmsKeyNotFoundException',
})

export type KmsKeyNotFoundException = typeof KmsKeyNotFoundExceptionSchema.infer

export const KmsExceptionSchema = type('unknown').configure({ ref: 'KmsException' })

export type KmsException = typeof KmsExceptionSchema.infer

export const CloudTrailAccessNotEnabledExceptionSchema = type('unknown').configure({
  ref: 'CloudTrailAccessNotEnabledException',
})

export type CloudTrailAccessNotEnabledException =
  typeof CloudTrailAccessNotEnabledExceptionSchema.infer

export const InsufficientDependencyServiceAccessPermissionExceptionSchema = type(
  'unknown',
).configure({ ref: 'InsufficientDependencyServiceAccessPermissionException' })

export type InsufficientDependencyServiceAccessPermissionException =
  typeof InsufficientDependencyServiceAccessPermissionExceptionSchema.infer

export const OrganizationsNotInUseExceptionSchema = type('unknown').configure({
  ref: 'OrganizationsNotInUseException',
})

export type OrganizationsNotInUseException = typeof OrganizationsNotInUseExceptionSchema.infer

export const OrganizationNotInAllFeaturesModeExceptionSchema = type('unknown').configure({
  ref: 'OrganizationNotInAllFeaturesModeException',
})

export type OrganizationNotInAllFeaturesModeException =
  typeof OrganizationNotInAllFeaturesModeExceptionSchema.infer

export const CreateTrailResponseSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('Specifies the name of the trail.')),
  'S3BucketName?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the Amazon S3 bucket designated for publishing log files.',
    ),
  ),
  'S3KeyPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>.',
    ),
  ),
  'SnsTopicName?': type(StringSchema).and(
    type('unknown').describe('This field is no longer in use. Use SnsTopicARN.'),
  ),
  'SnsTopicARN?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The format of a topic ARN is:</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
    ),
  ),
  'IncludeGlobalServiceEvents?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
    ),
  ),
  'IsMultiRegionTrail?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the trail exists in one region or in all regions.'),
  ),
  'TrailARN?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the ARN of the trail that was created. The format of a trail ARN is:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
    ),
  ),
  'LogFileValidationEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether log file integrity validation is enabled.'),
  ),
  'CloudWatchLogsLogGroupArn?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Name (ARN) of the log group to which CloudTrail logs will be delivered.',
    ),
  ),
  'CloudWatchLogsRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
  'IsOrganizationTrail?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the trail is an organization trail.'),
  ),
})
  .describe('Returns the objects or data listed below if successful. Otherwise, returns an error.')
  .configure({ ref: 'CreateTrailResponse' })

export type CreateTrailResponse = typeof CreateTrailResponseSchema.infer

export const CreateTrailRequestSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the name of the trail. The name must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul>',
    ),
  ),
  S3BucketName: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the Amazon S3 bucket designated for publishing log files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
    ),
  ),
  'S3KeyPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
    ),
  ),
  'SnsTopicName?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.',
    ),
  ),
  'IncludeGlobalServiceEvents?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
    ),
  ),
  'IsMultiRegionTrail?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the trail is created in the current region or in all regions. The default is false, which creates a trail only in the region where you are signed in. As a best practice, consider creating trails that log events in all regions.',
    ),
  ),
  'EnableLogFileValidation?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether log file integrity validation is enabled. The default is false.</p> <note> <p>When you disable log file integrity validation, the chain of digest files is broken after one hour. CloudTrail does not create digest files for log files that were delivered during a period in which log file integrity validation was disabled. For example, if you enable log file integrity validation at noon on January 1, disable it at noon on January 2, and re-enable it at noon on January 10, digest files will not be created for the log files delivered from noon on January 2 to noon on January 10. The same applies whenever you stop CloudTrail logging or delete a trail.</p> </note>',
    ),
  ),
  'CloudWatchLogsLogGroupArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered. You must use a log group that exists in your account.</p> <p>Not required unless you specify <code>CloudWatchLogsRoleArn</code>.</p>',
    ),
  ),
  'CloudWatchLogsRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group. You must use a role that exists in your account.",
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
    ),
  ),
  'IsOrganizationTrail?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the trail is created for all accounts in an organization in Organizations, or only for the current Amazon Web Services account. The default is false, and cannot be true unless the call is made on behalf of an Amazon Web Services account that is the management account or delegated administrator account for an organization in Organizations.',
    ),
  ),
  'TagsList?': TagsListSchema,
})
  .describe('Specifies the settings for each trail.')
  .configure({ ref: 'CreateTrailRequest' })

export type CreateTrailRequest = typeof CreateTrailRequestSchema.infer

export const MaximumNumberOfTrailsExceededExceptionSchema = type('unknown').configure({
  ref: 'MaximumNumberOfTrailsExceededException',
})

export type MaximumNumberOfTrailsExceededException =
  typeof MaximumNumberOfTrailsExceededExceptionSchema.infer

export const TrailAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'TrailAlreadyExistsException',
})

export type TrailAlreadyExistsException = typeof TrailAlreadyExistsExceptionSchema.infer

export const S3BucketDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'S3BucketDoesNotExistException',
})

export type S3BucketDoesNotExistException = typeof S3BucketDoesNotExistExceptionSchema.infer

export const InsufficientS3BucketPolicyExceptionSchema = type('unknown').configure({
  ref: 'InsufficientS3BucketPolicyException',
})

export type InsufficientS3BucketPolicyException =
  typeof InsufficientS3BucketPolicyExceptionSchema.infer

export const InsufficientSnsTopicPolicyExceptionSchema = type('unknown').configure({
  ref: 'InsufficientSnsTopicPolicyException',
})

export type InsufficientSnsTopicPolicyException =
  typeof InsufficientSnsTopicPolicyExceptionSchema.infer

export const InvalidS3BucketNameExceptionSchema = type('unknown').configure({
  ref: 'InvalidS3BucketNameException',
})

export type InvalidS3BucketNameException = typeof InvalidS3BucketNameExceptionSchema.infer

export const InvalidS3PrefixExceptionSchema = type('unknown').configure({
  ref: 'InvalidS3PrefixException',
})

export type InvalidS3PrefixException = typeof InvalidS3PrefixExceptionSchema.infer

export const InvalidSnsTopicNameExceptionSchema = type('unknown').configure({
  ref: 'InvalidSnsTopicNameException',
})

export type InvalidSnsTopicNameException = typeof InvalidSnsTopicNameExceptionSchema.infer

export const TrailNotProvidedExceptionSchema = type('unknown').configure({
  ref: 'TrailNotProvidedException',
})

export type TrailNotProvidedException = typeof TrailNotProvidedExceptionSchema.infer

export const InvalidParameterCombinationExceptionSchema = type('unknown').configure({
  ref: 'InvalidParameterCombinationException',
})

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationExceptionSchema.infer

export const KmsKeyDisabledExceptionSchema = type('unknown').configure({
  ref: 'KmsKeyDisabledException',
})

export type KmsKeyDisabledException = typeof KmsKeyDisabledExceptionSchema.infer

export const InvalidCloudWatchLogsLogGroupArnExceptionSchema = type('unknown').configure({
  ref: 'InvalidCloudWatchLogsLogGroupArnException',
})

export type InvalidCloudWatchLogsLogGroupArnException =
  typeof InvalidCloudWatchLogsLogGroupArnExceptionSchema.infer

export const InvalidCloudWatchLogsRoleArnExceptionSchema = type('unknown').configure({
  ref: 'InvalidCloudWatchLogsRoleArnException',
})

export type InvalidCloudWatchLogsRoleArnException =
  typeof InvalidCloudWatchLogsRoleArnExceptionSchema.infer

export const CloudWatchLogsDeliveryUnavailableExceptionSchema = type('unknown').configure({
  ref: 'CloudWatchLogsDeliveryUnavailableException',
})

export type CloudWatchLogsDeliveryUnavailableException =
  typeof CloudWatchLogsDeliveryUnavailableExceptionSchema.infer

export const CloudTrailInvalidClientTokenIdExceptionSchema = type('unknown').configure({
  ref: 'CloudTrailInvalidClientTokenIdException',
})

export type CloudTrailInvalidClientTokenIdException =
  typeof CloudTrailInvalidClientTokenIdExceptionSchema.infer

export const DeleteChannelResponseSchema = type({}).configure({ ref: 'DeleteChannelResponse' })

export type DeleteChannelResponse = typeof DeleteChannelResponseSchema.infer

export const DeleteChannelRequestSchema = type({
  Channel: type(ChannelArnSchema).and(
    type('unknown').describe(
      'The ARN or the <code>UUID</code> value of the channel that you want to delete.',
    ),
  ),
}).configure({ ref: 'DeleteChannelRequest' })

export type DeleteChannelRequest = typeof DeleteChannelRequestSchema.infer

export const ChannelARNInvalidExceptionSchema = type('unknown').configure({
  ref: 'ChannelARNInvalidException',
})

export type ChannelARNInvalidException = typeof ChannelARNInvalidExceptionSchema.infer

export const DeleteEventDataStoreResponseSchema = type({}).configure({
  ref: 'DeleteEventDataStoreResponse',
})

export type DeleteEventDataStoreResponse = typeof DeleteEventDataStoreResponseSchema.infer

export const DeleteEventDataStoreRequestSchema = type({
  EventDataStore: type(EventDataStoreArnSchema).and(
    type('unknown').describe(
      'The ARN (or the ID suffix of the ARN) of the event data store to delete.',
    ),
  ),
}).configure({ ref: 'DeleteEventDataStoreRequest' })

export type DeleteEventDataStoreRequest = typeof DeleteEventDataStoreRequestSchema.infer

export const EventDataStoreTerminationProtectedExceptionSchema = type('unknown').configure({
  ref: 'EventDataStoreTerminationProtectedException',
})

export type EventDataStoreTerminationProtectedException =
  typeof EventDataStoreTerminationProtectedExceptionSchema.infer

export const EventDataStoreHasOngoingImportExceptionSchema = type('unknown').configure({
  ref: 'EventDataStoreHasOngoingImportException',
})

export type EventDataStoreHasOngoingImportException =
  typeof EventDataStoreHasOngoingImportExceptionSchema.infer

export const ChannelExistsForEDSExceptionSchema = type('unknown').configure({
  ref: 'ChannelExistsForEDSException',
})

export type ChannelExistsForEDSException = typeof ChannelExistsForEDSExceptionSchema.infer

export const DeleteResourcePolicyResponseSchema = type({}).configure({
  ref: 'DeleteResourcePolicyResponse',
})

export type DeleteResourcePolicyResponse = typeof DeleteResourcePolicyResponseSchema.infer

export const ResourceArnSchema = type('string')
  .and(/^[a-zA-Z0-9._\/\-:]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ResourceArn' })

export type ResourceArn = typeof ResourceArnSchema.infer

export const DeleteResourcePolicyRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      " The Amazon Resource Name (ARN) of the CloudTrail channel you're deleting the resource-based policy from. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ",
    ),
  ),
}).configure({ ref: 'DeleteResourcePolicyRequest' })

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const ResourceARNNotValidExceptionSchema = type('unknown').configure({
  ref: 'ResourceARNNotValidException',
})

export type ResourceARNNotValidException = typeof ResourceARNNotValidExceptionSchema.infer

export const ResourcePolicyNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourcePolicyNotFoundException',
})

export type ResourcePolicyNotFoundException = typeof ResourcePolicyNotFoundExceptionSchema.infer

export const DeleteTrailResponseSchema = type({})
  .describe('Returns the objects or data listed below if successful. Otherwise, returns an error.')
  .configure({ ref: 'DeleteTrailResponse' })

export type DeleteTrailResponse = typeof DeleteTrailResponseSchema.infer

export const DeleteTrailRequestSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name or the CloudTrail ARN of the trail to be deleted. The following is the format of a trail ARN. <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> ',
    ),
  ),
})
  .describe('The request that specifies the name of a trail to delete.')
  .configure({ ref: 'DeleteTrailRequest' })

export type DeleteTrailRequest = typeof DeleteTrailRequestSchema.infer

export const TrailNotFoundExceptionSchema = type('unknown').configure({
  ref: 'TrailNotFoundException',
})

export type TrailNotFoundException = typeof TrailNotFoundExceptionSchema.infer

export const InvalidHomeRegionExceptionSchema = type('unknown').configure({
  ref: 'InvalidHomeRegionException',
})

export type InvalidHomeRegionException = typeof InvalidHomeRegionExceptionSchema.infer

export const DeregisterOrganizationDelegatedAdminResponseSchema = type({})
  .describe('Returns the following response if successful. Otherwise, returns an error.')
  .configure({ ref: 'DeregisterOrganizationDelegatedAdminResponse' })

export type DeregisterOrganizationDelegatedAdminResponse =
  typeof DeregisterOrganizationDelegatedAdminResponseSchema.infer

export const AccountIdSchema = type('string')
  .and(/\d+/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .configure({ ref: 'AccountId' })

export type AccountId = typeof AccountIdSchema.infer

export const DeregisterOrganizationDelegatedAdminRequestSchema = type({
  DelegatedAdminAccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'A delegated administrator account ID. This is a member account in an organization that is currently designated as a delegated administrator.',
    ),
  ),
})
  .describe(
    'Removes CloudTrail delegated administrator permissions from a specified member account in an organization that is currently designated as a delegated administrator.',
  )
  .configure({ ref: 'DeregisterOrganizationDelegatedAdminRequest' })

export type DeregisterOrganizationDelegatedAdminRequest =
  typeof DeregisterOrganizationDelegatedAdminRequestSchema.infer

export const AccountNotFoundExceptionSchema = type('unknown').configure({
  ref: 'AccountNotFoundException',
})

export type AccountNotFoundException = typeof AccountNotFoundExceptionSchema.infer

export const AccountNotRegisteredExceptionSchema = type('unknown').configure({
  ref: 'AccountNotRegisteredException',
})

export type AccountNotRegisteredException = typeof AccountNotRegisteredExceptionSchema.infer

export const NotOrganizationManagementAccountExceptionSchema = type('unknown').configure({
  ref: 'NotOrganizationManagementAccountException',
})

export type NotOrganizationManagementAccountException =
  typeof NotOrganizationManagementAccountExceptionSchema.infer

export const QueryStatementSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .configure({ ref: 'QueryStatement' })

export type QueryStatement = typeof QueryStatementSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'Long' })

export type Long = typeof LongSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const QueryStatisticsForDescribeQuerySchema = type({
  'EventsMatched?': type(LongSchema).and(
    type('unknown').describe('The number of events that matched a query.'),
  ),
  'EventsScanned?': type(LongSchema).and(
    type('unknown').describe(
      'The number of events that the query scanned in the event data store.',
    ),
  ),
  'BytesScanned?': type(LongSchema).and(
    type('unknown').describe(
      'The total bytes that the query scanned in the event data store. This value matches the number of bytes for which your account is billed for the query, unless the query is still running.',
    ),
  ),
  'ExecutionTimeInMillis?': type(IntegerSchema).and(
    type('unknown').describe("The query's run time, in milliseconds."),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The creation time of the query.'),
  ),
})
  .describe(
    "Gets metadata about a query, including the number of events that were matched, the total number of events scanned, the query run time in milliseconds, and the query's creation time.",
  )
  .configure({ ref: 'QueryStatisticsForDescribeQuery' })

export type QueryStatisticsForDescribeQuery = typeof QueryStatisticsForDescribeQuerySchema.infer

export const ErrorMessageSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const DeliveryS3UriSchema = type('string')
  .and(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'DeliveryS3Uri' })

export type DeliveryS3Uri = typeof DeliveryS3UriSchema.infer

export const DeliveryStatusSchema = type(
  "'SUCCESS' | 'FAILED' | 'FAILED_SIGNING_FILE' | 'PENDING' | 'RESOURCE_NOT_FOUND' | 'ACCESS_DENIED' | 'ACCESS_DENIED_SIGNING_FILE' | 'CANCELLED' | 'UNKNOWN'",
).configure({ ref: 'DeliveryStatus' })

export type DeliveryStatus = typeof DeliveryStatusSchema.infer

export const DescribeQueryResponseSchema = type({
  'QueryId?': type(UUIDSchema).and(type('unknown').describe('The ID of the query.')),
  'QueryString?': type(QueryStatementSchema).and(
    type('unknown').describe('The SQL code of a query.'),
  ),
  'QueryStatus?': type(QueryStatusSchema).and(
    type('unknown').describe(
      'The status of a query. Values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code> ',
    ),
  ),
  'QueryStatistics?': type(QueryStatisticsForDescribeQuerySchema).and(
    type('unknown').describe(
      "Metadata about a query, including the number of events that were matched, the total number of events scanned, the query run time in milliseconds, and the query's creation time.",
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The error message returned if a query failed.'),
  ),
  'DeliveryS3Uri?': type(DeliveryS3UriSchema).and(
    type('unknown').describe(
      'The URI for the S3 bucket where CloudTrail delivered query results, if applicable.',
    ),
  ),
  'DeliveryStatus?': type(DeliveryStatusSchema).and(
    type('unknown').describe('The delivery status.'),
  ),
}).configure({ ref: 'DescribeQueryResponse' })

export type DescribeQueryResponse = typeof DescribeQueryResponseSchema.infer

export const DescribeQueryRequestSchema = type({
  'EventDataStore?': type(EventDataStoreArnSchema).and(
    type('unknown').describe(
      'The ARN (or the ID suffix of the ARN) of an event data store on which the specified query was run.EventDataStore is no longer required by DescribeQueryRequest',
    ),
  ),
  QueryId: type(UUIDSchema).and(type('unknown').describe('The query ID.')),
}).configure({ ref: 'DescribeQueryRequest' })

export type DescribeQueryRequest = typeof DescribeQueryRequestSchema.infer

export const TrailSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'Name of the trail set by calling <a>CreateTrail</a>. The maximum length is 128 characters.',
    ),
  ),
  'S3BucketName?': type(StringSchema).and(
    type('unknown').describe(
      'Name of the Amazon S3 bucket into which CloudTrail delivers your trail files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
    ),
  ),
  'S3KeyPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
    ),
  ),
  'SnsTopicName?': type(StringSchema).and(
    type('unknown').describe('This field is no longer in use. Use SnsTopicARN.'),
  ),
  'SnsTopicARN?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The following is the format of a topic ARN.</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
    ),
  ),
  'IncludeGlobalServiceEvents?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to <b>True</b> to include Amazon Web Services API calls from Amazon Web Services global services such as IAM. Otherwise, <b>False</b>.',
    ),
  ),
  'IsMultiRegionTrail?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the trail exists only in one region or exists in all regions.',
    ),
  ),
  'HomeRegion?': type(StringSchema).and(
    type('unknown').describe('The region in which the trail was created.'),
  ),
  'TrailARN?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the ARN of the trail. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
    ),
  ),
  'LogFileValidationEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether log file validation is enabled.'),
  ),
  'CloudWatchLogsLogGroupArn?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered.',
    ),
  ),
  'CloudWatchLogsRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the KMS key ID that encrypts the logs delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
  'HasCustomEventSelectors?': type(BooleanSchema).and(
    type('unknown').describe('Specifies if the trail has custom event selectors.'),
  ),
  'HasInsightSelectors?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether a trail has insight types specified in an <code>InsightSelector</code> list.',
    ),
  ),
  'IsOrganizationTrail?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the trail is an organization trail.'),
  ),
})
  .describe('The settings for a trail.')
  .configure({ ref: 'Trail' })

export type Trail = typeof TrailSchema.infer

export const TrailListSchema = type(TrailSchema).array().configure({ ref: 'TrailList' })

export type TrailList = typeof TrailListSchema.infer

export const DescribeTrailsResponseSchema = type({
  'trailList?': type(TrailListSchema).and(
    type('unknown').describe(
      "The list of trail objects. Trail objects with string values are only returned if values for the objects exist in a trail's configuration. For example, <code>SNSTopicName</code> and <code>SNSTopicARN</code> are only returned in results if a trail is configured to send SNS notifications. Similarly, <code>KMSKeyId</code> only appears in results if a trail's log files are encrypted with KMS customer managed keys.",
    ),
  ),
})
  .describe('Returns the objects or data listed below if successful. Otherwise, returns an error.')
  .configure({ ref: 'DescribeTrailsResponse' })

export type DescribeTrailsResponse = typeof DescribeTrailsResponseSchema.infer

export const TrailNameListSchema = type(StringSchema).array().configure({ ref: 'TrailNameList' })

export type TrailNameList = typeof TrailNameListSchema.infer

export const DescribeTrailsRequestSchema = type({
  'trailNameList?': type(TrailNameListSchema).and(
    type('unknown').describe(
      '<p>Specifies a list of trail names, trail ARNs, or both, of the trails to describe. The format of a trail ARN is:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>If an empty list is specified, information for the trail in the current region is returned.</p> <ul> <li> <p>If an empty list is specified and <code>IncludeShadowTrails</code> is false, then information for all trails in the current region is returned.</p> </li> <li> <p>If an empty list is specified and IncludeShadowTrails is null or true, then information for all trails in the current region and any associated shadow trails in other regions is returned.</p> </li> </ul> <note> <p>If one or more trail names are specified, information is returned only if the names match the names of trails belonging only to the current region and current account. To return information about a trail in another region, you must specify its trail ARN.</p> </note>',
    ),
  ),
  'includeShadowTrails?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to include shadow trails in the response. A shadow trail is the replication in a region of a trail that was created in a different region, or in the case of an organization trail, the replication of an organization trail in member accounts. If you do not include shadow trails, organization trails in a member account and region replication trails will not be returned. The default is true.',
    ),
  ),
})
  .describe('Returns information about the trail.')
  .configure({ ref: 'DescribeTrailsRequest' })

export type DescribeTrailsRequest = typeof DescribeTrailsRequestSchema.infer

export const SourceConfigSchema = type({
  'ApplyToAllRegions?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies whether the channel applies to a single region or to all regions.',
    ),
  ),
  'AdvancedEventSelectors?': type(AdvancedEventSelectorsSchema).and(
    type('unknown').describe(' The advanced event selectors that are configured for the channel.'),
  ),
})
  .describe(' Contains configuration information about the channel. ')
  .configure({ ref: 'SourceConfig' })

export type SourceConfig = typeof SourceConfigSchema.infer

export const IngestionStatusSchema = type({
  'LatestIngestionSuccessTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time stamp of the most recent successful ingestion of events for the channel.',
    ),
  ),
  'LatestIngestionSuccessEventID?': type(UUIDSchema).and(
    type('unknown').describe('The event ID of the most recent successful ingestion of events.'),
  ),
  'LatestIngestionErrorCode?': type(ErrorMessageSchema).and(
    type('unknown').describe('The error code for the most recent failure to ingest events.'),
  ),
  'LatestIngestionAttemptTime?': type(DateSchema).and(
    type('unknown').describe(
      'The time stamp of the most recent attempt to ingest events on the channel.',
    ),
  ),
  'LatestIngestionAttemptEventID?': type(UUIDSchema).and(
    type('unknown').describe('The event ID of the most recent attempt to ingest events.'),
  ),
})
  .describe(
    'A table showing information about the most recent successful and failed attempts to ingest events.',
  )
  .configure({ ref: 'IngestionStatus' })

export type IngestionStatus = typeof IngestionStatusSchema.infer

export const GetChannelResponseSchema = type({
  'ChannelArn?': type(ChannelArnSchema).and(
    type('unknown').describe(
      'The ARN of an channel returned by a <code>GetChannel</code> request.',
    ),
  ),
  'Name?': type(ChannelNameSchema).and(
    type('unknown').describe(
      ' The name of the CloudTrail channel. For service-linked channels, the name is <code>aws-service-channel/service-name/custom-suffix</code> where <code>service-name</code> represents the name of the Amazon Web Services service that created the channel and <code>custom-suffix</code> represents the suffix generated by the Amazon Web Services service. ',
    ),
  ),
  'Source?': type(SourceSchema).and(
    type('unknown').describe('The source for the CloudTrail channel.'),
  ),
  'SourceConfig?': type(SourceConfigSchema).and(
    type('unknown').describe(
      ' Provides information about the advanced event selectors configured for the channel, and whether the channel applies to all regions or a single region. ',
    ),
  ),
  'Destinations?': type(DestinationsSchema).and(
    type('unknown').describe(
      'The destinations for the channel. For channels created for integrations, the destinations are the event data stores that log events arriving through the channel. For service-linked channels, the destination is the Amazon Web Services service that created the service-linked channel to receive events.',
    ),
  ),
  'IngestionStatus?': type(IngestionStatusSchema).and(
    type('unknown').describe(
      'A table showing information about the most recent successful and failed attempts to ingest events.',
    ),
  ),
}).configure({ ref: 'GetChannelResponse' })

export type GetChannelResponse = typeof GetChannelResponseSchema.infer

export const GetChannelRequestSchema = type({
  Channel: type(ChannelArnSchema).and(
    type('unknown').describe('The ARN or <code>UUID</code> of a channel.'),
  ),
}).configure({ ref: 'GetChannelRequest' })

export type GetChannelRequest = typeof GetChannelRequestSchema.infer

export const GetEventDataStoreResponseSchema = type({
  'EventDataStoreArn?': type(EventDataStoreArnSchema).and(
    type('unknown').describe('The event data store Amazon Resource Number (ARN).'),
  ),
  'Name?': type(EventDataStoreNameSchema).and(
    type('unknown').describe('The name of the event data store.'),
  ),
  'Status?': type(EventDataStoreStatusSchema).and(
    type('unknown').describe(
      'The status of an event data store. Values can be <code>ENABLED</code> and <code>PENDING_DELETION</code>.',
    ),
  ),
  'AdvancedEventSelectors?': type(AdvancedEventSelectorsSchema).and(
    type('unknown').describe(
      'The advanced event selectors used to select events for the data store.',
    ),
  ),
  'MultiRegionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.',
    ),
  ),
  'OrganizationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
    ),
  ),
  'RetentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe('The retention period of the event data store, in days.'),
  ),
  'TerminationProtectionEnabled?': type(TerminationProtectionEnabledSchema).and(
    type('unknown').describe('Indicates that termination protection is enabled.'),
  ),
  'CreatedTimestamp?': type(DateSchema).and(
    type('unknown').describe("The timestamp of the event data store's creation."),
  ),
  'UpdatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(
      'Shows the time that an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
    ),
  ),
  'KmsKeyId?': type(EventDataStoreKmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
}).configure({ ref: 'GetEventDataStoreResponse' })

export type GetEventDataStoreResponse = typeof GetEventDataStoreResponseSchema.infer

export const GetEventDataStoreRequestSchema = type({
  EventDataStore: type(EventDataStoreArnSchema).and(
    type('unknown').describe(
      'The ARN (or ID suffix of the ARN) of the event data store about which you want information.',
    ),
  ),
}).configure({ ref: 'GetEventDataStoreRequest' })

export type GetEventDataStoreRequest = typeof GetEventDataStoreRequestSchema.infer

export const ReadWriteTypeSchema = type("'ReadOnly' | 'WriteOnly' | 'All'").configure({
  ref: 'ReadWriteType',
})

export type ReadWriteType = typeof ReadWriteTypeSchema.infer

export const DataResourceValuesSchema = type(StringSchema)
  .array()
  .configure({ ref: 'DataResourceValues' })

export type DataResourceValues = typeof DataResourceValuesSchema.infer

export const DataResourceSchema = type({
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The resource type in which you want to log data events. You can specify the following <i>basic</i> event selector resource types:</p> <ul> <li> <p> <code>AWS::S3::Object</code> </p> </li> <li> <p> <code>AWS::Lambda::Function</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Table</code> </p> </li> </ul> <p>The following resource types are also available through <i>advanced</i> event selectors. Basic event selector resource types are valid in advanced event selectors, but advanced event selector resource types are not valid in basic event selectors. For more information, see <a>AdvancedFieldSelector$Field</a>.</p> <ul> <li> <p> <code>AWS::CloudTrail::Channel</code> </p> </li> <li> <p> <code>AWS::S3Outposts::Object</code> </p> </li> <li> <p> <code>AWS::ManagedBlockchain::Node</code> </p> </li> <li> <p> <code>AWS::S3ObjectLambda::AccessPoint</code> </p> </li> <li> <p> <code>AWS::EC2::Snapshot</code> </p> </li> <li> <p> <code>AWS::S3::AccessPoint</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Stream</code> </p> </li> <li> <p> <code>AWS::Glue::Table</code> </p> </li> <li> <p> <code>AWS::FinSpace::Environment</code> </p> </li> <li> <p> <code>AWS::SageMaker::ExperimentTrialComponent</code> </p> </li> <li> <p> <code>AWS::SageMaker::FeatureGroup</code> </p> </li> </ul>',
    ),
  ),
  'Values?': type(DataResourceValuesSchema).and(
    type('unknown').describe(
      '<p>An array of Amazon Resource Name (ARN) strings or partial ARN strings for the specified objects.</p> <ul> <li> <p>To log data events for all objects in all S3 buckets in your Amazon Web Services account, specify the prefix as <code>arn:aws:s3</code>.</p> <note> <p>This also enables logging of data event activity performed by any user or role in your Amazon Web Services account, even if that activity is performed on a bucket that belongs to another Amazon Web Services account.</p> </note> </li> <li> <p>To log data events for all objects in an S3 bucket, specify the bucket and an empty object prefix such as <code>arn:aws:s3:::bucket-1/</code>. The trail logs data events for all objects in this S3 bucket.</p> </li> <li> <p>To log data events for specific objects, specify the S3 bucket and object prefix such as <code>arn:aws:s3:::bucket-1/example-images</code>. The trail logs data events for objects in this S3 bucket that match the prefix.</p> </li> <li> <p>To log data events for all Lambda functions in your Amazon Web Services account, specify the prefix as <code>arn:aws:lambda</code>.</p> <note> <p>This also enables logging of <code>Invoke</code> activity performed by any user or role in your Amazon Web Services account, even if that activity is performed on a function that belongs to another Amazon Web Services account. </p> </note> </li> <li> <p>To log data events for a specific Lambda function, specify the function ARN.</p> <note> <p>Lambda function ARNs are exact. For example, if you specify a function ARN <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld</i>, data events will only be logged for <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld</i>. They will not be logged for <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld2</i>.</p> </note> </li> <li> <p>To log data events for all DynamoDB tables in your Amazon Web Services account, specify the prefix as <code>arn:aws:dynamodb</code>.</p> </li> </ul>',
    ),
  ),
})
  .describe(
    "<p>The Amazon S3 buckets, Lambda functions, or Amazon DynamoDB tables that you specify in your event selectors for your trail to log data events. Data events provide information about the resource operations performed on or within a resource itself. These are also known as data plane operations. You can specify up to 250 data resources for a trail.</p> <note> <p>The total number of allowed data resources is 250. This number can be distributed between 1 and 5 event selectors, but the total cannot exceed 250 across all selectors for the trail.</p> <p>If you are using advanced event selectors, the maximum total number of values for all conditions, across all advanced event selectors for the trail, is 500.</p> </note> <p>The following example demonstrates how logging works when you configure logging of all data events for an S3 bucket named <code>bucket-1</code>. In this example, the CloudTrail user specified an empty prefix, and the option to log both <code>Read</code> and <code>Write</code> data events.</p> <ol> <li> <p>A user uploads an image file to <code>bucket-1</code>.</p> </li> <li> <p>The <code>PutObject</code> API operation is an Amazon S3 object-level API. It is recorded as a data event in CloudTrail. Because the CloudTrail user specified an S3 bucket with an empty prefix, events that occur on any object in that bucket are logged. The trail processes and logs the event.</p> </li> <li> <p>A user uploads an object to an Amazon S3 bucket named <code>arn:aws:s3:::bucket-2</code>.</p> </li> <li> <p>The <code>PutObject</code> API operation occurred for an object in an S3 bucket that the CloudTrail user didn't specify for the trail. The trail doesn’t log the event.</p> </li> </ol> <p>The following example demonstrates how logging works when you configure logging of Lambda data events for a Lambda function named <i>MyLambdaFunction</i>, but not for all Lambda functions.</p> <ol> <li> <p>A user runs a script that includes a call to the <i>MyLambdaFunction</i> function and the <i>MyOtherLambdaFunction</i> function.</p> </li> <li> <p>The <code>Invoke</code> API operation on <i>MyLambdaFunction</i> is an Lambda API. It is recorded as a data event in CloudTrail. Because the CloudTrail user specified logging data events for <i>MyLambdaFunction</i>, any invocations of that function are logged. The trail processes and logs the event.</p> </li> <li> <p>The <code>Invoke</code> API operation on <i>MyOtherLambdaFunction</i> is an Lambda API. Because the CloudTrail user did not specify logging data events for all Lambda functions, the <code>Invoke</code> operation for <i>MyOtherLambdaFunction</i> does not match the function specified for the trail. The trail doesn’t log the event. </p> </li> </ol>",
  )
  .configure({ ref: 'DataResource' })

export type DataResource = typeof DataResourceSchema.infer

export const DataResourcesSchema = type(DataResourceSchema)
  .array()
  .configure({ ref: 'DataResources' })

export type DataResources = typeof DataResourcesSchema.infer

export const ExcludeManagementEventSourcesSchema = type(StringSchema)
  .array()
  .configure({ ref: 'ExcludeManagementEventSources' })

export type ExcludeManagementEventSources = typeof ExcludeManagementEventSourcesSchema.infer

export const EventSelectorSchema = type({
  'ReadWriteType?': type(ReadWriteTypeSchema).and(
    type('unknown').describe(
      '<p>Specify if you want your trail to log read-only events, write-only events, or all. For example, the EC2 <code>GetConsoleOutput</code> is a read-only API operation and <code>RunInstances</code> is a write-only API operation.</p> <p> By default, the value is <code>All</code>.</p>',
    ),
  ),
  'IncludeManagementEvents?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specify if you want your event selector to include management events for your trail.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html">Management Events</a> in the <i>CloudTrail User Guide</i>.</p> <p>By default, the value is <code>true</code>.</p> <p>The first copy of management events is free. You are charged for additional copies of management events that you are logging on any subsequent trail in the same region. For more information about CloudTrail pricing, see <a href="http://aws.amazon.com/cloudtrail/pricing/">CloudTrail Pricing</a>.</p>',
    ),
  ),
  'DataResources?': type(DataResourcesSchema).and(
    type('unknown').describe(
      '<p>CloudTrail supports data event logging for Amazon S3 objects, Lambda functions, and Amazon DynamoDB tables with basic event selectors. You can specify up to 250 resources for an individual event selector, but the total number of data resources cannot exceed 250 across all event selectors in a trail. This limit does not apply if you configure resource logging for all data events.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Data Events</a> and <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/WhatIsCloudTrail-Limits.html">Limits in CloudTrail</a> in the <i>CloudTrail User Guide</i>.</p>',
    ),
  ),
  'ExcludeManagementEventSources?': type(ExcludeManagementEventSourcesSchema).and(
    type('unknown').describe(
      'An optional list of service event sources from which you do not want management events to be logged on your trail. In this release, the list can be empty (disables the filter), or it can filter out Key Management Service or Amazon RDS Data API events by containing <code>kms.amazonaws.com</code> or <code>rdsdata.amazonaws.com</code>. By default, <code>ExcludeManagementEventSources</code> is empty, and KMS and Amazon RDS Data API events are logged to your trail. You can exclude management event sources only in regions that support the event source.',
    ),
  ),
})
  .describe(
    "<p>Use event selectors to further specify the management and data event settings for your trail. By default, trails created without specific event selectors will be configured to log all read and write management events, and no data events. When an event occurs in your account, CloudTrail evaluates the event selector for all trails. For each trail, if the event matches any event selector, the trail processes and logs the event. If the event doesn't match any event selector, the trail doesn't log the event.</p> <p>You can configure up to five event selectors for a trail.</p> <p>You cannot apply both event selectors and advanced event selectors to a trail.</p>",
  )
  .configure({ ref: 'EventSelector' })

export type EventSelector = typeof EventSelectorSchema.infer

export const EventSelectorsSchema = type(EventSelectorSchema)
  .array()
  .configure({ ref: 'EventSelectors' })

export type EventSelectors = typeof EventSelectorsSchema.infer

export const GetEventSelectorsResponseSchema = type({
  'TrailARN?': type(StringSchema).and(
    type('unknown').describe('The specified trail ARN that has the event selectors.'),
  ),
  'EventSelectors?': type(EventSelectorsSchema).and(
    type('unknown').describe('The event selectors that are configured for the trail.'),
  ),
  'AdvancedEventSelectors?': type(AdvancedEventSelectorsSchema).and(
    type('unknown').describe(' The advanced event selectors that are configured for the trail. '),
  ),
}).configure({ ref: 'GetEventSelectorsResponse' })

export type GetEventSelectorsResponse = typeof GetEventSelectorsResponseSchema.infer

export const GetEventSelectorsRequestSchema = type({
  TrailName: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the format:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
    ),
  ),
}).configure({ ref: 'GetEventSelectorsRequest' })

export type GetEventSelectorsRequest = typeof GetEventSelectorsRequestSchema.infer

export const ImportDestinationsSchema = type(type(EventDataStoreArnSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'ImportDestinations' })

export type ImportDestinations = typeof ImportDestinationsSchema.infer

export const S3ImportSourceSchema = type({
  S3LocationUri: type(StringSchema).and(
    type('unknown').describe(' The URI for the source S3 bucket. '),
  ),
  S3BucketRegion: type(StringSchema).and(
    type('unknown').describe(' The region associated with the source S3 bucket. '),
  ),
  S3BucketAccessRoleArn: type(StringSchema).and(
    type('unknown').describe(' The IAM ARN role used to access the source S3 bucket. '),
  ),
})
  .describe(' The settings for the source S3 bucket. ')
  .configure({ ref: 'S3ImportSource' })

export type S3ImportSource = typeof S3ImportSourceSchema.infer

export const ImportSourceSchema = type({
  S3: type(S3ImportSourceSchema).and(type('unknown').describe(' The source S3 bucket. ')),
})
  .describe(' The import source. ')
  .configure({ ref: 'ImportSource' })

export type ImportSource = typeof ImportSourceSchema.infer

export const ImportStatusSchema = type(
  "'INITIALIZING' | 'IN_PROGRESS' | 'FAILED' | 'STOPPED' | 'COMPLETED'",
).configure({ ref: 'ImportStatus' })

export type ImportStatus = typeof ImportStatusSchema.infer

export const ImportStatisticsSchema = type({
  'PrefixesFound?': type(LongSchema).and(
    type('unknown').describe(' The number of S3 prefixes found for the import. '),
  ),
  'PrefixesCompleted?': type(LongSchema).and(
    type('unknown').describe(' The number of S3 prefixes that completed import. '),
  ),
  'FilesCompleted?': type(LongSchema).and(
    type('unknown').describe('The number of log files that completed import.'),
  ),
  'EventsCompleted?': type(LongSchema).and(
    type('unknown').describe(' The number of trail events imported into the event data store. '),
  ),
  'FailedEntries?': type(LongSchema).and(
    type('unknown').describe(' The number of failed entries. '),
  ),
})
  .describe(
    ' Provides statistics for the specified <code>ImportID</code>. CloudTrail does not update import statistics in real-time. Returned values for parameters such as <code>EventsCompleted</code> may be lower than the actual value, because CloudTrail updates statistics incrementally over the course of the import. ',
  )
  .configure({ ref: 'ImportStatistics' })

export type ImportStatistics = typeof ImportStatisticsSchema.infer

export const GetImportResponseSchema = type({
  'ImportId?': type(UUIDSchema).and(type('unknown').describe(' The ID of the import. ')),
  'Destinations?': type(ImportDestinationsSchema).and(
    type('unknown').describe(' The ARN of the destination event data store. '),
  ),
  'ImportSource?': type(ImportSourceSchema).and(
    type('unknown').describe(' The source S3 bucket. '),
  ),
  'StartEventTime?': type(DateSchema).and(
    type('unknown').describe(
      ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
    ),
  ),
  'EndEventTime?': type(DateSchema).and(
    type('unknown').describe(
      ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
    ),
  ),
  'ImportStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(' The status of the import. '),
  ),
  'CreatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(" The timestamp of the import's creation. "),
  ),
  'UpdatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(' The timestamp of when the import was updated. '),
  ),
  'ImportStatistics?': type(ImportStatisticsSchema).and(
    type('unknown').describe(
      ' Provides statistics for the import. CloudTrail does not update import statistics in real-time. Returned values for parameters such as <code>EventsCompleted</code> may be lower than the actual value, because CloudTrail updates statistics incrementally over the course of the import. ',
    ),
  ),
}).configure({ ref: 'GetImportResponse' })

export type GetImportResponse = typeof GetImportResponseSchema.infer

export const GetImportRequestSchema = type({
  ImportId: type(UUIDSchema).and(type('unknown').describe(' The ID for the import. ')),
}).configure({ ref: 'GetImportRequest' })

export type GetImportRequest = typeof GetImportRequestSchema.infer

export const ImportNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ImportNotFoundException',
})

export type ImportNotFoundException = typeof ImportNotFoundExceptionSchema.infer

export const InsightTypeSchema = type("'ApiCallRateInsight' | 'ApiErrorRateInsight'").configure({
  ref: 'InsightType',
})

export type InsightType = typeof InsightTypeSchema.infer

export const InsightSelectorSchema = type({
  'InsightType?': type(InsightTypeSchema).and(
    type('unknown').describe(
      'The type of insights to log on a trail. <code>ApiCallRateInsight</code> and <code>ApiErrorRateInsight</code> are valid insight types.',
    ),
  ),
})
  .describe('A JSON string that contains a list of insight types that are logged on a trail.')
  .configure({ ref: 'InsightSelector' })

export type InsightSelector = typeof InsightSelectorSchema.infer

export const InsightSelectorsSchema = type(InsightSelectorSchema)
  .array()
  .configure({ ref: 'InsightSelectors' })

export type InsightSelectors = typeof InsightSelectorsSchema.infer

export const GetInsightSelectorsResponseSchema = type({
  'TrailARN?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a trail for which you want to get Insights selectors.',
    ),
  ),
  'InsightSelectors?': type(InsightSelectorsSchema).and(
    type('unknown').describe(
      'A JSON string that contains the insight types you want to log on a trail. In this release, <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code> are supported as insight types.',
    ),
  ),
}).configure({ ref: 'GetInsightSelectorsResponse' })

export type GetInsightSelectorsResponse = typeof GetInsightSelectorsResponseSchema.infer

export const GetInsightSelectorsRequestSchema = type({
  TrailName: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the format:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
    ),
  ),
}).configure({ ref: 'GetInsightSelectorsRequest' })

export type GetInsightSelectorsRequest = typeof GetInsightSelectorsRequestSchema.infer

export const InsightNotEnabledExceptionSchema = type('unknown').configure({
  ref: 'InsightNotEnabledException',
})

export type InsightNotEnabledException = typeof InsightNotEnabledExceptionSchema.infer

export const QueryStatisticsSchema = type({
  'ResultsCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of results returned.'),
  ),
  'TotalResultsCount?': type(IntegerSchema).and(
    type('unknown').describe('The total number of results returned by a query.'),
  ),
  'BytesScanned?': type(LongSchema).and(
    type('unknown').describe(
      'The total bytes that the query scanned in the event data store. This value matches the number of bytes for which your account is billed for the query, unless the query is still running.',
    ),
  ),
})
  .describe('Metadata about a query, such as the number of results.')
  .configure({ ref: 'QueryStatistics' })

export type QueryStatistics = typeof QueryStatisticsSchema.infer

export const QueryResultValueSchema = type('string').configure({ ref: 'QueryResultValue' })

export type QueryResultValue = typeof QueryResultValueSchema.infer

export const QueryResultColumnSchema = type({ '[string]': QueryResultValueSchema }).configure({
  ref: 'QueryResultColumn',
})

export type QueryResultColumn = typeof QueryResultColumnSchema.infer

export const QueryResultRowSchema = type(QueryResultColumnSchema)
  .array()
  .configure({ ref: 'QueryResultRow' })

export type QueryResultRow = typeof QueryResultRowSchema.infer

export const QueryResultRowsSchema = type(QueryResultRowSchema)
  .array()
  .configure({ ref: 'QueryResultRows' })

export type QueryResultRows = typeof QueryResultRowsSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'PaginationToken' })

export type PaginationToken = typeof PaginationTokenSchema.infer

export const GetQueryResultsResponseSchema = type({
  'QueryStatus?': type(QueryStatusSchema).and(
    type('unknown').describe(
      'The status of the query. Values include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
    ),
  ),
  'QueryStatistics?': type(QueryStatisticsSchema).and(
    type('unknown').describe('Shows the count of query results.'),
  ),
  'QueryResultRows?': type(QueryResultRowsSchema).and(
    type('unknown').describe('Contains the individual event results of the query.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token you can use to get the next page of query results.'),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The error message returned if a query failed.'),
  ),
}).configure({ ref: 'GetQueryResultsResponse' })

export type GetQueryResultsResponse = typeof GetQueryResultsResponseSchema.infer

export const MaxQueryResultsSchema = type('number.integer >= 1 & number.integer <= 1000').configure(
  { ref: 'MaxQueryResults' },
)

export type MaxQueryResults = typeof MaxQueryResultsSchema.infer

export const GetQueryResultsRequestSchema = type({
  'EventDataStore?': type(EventDataStoreArnSchema).and(
    type('unknown').describe(
      'The ARN (or ID suffix of the ARN) of the event data store against which the query was run.EventDataStore is no longer required by GetQueryResultsRequest',
    ),
  ),
  QueryId: type(UUIDSchema).and(
    type('unknown').describe('The ID of the query for which you want to get results.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token you can use to get the next page of query results.'),
  ),
  'MaxQueryResults?': type(MaxQueryResultsSchema).and(
    type('unknown').describe('The maximum number of query results to display on a single page.'),
  ),
}).configure({ ref: 'GetQueryResultsRequest' })

export type GetQueryResultsRequest = typeof GetQueryResultsRequestSchema.infer

export const InvalidMaxResultsExceptionSchema = type('unknown').configure({
  ref: 'InvalidMaxResultsException',
})

export type InvalidMaxResultsException = typeof InvalidMaxResultsExceptionSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown').configure({
  ref: 'InvalidNextTokenException',
})

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ResourcePolicySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
  .configure({ ref: 'ResourcePolicy' })

export type ResourcePolicy = typeof ResourcePolicySchema.infer

export const GetResourcePolicyResponseSchema = type({
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to resource-based policy. ',
    ),
  ),
  'ResourcePolicy?': type(ResourcePolicySchema).and(
    type('unknown').describe(
      ' A JSON-formatted string that contains the resource-based policy attached to the CloudTrail channel. ',
    ),
  ),
}).configure({ ref: 'GetResourcePolicyResponse' })

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponseSchema.infer

export const GetResourcePolicyRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ',
    ),
  ),
}).configure({ ref: 'GetResourcePolicyRequest' })

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequestSchema.infer

export const GetTrailResponseSchema = type({ 'Trail?': TrailSchema }).configure({
  ref: 'GetTrailResponse',
})

export type GetTrailResponse = typeof GetTrailResponseSchema.infer

export const GetTrailRequestSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name or the Amazon Resource Name (ARN) of the trail for which you want to retrieve settings information.',
    ),
  ),
}).configure({ ref: 'GetTrailRequest' })

export type GetTrailRequest = typeof GetTrailRequestSchema.infer

export const GetTrailStatusResponseSchema = type({
  'IsLogging?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the CloudTrail trail is currently logging Amazon Web Services API calls.',
    ),
  ),
  'LatestDeliveryError?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Displays any Amazon S3 error that CloudTrail encountered when attempting to deliver log files to the designated bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error Responses</a> in the Amazon S3 API Reference. </p> <note> <p>This error occurs only when there is a problem with the destination S3 bucket, and does not occur for requests that time out. To resolve the issue, create a new bucket, and then call <code>UpdateTrail</code> to specify the new bucket; or fix the existing objects so that CloudTrail can again write to the bucket.</p> </note>',
    ),
  ),
  'LatestNotificationError?': type(StringSchema).and(
    type('unknown').describe(
      'Displays any Amazon SNS error that CloudTrail encountered when attempting to send a notification. For more information about Amazon SNS errors, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon SNS Developer Guide</a>. ',
    ),
  ),
  'LatestDeliveryTime?': type(DateSchema).and(
    type('unknown').describe(
      "Specifies the date and time that CloudTrail last delivered log files to an account's Amazon S3 bucket.",
    ),
  ),
  'LatestNotificationTime?': type(DateSchema).and(
    type('unknown').describe(
      "Specifies the date and time of the most recent Amazon SNS notification that CloudTrail has written a new log file to an account's Amazon S3 bucket.",
    ),
  ),
  'StartLoggingTime?': type(DateSchema).and(
    type('unknown').describe(
      'Specifies the most recent date and time when CloudTrail started recording API calls for an Amazon Web Services account.',
    ),
  ),
  'StopLoggingTime?': type(DateSchema).and(
    type('unknown').describe(
      'Specifies the most recent date and time when CloudTrail stopped recording API calls for an Amazon Web Services account.',
    ),
  ),
  'LatestCloudWatchLogsDeliveryError?': type(StringSchema).and(
    type('unknown').describe(
      'Displays any CloudWatch Logs error that CloudTrail encountered when attempting to deliver logs to CloudWatch Logs.',
    ),
  ),
  'LatestCloudWatchLogsDeliveryTime?': type(DateSchema).and(
    type('unknown').describe(
      'Displays the most recent date and time when CloudTrail delivered logs to CloudWatch Logs.',
    ),
  ),
  'LatestDigestDeliveryTime?': type(DateSchema).and(
    type('unknown').describe(
      "Specifies the date and time that CloudTrail last delivered a digest file to an account's Amazon S3 bucket.",
    ),
  ),
  'LatestDigestDeliveryError?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Displays any Amazon S3 error that CloudTrail encountered when attempting to deliver a digest file to the designated bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error Responses</a> in the Amazon S3 API Reference. </p> <note> <p>This error occurs only when there is a problem with the destination S3 bucket, and does not occur for requests that time out. To resolve the issue, create a new bucket, and then call <code>UpdateTrail</code> to specify the new bucket; or fix the existing objects so that CloudTrail can again write to the bucket.</p> </note>',
    ),
  ),
  'LatestDeliveryAttemptTime?': type(StringSchema).and(
    type('unknown').describe('This field is no longer in use.'),
  ),
  'LatestNotificationAttemptTime?': type(StringSchema).and(
    type('unknown').describe('This field is no longer in use.'),
  ),
  'LatestNotificationAttemptSucceeded?': type(StringSchema).and(
    type('unknown').describe('This field is no longer in use.'),
  ),
  'LatestDeliveryAttemptSucceeded?': type(StringSchema).and(
    type('unknown').describe('This field is no longer in use.'),
  ),
  'TimeLoggingStarted?': type(StringSchema).and(
    type('unknown').describe('This field is no longer in use.'),
  ),
  'TimeLoggingStopped?': type(StringSchema).and(
    type('unknown').describe('This field is no longer in use.'),
  ),
})
  .describe('Returns the objects or data listed below if successful. Otherwise, returns an error.')
  .configure({ ref: 'GetTrailStatusResponse' })

export type GetTrailStatusResponse = typeof GetTrailStatusResponseSchema.infer

export const GetTrailStatusRequestSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the name or the CloudTrail ARN of the trail for which you are requesting status. To get the status of a shadow trail (a replication of the trail in another region), you must specify its ARN. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
    ),
  ),
})
  .describe('The name of a trail about which you want the current status.')
  .configure({ ref: 'GetTrailStatusRequest' })

export type GetTrailStatusRequest = typeof GetTrailStatusRequestSchema.infer

export const ChannelSchema = type({
  'ChannelArn?': type(ChannelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a channel.'),
  ),
  'Name?': type(ChannelNameSchema).and(
    type('unknown').describe(
      ' The name of the CloudTrail channel. For service-linked channels, the name is <code>aws-service-channel/service-name/custom-suffix</code> where <code>service-name</code> represents the name of the Amazon Web Services service that created the channel and <code>custom-suffix</code> represents the suffix created by the Amazon Web Services service. ',
    ),
  ),
})
  .describe('Contains information about a returned CloudTrail channel.')
  .configure({ ref: 'Channel' })

export type Channel = typeof ChannelSchema.infer

export const ChannelsSchema = type(ChannelSchema).array().configure({ ref: 'Channels' })

export type Channels = typeof ChannelsSchema.infer

export const ListChannelsResponseSchema = type({
  'Channels?': type(ChannelsSchema).and(
    type('unknown').describe(' The list of channels in the account. '),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next page of results after a previous API call.',
    ),
  ),
}).configure({ ref: 'ListChannelsResponse' })

export type ListChannelsResponse = typeof ListChannelsResponseSchema.infer

export const ListChannelsMaxResultsCountSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'ListChannelsMaxResultsCount' })

export type ListChannelsMaxResultsCount = typeof ListChannelsMaxResultsCountSchema.infer

export const ListChannelsRequestSchema = type({
  'MaxResults?': type(ListChannelsMaxResultsCountSchema).and(
    type('unknown').describe(
      ' The maximum number of CloudTrail channels to display on a single page. ',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
    ),
  ),
}).configure({ ref: 'ListChannelsRequest' })

export type ListChannelsRequest = typeof ListChannelsRequestSchema.infer

export const EventDataStoreSchema = type({
  'EventDataStoreArn?': type(EventDataStoreArnSchema).and(
    type('unknown').describe('The ARN of the event data store.'),
  ),
  'Name?': type(EventDataStoreNameSchema).and(
    type('unknown').describe('The name of the event data store.'),
  ),
  'TerminationProtectionEnabled?': type(TerminationProtectionEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether the event data store is protected from termination.TerminationProtectionEnabled is no longer returned by ListEventDataStores',
    ),
  ),
  'Status?': type(EventDataStoreStatusSchema).and(
    type('unknown').describe(
      'The status of an event data store. Values are <code>ENABLED</code> and <code>PENDING_DELETION</code>.Status is no longer returned by ListEventDataStores',
    ),
  ),
  'AdvancedEventSelectors?': type(AdvancedEventSelectorsSchema).and(
    type('unknown').describe(
      'The advanced event selectors that were used to select events for the data store.AdvancedEventSelectors is no longer returned by ListEventDataStores',
    ),
  ),
  'MultiRegionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.MultiRegionEnabled is no longer returned by ListEventDataStores',
    ),
  ),
  'OrganizationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates that an event data store is collecting logged events for an organization.OrganizationEnabled is no longer returned by ListEventDataStores',
    ),
  ),
  'RetentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      'The retention period, in days.RetentionPeriod is no longer returned by ListEventDataStores',
    ),
  ),
  'CreatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(
      "The timestamp of the event data store's creation.CreatedTimestamp is no longer returned by ListEventDataStores",
    ),
  ),
  'UpdatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(
      'The timestamp showing when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.UpdatedTimestamp is no longer returned by ListEventDataStores',
    ),
  ),
})
  .describe(
    'A storage lake of event data against which you can run complex SQL-based queries. An event data store can include events that you have logged on your account from the last 90 to 2557 days (about three months to up to seven years). To select events for an event data store, use <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html#creating-data-event-selectors-advanced">advanced event selectors</a>.',
  )
  .configure({ ref: 'EventDataStore' })

export type EventDataStore = typeof EventDataStoreSchema.infer

export const EventDataStoresSchema = type(EventDataStoreSchema)
  .array()
  .configure({ ref: 'EventDataStores' })

export type EventDataStores = typeof EventDataStoresSchema.infer

export const ListEventDataStoresResponseSchema = type({
  'EventDataStores?': type(EventDataStoresSchema).and(
    type('unknown').describe(
      'Contains information about event data stores in the account, in the current region.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token you can use to get the next page of results.'),
  ),
}).configure({ ref: 'ListEventDataStoresResponse' })

export type ListEventDataStoresResponse = typeof ListEventDataStoresResponseSchema.infer

export const ListEventDataStoresMaxResultsCountSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'ListEventDataStoresMaxResultsCount' })

export type ListEventDataStoresMaxResultsCount =
  typeof ListEventDataStoresMaxResultsCountSchema.infer

export const ListEventDataStoresRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token you can use to get the next page of event data store results.',
    ),
  ),
  'MaxResults?': type(ListEventDataStoresMaxResultsCountSchema).and(
    type('unknown').describe(
      'The maximum number of event data stores to display on a single page.',
    ),
  ),
}).configure({ ref: 'ListEventDataStoresRequest' })

export type ListEventDataStoresRequest = typeof ListEventDataStoresRequestSchema.infer

export const ImportFailureStatusSchema = type("'FAILED' | 'RETRY' | 'SUCCEEDED'").configure({
  ref: 'ImportFailureStatus',
})

export type ImportFailureStatus = typeof ImportFailureStatusSchema.infer

export const ImportFailureListItemSchema = type({
  'Location?': type(StringSchema).and(
    type('unknown').describe(' The location of the failure in the S3 bucket. '),
  ),
  'Status?': type(ImportFailureStatusSchema).and(
    type('unknown').describe(' The status of the import. '),
  ),
  'ErrorType?': type(StringSchema).and(type('unknown').describe(' The type of import error. ')),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(' Provides the reason the import failed. '),
  ),
  'LastUpdatedTime?': type(DateSchema).and(
    type('unknown').describe(' When the import was last updated. '),
  ),
})
  .describe(' Provides information about an import failure. ')
  .configure({ ref: 'ImportFailureListItem' })

export type ImportFailureListItem = typeof ImportFailureListItemSchema.infer

export const ImportFailureListSchema = type(ImportFailureListItemSchema)
  .array()
  .configure({ ref: 'ImportFailureList' })

export type ImportFailureList = typeof ImportFailureListSchema.infer

export const ListImportFailuresResponseSchema = type({
  'Failures?': type(ImportFailureListSchema).and(
    type('unknown').describe(' Contains information about the import failures. '),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(' A token you can use to get the next page of results. '),
  ),
}).configure({ ref: 'ListImportFailuresResponse' })

export type ListImportFailuresResponse = typeof ListImportFailuresResponseSchema.infer

export const ListImportFailuresMaxResultsCountSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'ListImportFailuresMaxResultsCount' })

export type ListImportFailuresMaxResultsCount = typeof ListImportFailuresMaxResultsCountSchema.infer

export const ListImportFailuresRequestSchema = type({
  ImportId: type(UUIDSchema).and(type('unknown').describe(' The ID of the import. ')),
  'MaxResults?': type(ListImportFailuresMaxResultsCountSchema).and(
    type('unknown').describe(' The maximum number of failures to display on a single page. '),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(' A token you can use to get the next page of import failures. '),
  ),
}).configure({ ref: 'ListImportFailuresRequest' })

export type ListImportFailuresRequest = typeof ListImportFailuresRequestSchema.infer

export const ImportsListItemSchema = type({
  'ImportId?': type(UUIDSchema).and(type('unknown').describe(' The ID of the import. ')),
  'ImportStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(' The status of the import. '),
  ),
  'Destinations?': type(ImportDestinationsSchema).and(
    type('unknown').describe(' The ARN of the destination event data store. '),
  ),
  'CreatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(" The timestamp of the import's creation. "),
  ),
  'UpdatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(" The timestamp of the import's last update. "),
  ),
})
  .describe(' Contains information about an import that was returned by a lookup request. ')
  .configure({ ref: 'ImportsListItem' })

export type ImportsListItem = typeof ImportsListItemSchema.infer

export const ImportsListSchema = type(ImportsListItemSchema)
  .array()
  .configure({ ref: 'ImportsList' })

export type ImportsList = typeof ImportsListSchema.infer

export const ListImportsResponseSchema = type({
  'Imports?': type(ImportsListSchema).and(
    type('unknown').describe(' The list of returned imports. '),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(' A token you can use to get the next page of import results. '),
  ),
}).configure({ ref: 'ListImportsResponse' })

export type ListImportsResponse = typeof ListImportsResponseSchema.infer

export const ListImportsMaxResultsCountSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'ListImportsMaxResultsCount' })

export type ListImportsMaxResultsCount = typeof ListImportsMaxResultsCountSchema.infer

export const ListImportsRequestSchema = type({
  'MaxResults?': type(ListImportsMaxResultsCountSchema).and(
    type('unknown').describe(' The maximum number of imports to display on a single page. '),
  ),
  'Destination?': type(EventDataStoreArnSchema).and(
    type('unknown').describe(' The ARN of the destination event data store. '),
  ),
  'ImportStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(' The status of the import. '),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(' A token you can use to get the next page of import results. '),
  ),
}).configure({ ref: 'ListImportsRequest' })

export type ListImportsRequest = typeof ListImportsRequestSchema.infer

export const ByteBufferSchema = type('string').configure({ ref: 'ByteBuffer' })

export type ByteBuffer = typeof ByteBufferSchema.infer

export const PublicKeySchema = type({
  'Value?': type(ByteBufferSchema).and(
    type('unknown').describe('The DER encoded public key value in PKCS#1 format.'),
  ),
  'ValidityStartTime?': type(DateSchema).and(
    type('unknown').describe('The starting time of validity of the public key.'),
  ),
  'ValidityEndTime?': type(DateSchema).and(
    type('unknown').describe('The ending time of validity of the public key.'),
  ),
  'Fingerprint?': type(StringSchema).and(
    type('unknown').describe('The fingerprint of the public key.'),
  ),
})
  .describe('Contains information about a returned public key.')
  .configure({ ref: 'PublicKey' })

export type PublicKey = typeof PublicKeySchema.infer

export const PublicKeyListSchema = type(PublicKeySchema).array().configure({ ref: 'PublicKeyList' })

export type PublicKeyList = typeof PublicKeyListSchema.infer

export const ListPublicKeysResponseSchema = type({
  'PublicKeyList?': type(PublicKeyListSchema).and(
    type('unknown').describe(
      '<p>Contains an array of PublicKey objects.</p> <note> <p>The returned public keys may have validity time ranges that overlap.</p> </note>',
    ),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Reserved for future use.')),
})
  .describe('Returns the objects or data listed below if successful. Otherwise, returns an error.')
  .configure({ ref: 'ListPublicKeysResponse' })

export type ListPublicKeysResponse = typeof ListPublicKeysResponseSchema.infer

export const ListPublicKeysRequestSchema = type({
  'StartTime?': type(DateSchema).and(
    type('unknown').describe(
      'Optionally specifies, in UTC, the start of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used, and the current public key is returned.',
    ),
  ),
  'EndTime?': type(DateSchema).and(
    type('unknown').describe(
      'Optionally specifies, in UTC, the end of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used.',
    ),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Reserved for future use.')),
})
  .describe('Requests the public keys for a specified time range.')
  .configure({ ref: 'ListPublicKeysRequest' })

export type ListPublicKeysRequest = typeof ListPublicKeysRequestSchema.infer

export const InvalidTimeRangeExceptionSchema = type('unknown').configure({
  ref: 'InvalidTimeRangeException',
})

export type InvalidTimeRangeException = typeof InvalidTimeRangeExceptionSchema.infer

export const InvalidTokenExceptionSchema = type('unknown').configure({
  ref: 'InvalidTokenException',
})

export type InvalidTokenException = typeof InvalidTokenExceptionSchema.infer

export const QuerySchema = type({
  'QueryId?': type(UUIDSchema).and(type('unknown').describe('The ID of a query.')),
  'QueryStatus?': type(QueryStatusSchema).and(
    type('unknown').describe(
      'The status of the query. This can be <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
    ),
  ),
  'CreationTime?': type(DateSchema).and(type('unknown').describe('The creation time of a query.')),
})
  .describe(
    'A SQL string of criteria about events that you want to collect in an event data store.',
  )
  .configure({ ref: 'Query' })

export type Query = typeof QuerySchema.infer

export const QueriesSchema = type(QuerySchema).array().configure({ ref: 'Queries' })

export type Queries = typeof QueriesSchema.infer

export const ListQueriesResponseSchema = type({
  'Queries?': type(QueriesSchema).and(
    type('unknown').describe(
      'Lists matching query results, and shows query ID, status, and creation time of each query.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token you can use to get the next page of results.'),
  ),
}).configure({ ref: 'ListQueriesResponse' })

export type ListQueriesResponse = typeof ListQueriesResponseSchema.infer

export const ListQueriesMaxResultsCountSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'ListQueriesMaxResultsCount' })

export type ListQueriesMaxResultsCount = typeof ListQueriesMaxResultsCountSchema.infer

export const ListQueriesRequestSchema = type({
  EventDataStore: type(EventDataStoreArnSchema).and(
    type('unknown').describe(
      'The ARN (or the ID suffix of the ARN) of an event data store on which queries were run.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token you can use to get the next page of results.'),
  ),
  'MaxResults?': type(ListQueriesMaxResultsCountSchema).and(
    type('unknown').describe('The maximum number of queries to show on a page.'),
  ),
  'StartTime?': type(DateSchema).and(
    type('unknown').describe(
      'Use with <code>EndTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
    ),
  ),
  'EndTime?': type(DateSchema).and(
    type('unknown').describe(
      'Use with <code>StartTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
    ),
  ),
  'QueryStatus?': type(QueryStatusSchema).and(
    type('unknown').describe(
      'The status of queries that you want to return in results. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
    ),
  ),
}).configure({ ref: 'ListQueriesRequest' })

export type ListQueriesRequest = typeof ListQueriesRequestSchema.infer

export const InvalidDateRangeExceptionSchema = type('unknown').configure({
  ref: 'InvalidDateRangeException',
})

export type InvalidDateRangeException = typeof InvalidDateRangeExceptionSchema.infer

export const InvalidQueryStatusExceptionSchema = type('unknown').configure({
  ref: 'InvalidQueryStatusException',
})

export type InvalidQueryStatusException = typeof InvalidQueryStatusExceptionSchema.infer

export const ResourceTagSchema = type({
  'ResourceId?': type(StringSchema).and(
    type('unknown').describe('Specifies the ARN of the resource.'),
  ),
  'TagsList?': type(TagsListSchema).and(type('unknown').describe('A list of tags.')),
})
  .describe('A resource tag.')
  .configure({ ref: 'ResourceTag' })

export type ResourceTag = typeof ResourceTagSchema.infer

export const ResourceTagListSchema = type(ResourceTagSchema)
  .array()
  .configure({ ref: 'ResourceTagList' })

export type ResourceTagList = typeof ResourceTagListSchema.infer

export const ListTagsResponseSchema = type({
  'ResourceTagList?': type(ResourceTagListSchema).and(
    type('unknown').describe('A list of resource tags.'),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Reserved for future use.')),
})
  .describe('Returns the objects or data listed below if successful. Otherwise, returns an error.')
  .configure({ ref: 'ListTagsResponse' })

export type ListTagsResponse = typeof ListTagsResponseSchema.infer

export const ResourceIdListSchema = type(StringSchema).array().configure({ ref: 'ResourceIdList' })

export type ResourceIdList = typeof ResourceIdListSchema.infer

export const ListTagsRequestSchema = type({
  ResourceIdList: type(ResourceIdListSchema).and(
    type('unknown').describe(
      'Specifies a list of trail, event data store, or channel ARNs whose tags will be listed. The list has a limit of 20 ARNs.',
    ),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Reserved for future use.')),
})
  .describe('Specifies a list of tags to return.')
  .configure({ ref: 'ListTagsRequest' })

export type ListTagsRequest = typeof ListTagsRequestSchema.infer

export const TrailInfoSchema = type({
  'TrailARN?': type(StringSchema).and(type('unknown').describe('The ARN of a trail.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a trail.')),
  'HomeRegion?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services Region in which a trail was created.'),
  ),
})
  .describe(
    "Information about a CloudTrail trail, including the trail's name, home region, and Amazon Resource Name (ARN).",
  )
  .configure({ ref: 'TrailInfo' })

export type TrailInfo = typeof TrailInfoSchema.infer

export const TrailsSchema = type(TrailInfoSchema).array().configure({ ref: 'Trails' })

export type Trails = typeof TrailsSchema.infer

export const ListTrailsResponseSchema = type({
  'Trails?': type(TrailsSchema).and(
    type('unknown').describe(
      'Returns the name, ARN, and home region of trails in the current account.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token to use to get the next page of results after a previous API call. If the token does not appear, there are no more results to return. The token must be passed in with the same parameters as the previous call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
    ),
  ),
}).configure({ ref: 'ListTrailsResponse' })

export type ListTrailsResponse = typeof ListTrailsResponseSchema.infer

export const ListTrailsRequestSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
    ),
  ),
}).configure({ ref: 'ListTrailsRequest' })

export type ListTrailsRequest = typeof ListTrailsRequestSchema.infer

export const ResourceSchema = type({
  'ResourceType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of a resource referenced by the event returned. When the resource type cannot be determined, null is returned. Some examples of resource types are: <b>Instance</b> for EC2, <b>Trail</b> for CloudTrail, <b>DBInstance</b> for Amazon RDS, and <b>AccessKey</b> for IAM. To learn more about how to look up and filter events by the resource types supported for a service, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html#filtering-cloudtrail-events">Filtering CloudTrail Events</a>.',
    ),
  ),
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the resource referenced by the event returned. These are user-created names whose values will depend on the environment. For example, the resource name might be "auto-scaling-test-group" for an Auto Scaling Group or "i-1234567" for an EC2 Instance.',
    ),
  ),
})
  .describe('Specifies the type and name of a resource referenced by an event.')
  .configure({ ref: 'Resource' })

export type Resource = typeof ResourceSchema.infer

export const ResourceListSchema = type(ResourceSchema)
  .array()
  .describe('A list of resources referenced by the event returned.')
  .configure({ ref: 'ResourceList' })

export type ResourceList = typeof ResourceListSchema.infer

export const EventSchema = type({
  'EventId?': type(StringSchema).and(
    type('unknown').describe('The CloudTrail ID of the event returned.'),
  ),
  'EventName?': type(StringSchema).and(type('unknown').describe('The name of the event returned.')),
  'ReadOnly?': type(StringSchema).and(
    type('unknown').describe(
      'Information about whether the event is a write event or a read event. ',
    ),
  ),
  'AccessKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services access key ID that was used to sign the request. If the request was made with temporary security credentials, this is the access key ID of the temporary credentials.',
    ),
  ),
  'EventTime?': type(DateSchema).and(
    type('unknown').describe('The date and time of the event returned.'),
  ),
  'EventSource?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services service to which the request was made.'),
  ),
  'Username?': type(StringSchema).and(
    type('unknown').describe(
      'A user name or role name of the requester that called the API in the event returned.',
    ),
  ),
  'Resources?': type(ResourceListSchema).and(
    type('unknown').describe('A list of resources referenced by the event returned.'),
  ),
  'CloudTrailEvent?': type(StringSchema).and(
    type('unknown').describe('A JSON string that contains a representation of the event returned.'),
  ),
})
  .describe(
    'Contains information about an event that was returned by a lookup request. The result includes a representation of a CloudTrail event.',
  )
  .configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const EventsListSchema = type(EventSchema).array().configure({ ref: 'EventsList' })

export type EventsList = typeof EventsListSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const LookupEventsResponseSchema = type({
  'Events?': type(EventsListSchema).and(
    type('unknown').describe(
      'A list of events returned based on the lookup attributes specified and the CloudTrail event. The events list is sorted by time. The most recent event is listed first.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The token to use to get the next page of results after a previous API call. If the token does not appear, there are no more results to return. The token must be passed in with the same parameters as the previous call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
    ),
  ),
})
  .describe('Contains a response to a LookupEvents action.')
  .configure({ ref: 'LookupEventsResponse' })

export type LookupEventsResponse = typeof LookupEventsResponseSchema.infer

export const LookupAttributeKeySchema = type(
  "'EventId' | 'EventName' | 'ReadOnly' | 'Username' | 'ResourceType' | 'ResourceName' | 'EventSource' | 'AccessKeyId'",
).configure({ ref: 'LookupAttributeKey' })

export type LookupAttributeKey = typeof LookupAttributeKeySchema.infer

export const LookupAttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
  .configure({ ref: 'LookupAttributeValue' })

export type LookupAttributeValue = typeof LookupAttributeValueSchema.infer

export const LookupAttributeSchema = type({
  AttributeKey: type(LookupAttributeKeySchema).and(
    type('unknown').describe('Specifies an attribute on which to filter the events returned.'),
  ),
  AttributeValue: type(LookupAttributeValueSchema).and(
    type('unknown').describe('Specifies a value for the specified AttributeKey.'),
  ),
})
  .describe('Specifies an attribute and value that filter the events returned.')
  .configure({ ref: 'LookupAttribute' })

export type LookupAttribute = typeof LookupAttributeSchema.infer

export const LookupAttributesListSchema = type(LookupAttributeSchema)
  .array()
  .configure({ ref: 'LookupAttributesList' })

export type LookupAttributesList = typeof LookupAttributesListSchema.infer

export const EventCategorySchema = type("'insight'").configure({ ref: 'EventCategory' })

export type EventCategory = typeof EventCategorySchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const LookupEventsRequestSchema = type({
  'LookupAttributes?': type(LookupAttributesListSchema).and(
    type('unknown').describe(
      'Contains a list of lookup attributes. Currently the list can contain only one item.',
    ),
  ),
  'StartTime?': type(DateSchema).and(
    type('unknown').describe(
      'Specifies that only events that occur after or at the specified time are returned. If the specified start time is after the specified end time, an error is returned.',
    ),
  ),
  'EndTime?': type(DateSchema).and(
    type('unknown').describe(
      'Specifies that only events that occur before or at the specified time are returned. If the specified end time is before the specified start time, an error is returned.',
    ),
  ),
  'EventCategory?': type(EventCategorySchema).and(
    type('unknown').describe(
      'Specifies the event category. If you do not specify an event category, events of the category are not returned in the response. For example, if you do not specify <code>insight</code> as the value of <code>EventCategory</code>, no Insights events are returned.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The number of events to return. Possible values are 1 through 50. The default is 50.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
    ),
  ),
})
  .describe('Contains a request for LookupEvents.')
  .configure({ ref: 'LookupEventsRequest' })

export type LookupEventsRequest = typeof LookupEventsRequestSchema.infer

export const InvalidLookupAttributesExceptionSchema = type('unknown').configure({
  ref: 'InvalidLookupAttributesException',
})

export type InvalidLookupAttributesException = typeof InvalidLookupAttributesExceptionSchema.infer

export const InvalidEventCategoryExceptionSchema = type('unknown').configure({
  ref: 'InvalidEventCategoryException',
})

export type InvalidEventCategoryException = typeof InvalidEventCategoryExceptionSchema.infer

export const PutEventSelectorsResponseSchema = type({
  'TrailARN?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the ARN of the trail that was updated with event selectors. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
    ),
  ),
  'EventSelectors?': type(EventSelectorsSchema).and(
    type('unknown').describe('Specifies the event selectors configured for your trail.'),
  ),
  'AdvancedEventSelectors?': type(AdvancedEventSelectorsSchema).and(
    type('unknown').describe('Specifies the advanced event selectors configured for your trail.'),
  ),
}).configure({ ref: 'PutEventSelectorsResponse' })

export type PutEventSelectorsResponse = typeof PutEventSelectorsResponseSchema.infer

export const PutEventSelectorsRequestSchema = type({
  TrailName: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the following format.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
    ),
  ),
  'EventSelectors?': type(EventSelectorsSchema).and(
    type('unknown').describe(
      'Specifies the settings for your event selectors. You can configure up to five event selectors for a trail. You can use either <code>EventSelectors</code> or <code>AdvancedEventSelectors</code> in a <code>PutEventSelectors</code> request, but not both. If you apply <code>EventSelectors</code> to a trail, any existing <code>AdvancedEventSelectors</code> are overwritten.',
    ),
  ),
  'AdvancedEventSelectors?': type(AdvancedEventSelectorsSchema).and(
    type('unknown').describe(
      ' Specifies the settings for advanced event selectors. You can add advanced event selectors, and conditions for your advanced event selectors, up to a maximum of 500 values for all conditions and selectors on a trail. You can use either <code>AdvancedEventSelectors</code> or <code>EventSelectors</code>, but not both. If you apply <code>AdvancedEventSelectors</code> to a trail, any existing <code>EventSelectors</code> are overwritten. For more information about advanced event selectors, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails</a> in the <i>CloudTrail User Guide</i>. ',
    ),
  ),
}).configure({ ref: 'PutEventSelectorsRequest' })

export type PutEventSelectorsRequest = typeof PutEventSelectorsRequestSchema.infer

export const PutInsightSelectorsResponseSchema = type({
  'TrailARN?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a trail for which you want to change or add Insights selectors.',
    ),
  ),
  'InsightSelectors?': type(InsightSelectorsSchema).and(
    type('unknown').describe(
      'A JSON string that contains the Insights event types that you want to log on a trail. The valid Insights types in this release are <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code>.',
    ),
  ),
}).configure({ ref: 'PutInsightSelectorsResponse' })

export type PutInsightSelectorsResponse = typeof PutInsightSelectorsResponseSchema.infer

export const PutInsightSelectorsRequestSchema = type({
  TrailName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the CloudTrail trail for which you want to change or add Insights selectors.',
    ),
  ),
  InsightSelectors: type(InsightSelectorsSchema).and(
    type('unknown').describe(
      'A JSON string that contains the insight types you want to log on a trail. <code>ApiCallRateInsight</code> and <code>ApiErrorRateInsight</code> are valid insight types.',
    ),
  ),
}).configure({ ref: 'PutInsightSelectorsRequest' })

export type PutInsightSelectorsRequest = typeof PutInsightSelectorsRequestSchema.infer

export const InvalidInsightSelectorsExceptionSchema = type('unknown').configure({
  ref: 'InvalidInsightSelectorsException',
})

export type InvalidInsightSelectorsException = typeof InvalidInsightSelectorsExceptionSchema.infer

export const PutResourcePolicyResponseSchema = type({
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. ',
    ),
  ),
  'ResourcePolicy?': type(ResourcePolicySchema).and(
    type('unknown').describe(
      ' The JSON-formatted string of the Amazon Web Services resource-based policy attached to the CloudTrail channel. ',
    ),
  ),
}).configure({ ref: 'PutResourcePolicyResponse' })

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponseSchema.infer

export const PutResourcePolicyRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ',
    ),
  ),
  ResourcePolicy: type(ResourcePolicySchema).and(
    type('unknown').describe(
      '<p> A JSON-formatted string for an Amazon Web Services resource-based policy. </p> <p>The following are requirements for the resource policy:</p> <ul> <li> <p> Contains only one action: cloudtrail-data:PutAuditEvents </p> </li> <li> <p> Contains at least one statement. The policy can have a maximum of 20 statements. </p> </li> <li> <p> Each statement contains at least one principal. A statement can have a maximum of 50 principals. </p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'PutResourcePolicyRequest' })

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const ResourcePolicyNotValidExceptionSchema = type('unknown').configure({
  ref: 'ResourcePolicyNotValidException',
})

export type ResourcePolicyNotValidException = typeof ResourcePolicyNotValidExceptionSchema.infer

export const RegisterOrganizationDelegatedAdminResponseSchema = type({})
  .describe('Returns the following response if successful. Otherwise, returns an error.')
  .configure({ ref: 'RegisterOrganizationDelegatedAdminResponse' })

export type RegisterOrganizationDelegatedAdminResponse =
  typeof RegisterOrganizationDelegatedAdminResponseSchema.infer

export const RegisterOrganizationDelegatedAdminRequestSchema = type({
  MemberAccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'An organization member account ID that you want to designate as a delegated administrator.',
    ),
  ),
})
  .describe('Specifies an organization member account ID as a CloudTrail delegated administrator.')
  .configure({ ref: 'RegisterOrganizationDelegatedAdminRequest' })

export type RegisterOrganizationDelegatedAdminRequest =
  typeof RegisterOrganizationDelegatedAdminRequestSchema.infer

export const AccountRegisteredExceptionSchema = type('unknown').configure({
  ref: 'AccountRegisteredException',
})

export type AccountRegisteredException = typeof AccountRegisteredExceptionSchema.infer

export const CannotDelegateManagementAccountExceptionSchema = type('unknown').configure({
  ref: 'CannotDelegateManagementAccountException',
})

export type CannotDelegateManagementAccountException =
  typeof CannotDelegateManagementAccountExceptionSchema.infer

export const DelegatedAdminAccountLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'DelegatedAdminAccountLimitExceededException',
})

export type DelegatedAdminAccountLimitExceededException =
  typeof DelegatedAdminAccountLimitExceededExceptionSchema.infer

export const RemoveTagsResponseSchema = type({})
  .describe('Returns the objects or data listed below if successful. Otherwise, returns an error.')
  .configure({ ref: 'RemoveTagsResponse' })

export type RemoveTagsResponse = typeof RemoveTagsResponseSchema.infer

export const RemoveTagsRequestSchema = type({
  ResourceId: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the ARN of the trail, event data store, or channel from which tags should be removed.</p> <p> Example trail ARN format: <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>Example event data store ARN format: <code>arn:aws:cloudtrail:us-east-2:12345678910:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE</code> </p> <p>Example channel ARN format: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890</code> </p>',
    ),
  ),
  TagsList: type(TagsListSchema).and(
    type('unknown').describe('Specifies a list of tags to be removed.'),
  ),
})
  .describe('Specifies the tags to remove from a trail, event data store, or channel.')
  .configure({ ref: 'RemoveTagsRequest' })

export type RemoveTagsRequest = typeof RemoveTagsRequestSchema.infer

export const RestoreEventDataStoreResponseSchema = type({
  'EventDataStoreArn?': type(EventDataStoreArnSchema).and(
    type('unknown').describe('The event data store ARN.'),
  ),
  'Name?': type(EventDataStoreNameSchema).and(
    type('unknown').describe('The name of the event data store.'),
  ),
  'Status?': type(EventDataStoreStatusSchema).and(
    type('unknown').describe('The status of the event data store.'),
  ),
  'AdvancedEventSelectors?': type(AdvancedEventSelectorsSchema).and(
    type('unknown').describe('The advanced event selectors that were used to select events.'),
  ),
  'MultiRegionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the event data store is collecting events from all regions, or only from the region in which the event data store was created.',
    ),
  ),
  'OrganizationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
    ),
  ),
  'RetentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe('The retention period, in days.'),
  ),
  'TerminationProtectionEnabled?': type(TerminationProtectionEnabledSchema).and(
    type('unknown').describe(
      'Indicates that termination protection is enabled and the event data store cannot be automatically deleted.',
    ),
  ),
  'CreatedTimestamp?': type(DateSchema).and(
    type('unknown').describe("The timestamp of an event data store's creation."),
  ),
  'UpdatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(
      'The timestamp that shows when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
    ),
  ),
  'KmsKeyId?': type(EventDataStoreKmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
}).configure({ ref: 'RestoreEventDataStoreResponse' })

export type RestoreEventDataStoreResponse = typeof RestoreEventDataStoreResponseSchema.infer

export const RestoreEventDataStoreRequestSchema = type({
  EventDataStore: type(EventDataStoreArnSchema).and(
    type('unknown').describe(
      'The ARN (or the ID suffix of the ARN) of the event data store that you want to restore.',
    ),
  ),
}).configure({ ref: 'RestoreEventDataStoreRequest' })

export type RestoreEventDataStoreRequest = typeof RestoreEventDataStoreRequestSchema.infer

export const InvalidEventDataStoreStatusExceptionSchema = type('unknown').configure({
  ref: 'InvalidEventDataStoreStatusException',
})

export type InvalidEventDataStoreStatusException =
  typeof InvalidEventDataStoreStatusExceptionSchema.infer

export const StartImportResponseSchema = type({
  'ImportId?': type(UUIDSchema).and(type('unknown').describe(' The ID of the import. ')),
  'Destinations?': type(ImportDestinationsSchema).and(
    type('unknown').describe(' The ARN of the destination event data store. '),
  ),
  'ImportSource?': type(ImportSourceSchema).and(
    type('unknown').describe(' The source S3 bucket for the import. '),
  ),
  'StartEventTime?': type(DateSchema).and(
    type('unknown').describe(
      ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
    ),
  ),
  'EndEventTime?': type(DateSchema).and(
    type('unknown').describe(
      ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
    ),
  ),
  'ImportStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(
      ' Shows the status of the import after a <code>StartImport</code> request. An import finishes with a status of <code>COMPLETED</code> if there were no failures, or <code>FAILED</code> if there were failures. ',
    ),
  ),
  'CreatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(" The timestamp for the import's creation. "),
  ),
  'UpdatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(" The timestamp of the import's last update, if applicable. "),
  ),
}).configure({ ref: 'StartImportResponse' })

export type StartImportResponse = typeof StartImportResponseSchema.infer

export const StartImportRequestSchema = type({
  'Destinations?': type(ImportDestinationsSchema).and(
    type('unknown').describe(
      ' The ARN of the destination event data store. Use this parameter for a new import. ',
    ),
  ),
  'ImportSource?': type(ImportSourceSchema).and(
    type('unknown').describe(
      ' The source S3 bucket for the import. Use this parameter for a new import. ',
    ),
  ),
  'StartEventTime?': type(DateSchema).and(
    type('unknown').describe(
      ' Use with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. When you specify a time range, CloudTrail checks the prefix and log file names to verify the names contain a date between the specified <code>StartEventTime</code> and <code>EndEventTime</code> before attempting to import events. ',
    ),
  ),
  'EndEventTime?': type(DateSchema).and(
    type('unknown').describe(
      ' Use with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. When you specify a time range, CloudTrail checks the prefix and log file names to verify the names contain a date between the specified <code>StartEventTime</code> and <code>EndEventTime</code> before attempting to import events. ',
    ),
  ),
  'ImportId?': type(UUIDSchema).and(
    type('unknown').describe(
      ' The ID of the import. Use this parameter when you are retrying an import. ',
    ),
  ),
}).configure({ ref: 'StartImportRequest' })

export type StartImportRequest = typeof StartImportRequestSchema.infer

export const AccountHasOngoingImportExceptionSchema = type('unknown').configure({
  ref: 'AccountHasOngoingImportException',
})

export type AccountHasOngoingImportException = typeof AccountHasOngoingImportExceptionSchema.infer

export const InvalidImportSourceExceptionSchema = type('unknown').configure({
  ref: 'InvalidImportSourceException',
})

export type InvalidImportSourceException = typeof InvalidImportSourceExceptionSchema.infer

export const StartLoggingResponseSchema = type({})
  .describe('Returns the objects or data listed below if successful. Otherwise, returns an error.')
  .configure({ ref: 'StartLoggingResponse' })

export type StartLoggingResponse = typeof StartLoggingResponseSchema.infer

export const StartLoggingRequestSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the name or the CloudTrail ARN of the trail for which CloudTrail logs Amazon Web Services API calls. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
    ),
  ),
})
  .describe(
    'The request to CloudTrail to start logging Amazon Web Services API calls for an account.',
  )
  .configure({ ref: 'StartLoggingRequest' })

export type StartLoggingRequest = typeof StartLoggingRequestSchema.infer

export const StartQueryResponseSchema = type({
  'QueryId?': type(UUIDSchema).and(type('unknown').describe('The ID of the started query.')),
}).configure({ ref: 'StartQueryResponse' })

export type StartQueryResponse = typeof StartQueryResponseSchema.infer

export const StartQueryRequestSchema = type({
  QueryStatement: type(QueryStatementSchema).and(
    type('unknown').describe('The SQL code of your query.'),
  ),
  'DeliveryS3Uri?': type(DeliveryS3UriSchema).and(
    type('unknown').describe(
      ' The URI for the S3 bucket where CloudTrail delivers the query results. ',
    ),
  ),
}).configure({ ref: 'StartQueryRequest' })

export type StartQueryRequest = typeof StartQueryRequestSchema.infer

export const InvalidQueryStatementExceptionSchema = type('unknown').configure({
  ref: 'InvalidQueryStatementException',
})

export type InvalidQueryStatementException = typeof InvalidQueryStatementExceptionSchema.infer

export const MaxConcurrentQueriesExceptionSchema = type('unknown').configure({
  ref: 'MaxConcurrentQueriesException',
})

export type MaxConcurrentQueriesException = typeof MaxConcurrentQueriesExceptionSchema.infer

export const StopImportResponseSchema = type({
  'ImportId?': type(UUIDSchema).and(type('unknown').describe(' The ID for the import. ')),
  'ImportSource?': type(ImportSourceSchema).and(
    type('unknown').describe(' The source S3 bucket for the import. '),
  ),
  'Destinations?': type(ImportDestinationsSchema).and(
    type('unknown').describe(' The ARN of the destination event data store. '),
  ),
  'ImportStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(' The status of the import. '),
  ),
  'CreatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(" The timestamp of the import's creation. "),
  ),
  'UpdatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(" The timestamp of the import's last update. "),
  ),
  'StartEventTime?': type(DateSchema).and(
    type('unknown').describe(
      ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
    ),
  ),
  'EndEventTime?': type(DateSchema).and(
    type('unknown').describe(
      ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
    ),
  ),
  'ImportStatistics?': type(ImportStatisticsSchema).and(
    type('unknown').describe(' Returns information on the stopped import. '),
  ),
}).configure({ ref: 'StopImportResponse' })

export type StopImportResponse = typeof StopImportResponseSchema.infer

export const StopImportRequestSchema = type({
  ImportId: type(UUIDSchema).and(type('unknown').describe(' The ID of the import. ')),
}).configure({ ref: 'StopImportRequest' })

export type StopImportRequest = typeof StopImportRequestSchema.infer

export const StopLoggingResponseSchema = type({})
  .describe('Returns the objects or data listed below if successful. Otherwise, returns an error.')
  .configure({ ref: 'StopLoggingResponse' })

export type StopLoggingResponse = typeof StopLoggingResponseSchema.infer

export const StopLoggingRequestSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the name or the CloudTrail ARN of the trail for which CloudTrail will stop logging Amazon Web Services API calls. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
    ),
  ),
})
  .describe(
    'Passes the request to CloudTrail to stop logging Amazon Web Services API calls for the specified account.',
  )
  .configure({ ref: 'StopLoggingRequest' })

export type StopLoggingRequest = typeof StopLoggingRequestSchema.infer

export const UpdateChannelResponseSchema = type({
  'ChannelArn?': type(ChannelArnSchema).and(
    type('unknown').describe('The ARN of the channel that was updated.'),
  ),
  'Name?': type(ChannelNameSchema).and(
    type('unknown').describe('The name of the channel that was updated.'),
  ),
  'Source?': type(SourceSchema).and(
    type('unknown').describe('The event source of the channel that was updated.'),
  ),
  'Destinations?': type(DestinationsSchema).and(
    type('unknown').describe('The event data stores that log events arriving through the channel.'),
  ),
}).configure({ ref: 'UpdateChannelResponse' })

export type UpdateChannelResponse = typeof UpdateChannelResponseSchema.infer

export const UpdateChannelRequestSchema = type({
  Channel: type(ChannelArnSchema).and(
    type('unknown').describe(
      'The ARN or ID (the ARN suffix) of the channel that you want to update.',
    ),
  ),
  'Destinations?': type(DestinationsSchema).and(
    type('unknown').describe(
      'The ARNs of event data stores that you want to log events arriving through the channel.',
    ),
  ),
  'Name?': type(ChannelNameSchema).and(
    type('unknown').describe(' Changes the name of the channel. '),
  ),
}).configure({ ref: 'UpdateChannelRequest' })

export type UpdateChannelRequest = typeof UpdateChannelRequestSchema.infer

export const UpdateEventDataStoreResponseSchema = type({
  'EventDataStoreArn?': type(EventDataStoreArnSchema).and(
    type('unknown').describe('The ARN of the event data store.'),
  ),
  'Name?': type(EventDataStoreNameSchema).and(
    type('unknown').describe('The name of the event data store.'),
  ),
  'Status?': type(EventDataStoreStatusSchema).and(
    type('unknown').describe(
      'The status of an event data store. Values can be <code>ENABLED</code> and <code>PENDING_DELETION</code>.',
    ),
  ),
  'AdvancedEventSelectors?': type(AdvancedEventSelectorsSchema).and(
    type('unknown').describe(
      'The advanced event selectors that are applied to the event data store.',
    ),
  ),
  'MultiRegionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.',
    ),
  ),
  'OrganizationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
    ),
  ),
  'RetentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe('The retention period, in days.'),
  ),
  'TerminationProtectionEnabled?': type(TerminationProtectionEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether termination protection is enabled for the event data store.',
    ),
  ),
  'CreatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(
      'The timestamp that shows when an event data store was first created.',
    ),
  ),
  'UpdatedTimestamp?': type(DateSchema).and(
    type('unknown').describe(
      'The timestamp that shows when the event data store was last updated. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
    ),
  ),
  'KmsKeyId?': type(EventDataStoreKmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
}).configure({ ref: 'UpdateEventDataStoreResponse' })

export type UpdateEventDataStoreResponse = typeof UpdateEventDataStoreResponseSchema.infer

export const UpdateEventDataStoreRequestSchema = type({
  EventDataStore: type(EventDataStoreArnSchema).and(
    type('unknown').describe(
      'The ARN (or the ID suffix of the ARN) of the event data store that you want to update.',
    ),
  ),
  'Name?': type(EventDataStoreNameSchema).and(
    type('unknown').describe('The event data store name.'),
  ),
  'AdvancedEventSelectors?': type(AdvancedEventSelectorsSchema).and(
    type('unknown').describe(
      'The advanced event selectors used to select events for the event data store. You can configure up to five advanced event selectors for each event data store.',
    ),
  ),
  'MultiRegionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether an event data store collects events from all regions, or only from the region in which it was created.',
    ),
  ),
  'OrganizationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether an event data store collects events logged for an organization in Organizations.',
    ),
  ),
  'RetentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe('The retention period, in days.'),
  ),
  'TerminationProtectionEnabled?': type(TerminationProtectionEnabledSchema).and(
    type('unknown').describe(
      'Indicates that termination protection is enabled and the event data store cannot be automatically deleted.',
    ),
  ),
  'KmsKeyId?': type(EventDataStoreKmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the KMS key ID to use to encrypt the events delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <important> <p>Disabling or deleting the KMS key, or removing CloudTrail permissions on the key, prevents CloudTrail from logging events to the event data store, and prevents users from querying the data in the event data store that was encrypted with the key. After you associate an event data store with a KMS key, the KMS key cannot be removed or changed. Before you disable or delete a KMS key that you are using with an event data store, delete or back up your event data store.</p> </important> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'UpdateEventDataStoreRequest' })

export type UpdateEventDataStoreRequest = typeof UpdateEventDataStoreRequestSchema.infer

export const UpdateTrailResponseSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('Specifies the name of the trail.')),
  'S3BucketName?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the Amazon S3 bucket designated for publishing log files.',
    ),
  ),
  'S3KeyPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your IAM Log Files</a>.',
    ),
  ),
  'SnsTopicName?': type(StringSchema).and(
    type('unknown').describe(
      'This field is no longer in use. Use <a>UpdateTrailResponse$SnsTopicARN</a>.',
    ),
  ),
  'SnsTopicARN?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The following is the format of a topic ARN.</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
    ),
  ),
  'IncludeGlobalServiceEvents?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
    ),
  ),
  'IsMultiRegionTrail?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the trail exists in one region or in all regions.'),
  ),
  'TrailARN?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the ARN of the trail that was updated. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
    ),
  ),
  'LogFileValidationEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether log file integrity validation is enabled.'),
  ),
  'CloudWatchLogsLogGroupArn?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Name (ARN) of the log group to which CloudTrail logs are delivered.',
    ),
  ),
  'CloudWatchLogsRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the KMS key ID that encrypts the logs delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
  'IsOrganizationTrail?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the trail is an organization trail.'),
  ),
})
  .describe('Returns the objects or data listed below if successful. Otherwise, returns an error.')
  .configure({ ref: 'UpdateTrailResponse' })

export type UpdateTrailResponse = typeof UpdateTrailResponseSchema.infer

export const UpdateTrailRequestSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the name of the trail or trail ARN. If <code>Name</code> is a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If <code>Name</code> is a trail ARN, it must be in the following format.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
    ),
  ),
  'S3BucketName?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the Amazon S3 bucket designated for publishing log files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
    ),
  ),
  'S3KeyPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
    ),
  ),
  'SnsTopicName?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.',
    ),
  ),
  'IncludeGlobalServiceEvents?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
    ),
  ),
  'IsMultiRegionTrail?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the trail applies only to the current region or to all regions. The default is false. If the trail exists only in the current region and this value is set to true, shadow trails (replications of the trail) will be created in the other regions. If the trail exists in all regions and this value is set to false, the trail will remain in the region where it was created, and its shadow trails in other regions will be deleted. As a best practice, consider using trails that log events in all regions.',
    ),
  ),
  'EnableLogFileValidation?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether log file validation is enabled. The default is false.</p> <note> <p>When you disable log file integrity validation, the chain of digest files is broken after one hour. CloudTrail does not create digest files for log files that were delivered during a period in which log file integrity validation was disabled. For example, if you enable log file integrity validation at noon on January 1, disable it at noon on January 2, and re-enable it at noon on January 10, digest files will not be created for the log files delivered from noon on January 2 to noon on January 10. The same applies whenever you stop CloudTrail logging or delete a trail.</p> </note>',
    ),
  ),
  'CloudWatchLogsLogGroupArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs are delivered. You must use a log group that exists in your account.</p> <p>Not required unless you specify <code>CloudWatchLogsRoleArn</code>.</p>',
    ),
  ),
  'CloudWatchLogsRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group. You must use a role that exists in your account.",
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by "alias/", a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p>alias/MyAliasName</p> </li> <li> <p>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</p> </li> <li> <p>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</p> </li> <li> <p>12345678-1234-1234-1234-123456789012</p> </li> </ul>',
    ),
  ),
  'IsOrganizationTrail?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the trail is applied to all accounts in an organization in Organizations, or only for the current Amazon Web Services account. The default is false, and cannot be true unless the call is made on behalf of an Amazon Web Services account that is the management account or delegated administrator account for an organization in Organizations. If the trail is not an organization trail and this is set to <code>true</code>, the trail will be created in all Amazon Web Services accounts that belong to the organization. If the trail is an organization trail and this is set to <code>false</code>, the trail will remain in the current Amazon Web Services account but be deleted from all member accounts in the organization.',
    ),
  ),
})
  .describe('Specifies settings to update for the trail.')
  .configure({ ref: 'UpdateTrailRequest' })

export type UpdateTrailRequest = typeof UpdateTrailRequestSchema.infer

export const QueryResultKeySchema = type('string').configure({ ref: 'QueryResultKey' })

export type QueryResultKey = typeof QueryResultKeySchema.infer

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
