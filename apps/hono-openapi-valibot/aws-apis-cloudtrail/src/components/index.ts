import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AddTagsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Returns the objects or data if successful. Otherwise, returns an error.'),
  ),
  v.metadata({ ref: 'AddTagsResponse' }),
)

export type AddTagsResponse = v.InferOutput<typeof AddTagsResponseSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The key in a key-value pair. The key must be must be no longer than 128 Unicode characters. The key must be unique for the resource to which it applies.',
          ),
        ),
      ]),
      Value: v.optional(
        v.intersect([
          TagValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value in a key-value pair of a tag. The value must be no longer than 256 Unicode characters.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A custom key-value pair associated with a resource such as a CloudTrail trail, event data store, or channel.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsListSchema = v.pipe(
  v.pipe(v.pipe(v.array(TagSchema), v.maxLength(200)), v.description('A list of tags.')),
  v.metadata({ ref: 'TagsList' }),
)

export type TagsList = v.InferOutput<typeof TagsListSchema>

export const AddTagsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the ARN of the trail, event data store, or channel to which one or more tags will be added.</p> <p>The format of a trail ARN is: <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>The format of an event data store ARN is: <code>arn:aws:cloudtrail:us-east-2:12345678910:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE</code> </p> <p>The format of a channel ARN is: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890</code> </p>',
          ),
        ),
      ]),
      TagsList: v.intersect([
        TagsListSchema,
        v.pipe(v.any(), v.description('Contains a list of tags, up to a limit of 50')),
      ]),
    }),
    v.description('Specifies the tags to add to a trail, event data store, or channel.'),
  ),
  v.metadata({ ref: 'AddTagsRequest' }),
)

export type AddTagsRequest = v.InferOutput<typeof AddTagsRequestSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const CloudTrailARNInvalidExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CloudTrailARNInvalidException' }),
)

export type CloudTrailARNInvalidException = v.InferOutput<
  typeof CloudTrailARNInvalidExceptionSchema
>

export const ResourceTypeNotSupportedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceTypeNotSupportedException' }),
)

export type ResourceTypeNotSupportedException = v.InferOutput<
  typeof ResourceTypeNotSupportedExceptionSchema
>

export const TagsLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TagsLimitExceededException' }),
)

export type TagsLimitExceededException = v.InferOutput<typeof TagsLimitExceededExceptionSchema>

export const InvalidTrailNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTrailNameException' }),
)

export type InvalidTrailNameException = v.InferOutput<typeof InvalidTrailNameExceptionSchema>

export const InvalidTagParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTagParameterException' }),
)

export type InvalidTagParameterException = v.InferOutput<typeof InvalidTagParameterExceptionSchema>

export const InactiveEventDataStoreExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InactiveEventDataStoreException' }),
)

export type InactiveEventDataStoreException = v.InferOutput<
  typeof InactiveEventDataStoreExceptionSchema
>

export const EventDataStoreNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EventDataStoreNotFoundException' }),
)

export type EventDataStoreNotFoundException = v.InferOutput<
  typeof EventDataStoreNotFoundExceptionSchema
>

export const ChannelNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ChannelNotFoundException' }),
)

export type ChannelNotFoundException = v.InferOutput<typeof ChannelNotFoundExceptionSchema>

export const UnsupportedOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedOperationException' }),
)

export type UnsupportedOperationException = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
>

export const OperationNotPermittedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OperationNotPermittedException' }),
)

export type OperationNotPermittedException = v.InferOutput<
  typeof OperationNotPermittedExceptionSchema
>

export const NotOrganizationMasterAccountExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NotOrganizationMasterAccountException' }),
)

export type NotOrganizationMasterAccountException = v.InferOutput<
  typeof NotOrganizationMasterAccountExceptionSchema
>

export const NoManagementAccountSLRExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoManagementAccountSLRExistsException' }),
)

export type NoManagementAccountSLRExistsException = v.InferOutput<
  typeof NoManagementAccountSLRExistsExceptionSchema
>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const UUIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-f0-9\-]+$/), v.codePoints(36)),
  v.metadata({ ref: 'UUID' }),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const QueryStatusSchema = v.pipe(
  v.picklist(['QUEUED', 'RUNNING', 'FINISHED', 'FAILED', 'CANCELLED', 'TIMED_OUT']),
  v.metadata({ ref: 'QueryStatus' }),
)

export type QueryStatus = v.InferOutput<typeof QueryStatusSchema>

export const CancelQueryResponseSchema = v.pipe(
  v.object({
    QueryId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('The ID of the canceled query.')),
    ]),
    QueryStatus: v.intersect([
      QueryStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Shows the status of a query after a <code>CancelQuery</code> request. Typically, the values shown are either <code>RUNNING</code> or <code>CANCELLED</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CancelQueryResponse' }),
)

export type CancelQueryResponse = v.InferOutput<typeof CancelQueryResponseSchema>

export const EventDataStoreArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._\/\-:]+$/), v.minCodePoints(3), v.maxCodePoints(256)),
  v.metadata({ ref: 'EventDataStoreArn' }),
)

export type EventDataStoreArn = v.InferOutput<typeof EventDataStoreArnSchema>

export const CancelQueryRequestSchema = v.pipe(
  v.object({
    EventDataStore: v.optional(
      v.intersect([
        EventDataStoreArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN (or the ID suffix of the ARN) of an event data store on which the specified query is running.EventDataStore is no longer required by CancelQueryRequest',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    QueryId: v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the query that you want to cancel. The <code>QueryId</code> comes from the response of a <code>StartQuery</code> operation.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CancelQueryRequest' }),
)

export type CancelQueryRequest = v.InferOutput<typeof CancelQueryRequestSchema>

export const EventDataStoreARNInvalidExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EventDataStoreARNInvalidException' }),
)

export type EventDataStoreARNInvalidException = v.InferOutput<
  typeof EventDataStoreARNInvalidExceptionSchema
>

export const InactiveQueryExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InactiveQueryException' }),
)

export type InactiveQueryException = v.InferOutput<typeof InactiveQueryExceptionSchema>

export const InvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterException' }),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const QueryIdNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'QueryIdNotFoundException' }),
)

export type QueryIdNotFoundException = v.InferOutput<typeof QueryIdNotFoundExceptionSchema>

export const ChannelArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._\/\-:]+$/), v.minCodePoints(3), v.maxCodePoints(256)),
  v.metadata({ ref: 'ChannelArn' }),
)

export type ChannelArn = v.InferOutput<typeof ChannelArnSchema>

export const ChannelNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._\-]+$/), v.minCodePoints(3), v.maxCodePoints(128)),
  v.metadata({ ref: 'ChannelName' }),
)

export type ChannelName = v.InferOutput<typeof ChannelNameSchema>

export const SourceSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const DestinationTypeSchema = v.pipe(
  v.picklist(['EVENT_DATA_STORE', 'AWS_SERVICE']),
  v.metadata({ ref: 'DestinationType' }),
)

export type DestinationType = v.InferOutput<typeof DestinationTypeSchema>

export const LocationSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._\/\-:]+$/), v.minCodePoints(3), v.maxCodePoints(1024)),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const DestinationSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        DestinationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of destination for events arriving from a channel. For channels used for a CloudTrail Lake integration, the value is <code>EventDataStore</code>. For service-linked channels, the value is <code>AWS_SERVICE</code>. ',
          ),
        ),
      ]),
      Location: v.intersect([
        LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' For channels used for a CloudTrail Lake integration, the location is the ARN of an event data store that receives events from a channel. For service-linked channels, the location is the name of the Amazon Web Services service.',
          ),
        ),
      ]),
    }),
    v.description('Contains information about the destination receiving events.'),
  ),
  v.metadata({ ref: 'Destination' }),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const DestinationsSchema = v.pipe(
  v.pipe(v.array(DestinationSchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'Destinations' }),
)

export type Destinations = v.InferOutput<typeof DestinationsSchema>

export const CreateChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChannelArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the new channel.')),
      ]),
      Name: v.intersect([
        ChannelNameSchema,
        v.pipe(v.any(), v.description('The name of the new channel.')),
      ]),
      Source: v.intersect([
        SourceSchema,
        v.pipe(v.any(), v.description('The partner or external event source name.')),
      ]),
      Destinations: v.intersect([
        DestinationsSchema,
        v.pipe(
          v.any(),
          v.description('The event data stores that log the events arriving through the channel.'),
        ),
      ]),
      Tags: TagsListSchema,
    }),
  ),
  v.metadata({ ref: 'CreateChannelResponse' }),
)

export type CreateChannelResponse = v.InferOutput<typeof CreateChannelResponseSchema>

export const CreateChannelRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ChannelNameSchema,
      v.pipe(v.any(), v.description('The name of the channel.')),
    ]),
    Source: v.intersect([
      SourceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the partner or external event source. You cannot change this name after you create the channel. A maximum of one channel is allowed per source.</p> <p> A source can be either <code>Custom</code> for all valid non-Amazon Web Services events, or the name of a partner event source. For information about the source names for available partners, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-event-data-store-integration.html#cloudtrail-lake-partner-information">Additional information about integration partners</a> in the CloudTrail User Guide. </p>',
        ),
      ),
    ]),
    Destinations: v.intersect([
      DestinationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more event data stores to which events arriving through a channel will be logged.',
        ),
      ),
    ]),
    Tags: v.optional(TagsListSchema),
  }),
  v.metadata({ ref: 'CreateChannelRequest' }),
)

export type CreateChannelRequest = v.InferOutput<typeof CreateChannelRequestSchema>

export const ChannelMaxLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ChannelMaxLimitExceededException' }),
)

export type ChannelMaxLimitExceededException = v.InferOutput<
  typeof ChannelMaxLimitExceededExceptionSchema
>

export const InvalidSourceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSourceException' }),
)

export type InvalidSourceException = v.InferOutput<typeof InvalidSourceExceptionSchema>

export const ChannelAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ChannelAlreadyExistsException' }),
)

export type ChannelAlreadyExistsException = v.InferOutput<
  typeof ChannelAlreadyExistsExceptionSchema
>

export const InvalidEventDataStoreCategoryExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidEventDataStoreCategoryException' }),
)

export type InvalidEventDataStoreCategoryException = v.InferOutput<
  typeof InvalidEventDataStoreCategoryExceptionSchema
>

export const EventDataStoreNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._\-]+$/), v.minCodePoints(3), v.maxCodePoints(128)),
  v.metadata({ ref: 'EventDataStoreName' }),
)

export type EventDataStoreName = v.InferOutput<typeof EventDataStoreNameSchema>

export const EventDataStoreStatusSchema = v.pipe(
  v.picklist(['CREATED', 'ENABLED', 'PENDING_DELETION']),
  v.metadata({ ref: 'EventDataStoreStatus' }),
)

export type EventDataStoreStatus = v.InferOutput<typeof EventDataStoreStatusSchema>

export const SelectorNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'SelectorName' }),
)

export type SelectorName = v.InferOutput<typeof SelectorNameSchema>

export const SelectorFieldSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w|\d|\.|_]+/), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'SelectorField' }),
)

export type SelectorField = v.InferOutput<typeof SelectorFieldSchema>

export const OperatorValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'OperatorValue' }),
)

export type OperatorValue = v.InferOutput<typeof OperatorValueSchema>

export const OperatorSchema = v.pipe(
  v.pipe(v.array(OperatorValueSchema), v.minLength(1)),
  v.metadata({ ref: 'Operator' }),
)

export type Operator = v.InferOutput<typeof OperatorSchema>

export const AdvancedFieldSelectorSchema = v.pipe(
  v.pipe(
    v.object({
      Field: v.intersect([
        SelectorFieldSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> A field in a CloudTrail event record on which to filter events to be logged. For event data stores for Config configuration items, Audit Manager evidence, or non-Amazon Web Services events, the field is used only for selecting events as filtering is not supported. </p> <p> For CloudTrail event records, supported fields include <code>readOnly</code>, <code>eventCategory</code>, <code>eventSource</code> (for management events), <code>eventName</code>, <code>resources.type</code>, and <code>resources.ARN</code>. </p> <p> For event data stores for Config configuration items, Audit Manager evidence, or non-Amazon Web Services events, the only supported field is <code>eventCategory</code>. </p> <ul> <li> <p> <b> <code>readOnly</code> </b> - Optional. Can be set to <code>Equals</code> a value of <code>true</code> or <code>false</code>. If you do not add this field, CloudTrail logs both <code>read</code> and <code>write</code> events. A value of <code>true</code> logs only <code>read</code> events. A value of <code>false</code> logs only <code>write</code> events.</p> </li> <li> <p> <b> <code>eventSource</code> </b> - For filtering management events only. This can be set only to <code>NotEquals</code> <code>kms.amazonaws.com</code>.</p> </li> <li> <p> <b> <code>eventName</code> </b> - Can use any operator. You can use it to ﬁlter in or ﬁlter out any data event logged to CloudTrail, such as <code>PutBucket</code> or <code>GetSnapshotBlock</code>. You can have multiple values for this ﬁeld, separated by commas.</p> </li> <li> <p> <b> <code>eventCategory</code> </b> - This is required and must be set to <code>Equals</code>. </p> <ul> <li> <p> For CloudTrail event records, the value must be <code>Management</code> or <code>Data</code>. </p> </li> <li> <p> For Config configuration items, the value must be <code>ConfigurationItem</code>. </p> </li> <li> <p> For Audit Manager evidence, the value must be <code>Evidence</code>. </p> </li> <li> <p> For non-Amazon Web Services events, the value must be <code>ActivityAuditLog</code>. </p> </li> </ul> </li> <li> <p> <b> <code>resources.type</code> </b> - This ﬁeld is required for CloudTrail data events. <code>resources.type</code> can only use the <code>Equals</code> operator, and the value can be one of the following:</p> <ul> <li> <p> <code>AWS::CloudTrail::Channel</code> </p> </li> <li> <p> <code>AWS::S3::Object</code> </p> </li> <li> <p> <code>AWS::Lambda::Function</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Table</code> </p> </li> <li> <p> <code>AWS::S3Outposts::Object</code> </p> </li> <li> <p> <code>AWS::ManagedBlockchain::Node</code> </p> </li> <li> <p> <code>AWS::S3ObjectLambda::AccessPoint</code> </p> </li> <li> <p> <code>AWS::EC2::Snapshot</code> </p> </li> <li> <p> <code>AWS::S3::AccessPoint</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Stream</code> </p> </li> <li> <p> <code>AWS::Glue::Table</code> </p> </li> <li> <p> <code>AWS::FinSpace::Environment</code> </p> </li> <li> <p> <code>AWS::SageMaker::ExperimentTrialComponent</code> </p> </li> <li> <p> <code>AWS::SageMaker::FeatureGroup</code> </p> </li> </ul> <p> You can have only one <code>resources.type</code> ﬁeld per selector. To log data events on more than one resource type, add another selector.</p> </li> <li> <p> <b> <code>resources.ARN</code> </b> - You can use any operator with <code>resources.ARN</code>, but if you use <code>Equals</code> or <code>NotEquals</code>, the value must exactly match the ARN of a valid resource of the type you've speciﬁed in the template as the value of resources.type. For example, if resources.type equals <code>AWS::S3::Object</code>, the ARN must be in one of the following formats. To log all data events for all objects in a specific S3 bucket, use the <code>StartsWith</code> operator, and include only the bucket ARN as the matching value.</p> <p>The trailing slash is intentional; do not exclude it. Replace the text between less than and greater than symbols (&lt;&gt;) with resource-specific information. </p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3:::&lt;bucket_name&gt;/</code> </p> </li> <li> <p> <code>arn:&lt;partition&gt;:s3:::&lt;bucket_name&gt;/&lt;object_path&gt;/</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3::AccessPoint</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in one of the following formats. To log events on all objects in an S3 access point, we recommend that you use only the access point ARN, don’t include the object path, and use the <code>StartsWith</code> or <code>NotStartsWith</code> operators.</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;</code> </p> </li> <li> <p> <code>arn:&lt;partition&gt;:s3:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;/object/&lt;object_path&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::Lambda::Function</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:lambda:&lt;region&gt;:&lt;account_ID&gt;:function:&lt;function_name&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::DynamoDB::Table</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:dynamodb:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;table_name&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::CloudTrail::Channel</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:cloudtrail:&lt;region&gt;:&lt;account_ID&gt;:channel/&lt;channel_UUID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3Outposts::Object</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3-outposts:&lt;region&gt;:&lt;account_ID&gt;:&lt;object_path&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::ManagedBlockchain::Node</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:managedblockchain:&lt;region&gt;:&lt;account_ID&gt;:nodes/&lt;node_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3ObjectLambda::AccessPoint</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3-object-lambda:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::EC2::Snapshot</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:ec2:&lt;region&gt;::snapshot/&lt;snapshot_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::DynamoDB::Stream</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:dynamodb:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;table_name&gt;/stream/&lt;date_time&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::Glue::Table</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:glue:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;database_name&gt;/&lt;table_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::FinSpace::Environment</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:finspace:&lt;region&gt;:&lt;account_ID&gt;:environment/&lt;environment_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::SageMaker::ExperimentTrialComponent</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:sagemaker:&lt;region&gt;:&lt;account_ID&gt;:experiment-trial-component/&lt;experiment_trial_component_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::SageMaker::FeatureGroup</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:sagemaker:&lt;region&gt;:&lt;account_ID&gt;:feature-group/&lt;feature_group_name&gt;</code> </p> </li> </ul> </li> </ul>",
          ),
        ),
      ]),
      Equals: v.optional(
        v.intersect([
          OperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An operator that includes events that match the exact value of the event record field specified as the value of <code>Field</code>. This is the only valid operator that you can use with the <code>readOnly</code>, <code>eventCategory</code>, and <code>resources.type</code> fields.',
            ),
          ),
        ]),
      ),
      StartsWith: v.optional(
        v.intersect([
          OperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'An operator that includes events that match the first few characters of the event record field specified as the value of <code>Field</code>.',
            ),
          ),
        ]),
      ),
      EndsWith: v.optional(
        v.intersect([
          OperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'An operator that includes events that match the last few characters of the event record field specified as the value of <code>Field</code>.',
            ),
          ),
        ]),
      ),
      NotEquals: v.optional(
        v.intersect([
          OperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An operator that excludes events that match the exact value of the event record field specified as the value of <code>Field</code>. ',
            ),
          ),
        ]),
      ),
      NotStartsWith: v.optional(
        v.intersect([
          OperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An operator that excludes events that match the first few characters of the event record field specified as the value of <code>Field</code>. ',
            ),
          ),
        ]),
      ),
      NotEndsWith: v.optional(
        v.intersect([
          OperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An operator that excludes events that match the last few characters of the event record field specified as the value of <code>Field</code>. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('A single selector statement in an advanced event selector.'),
  ),
  v.metadata({ ref: 'AdvancedFieldSelector' }),
)

export type AdvancedFieldSelector = v.InferOutput<typeof AdvancedFieldSelectorSchema>

export const AdvancedFieldSelectorsSchema = v.pipe(
  v.pipe(v.array(AdvancedFieldSelectorSchema), v.minLength(1)),
  v.metadata({ ref: 'AdvancedFieldSelectors' }),
)

export type AdvancedFieldSelectors = v.InferOutput<typeof AdvancedFieldSelectorsSchema>

export const AdvancedEventSelectorSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.optional(
        v.intersect([
          SelectorNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional, descriptive name for an advanced event selector, such as "Log data events for only two S3 buckets".',
            ),
          ),
        ]),
      ),
      FieldSelectors: v.intersect([
        AdvancedFieldSelectorsSchema,
        v.pipe(
          v.any(),
          v.description('Contains all selector statements in an advanced event selector.'),
        ),
      ]),
    }),
    v.description(
      '<p>Advanced event selectors let you create fine-grained selectors for the following CloudTrail event record ﬁelds. They help you control costs by logging only those events that are important to you. For more information about advanced event selectors, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails</a> in the <i>CloudTrail User Guide</i>.</p> <ul> <li> <p> <code>readOnly</code> </p> </li> <li> <p> <code>eventSource</code> </p> </li> <li> <p> <code>eventName</code> </p> </li> <li> <p> <code>eventCategory</code> </p> </li> <li> <p> <code>resources.type</code> </p> </li> <li> <p> <code>resources.ARN</code> </p> </li> </ul> <p>You cannot apply both event selectors and advanced event selectors to a trail.</p>',
    ),
  ),
  v.metadata({ ref: 'AdvancedEventSelector' }),
)

export type AdvancedEventSelector = v.InferOutput<typeof AdvancedEventSelectorSchema>

export const AdvancedEventSelectorsSchema = v.pipe(
  v.array(AdvancedEventSelectorSchema),
  v.metadata({ ref: 'AdvancedEventSelectors' }),
)

export type AdvancedEventSelectors = v.InferOutput<typeof AdvancedEventSelectorsSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const RetentionPeriodSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(7), v.maxValue(2557)),
  v.metadata({ ref: 'RetentionPeriod' }),
)

export type RetentionPeriod = v.InferOutput<typeof RetentionPeriodSchema>

export const TerminationProtectionEnabledSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'TerminationProtectionEnabled' }),
)

export type TerminationProtectionEnabled = v.InferOutput<typeof TerminationProtectionEnabledSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const EventDataStoreKmsKeyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._\/\-:]+$/), v.minCodePoints(1), v.maxCodePoints(350)),
  v.metadata({ ref: 'EventDataStoreKmsKeyId' }),
)

export type EventDataStoreKmsKeyId = v.InferOutput<typeof EventDataStoreKmsKeyIdSchema>

export const CreateEventDataStoreResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventDataStoreArn: v.intersect([
        EventDataStoreArnSchema,
        v.pipe(v.any(), v.description('The ARN of the event data store.')),
      ]),
      Name: v.intersect([
        EventDataStoreNameSchema,
        v.pipe(v.any(), v.description('The name of the event data store.')),
      ]),
      Status: v.intersect([
        EventDataStoreStatusSchema,
        v.pipe(v.any(), v.description('The status of event data store creation.')),
      ]),
      AdvancedEventSelectors: v.intersect([
        AdvancedEventSelectorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The advanced event selectors that were used to select the events for the data store.',
          ),
        ),
      ]),
      MultiRegionEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the event data store collects events from all regions, or only from the region in which it was created.',
          ),
        ),
      ]),
      OrganizationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
          ),
        ),
      ]),
      RetentionPeriod: v.intersect([
        RetentionPeriodSchema,
        v.pipe(v.any(), v.description('The retention period of an event data store, in days.')),
      ]),
      TerminationProtectionEnabled: v.intersect([
        TerminationProtectionEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether termination protection is enabled for the event data store.',
          ),
        ),
      ]),
      TagsList: TagsListSchema,
      CreatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp that shows when the event data store was created.'),
        ),
      ]),
      UpdatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp that shows when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        EventDataStoreKmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateEventDataStoreResponse' }),
)

export type CreateEventDataStoreResponse = v.InferOutput<typeof CreateEventDataStoreResponseSchema>

export const CreateEventDataStoreRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EventDataStoreNameSchema,
      v.pipe(v.any(), v.description('The name of the event data store.')),
    ]),
    AdvancedEventSelectors: v.optional(
      v.intersect([
        AdvancedEventSelectorsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The advanced event selectors to use to select the events for the data store. You can configure up to five advanced event selectors for each event data store.</p> <p> For more information about how to use advanced event selectors to log CloudTrail events, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html#creating-data-event-selectors-advanced">Log events by using advanced event selectors</a> in the CloudTrail User Guide.</p> <p>For more information about how to use advanced event selectors to include Config configuration items in your event data store, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-lake-cli.html#lake-cli-create-eds-config">Create an event data store for Config configuration items</a> in the CloudTrail User Guide.</p> <p>For more information about how to use advanced event selectors to include non-Amazon Web Services events in your event data store, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-lake-cli.html#lake-cli-create-integration">Create an integration to log events from outside Amazon Web Services</a> in the CloudTrail User Guide.</p>',
          ),
        ),
      ]),
    ),
    MultiRegionEnabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the event data store includes events from all regions, or only from the region in which the event data store is created.',
          ),
        ),
      ]),
    ),
    OrganizationEnabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether an event data store collects events logged for an organization in Organizations.',
          ),
        ),
      ]),
    ),
    RetentionPeriod: v.optional(
      v.intersect([
        RetentionPeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The retention period of the event data store, in days. You can set a retention period of up to 2557 days, the equivalent of seven years.',
          ),
        ),
      ]),
    ),
    TerminationProtectionEnabled: v.optional(
      v.intersect([
        TerminationProtectionEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether termination protection is enabled for the event data store. If termination protection is enabled, you cannot delete the event data store until termination protection is disabled.',
          ),
        ),
      ]),
    ),
    TagsList: v.optional(TagsListSchema),
    KmsKeyId: v.optional(
      v.intersect([
        EventDataStoreKmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the KMS key ID to use to encrypt the events delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <important> <p>Disabling or deleting the KMS key, or removing CloudTrail permissions on the key, prevents CloudTrail from logging events to the event data store, and prevents users from querying the data in the event data store that was encrypted with the key. After you associate an event data store with a KMS key, the KMS key cannot be removed or changed. Before you disable or delete a KMS key that you are using with an event data store, delete or back up your event data store.</p> </important> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateEventDataStoreRequest' }),
)

export type CreateEventDataStoreRequest = v.InferOutput<typeof CreateEventDataStoreRequestSchema>

export const EventDataStoreAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EventDataStoreAlreadyExistsException' }),
)

export type EventDataStoreAlreadyExistsException = v.InferOutput<
  typeof EventDataStoreAlreadyExistsExceptionSchema
>

export const EventDataStoreMaxLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EventDataStoreMaxLimitExceededException' }),
)

export type EventDataStoreMaxLimitExceededException = v.InferOutput<
  typeof EventDataStoreMaxLimitExceededExceptionSchema
>

export const InvalidEventSelectorsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidEventSelectorsException' }),
)

export type InvalidEventSelectorsException = v.InferOutput<
  typeof InvalidEventSelectorsExceptionSchema
>

export const InsufficientEncryptionPolicyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InsufficientEncryptionPolicyException' }),
)

export type InsufficientEncryptionPolicyException = v.InferOutput<
  typeof InsufficientEncryptionPolicyExceptionSchema
>

export const InvalidKmsKeyIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidKmsKeyIdException' }),
)

export type InvalidKmsKeyIdException = v.InferOutput<typeof InvalidKmsKeyIdExceptionSchema>

export const KmsKeyNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'KmsKeyNotFoundException' }),
)

export type KmsKeyNotFoundException = v.InferOutput<typeof KmsKeyNotFoundExceptionSchema>

export const KmsExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'KmsException' }))

export type KmsException = v.InferOutput<typeof KmsExceptionSchema>

export const CloudTrailAccessNotEnabledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CloudTrailAccessNotEnabledException' }),
)

export type CloudTrailAccessNotEnabledException = v.InferOutput<
  typeof CloudTrailAccessNotEnabledExceptionSchema
>

export const InsufficientDependencyServiceAccessPermissionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InsufficientDependencyServiceAccessPermissionException' }),
)

export type InsufficientDependencyServiceAccessPermissionException = v.InferOutput<
  typeof InsufficientDependencyServiceAccessPermissionExceptionSchema
>

export const OrganizationsNotInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OrganizationsNotInUseException' }),
)

export type OrganizationsNotInUseException = v.InferOutput<
  typeof OrganizationsNotInUseExceptionSchema
>

export const OrganizationNotInAllFeaturesModeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OrganizationNotInAllFeaturesModeException' }),
)

export type OrganizationNotInAllFeaturesModeException = v.InferOutput<
  typeof OrganizationNotInAllFeaturesModeExceptionSchema
>

export const CreateTrailResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Specifies the name of the trail.')),
        ]),
        S3BucketName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the name of the Amazon S3 bucket designated for publishing log files.',
            ),
          ),
        ]),
        S3KeyPrefix: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>.',
            ),
          ),
        ]),
        SnsTopicName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('This field is no longer in use. Use SnsTopicARN.'),
            v.metadata({ deprecated: true }),
          ),
        ]),
        SnsTopicARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The format of a topic ARN is:</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
            ),
          ),
        ]),
        IncludeGlobalServiceEvents: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
            ),
          ),
        ]),
        IsMultiRegionTrail: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Specifies whether the trail exists in one region or in all regions.'),
          ),
        ]),
        TrailARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the ARN of the trail that was created. The format of a trail ARN is:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
            ),
          ),
        ]),
        LogFileValidationEnabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Specifies whether log file integrity validation is enabled.'),
          ),
        ]),
        CloudWatchLogsLogGroupArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the Amazon Resource Name (ARN) of the log group to which CloudTrail logs will be delivered.',
            ),
          ),
        ]),
        CloudWatchLogsRoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
            ),
          ),
        ]),
        KmsKeyId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
            ),
          ),
        ]),
        IsOrganizationTrail: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Specifies whether the trail is an organization trail.')),
        ]),
      }),
    ),
    v.description(
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
    ),
  ),
  v.metadata({ ref: 'CreateTrailResponse' }),
)

export type CreateTrailResponse = v.InferOutput<typeof CreateTrailResponseSchema>

export const CreateTrailRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the name of the trail. The name must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul>',
          ),
        ),
      ]),
      S3BucketName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the Amazon S3 bucket designated for publishing log files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
          ),
        ),
      ]),
      S3KeyPrefix: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
            ),
          ),
        ]),
      ),
      SnsTopicName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.',
            ),
          ),
        ]),
      ),
      IncludeGlobalServiceEvents: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
            ),
          ),
        ]),
      ),
      IsMultiRegionTrail: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the trail is created in the current region or in all regions. The default is false, which creates a trail only in the region where you are signed in. As a best practice, consider creating trails that log events in all regions.',
            ),
          ),
        ]),
      ),
      EnableLogFileValidation: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies whether log file integrity validation is enabled. The default is false.</p> <note> <p>When you disable log file integrity validation, the chain of digest files is broken after one hour. CloudTrail does not create digest files for log files that were delivered during a period in which log file integrity validation was disabled. For example, if you enable log file integrity validation at noon on January 1, disable it at noon on January 2, and re-enable it at noon on January 10, digest files will not be created for the log files delivered from noon on January 2 to noon on January 10. The same applies whenever you stop CloudTrail logging or delete a trail.</p> </note>',
            ),
          ),
        ]),
      ),
      CloudWatchLogsLogGroupArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered. You must use a log group that exists in your account.</p> <p>Not required unless you specify <code>CloudWatchLogsRoleArn</code>.</p>',
            ),
          ),
        ]),
      ),
      CloudWatchLogsRoleArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group. You must use a role that exists in your account.",
            ),
          ),
        ]),
      ),
      KmsKeyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      IsOrganizationTrail: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the trail is created for all accounts in an organization in Organizations, or only for the current Amazon Web Services account. The default is false, and cannot be true unless the call is made on behalf of an Amazon Web Services account that is the management account or delegated administrator account for an organization in Organizations.',
            ),
          ),
        ]),
      ),
      TagsList: v.optional(TagsListSchema),
    }),
    v.description('Specifies the settings for each trail.'),
  ),
  v.metadata({ ref: 'CreateTrailRequest' }),
)

export type CreateTrailRequest = v.InferOutput<typeof CreateTrailRequestSchema>

export const MaximumNumberOfTrailsExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaximumNumberOfTrailsExceededException' }),
)

export type MaximumNumberOfTrailsExceededException = v.InferOutput<
  typeof MaximumNumberOfTrailsExceededExceptionSchema
>

export const TrailAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TrailAlreadyExistsException' }),
)

export type TrailAlreadyExistsException = v.InferOutput<typeof TrailAlreadyExistsExceptionSchema>

export const S3BucketDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'S3BucketDoesNotExistException' }),
)

export type S3BucketDoesNotExistException = v.InferOutput<
  typeof S3BucketDoesNotExistExceptionSchema
>

export const InsufficientS3BucketPolicyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InsufficientS3BucketPolicyException' }),
)

export type InsufficientS3BucketPolicyException = v.InferOutput<
  typeof InsufficientS3BucketPolicyExceptionSchema
>

export const InsufficientSnsTopicPolicyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InsufficientSnsTopicPolicyException' }),
)

export type InsufficientSnsTopicPolicyException = v.InferOutput<
  typeof InsufficientSnsTopicPolicyExceptionSchema
>

export const InvalidS3BucketNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidS3BucketNameException' }),
)

export type InvalidS3BucketNameException = v.InferOutput<typeof InvalidS3BucketNameExceptionSchema>

export const InvalidS3PrefixExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidS3PrefixException' }),
)

export type InvalidS3PrefixException = v.InferOutput<typeof InvalidS3PrefixExceptionSchema>

export const InvalidSnsTopicNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSnsTopicNameException' }),
)

export type InvalidSnsTopicNameException = v.InferOutput<typeof InvalidSnsTopicNameExceptionSchema>

export const TrailNotProvidedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TrailNotProvidedException' }),
)

export type TrailNotProvidedException = v.InferOutput<typeof TrailNotProvidedExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterCombinationException' }),
)

export type InvalidParameterCombinationException = v.InferOutput<
  typeof InvalidParameterCombinationExceptionSchema
>

export const KmsKeyDisabledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'KmsKeyDisabledException' }),
)

export type KmsKeyDisabledException = v.InferOutput<typeof KmsKeyDisabledExceptionSchema>

export const InvalidCloudWatchLogsLogGroupArnExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCloudWatchLogsLogGroupArnException' }),
)

export type InvalidCloudWatchLogsLogGroupArnException = v.InferOutput<
  typeof InvalidCloudWatchLogsLogGroupArnExceptionSchema
>

export const InvalidCloudWatchLogsRoleArnExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCloudWatchLogsRoleArnException' }),
)

export type InvalidCloudWatchLogsRoleArnException = v.InferOutput<
  typeof InvalidCloudWatchLogsRoleArnExceptionSchema
>

export const CloudWatchLogsDeliveryUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CloudWatchLogsDeliveryUnavailableException' }),
)

export type CloudWatchLogsDeliveryUnavailableException = v.InferOutput<
  typeof CloudWatchLogsDeliveryUnavailableExceptionSchema
>

export const CloudTrailInvalidClientTokenIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CloudTrailInvalidClientTokenIdException' }),
)

export type CloudTrailInvalidClientTokenIdException = v.InferOutput<
  typeof CloudTrailInvalidClientTokenIdExceptionSchema
>

export const DeleteChannelResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteChannelResponse' }),
)

export type DeleteChannelResponse = v.InferOutput<typeof DeleteChannelResponseSchema>

export const DeleteChannelRequestSchema = v.pipe(
  v.object({
    Channel: v.intersect([
      ChannelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN or the <code>UUID</code> value of the channel that you want to delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteChannelRequest' }),
)

export type DeleteChannelRequest = v.InferOutput<typeof DeleteChannelRequestSchema>

export const ChannelARNInvalidExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ChannelARNInvalidException' }),
)

export type ChannelARNInvalidException = v.InferOutput<typeof ChannelARNInvalidExceptionSchema>

export const DeleteEventDataStoreResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteEventDataStoreResponse' }),
)

export type DeleteEventDataStoreResponse = v.InferOutput<typeof DeleteEventDataStoreResponseSchema>

export const DeleteEventDataStoreRequestSchema = v.pipe(
  v.object({
    EventDataStore: v.intersect([
      EventDataStoreArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN (or the ID suffix of the ARN) of the event data store to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteEventDataStoreRequest' }),
)

export type DeleteEventDataStoreRequest = v.InferOutput<typeof DeleteEventDataStoreRequestSchema>

export const EventDataStoreTerminationProtectedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EventDataStoreTerminationProtectedException' }),
)

export type EventDataStoreTerminationProtectedException = v.InferOutput<
  typeof EventDataStoreTerminationProtectedExceptionSchema
>

export const EventDataStoreHasOngoingImportExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EventDataStoreHasOngoingImportException' }),
)

export type EventDataStoreHasOngoingImportException = v.InferOutput<
  typeof EventDataStoreHasOngoingImportExceptionSchema
>

export const ChannelExistsForEDSExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ChannelExistsForEDSException' }),
)

export type ChannelExistsForEDSException = v.InferOutput<typeof ChannelExistsForEDSExceptionSchema>

export const DeleteResourcePolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcePolicyResponse' }),
)

export type DeleteResourcePolicyResponse = v.InferOutput<typeof DeleteResourcePolicyResponseSchema>

export const ResourceArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._\/\-:]+$/), v.minCodePoints(3), v.maxCodePoints(256)),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const DeleteResourcePolicyRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          " The Amazon Resource Name (ARN) of the CloudTrail channel you're deleting the resource-based policy from. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteResourcePolicyRequest' }),
)

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const ResourceARNNotValidExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceARNNotValidException' }),
)

export type ResourceARNNotValidException = v.InferOutput<typeof ResourceARNNotValidExceptionSchema>

export const ResourcePolicyNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourcePolicyNotFoundException' }),
)

export type ResourcePolicyNotFoundException = v.InferOutput<
  typeof ResourcePolicyNotFoundExceptionSchema
>

export const DeleteTrailResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
    ),
  ),
  v.metadata({ ref: 'DeleteTrailResponse' }),
)

export type DeleteTrailResponse = v.InferOutput<typeof DeleteTrailResponseSchema>

export const DeleteTrailRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name or the CloudTrail ARN of the trail to be deleted. The following is the format of a trail ARN. <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> ',
          ),
        ),
      ]),
    }),
    v.description('The request that specifies the name of a trail to delete.'),
  ),
  v.metadata({ ref: 'DeleteTrailRequest' }),
)

export type DeleteTrailRequest = v.InferOutput<typeof DeleteTrailRequestSchema>

export const TrailNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TrailNotFoundException' }),
)

export type TrailNotFoundException = v.InferOutput<typeof TrailNotFoundExceptionSchema>

export const InvalidHomeRegionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidHomeRegionException' }),
)

export type InvalidHomeRegionException = v.InferOutput<typeof InvalidHomeRegionExceptionSchema>

export const DeregisterOrganizationDelegatedAdminResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Returns the following response if successful. Otherwise, returns an error.'),
  ),
  v.metadata({ ref: 'DeregisterOrganizationDelegatedAdminResponse' }),
)

export type DeregisterOrganizationDelegatedAdminResponse = v.InferOutput<
  typeof DeregisterOrganizationDelegatedAdminResponseSchema
>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d+/), v.minCodePoints(12), v.maxCodePoints(16)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const DeregisterOrganizationDelegatedAdminRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DelegatedAdminAccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A delegated administrator account ID. This is a member account in an organization that is currently designated as a delegated administrator.',
          ),
        ),
      ]),
    }),
    v.description(
      'Removes CloudTrail delegated administrator permissions from a specified member account in an organization that is currently designated as a delegated administrator.',
    ),
  ),
  v.metadata({ ref: 'DeregisterOrganizationDelegatedAdminRequest' }),
)

export type DeregisterOrganizationDelegatedAdminRequest = v.InferOutput<
  typeof DeregisterOrganizationDelegatedAdminRequestSchema
>

export const AccountNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccountNotFoundException' }),
)

export type AccountNotFoundException = v.InferOutput<typeof AccountNotFoundExceptionSchema>

export const AccountNotRegisteredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccountNotRegisteredException' }),
)

export type AccountNotRegisteredException = v.InferOutput<
  typeof AccountNotRegisteredExceptionSchema
>

export const NotOrganizationManagementAccountExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NotOrganizationManagementAccountException' }),
)

export type NotOrganizationManagementAccountException = v.InferOutput<
  typeof NotOrganizationManagementAccountExceptionSchema
>

export const QueryStatementSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(1), v.maxCodePoints(10000)),
  v.metadata({ ref: 'QueryStatement' }),
)

export type QueryStatement = v.InferOutput<typeof QueryStatementSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const QueryStatisticsForDescribeQuerySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EventsMatched: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The number of events that matched a query.')),
        ]),
        EventsScanned: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description('The number of events that the query scanned in the event data store.'),
          ),
        ]),
        BytesScanned: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total bytes that the query scanned in the event data store. This value matches the number of bytes for which your account is billed for the query, unless the query is still running.',
            ),
          ),
        ]),
        ExecutionTimeInMillis: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description("The query's run time, in milliseconds.")),
        ]),
        CreationTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The creation time of the query.')),
        ]),
      }),
    ),
    v.description(
      "Gets metadata about a query, including the number of events that were matched, the total number of events scanned, the query run time in milliseconds, and the query's creation time.",
    ),
  ),
  v.metadata({ ref: 'QueryStatisticsForDescribeQuery' }),
)

export type QueryStatisticsForDescribeQuery = v.InferOutput<
  typeof QueryStatisticsForDescribeQuerySchema
>

export const ErrorMessageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(4), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ErrorMessage' }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const DeliveryS3UriSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'DeliveryS3Uri' }),
)

export type DeliveryS3Uri = v.InferOutput<typeof DeliveryS3UriSchema>

export const DeliveryStatusSchema = v.pipe(
  v.picklist([
    'SUCCESS',
    'FAILED',
    'FAILED_SIGNING_FILE',
    'PENDING',
    'RESOURCE_NOT_FOUND',
    'ACCESS_DENIED',
    'ACCESS_DENIED_SIGNING_FILE',
    'CANCELLED',
    'UNKNOWN',
  ]),
  v.metadata({ ref: 'DeliveryStatus' }),
)

export type DeliveryStatus = v.InferOutput<typeof DeliveryStatusSchema>

export const DescribeQueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      QueryId: v.intersect([UUIDSchema, v.pipe(v.any(), v.description('The ID of the query.'))]),
      QueryString: v.intersect([
        QueryStatementSchema,
        v.pipe(v.any(), v.description('The SQL code of a query.')),
      ]),
      QueryStatus: v.intersect([
        QueryStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of a query. Values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code> ',
          ),
        ),
      ]),
      QueryStatistics: v.intersect([
        QueryStatisticsForDescribeQuerySchema,
        v.pipe(
          v.any(),
          v.description(
            "Metadata about a query, including the number of events that were matched, the total number of events scanned, the query run time in milliseconds, and the query's creation time.",
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('The error message returned if a query failed.')),
      ]),
      DeliveryS3Uri: v.intersect([
        DeliveryS3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URI for the S3 bucket where CloudTrail delivered query results, if applicable.',
          ),
        ),
      ]),
      DeliveryStatus: v.intersect([
        DeliveryStatusSchema,
        v.pipe(v.any(), v.description('The delivery status.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeQueryResponse' }),
)

export type DescribeQueryResponse = v.InferOutput<typeof DescribeQueryResponseSchema>

export const DescribeQueryRequestSchema = v.pipe(
  v.object({
    EventDataStore: v.optional(
      v.intersect([
        EventDataStoreArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN (or the ID suffix of the ARN) of an event data store on which the specified query was run.EventDataStore is no longer required by DescribeQueryRequest',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    QueryId: v.intersect([UUIDSchema, v.pipe(v.any(), v.description('The query ID.'))]),
  }),
  v.metadata({ ref: 'DescribeQueryRequest' }),
)

export type DescribeQueryRequest = v.InferOutput<typeof DescribeQueryRequestSchema>

export const TrailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Name of the trail set by calling <a>CreateTrail</a>. The maximum length is 128 characters.',
            ),
          ),
        ]),
        S3BucketName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Name of the Amazon S3 bucket into which CloudTrail delivers your trail files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
            ),
          ),
        ]),
        S3KeyPrefix: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
            ),
          ),
        ]),
        SnsTopicName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('This field is no longer in use. Use SnsTopicARN.'),
            v.metadata({ deprecated: true }),
          ),
        ]),
        SnsTopicARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The following is the format of a topic ARN.</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
            ),
          ),
        ]),
        IncludeGlobalServiceEvents: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Set to <b>True</b> to include Amazon Web Services API calls from Amazon Web Services global services such as IAM. Otherwise, <b>False</b>.',
            ),
          ),
        ]),
        IsMultiRegionTrail: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the trail exists only in one region or exists in all regions.',
            ),
          ),
        ]),
        HomeRegion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The region in which the trail was created.')),
        ]),
        TrailARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the ARN of the trail. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
            ),
          ),
        ]),
        LogFileValidationEnabled: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Specifies whether log file validation is enabled.')),
        ]),
        CloudWatchLogsLogGroupArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered.',
            ),
          ),
        ]),
        CloudWatchLogsRoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
            ),
          ),
        ]),
        KmsKeyId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the KMS key ID that encrypts the logs delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
            ),
          ),
        ]),
        HasCustomEventSelectors: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Specifies if the trail has custom event selectors.')),
        ]),
        HasInsightSelectors: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether a trail has insight types specified in an <code>InsightSelector</code> list.',
            ),
          ),
        ]),
        IsOrganizationTrail: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Specifies whether the trail is an organization trail.')),
        ]),
      }),
    ),
    v.description('The settings for a trail.'),
  ),
  v.metadata({ ref: 'Trail' }),
)

export type Trail = v.InferOutput<typeof TrailSchema>

export const TrailListSchema = v.pipe(v.array(TrailSchema), v.metadata({ ref: 'TrailList' }))

export type TrailList = v.InferOutput<typeof TrailListSchema>

export const DescribeTrailsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        trailList: v.intersect([
          TrailListSchema,
          v.pipe(
            v.any(),
            v.description(
              "The list of trail objects. Trail objects with string values are only returned if values for the objects exist in a trail's configuration. For example, <code>SNSTopicName</code> and <code>SNSTopicARN</code> are only returned in results if a trail is configured to send SNS notifications. Similarly, <code>KMSKeyId</code> only appears in results if a trail's log files are encrypted with KMS customer managed keys.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
    ),
  ),
  v.metadata({ ref: 'DescribeTrailsResponse' }),
)

export type DescribeTrailsResponse = v.InferOutput<typeof DescribeTrailsResponseSchema>

export const TrailNameListSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'TrailNameList' }),
)

export type TrailNameList = v.InferOutput<typeof TrailNameListSchema>

export const DescribeTrailsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        trailNameList: v.intersect([
          TrailNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies a list of trail names, trail ARNs, or both, of the trails to describe. The format of a trail ARN is:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>If an empty list is specified, information for the trail in the current region is returned.</p> <ul> <li> <p>If an empty list is specified and <code>IncludeShadowTrails</code> is false, then information for all trails in the current region is returned.</p> </li> <li> <p>If an empty list is specified and IncludeShadowTrails is null or true, then information for all trails in the current region and any associated shadow trails in other regions is returned.</p> </li> </ul> <note> <p>If one or more trail names are specified, information is returned only if the names match the names of trails belonging only to the current region and current account. To return information about a trail in another region, you must specify its trail ARN.</p> </note>',
            ),
          ),
        ]),
        includeShadowTrails: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether to include shadow trails in the response. A shadow trail is the replication in a region of a trail that was created in a different region, or in the case of an organization trail, the replication of an organization trail in member accounts. If you do not include shadow trails, organization trails in a member account and region replication trails will not be returned. The default is true.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about the trail.'),
  ),
  v.metadata({ ref: 'DescribeTrailsRequest' }),
)

export type DescribeTrailsRequest = v.InferOutput<typeof DescribeTrailsRequestSchema>

export const SourceConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ApplyToAllRegions: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Specifies whether the channel applies to a single region or to all regions.',
            ),
          ),
        ]),
        AdvancedEventSelectors: v.intersect([
          AdvancedEventSelectorsSchema,
          v.pipe(
            v.any(),
            v.description(' The advanced event selectors that are configured for the channel.'),
          ),
        ]),
      }),
    ),
    v.description(' Contains configuration information about the channel. '),
  ),
  v.metadata({ ref: 'SourceConfig' }),
)

export type SourceConfig = v.InferOutput<typeof SourceConfigSchema>

export const IngestionStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LatestIngestionSuccessTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time stamp of the most recent successful ingestion of events for the channel.',
            ),
          ),
        ]),
        LatestIngestionSuccessEventID: v.intersect([
          UUIDSchema,
          v.pipe(
            v.any(),
            v.description('The event ID of the most recent successful ingestion of events.'),
          ),
        ]),
        LatestIngestionErrorCode: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('The error code for the most recent failure to ingest events.'),
          ),
        ]),
        LatestIngestionAttemptTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time stamp of the most recent attempt to ingest events on the channel.',
            ),
          ),
        ]),
        LatestIngestionAttemptEventID: v.intersect([
          UUIDSchema,
          v.pipe(
            v.any(),
            v.description('The event ID of the most recent attempt to ingest events.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A table showing information about the most recent successful and failed attempts to ingest events.',
    ),
  ),
  v.metadata({ ref: 'IngestionStatus' }),
)

export type IngestionStatus = v.InferOutput<typeof IngestionStatusSchema>

export const GetChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChannelArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of an channel returned by a <code>GetChannel</code> request.'),
        ),
      ]),
      Name: v.intersect([
        ChannelNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the CloudTrail channel. For service-linked channels, the name is <code>aws-service-channel/service-name/custom-suffix</code> where <code>service-name</code> represents the name of the Amazon Web Services service that created the channel and <code>custom-suffix</code> represents the suffix generated by the Amazon Web Services service. ',
          ),
        ),
      ]),
      Source: v.intersect([
        SourceSchema,
        v.pipe(v.any(), v.description('The source for the CloudTrail channel.')),
      ]),
      SourceConfig: v.intersect([
        SourceConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Provides information about the advanced event selectors configured for the channel, and whether the channel applies to all regions or a single region. ',
          ),
        ),
      ]),
      Destinations: v.intersect([
        DestinationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destinations for the channel. For channels created for integrations, the destinations are the event data stores that log events arriving through the channel. For service-linked channels, the destination is the Amazon Web Services service that created the service-linked channel to receive events.',
          ),
        ),
      ]),
      IngestionStatus: v.intersect([
        IngestionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'A table showing information about the most recent successful and failed attempts to ingest events.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetChannelResponse' }),
)

export type GetChannelResponse = v.InferOutput<typeof GetChannelResponseSchema>

export const GetChannelRequestSchema = v.pipe(
  v.object({
    Channel: v.intersect([
      ChannelArnSchema,
      v.pipe(v.any(), v.description('The ARN or <code>UUID</code> of a channel.')),
    ]),
  }),
  v.metadata({ ref: 'GetChannelRequest' }),
)

export type GetChannelRequest = v.InferOutput<typeof GetChannelRequestSchema>

export const GetEventDataStoreResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventDataStoreArn: v.intersect([
        EventDataStoreArnSchema,
        v.pipe(v.any(), v.description('The event data store Amazon Resource Number (ARN).')),
      ]),
      Name: v.intersect([
        EventDataStoreNameSchema,
        v.pipe(v.any(), v.description('The name of the event data store.')),
      ]),
      Status: v.intersect([
        EventDataStoreStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of an event data store. Values can be <code>ENABLED</code> and <code>PENDING_DELETION</code>.',
          ),
        ),
      ]),
      AdvancedEventSelectors: v.intersect([
        AdvancedEventSelectorsSchema,
        v.pipe(
          v.any(),
          v.description('The advanced event selectors used to select events for the data store.'),
        ),
      ]),
      MultiRegionEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.',
          ),
        ),
      ]),
      OrganizationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
          ),
        ),
      ]),
      RetentionPeriod: v.intersect([
        RetentionPeriodSchema,
        v.pipe(v.any(), v.description('The retention period of the event data store, in days.')),
      ]),
      TerminationProtectionEnabled: v.intersect([
        TerminationProtectionEnabledSchema,
        v.pipe(v.any(), v.description('Indicates that termination protection is enabled.')),
      ]),
      CreatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description("The timestamp of the event data store's creation.")),
      ]),
      UpdatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows the time that an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        EventDataStoreKmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEventDataStoreResponse' }),
)

export type GetEventDataStoreResponse = v.InferOutput<typeof GetEventDataStoreResponseSchema>

export const GetEventDataStoreRequestSchema = v.pipe(
  v.object({
    EventDataStore: v.intersect([
      EventDataStoreArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN (or ID suffix of the ARN) of the event data store about which you want information.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetEventDataStoreRequest' }),
)

export type GetEventDataStoreRequest = v.InferOutput<typeof GetEventDataStoreRequestSchema>

export const ReadWriteTypeSchema = v.pipe(
  v.picklist(['ReadOnly', 'WriteOnly', 'All']),
  v.metadata({ ref: 'ReadWriteType' }),
)

export type ReadWriteType = v.InferOutput<typeof ReadWriteTypeSchema>

export const DataResourceValuesSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'DataResourceValues' }),
)

export type DataResourceValues = v.InferOutput<typeof DataResourceValuesSchema>

export const DataResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The resource type in which you want to log data events. You can specify the following <i>basic</i> event selector resource types:</p> <ul> <li> <p> <code>AWS::S3::Object</code> </p> </li> <li> <p> <code>AWS::Lambda::Function</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Table</code> </p> </li> </ul> <p>The following resource types are also available through <i>advanced</i> event selectors. Basic event selector resource types are valid in advanced event selectors, but advanced event selector resource types are not valid in basic event selectors. For more information, see <a>AdvancedFieldSelector$Field</a>.</p> <ul> <li> <p> <code>AWS::CloudTrail::Channel</code> </p> </li> <li> <p> <code>AWS::S3Outposts::Object</code> </p> </li> <li> <p> <code>AWS::ManagedBlockchain::Node</code> </p> </li> <li> <p> <code>AWS::S3ObjectLambda::AccessPoint</code> </p> </li> <li> <p> <code>AWS::EC2::Snapshot</code> </p> </li> <li> <p> <code>AWS::S3::AccessPoint</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Stream</code> </p> </li> <li> <p> <code>AWS::Glue::Table</code> </p> </li> <li> <p> <code>AWS::FinSpace::Environment</code> </p> </li> <li> <p> <code>AWS::SageMaker::ExperimentTrialComponent</code> </p> </li> <li> <p> <code>AWS::SageMaker::FeatureGroup</code> </p> </li> </ul>',
            ),
          ),
        ]),
        Values: v.intersect([
          DataResourceValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array of Amazon Resource Name (ARN) strings or partial ARN strings for the specified objects.</p> <ul> <li> <p>To log data events for all objects in all S3 buckets in your Amazon Web Services account, specify the prefix as <code>arn:aws:s3</code>.</p> <note> <p>This also enables logging of data event activity performed by any user or role in your Amazon Web Services account, even if that activity is performed on a bucket that belongs to another Amazon Web Services account.</p> </note> </li> <li> <p>To log data events for all objects in an S3 bucket, specify the bucket and an empty object prefix such as <code>arn:aws:s3:::bucket-1/</code>. The trail logs data events for all objects in this S3 bucket.</p> </li> <li> <p>To log data events for specific objects, specify the S3 bucket and object prefix such as <code>arn:aws:s3:::bucket-1/example-images</code>. The trail logs data events for objects in this S3 bucket that match the prefix.</p> </li> <li> <p>To log data events for all Lambda functions in your Amazon Web Services account, specify the prefix as <code>arn:aws:lambda</code>.</p> <note> <p>This also enables logging of <code>Invoke</code> activity performed by any user or role in your Amazon Web Services account, even if that activity is performed on a function that belongs to another Amazon Web Services account. </p> </note> </li> <li> <p>To log data events for a specific Lambda function, specify the function ARN.</p> <note> <p>Lambda function ARNs are exact. For example, if you specify a function ARN <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld</i>, data events will only be logged for <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld</i>. They will not be logged for <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld2</i>.</p> </note> </li> <li> <p>To log data events for all DynamoDB tables in your Amazon Web Services account, specify the prefix as <code>arn:aws:dynamodb</code>.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>The Amazon S3 buckets, Lambda functions, or Amazon DynamoDB tables that you specify in your event selectors for your trail to log data events. Data events provide information about the resource operations performed on or within a resource itself. These are also known as data plane operations. You can specify up to 250 data resources for a trail.</p> <note> <p>The total number of allowed data resources is 250. This number can be distributed between 1 and 5 event selectors, but the total cannot exceed 250 across all selectors for the trail.</p> <p>If you are using advanced event selectors, the maximum total number of values for all conditions, across all advanced event selectors for the trail, is 500.</p> </note> <p>The following example demonstrates how logging works when you configure logging of all data events for an S3 bucket named <code>bucket-1</code>. In this example, the CloudTrail user specified an empty prefix, and the option to log both <code>Read</code> and <code>Write</code> data events.</p> <ol> <li> <p>A user uploads an image file to <code>bucket-1</code>.</p> </li> <li> <p>The <code>PutObject</code> API operation is an Amazon S3 object-level API. It is recorded as a data event in CloudTrail. Because the CloudTrail user specified an S3 bucket with an empty prefix, events that occur on any object in that bucket are logged. The trail processes and logs the event.</p> </li> <li> <p>A user uploads an object to an Amazon S3 bucket named <code>arn:aws:s3:::bucket-2</code>.</p> </li> <li> <p>The <code>PutObject</code> API operation occurred for an object in an S3 bucket that the CloudTrail user didn't specify for the trail. The trail doesn’t log the event.</p> </li> </ol> <p>The following example demonstrates how logging works when you configure logging of Lambda data events for a Lambda function named <i>MyLambdaFunction</i>, but not for all Lambda functions.</p> <ol> <li> <p>A user runs a script that includes a call to the <i>MyLambdaFunction</i> function and the <i>MyOtherLambdaFunction</i> function.</p> </li> <li> <p>The <code>Invoke</code> API operation on <i>MyLambdaFunction</i> is an Lambda API. It is recorded as a data event in CloudTrail. Because the CloudTrail user specified logging data events for <i>MyLambdaFunction</i>, any invocations of that function are logged. The trail processes and logs the event.</p> </li> <li> <p>The <code>Invoke</code> API operation on <i>MyOtherLambdaFunction</i> is an Lambda API. Because the CloudTrail user did not specify logging data events for all Lambda functions, the <code>Invoke</code> operation for <i>MyOtherLambdaFunction</i> does not match the function specified for the trail. The trail doesn’t log the event. </p> </li> </ol>",
    ),
  ),
  v.metadata({ ref: 'DataResource' }),
)

export type DataResource = v.InferOutput<typeof DataResourceSchema>

export const DataResourcesSchema = v.pipe(
  v.array(DataResourceSchema),
  v.metadata({ ref: 'DataResources' }),
)

export type DataResources = v.InferOutput<typeof DataResourcesSchema>

export const ExcludeManagementEventSourcesSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'ExcludeManagementEventSources' }),
)

export type ExcludeManagementEventSources = v.InferOutput<
  typeof ExcludeManagementEventSourcesSchema
>

export const EventSelectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReadWriteType: v.intersect([
          ReadWriteTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specify if you want your trail to log read-only events, write-only events, or all. For example, the EC2 <code>GetConsoleOutput</code> is a read-only API operation and <code>RunInstances</code> is a write-only API operation.</p> <p> By default, the value is <code>All</code>.</p>',
            ),
          ),
        ]),
        IncludeManagementEvents: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specify if you want your event selector to include management events for your trail.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html">Management Events</a> in the <i>CloudTrail User Guide</i>.</p> <p>By default, the value is <code>true</code>.</p> <p>The first copy of management events is free. You are charged for additional copies of management events that you are logging on any subsequent trail in the same region. For more information about CloudTrail pricing, see <a href="http://aws.amazon.com/cloudtrail/pricing/">CloudTrail Pricing</a>.</p>',
            ),
          ),
        ]),
        DataResources: v.intersect([
          DataResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>CloudTrail supports data event logging for Amazon S3 objects, Lambda functions, and Amazon DynamoDB tables with basic event selectors. You can specify up to 250 resources for an individual event selector, but the total number of data resources cannot exceed 250 across all event selectors in a trail. This limit does not apply if you configure resource logging for all data events.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Data Events</a> and <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/WhatIsCloudTrail-Limits.html">Limits in CloudTrail</a> in the <i>CloudTrail User Guide</i>.</p>',
            ),
          ),
        ]),
        ExcludeManagementEventSources: v.intersect([
          ExcludeManagementEventSourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional list of service event sources from which you do not want management events to be logged on your trail. In this release, the list can be empty (disables the filter), or it can filter out Key Management Service or Amazon RDS Data API events by containing <code>kms.amazonaws.com</code> or <code>rdsdata.amazonaws.com</code>. By default, <code>ExcludeManagementEventSources</code> is empty, and KMS and Amazon RDS Data API events are logged to your trail. You can exclude management event sources only in regions that support the event source.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Use event selectors to further specify the management and data event settings for your trail. By default, trails created without specific event selectors will be configured to log all read and write management events, and no data events. When an event occurs in your account, CloudTrail evaluates the event selector for all trails. For each trail, if the event matches any event selector, the trail processes and logs the event. If the event doesn't match any event selector, the trail doesn't log the event.</p> <p>You can configure up to five event selectors for a trail.</p> <p>You cannot apply both event selectors and advanced event selectors to a trail.</p>",
    ),
  ),
  v.metadata({ ref: 'EventSelector' }),
)

export type EventSelector = v.InferOutput<typeof EventSelectorSchema>

export const EventSelectorsSchema = v.pipe(
  v.array(EventSelectorSchema),
  v.metadata({ ref: 'EventSelectors' }),
)

export type EventSelectors = v.InferOutput<typeof EventSelectorsSchema>

export const GetEventSelectorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      TrailARN: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The specified trail ARN that has the event selectors.')),
      ]),
      EventSelectors: v.intersect([
        EventSelectorsSchema,
        v.pipe(v.any(), v.description('The event selectors that are configured for the trail.')),
      ]),
      AdvancedEventSelectors: v.intersect([
        AdvancedEventSelectorsSchema,
        v.pipe(
          v.any(),
          v.description(' The advanced event selectors that are configured for the trail. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEventSelectorsResponse' }),
)

export type GetEventSelectorsResponse = v.InferOutput<typeof GetEventSelectorsResponseSchema>

export const GetEventSelectorsRequestSchema = v.pipe(
  v.object({
    TrailName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the format:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetEventSelectorsRequest' }),
)

export type GetEventSelectorsRequest = v.InferOutput<typeof GetEventSelectorsRequestSchema>

export const ImportDestinationsSchema = v.pipe(
  v.pipe(v.array(EventDataStoreArnSchema), v.length(1)),
  v.metadata({ ref: 'ImportDestinations' }),
)

export type ImportDestinations = v.InferOutput<typeof ImportDestinationsSchema>

export const S3ImportSourceSchema = v.pipe(
  v.pipe(
    v.object({
      S3LocationUri: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The URI for the source S3 bucket. ')),
      ]),
      S3BucketRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The region associated with the source S3 bucket. ')),
      ]),
      S3BucketAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The IAM ARN role used to access the source S3 bucket. ')),
      ]),
    }),
    v.description(' The settings for the source S3 bucket. '),
  ),
  v.metadata({ ref: 'S3ImportSource' }),
)

export type S3ImportSource = v.InferOutput<typeof S3ImportSourceSchema>

export const ImportSourceSchema = v.pipe(
  v.pipe(
    v.object({
      S3: v.intersect([
        S3ImportSourceSchema,
        v.pipe(v.any(), v.description(' The source S3 bucket. ')),
      ]),
    }),
    v.description(' The import source. '),
  ),
  v.metadata({ ref: 'ImportSource' }),
)

export type ImportSource = v.InferOutput<typeof ImportSourceSchema>

export const ImportStatusSchema = v.pipe(
  v.picklist(['INITIALIZING', 'IN_PROGRESS', 'FAILED', 'STOPPED', 'COMPLETED']),
  v.metadata({ ref: 'ImportStatus' }),
)

export type ImportStatus = v.InferOutput<typeof ImportStatusSchema>

export const ImportStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PrefixesFound: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description(' The number of S3 prefixes found for the import. ')),
        ]),
        PrefixesCompleted: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description(' The number of S3 prefixes that completed import. ')),
        ]),
        FilesCompleted: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The number of log files that completed import.')),
        ]),
        EventsCompleted: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(' The number of trail events imported into the event data store. '),
          ),
        ]),
        FailedEntries: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description(' The number of failed entries. ')),
        ]),
      }),
    ),
    v.description(
      ' Provides statistics for the specified <code>ImportID</code>. CloudTrail does not update import statistics in real-time. Returned values for parameters such as <code>EventsCompleted</code> may be lower than the actual value, because CloudTrail updates statistics incrementally over the course of the import. ',
    ),
  ),
  v.metadata({ ref: 'ImportStatistics' }),
)

export type ImportStatistics = v.InferOutput<typeof ImportStatisticsSchema>

export const GetImportResponseSchema = v.pipe(
  v.partial(
    v.object({
      ImportId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description(' The ID of the import. ')),
      ]),
      Destinations: v.intersect([
        ImportDestinationsSchema,
        v.pipe(v.any(), v.description(' The ARN of the destination event data store. ')),
      ]),
      ImportSource: v.intersect([
        ImportSourceSchema,
        v.pipe(v.any(), v.description(' The source S3 bucket. ')),
      ]),
      StartEventTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
          ),
        ),
      ]),
      EndEventTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
          ),
        ),
      ]),
      ImportStatus: v.intersect([
        ImportStatusSchema,
        v.pipe(v.any(), v.description(' The status of the import. ')),
      ]),
      CreatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(" The timestamp of the import's creation. ")),
      ]),
      UpdatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' The timestamp of when the import was updated. ')),
      ]),
      ImportStatistics: v.intersect([
        ImportStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Provides statistics for the import. CloudTrail does not update import statistics in real-time. Returned values for parameters such as <code>EventsCompleted</code> may be lower than the actual value, because CloudTrail updates statistics incrementally over the course of the import. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetImportResponse' }),
)

export type GetImportResponse = v.InferOutput<typeof GetImportResponseSchema>

export const GetImportRequestSchema = v.pipe(
  v.object({
    ImportId: v.intersect([UUIDSchema, v.pipe(v.any(), v.description(' The ID for the import. '))]),
  }),
  v.metadata({ ref: 'GetImportRequest' }),
)

export type GetImportRequest = v.InferOutput<typeof GetImportRequestSchema>

export const ImportNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ImportNotFoundException' }),
)

export type ImportNotFoundException = v.InferOutput<typeof ImportNotFoundExceptionSchema>

export const InsightTypeSchema = v.pipe(
  v.picklist(['ApiCallRateInsight', 'ApiErrorRateInsight']),
  v.metadata({ ref: 'InsightType' }),
)

export type InsightType = v.InferOutput<typeof InsightTypeSchema>

export const InsightSelectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InsightType: v.intersect([
          InsightTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of insights to log on a trail. <code>ApiCallRateInsight</code> and <code>ApiErrorRateInsight</code> are valid insight types.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A JSON string that contains a list of insight types that are logged on a trail.',
    ),
  ),
  v.metadata({ ref: 'InsightSelector' }),
)

export type InsightSelector = v.InferOutput<typeof InsightSelectorSchema>

export const InsightSelectorsSchema = v.pipe(
  v.array(InsightSelectorSchema),
  v.metadata({ ref: 'InsightSelectors' }),
)

export type InsightSelectors = v.InferOutput<typeof InsightSelectorsSchema>

export const GetInsightSelectorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      TrailARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a trail for which you want to get Insights selectors.',
          ),
        ),
      ]),
      InsightSelectors: v.intersect([
        InsightSelectorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON string that contains the insight types you want to log on a trail. In this release, <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code> are supported as insight types.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetInsightSelectorsResponse' }),
)

export type GetInsightSelectorsResponse = v.InferOutput<typeof GetInsightSelectorsResponseSchema>

export const GetInsightSelectorsRequestSchema = v.pipe(
  v.object({
    TrailName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the format:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetInsightSelectorsRequest' }),
)

export type GetInsightSelectorsRequest = v.InferOutput<typeof GetInsightSelectorsRequestSchema>

export const InsightNotEnabledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InsightNotEnabledException' }),
)

export type InsightNotEnabledException = v.InferOutput<typeof InsightNotEnabledExceptionSchema>

export const QueryStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResultsCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The number of results returned.')),
        ]),
        TotalResultsCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The total number of results returned by a query.')),
        ]),
        BytesScanned: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total bytes that the query scanned in the event data store. This value matches the number of bytes for which your account is billed for the query, unless the query is still running.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Metadata about a query, such as the number of results.'),
  ),
  v.metadata({ ref: 'QueryStatistics' }),
)

export type QueryStatistics = v.InferOutput<typeof QueryStatisticsSchema>

export const QueryResultValueSchema = v.pipe(v.string(), v.metadata({ ref: 'QueryResultValue' }))

export type QueryResultValue = v.InferOutput<typeof QueryResultValueSchema>

export const QueryResultColumnSchema = v.pipe(
  v.record(v.string(), QueryResultValueSchema),
  v.metadata({ ref: 'QueryResultColumn' }),
)

export type QueryResultColumn = v.InferOutput<typeof QueryResultColumnSchema>

export const QueryResultRowSchema = v.pipe(
  v.array(QueryResultColumnSchema),
  v.metadata({ ref: 'QueryResultRow' }),
)

export type QueryResultRow = v.InferOutput<typeof QueryResultRowSchema>

export const QueryResultRowsSchema = v.pipe(
  v.array(QueryResultRowSchema),
  v.metadata({ ref: 'QueryResultRows' }),
)

export type QueryResultRows = v.InferOutput<typeof QueryResultRowsSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(4), v.maxCodePoints(1000)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const GetQueryResultsResponseSchema = v.pipe(
  v.partial(
    v.object({
      QueryStatus: v.intersect([
        QueryStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the query. Values include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
          ),
        ),
      ]),
      QueryStatistics: v.intersect([
        QueryStatisticsSchema,
        v.pipe(v.any(), v.description('Shows the count of query results.')),
      ]),
      QueryResultRows: v.intersect([
        QueryResultRowsSchema,
        v.pipe(v.any(), v.description('Contains the individual event results of the query.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token you can use to get the next page of query results.'),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('The error message returned if a query failed.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetQueryResultsResponse' }),
)

export type GetQueryResultsResponse = v.InferOutput<typeof GetQueryResultsResponseSchema>

export const MaxQueryResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxQueryResults' }),
)

export type MaxQueryResults = v.InferOutput<typeof MaxQueryResultsSchema>

export const GetQueryResultsRequestSchema = v.pipe(
  v.object({
    EventDataStore: v.optional(
      v.intersect([
        EventDataStoreArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN (or ID suffix of the ARN) of the event data store against which the query was run.EventDataStore is no longer required by GetQueryResultsRequest',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    QueryId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('The ID of the query for which you want to get results.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token you can use to get the next page of query results.'),
        ),
      ]),
    ),
    MaxQueryResults: v.optional(
      v.intersect([
        MaxQueryResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of query results to display on a single page.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetQueryResultsRequest' }),
)

export type GetQueryResultsRequest = v.InferOutput<typeof GetQueryResultsRequestSchema>

export const InvalidMaxResultsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidMaxResultsException' }),
)

export type InvalidMaxResultsException = v.InferOutput<typeof InvalidMaxResultsExceptionSchema>

export const InvalidNextTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNextTokenException' }),
)

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ResourcePolicySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8192)),
  v.metadata({ ref: 'ResourcePolicy' }),
)

export type ResourcePolicy = v.InferOutput<typeof ResourcePolicySchema>

export const GetResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to resource-based policy. ',
          ),
        ),
      ]),
      ResourcePolicy: v.intersect([
        ResourcePolicySchema,
        v.pipe(
          v.any(),
          v.description(
            ' A JSON-formatted string that contains the resource-based policy attached to the CloudTrail channel. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourcePolicyResponse' }),
)

export type GetResourcePolicyResponse = v.InferOutput<typeof GetResourcePolicyResponseSchema>

export const GetResourcePolicyRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetResourcePolicyRequest' }),
)

export type GetResourcePolicyRequest = v.InferOutput<typeof GetResourcePolicyRequestSchema>

export const GetTrailResponseSchema = v.pipe(
  v.partial(v.object({ Trail: TrailSchema })),
  v.metadata({ ref: 'GetTrailResponse' }),
)

export type GetTrailResponse = v.InferOutput<typeof GetTrailResponseSchema>

export const GetTrailRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or the Amazon Resource Name (ARN) of the trail for which you want to retrieve settings information.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetTrailRequest' }),
)

export type GetTrailRequest = v.InferOutput<typeof GetTrailRequestSchema>

export const GetTrailStatusResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IsLogging: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether the CloudTrail trail is currently logging Amazon Web Services API calls.',
            ),
          ),
        ]),
        LatestDeliveryError: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Displays any Amazon S3 error that CloudTrail encountered when attempting to deliver log files to the designated bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error Responses</a> in the Amazon S3 API Reference. </p> <note> <p>This error occurs only when there is a problem with the destination S3 bucket, and does not occur for requests that time out. To resolve the issue, create a new bucket, and then call <code>UpdateTrail</code> to specify the new bucket; or fix the existing objects so that CloudTrail can again write to the bucket.</p> </note>',
            ),
          ),
        ]),
        LatestNotificationError: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Displays any Amazon SNS error that CloudTrail encountered when attempting to send a notification. For more information about Amazon SNS errors, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon SNS Developer Guide</a>. ',
            ),
          ),
        ]),
        LatestDeliveryTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the date and time that CloudTrail last delivered log files to an account's Amazon S3 bucket.",
            ),
          ),
        ]),
        LatestNotificationTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the date and time of the most recent Amazon SNS notification that CloudTrail has written a new log file to an account's Amazon S3 bucket.",
            ),
          ),
        ]),
        StartLoggingTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the most recent date and time when CloudTrail started recording API calls for an Amazon Web Services account.',
            ),
          ),
        ]),
        StopLoggingTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the most recent date and time when CloudTrail stopped recording API calls for an Amazon Web Services account.',
            ),
          ),
        ]),
        LatestCloudWatchLogsDeliveryError: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Displays any CloudWatch Logs error that CloudTrail encountered when attempting to deliver logs to CloudWatch Logs.',
            ),
          ),
        ]),
        LatestCloudWatchLogsDeliveryTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Displays the most recent date and time when CloudTrail delivered logs to CloudWatch Logs.',
            ),
          ),
        ]),
        LatestDigestDeliveryTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the date and time that CloudTrail last delivered a digest file to an account's Amazon S3 bucket.",
            ),
          ),
        ]),
        LatestDigestDeliveryError: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Displays any Amazon S3 error that CloudTrail encountered when attempting to deliver a digest file to the designated bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error Responses</a> in the Amazon S3 API Reference. </p> <note> <p>This error occurs only when there is a problem with the destination S3 bucket, and does not occur for requests that time out. To resolve the issue, create a new bucket, and then call <code>UpdateTrail</code> to specify the new bucket; or fix the existing objects so that CloudTrail can again write to the bucket.</p> </note>',
            ),
          ),
        ]),
        LatestDeliveryAttemptTime: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('This field is no longer in use.')),
        ]),
        LatestNotificationAttemptTime: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('This field is no longer in use.')),
        ]),
        LatestNotificationAttemptSucceeded: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('This field is no longer in use.')),
        ]),
        LatestDeliveryAttemptSucceeded: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('This field is no longer in use.')),
        ]),
        TimeLoggingStarted: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('This field is no longer in use.')),
        ]),
        TimeLoggingStopped: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('This field is no longer in use.')),
        ]),
      }),
    ),
    v.description(
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
    ),
  ),
  v.metadata({ ref: 'GetTrailStatusResponse' }),
)

export type GetTrailStatusResponse = v.InferOutput<typeof GetTrailStatusResponseSchema>

export const GetTrailStatusRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the name or the CloudTrail ARN of the trail for which you are requesting status. To get the status of a shadow trail (a replication of the trail in another region), you must specify its ARN. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
          ),
        ),
      ]),
    }),
    v.description('The name of a trail about which you want the current status.'),
  ),
  v.metadata({ ref: 'GetTrailStatusRequest' }),
)

export type GetTrailStatusRequest = v.InferOutput<typeof GetTrailStatusRequestSchema>

export const ChannelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChannelArn: v.intersect([
          ChannelArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of a channel.')),
        ]),
        Name: v.intersect([
          ChannelNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The name of the CloudTrail channel. For service-linked channels, the name is <code>aws-service-channel/service-name/custom-suffix</code> where <code>service-name</code> represents the name of the Amazon Web Services service that created the channel and <code>custom-suffix</code> represents the suffix created by the Amazon Web Services service. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about a returned CloudTrail channel.'),
  ),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ChannelsSchema = v.pipe(v.array(ChannelSchema), v.metadata({ ref: 'Channels' }))

export type Channels = v.InferOutput<typeof ChannelsSchema>

export const ListChannelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Channels: v.intersect([
        ChannelsSchema,
        v.pipe(v.any(), v.description(' The list of channels in the account. ')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next page of results after a previous API call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListChannelsResponse' }),
)

export type ListChannelsResponse = v.InferOutput<typeof ListChannelsResponseSchema>

export const ListChannelsMaxResultsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'ListChannelsMaxResultsCount' }),
)

export type ListChannelsMaxResultsCount = v.InferOutput<typeof ListChannelsMaxResultsCountSchema>

export const ListChannelsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        ListChannelsMaxResultsCountSchema,
        v.pipe(
          v.any(),
          v.description(' The maximum number of CloudTrail channels to display on a single page. '),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListChannelsRequest' }),
)

export type ListChannelsRequest = v.InferOutput<typeof ListChannelsRequestSchema>

export const EventDataStoreSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EventDataStoreArn: v.intersect([
          EventDataStoreArnSchema,
          v.pipe(v.any(), v.description('The ARN of the event data store.')),
        ]),
        Name: v.intersect([
          EventDataStoreNameSchema,
          v.pipe(v.any(), v.description('The name of the event data store.')),
        ]),
        TerminationProtectionEnabled: v.intersect([
          TerminationProtectionEnabledSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the event data store is protected from termination.TerminationProtectionEnabled is no longer returned by ListEventDataStores',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        Status: v.intersect([
          EventDataStoreStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of an event data store. Values are <code>ENABLED</code> and <code>PENDING_DELETION</code>.Status is no longer returned by ListEventDataStores',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        AdvancedEventSelectors: v.intersect([
          AdvancedEventSelectorsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The advanced event selectors that were used to select events for the data store.AdvancedEventSelectors is no longer returned by ListEventDataStores',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        MultiRegionEnabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.MultiRegionEnabled is no longer returned by ListEventDataStores',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        OrganizationEnabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates that an event data store is collecting logged events for an organization.OrganizationEnabled is no longer returned by ListEventDataStores',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        RetentionPeriod: v.intersect([
          RetentionPeriodSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retention period, in days.RetentionPeriod is no longer returned by ListEventDataStores',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        CreatedTimestamp: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              "The timestamp of the event data store's creation.CreatedTimestamp is no longer returned by ListEventDataStores",
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        UpdatedTimestamp: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp showing when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.UpdatedTimestamp is no longer returned by ListEventDataStores',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      }),
    ),
    v.description(
      'A storage lake of event data against which you can run complex SQL-based queries. An event data store can include events that you have logged on your account from the last 90 to 2557 days (about three months to up to seven years). To select events for an event data store, use <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html#creating-data-event-selectors-advanced">advanced event selectors</a>.',
    ),
  ),
  v.metadata({ ref: 'EventDataStore' }),
)

export type EventDataStore = v.InferOutput<typeof EventDataStoreSchema>

export const EventDataStoresSchema = v.pipe(
  v.array(EventDataStoreSchema),
  v.metadata({ ref: 'EventDataStores' }),
)

export type EventDataStores = v.InferOutput<typeof EventDataStoresSchema>

export const ListEventDataStoresResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventDataStores: v.intersect([
        EventDataStoresSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about event data stores in the account, in the current region.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A token you can use to get the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEventDataStoresResponse' }),
)

export type ListEventDataStoresResponse = v.InferOutput<typeof ListEventDataStoresResponseSchema>

export const ListEventDataStoresMaxResultsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'ListEventDataStoresMaxResultsCount' }),
)

export type ListEventDataStoresMaxResultsCount = v.InferOutput<
  typeof ListEventDataStoresMaxResultsCountSchema
>

export const ListEventDataStoresRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token you can use to get the next page of event data store results.'),
        ),
      ]),
      MaxResults: v.intersect([
        ListEventDataStoresMaxResultsCountSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of event data stores to display on a single page.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEventDataStoresRequest' }),
)

export type ListEventDataStoresRequest = v.InferOutput<typeof ListEventDataStoresRequestSchema>

export const ImportFailureStatusSchema = v.pipe(
  v.picklist(['FAILED', 'RETRY', 'SUCCEEDED']),
  v.metadata({ ref: 'ImportFailureStatus' }),
)

export type ImportFailureStatus = v.InferOutput<typeof ImportFailureStatusSchema>

export const ImportFailureListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Location: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description(' The location of the failure in the S3 bucket. ')),
        ]),
        Status: v.intersect([
          ImportFailureStatusSchema,
          v.pipe(v.any(), v.description(' The status of the import. ')),
        ]),
        ErrorType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description(' The type of import error. ')),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description(' Provides the reason the import failed. ')),
        ]),
        LastUpdatedTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description(' When the import was last updated. ')),
        ]),
      }),
    ),
    v.description(' Provides information about an import failure. '),
  ),
  v.metadata({ ref: 'ImportFailureListItem' }),
)

export type ImportFailureListItem = v.InferOutput<typeof ImportFailureListItemSchema>

export const ImportFailureListSchema = v.pipe(
  v.array(ImportFailureListItemSchema),
  v.metadata({ ref: 'ImportFailureList' }),
)

export type ImportFailureList = v.InferOutput<typeof ImportFailureListSchema>

export const ListImportFailuresResponseSchema = v.pipe(
  v.partial(
    v.object({
      Failures: v.intersect([
        ImportFailureListSchema,
        v.pipe(v.any(), v.description(' Contains information about the import failures. ')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description(' A token you can use to get the next page of results. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListImportFailuresResponse' }),
)

export type ListImportFailuresResponse = v.InferOutput<typeof ListImportFailuresResponseSchema>

export const ListImportFailuresMaxResultsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'ListImportFailuresMaxResultsCount' }),
)

export type ListImportFailuresMaxResultsCount = v.InferOutput<
  typeof ListImportFailuresMaxResultsCountSchema
>

export const ListImportFailuresRequestSchema = v.pipe(
  v.object({
    ImportId: v.intersect([UUIDSchema, v.pipe(v.any(), v.description(' The ID of the import. '))]),
    MaxResults: v.optional(
      v.intersect([
        ListImportFailuresMaxResultsCountSchema,
        v.pipe(
          v.any(),
          v.description(' The maximum number of failures to display on a single page. '),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(' A token you can use to get the next page of import failures. '),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListImportFailuresRequest' }),
)

export type ListImportFailuresRequest = v.InferOutput<typeof ListImportFailuresRequestSchema>

export const ImportsListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ImportId: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The ID of the import. ')),
        ]),
        ImportStatus: v.intersect([
          ImportStatusSchema,
          v.pipe(v.any(), v.description(' The status of the import. ')),
        ]),
        Destinations: v.intersect([
          ImportDestinationsSchema,
          v.pipe(v.any(), v.description(' The ARN of the destination event data store. ')),
        ]),
        CreatedTimestamp: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description(" The timestamp of the import's creation. ")),
        ]),
        UpdatedTimestamp: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description(" The timestamp of the import's last update. ")),
        ]),
      }),
    ),
    v.description(' Contains information about an import that was returned by a lookup request. '),
  ),
  v.metadata({ ref: 'ImportsListItem' }),
)

export type ImportsListItem = v.InferOutput<typeof ImportsListItemSchema>

export const ImportsListSchema = v.pipe(
  v.array(ImportsListItemSchema),
  v.metadata({ ref: 'ImportsList' }),
)

export type ImportsList = v.InferOutput<typeof ImportsListSchema>

export const ListImportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Imports: v.intersect([
        ImportsListSchema,
        v.pipe(v.any(), v.description(' The list of returned imports. ')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(' A token you can use to get the next page of import results. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListImportsResponse' }),
)

export type ListImportsResponse = v.InferOutput<typeof ListImportsResponseSchema>

export const ListImportsMaxResultsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'ListImportsMaxResultsCount' }),
)

export type ListImportsMaxResultsCount = v.InferOutput<typeof ListImportsMaxResultsCountSchema>

export const ListImportsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        ListImportsMaxResultsCountSchema,
        v.pipe(
          v.any(),
          v.description(' The maximum number of imports to display on a single page. '),
        ),
      ]),
      Destination: v.intersect([
        EventDataStoreArnSchema,
        v.pipe(v.any(), v.description(' The ARN of the destination event data store. ')),
      ]),
      ImportStatus: v.intersect([
        ImportStatusSchema,
        v.pipe(v.any(), v.description(' The status of the import. ')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(' A token you can use to get the next page of import results. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListImportsRequest' }),
)

export type ListImportsRequest = v.InferOutput<typeof ListImportsRequestSchema>

export const ByteBufferSchema = v.pipe(v.string(), v.metadata({ ref: 'ByteBuffer' }))

export type ByteBuffer = v.InferOutput<typeof ByteBufferSchema>

export const PublicKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          ByteBufferSchema,
          v.pipe(v.any(), v.description('The DER encoded public key value in PKCS#1 format.')),
        ]),
        ValidityStartTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The starting time of validity of the public key.')),
        ]),
        ValidityEndTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The ending time of validity of the public key.')),
        ]),
        Fingerprint: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The fingerprint of the public key.')),
        ]),
      }),
    ),
    v.description('Contains information about a returned public key.'),
  ),
  v.metadata({ ref: 'PublicKey' }),
)

export type PublicKey = v.InferOutput<typeof PublicKeySchema>

export const PublicKeyListSchema = v.pipe(
  v.array(PublicKeySchema),
  v.metadata({ ref: 'PublicKeyList' }),
)

export type PublicKeyList = v.InferOutput<typeof PublicKeyListSchema>

export const ListPublicKeysResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PublicKeyList: v.intersect([
          PublicKeyListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Contains an array of PublicKey objects.</p> <note> <p>The returned public keys may have validity time ranges that overlap.</p> </note>',
            ),
          ),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Reserved for future use.')),
        ]),
      }),
    ),
    v.description(
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
    ),
  ),
  v.metadata({ ref: 'ListPublicKeysResponse' }),
)

export type ListPublicKeysResponse = v.InferOutput<typeof ListPublicKeysResponseSchema>

export const ListPublicKeysRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optionally specifies, in UTC, the start of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used, and the current public key is returned.',
            ),
          ),
        ]),
        EndTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optionally specifies, in UTC, the end of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Reserved for future use.')),
        ]),
      }),
    ),
    v.description('Requests the public keys for a specified time range.'),
  ),
  v.metadata({ ref: 'ListPublicKeysRequest' }),
)

export type ListPublicKeysRequest = v.InferOutput<typeof ListPublicKeysRequestSchema>

export const InvalidTimeRangeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTimeRangeException' }),
)

export type InvalidTimeRangeException = v.InferOutput<typeof InvalidTimeRangeExceptionSchema>

export const InvalidTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTokenException' }),
)

export type InvalidTokenException = v.InferOutput<typeof InvalidTokenExceptionSchema>

export const QuerySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        QueryId: v.intersect([UUIDSchema, v.pipe(v.any(), v.description('The ID of a query.'))]),
        QueryStatus: v.intersect([
          QueryStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the query. This can be <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
            ),
          ),
        ]),
        CreationTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The creation time of a query.')),
        ]),
      }),
    ),
    v.description(
      'A SQL string of criteria about events that you want to collect in an event data store.',
    ),
  ),
  v.metadata({ ref: 'Query' }),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const QueriesSchema = v.pipe(v.array(QuerySchema), v.metadata({ ref: 'Queries' }))

export type Queries = v.InferOutput<typeof QueriesSchema>

export const ListQueriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Queries: v.intersect([
        QueriesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists matching query results, and shows query ID, status, and creation time of each query.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A token you can use to get the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListQueriesResponse' }),
)

export type ListQueriesResponse = v.InferOutput<typeof ListQueriesResponseSchema>

export const ListQueriesMaxResultsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'ListQueriesMaxResultsCount' }),
)

export type ListQueriesMaxResultsCount = v.InferOutput<typeof ListQueriesMaxResultsCountSchema>

export const ListQueriesRequestSchema = v.pipe(
  v.object({
    EventDataStore: v.intersect([
      EventDataStoreArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN (or the ID suffix of the ARN) of an event data store on which queries were run.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A token you can use to get the next page of results.')),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        ListQueriesMaxResultsCountSchema,
        v.pipe(v.any(), v.description('The maximum number of queries to show on a page.')),
      ]),
    ),
    StartTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use with <code>EndTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
          ),
        ),
      ]),
    ),
    EndTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use with <code>StartTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
          ),
        ),
      ]),
    ),
    QueryStatus: v.optional(
      v.intersect([
        QueryStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of queries that you want to return in results. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListQueriesRequest' }),
)

export type ListQueriesRequest = v.InferOutput<typeof ListQueriesRequestSchema>

export const InvalidDateRangeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDateRangeException' }),
)

export type InvalidDateRangeException = v.InferOutput<typeof InvalidDateRangeExceptionSchema>

export const InvalidQueryStatusExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidQueryStatusException' }),
)

export type InvalidQueryStatusException = v.InferOutput<typeof InvalidQueryStatusExceptionSchema>

export const ResourceTagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Specifies the ARN of the resource.')),
        ]),
        TagsList: v.intersect([TagsListSchema, v.pipe(v.any(), v.description('A list of tags.'))]),
      }),
    ),
    v.description('A resource tag.'),
  ),
  v.metadata({ ref: 'ResourceTag' }),
)

export type ResourceTag = v.InferOutput<typeof ResourceTagSchema>

export const ResourceTagListSchema = v.pipe(
  v.array(ResourceTagSchema),
  v.metadata({ ref: 'ResourceTagList' }),
)

export type ResourceTagList = v.InferOutput<typeof ResourceTagListSchema>

export const ListTagsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceTagList: v.intersect([
          ResourceTagListSchema,
          v.pipe(v.any(), v.description('A list of resource tags.')),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Reserved for future use.')),
        ]),
      }),
    ),
    v.description(
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
    ),
  ),
  v.metadata({ ref: 'ListTagsResponse' }),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const ResourceIdListSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'ResourceIdList' }),
)

export type ResourceIdList = v.InferOutput<typeof ResourceIdListSchema>

export const ListTagsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceIdList: v.intersect([
        ResourceIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a list of trail, event data store, or channel ARNs whose tags will be listed. The list has a limit of 20 ARNs.',
          ),
        ),
      ]),
      NextToken: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('Reserved for future use.'))]),
      ),
    }),
    v.description('Specifies a list of tags to return.'),
  ),
  v.metadata({ ref: 'ListTagsRequest' }),
)

export type ListTagsRequest = v.InferOutput<typeof ListTagsRequestSchema>

export const TrailInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TrailARN: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of a trail.')),
        ]),
        Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of a trail.'))]),
        HomeRegion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services Region in which a trail was created.'),
          ),
        ]),
      }),
    ),
    v.description(
      "Information about a CloudTrail trail, including the trail's name, home region, and Amazon Resource Name (ARN).",
    ),
  ),
  v.metadata({ ref: 'TrailInfo' }),
)

export type TrailInfo = v.InferOutput<typeof TrailInfoSchema>

export const TrailsSchema = v.pipe(v.array(TrailInfoSchema), v.metadata({ ref: 'Trails' }))

export type Trails = v.InferOutput<typeof TrailsSchema>

export const ListTrailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Trails: v.intersect([
        TrailsSchema,
        v.pipe(
          v.any(),
          v.description('Returns the name, ARN, and home region of trails in the current account.'),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token to use to get the next page of results after a previous API call. If the token does not appear, there are no more results to return. The token must be passed in with the same parameters as the previous call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTrailsResponse' }),
)

export type ListTrailsResponse = v.InferOutput<typeof ListTrailsResponseSchema>

export const ListTrailsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTrailsRequest' }),
)

export type ListTrailsRequest = v.InferOutput<typeof ListTrailsRequestSchema>

export const ResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of a resource referenced by the event returned. When the resource type cannot be determined, null is returned. Some examples of resource types are: <b>Instance</b> for EC2, <b>Trail</b> for CloudTrail, <b>DBInstance</b> for Amazon RDS, and <b>AccessKey</b> for IAM. To learn more about how to look up and filter events by the resource types supported for a service, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html#filtering-cloudtrail-events">Filtering CloudTrail Events</a>.',
            ),
          ),
        ]),
        ResourceName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the resource referenced by the event returned. These are user-created names whose values will depend on the environment. For example, the resource name might be "auto-scaling-test-group" for an Auto Scaling Group or "i-1234567" for an EC2 Instance.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies the type and name of a resource referenced by an event.'),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourceListSchema = v.pipe(
  v.pipe(
    v.array(ResourceSchema),
    v.description('A list of resources referenced by the event returned.'),
  ),
  v.metadata({ ref: 'ResourceList' }),
)

export type ResourceList = v.InferOutput<typeof ResourceListSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EventId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The CloudTrail ID of the event returned.')),
        ]),
        EventName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the event returned.')),
        ]),
        ReadOnly: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Information about whether the event is a write event or a read event. '),
          ),
        ]),
        AccessKeyId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services access key ID that was used to sign the request. If the request was made with temporary security credentials, this is the access key ID of the temporary credentials.',
            ),
          ),
        ]),
        EventTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The date and time of the event returned.')),
        ]),
        EventSource: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services service to which the request was made.'),
          ),
        ]),
        Username: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A user name or role name of the requester that called the API in the event returned.',
            ),
          ),
        ]),
        Resources: v.intersect([
          ResourceListSchema,
          v.pipe(v.any(), v.description('A list of resources referenced by the event returned.')),
        ]),
        CloudTrailEvent: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('A JSON string that contains a representation of the event returned.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about an event that was returned by a lookup request. The result includes a representation of a CloudTrail event.',
    ),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventsListSchema = v.pipe(v.array(EventSchema), v.metadata({ ref: 'EventsList' }))

export type EventsList = v.InferOutput<typeof EventsListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const LookupEventsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Events: v.intersect([
          EventsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of events returned based on the lookup attributes specified and the CloudTrail event. The events list is sorted by time. The most recent event is listed first.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              "The token to use to get the next page of results after a previous API call. If the token does not appear, there are no more results to return. The token must be passed in with the same parameters as the previous call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains a response to a LookupEvents action.'),
  ),
  v.metadata({ ref: 'LookupEventsResponse' }),
)

export type LookupEventsResponse = v.InferOutput<typeof LookupEventsResponseSchema>

export const LookupAttributeKeySchema = v.pipe(
  v.picklist([
    'EventId',
    'EventName',
    'ReadOnly',
    'Username',
    'ResourceType',
    'ResourceName',
    'EventSource',
    'AccessKeyId',
  ]),
  v.metadata({ ref: 'LookupAttributeKey' }),
)

export type LookupAttributeKey = v.InferOutput<typeof LookupAttributeKeySchema>

export const LookupAttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
  v.metadata({ ref: 'LookupAttributeValue' }),
)

export type LookupAttributeValue = v.InferOutput<typeof LookupAttributeValueSchema>

export const LookupAttributeSchema = v.pipe(
  v.pipe(
    v.object({
      AttributeKey: v.intersect([
        LookupAttributeKeySchema,
        v.pipe(
          v.any(),
          v.description('Specifies an attribute on which to filter the events returned.'),
        ),
      ]),
      AttributeValue: v.intersect([
        LookupAttributeValueSchema,
        v.pipe(v.any(), v.description('Specifies a value for the specified AttributeKey.')),
      ]),
    }),
    v.description('Specifies an attribute and value that filter the events returned.'),
  ),
  v.metadata({ ref: 'LookupAttribute' }),
)

export type LookupAttribute = v.InferOutput<typeof LookupAttributeSchema>

export const LookupAttributesListSchema = v.pipe(
  v.array(LookupAttributeSchema),
  v.metadata({ ref: 'LookupAttributesList' }),
)

export type LookupAttributesList = v.InferOutput<typeof LookupAttributesListSchema>

export const EventCategorySchema = v.pipe(
  v.literal('insight'),
  v.metadata({ ref: 'EventCategory' }),
)

export type EventCategory = v.InferOutput<typeof EventCategorySchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const LookupEventsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LookupAttributes: v.intersect([
          LookupAttributesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains a list of lookup attributes. Currently the list can contain only one item.',
            ),
          ),
        ]),
        StartTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies that only events that occur after or at the specified time are returned. If the specified start time is after the specified end time, an error is returned.',
            ),
          ),
        ]),
        EndTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies that only events that occur before or at the specified time are returned. If the specified end time is before the specified start time, an error is returned.',
            ),
          ),
        ]),
        EventCategory: v.intersect([
          EventCategorySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the event category. If you do not specify an event category, events of the category are not returned in the response. For example, if you do not specify <code>insight</code> as the value of <code>EventCategory</code>, no Insights events are returned.',
            ),
          ),
        ]),
        MaxResults: v.intersect([
          MaxResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of events to return. Possible values are 1 through 50. The default is 50.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains a request for LookupEvents.'),
  ),
  v.metadata({ ref: 'LookupEventsRequest' }),
)

export type LookupEventsRequest = v.InferOutput<typeof LookupEventsRequestSchema>

export const InvalidLookupAttributesExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidLookupAttributesException' }),
)

export type InvalidLookupAttributesException = v.InferOutput<
  typeof InvalidLookupAttributesExceptionSchema
>

export const InvalidEventCategoryExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidEventCategoryException' }),
)

export type InvalidEventCategoryException = v.InferOutput<
  typeof InvalidEventCategoryExceptionSchema
>

export const PutEventSelectorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      TrailARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the ARN of the trail that was updated with event selectors. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
          ),
        ),
      ]),
      EventSelectors: v.intersect([
        EventSelectorsSchema,
        v.pipe(v.any(), v.description('Specifies the event selectors configured for your trail.')),
      ]),
      AdvancedEventSelectors: v.intersect([
        AdvancedEventSelectorsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the advanced event selectors configured for your trail.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutEventSelectorsResponse' }),
)

export type PutEventSelectorsResponse = v.InferOutput<typeof PutEventSelectorsResponseSchema>

export const PutEventSelectorsRequestSchema = v.pipe(
  v.object({
    TrailName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the following format.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        ),
      ),
    ]),
    EventSelectors: v.optional(
      v.intersect([
        EventSelectorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the settings for your event selectors. You can configure up to five event selectors for a trail. You can use either <code>EventSelectors</code> or <code>AdvancedEventSelectors</code> in a <code>PutEventSelectors</code> request, but not both. If you apply <code>EventSelectors</code> to a trail, any existing <code>AdvancedEventSelectors</code> are overwritten.',
          ),
        ),
      ]),
    ),
    AdvancedEventSelectors: v.optional(
      v.intersect([
        AdvancedEventSelectorsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the settings for advanced event selectors. You can add advanced event selectors, and conditions for your advanced event selectors, up to a maximum of 500 values for all conditions and selectors on a trail. You can use either <code>AdvancedEventSelectors</code> or <code>EventSelectors</code>, but not both. If you apply <code>AdvancedEventSelectors</code> to a trail, any existing <code>EventSelectors</code> are overwritten. For more information about advanced event selectors, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails</a> in the <i>CloudTrail User Guide</i>. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutEventSelectorsRequest' }),
)

export type PutEventSelectorsRequest = v.InferOutput<typeof PutEventSelectorsRequestSchema>

export const PutInsightSelectorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      TrailARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a trail for which you want to change or add Insights selectors.',
          ),
        ),
      ]),
      InsightSelectors: v.intersect([
        InsightSelectorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON string that contains the Insights event types that you want to log on a trail. The valid Insights types in this release are <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutInsightSelectorsResponse' }),
)

export type PutInsightSelectorsResponse = v.InferOutput<typeof PutInsightSelectorsResponseSchema>

export const PutInsightSelectorsRequestSchema = v.pipe(
  v.object({
    TrailName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the CloudTrail trail for which you want to change or add Insights selectors.',
        ),
      ),
    ]),
    InsightSelectors: v.intersect([
      InsightSelectorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON string that contains the insight types you want to log on a trail. <code>ApiCallRateInsight</code> and <code>ApiErrorRateInsight</code> are valid insight types.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutInsightSelectorsRequest' }),
)

export type PutInsightSelectorsRequest = v.InferOutput<typeof PutInsightSelectorsRequestSchema>

export const InvalidInsightSelectorsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInsightSelectorsException' }),
)

export type InvalidInsightSelectorsException = v.InferOutput<
  typeof InvalidInsightSelectorsExceptionSchema
>

export const PutResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. ',
          ),
        ),
      ]),
      ResourcePolicy: v.intersect([
        ResourcePolicySchema,
        v.pipe(
          v.any(),
          v.description(
            ' The JSON-formatted string of the Amazon Web Services resource-based policy attached to the CloudTrail channel. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutResourcePolicyResponse' }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ',
        ),
      ),
    ]),
    ResourcePolicy: v.intersect([
      ResourcePolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> A JSON-formatted string for an Amazon Web Services resource-based policy. </p> <p>The following are requirements for the resource policy:</p> <ul> <li> <p> Contains only one action: cloudtrail-data:PutAuditEvents </p> </li> <li> <p> Contains at least one statement. The policy can have a maximum of 20 statements. </p> </li> <li> <p> Each statement contains at least one principal. A statement can have a maximum of 50 principals. </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutResourcePolicyRequest' }),
)

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const ResourcePolicyNotValidExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourcePolicyNotValidException' }),
)

export type ResourcePolicyNotValidException = v.InferOutput<
  typeof ResourcePolicyNotValidExceptionSchema
>

export const RegisterOrganizationDelegatedAdminResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Returns the following response if successful. Otherwise, returns an error.'),
  ),
  v.metadata({ ref: 'RegisterOrganizationDelegatedAdminResponse' }),
)

export type RegisterOrganizationDelegatedAdminResponse = v.InferOutput<
  typeof RegisterOrganizationDelegatedAdminResponseSchema
>

export const RegisterOrganizationDelegatedAdminRequestSchema = v.pipe(
  v.pipe(
    v.object({
      MemberAccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An organization member account ID that you want to designate as a delegated administrator.',
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies an organization member account ID as a CloudTrail delegated administrator.',
    ),
  ),
  v.metadata({ ref: 'RegisterOrganizationDelegatedAdminRequest' }),
)

export type RegisterOrganizationDelegatedAdminRequest = v.InferOutput<
  typeof RegisterOrganizationDelegatedAdminRequestSchema
>

export const AccountRegisteredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccountRegisteredException' }),
)

export type AccountRegisteredException = v.InferOutput<typeof AccountRegisteredExceptionSchema>

export const CannotDelegateManagementAccountExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CannotDelegateManagementAccountException' }),
)

export type CannotDelegateManagementAccountException = v.InferOutput<
  typeof CannotDelegateManagementAccountExceptionSchema
>

export const DelegatedAdminAccountLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DelegatedAdminAccountLimitExceededException' }),
)

export type DelegatedAdminAccountLimitExceededException = v.InferOutput<
  typeof DelegatedAdminAccountLimitExceededExceptionSchema
>

export const RemoveTagsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
    ),
  ),
  v.metadata({ ref: 'RemoveTagsResponse' }),
)

export type RemoveTagsResponse = v.InferOutput<typeof RemoveTagsResponseSchema>

export const RemoveTagsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the ARN of the trail, event data store, or channel from which tags should be removed.</p> <p> Example trail ARN format: <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>Example event data store ARN format: <code>arn:aws:cloudtrail:us-east-2:12345678910:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE</code> </p> <p>Example channel ARN format: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890</code> </p>',
          ),
        ),
      ]),
      TagsList: v.intersect([
        TagsListSchema,
        v.pipe(v.any(), v.description('Specifies a list of tags to be removed.')),
      ]),
    }),
    v.description('Specifies the tags to remove from a trail, event data store, or channel.'),
  ),
  v.metadata({ ref: 'RemoveTagsRequest' }),
)

export type RemoveTagsRequest = v.InferOutput<typeof RemoveTagsRequestSchema>

export const RestoreEventDataStoreResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventDataStoreArn: v.intersect([
        EventDataStoreArnSchema,
        v.pipe(v.any(), v.description('The event data store ARN.')),
      ]),
      Name: v.intersect([
        EventDataStoreNameSchema,
        v.pipe(v.any(), v.description('The name of the event data store.')),
      ]),
      Status: v.intersect([
        EventDataStoreStatusSchema,
        v.pipe(v.any(), v.description('The status of the event data store.')),
      ]),
      AdvancedEventSelectors: v.intersect([
        AdvancedEventSelectorsSchema,
        v.pipe(
          v.any(),
          v.description('The advanced event selectors that were used to select events.'),
        ),
      ]),
      MultiRegionEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the event data store is collecting events from all regions, or only from the region in which the event data store was created.',
          ),
        ),
      ]),
      OrganizationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
          ),
        ),
      ]),
      RetentionPeriod: v.intersect([
        RetentionPeriodSchema,
        v.pipe(v.any(), v.description('The retention period, in days.')),
      ]),
      TerminationProtectionEnabled: v.intersect([
        TerminationProtectionEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates that termination protection is enabled and the event data store cannot be automatically deleted.',
          ),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description("The timestamp of an event data store's creation.")),
      ]),
      UpdatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp that shows when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        EventDataStoreKmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'RestoreEventDataStoreResponse' }),
)

export type RestoreEventDataStoreResponse = v.InferOutput<
  typeof RestoreEventDataStoreResponseSchema
>

export const RestoreEventDataStoreRequestSchema = v.pipe(
  v.object({
    EventDataStore: v.intersect([
      EventDataStoreArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN (or the ID suffix of the ARN) of the event data store that you want to restore.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'RestoreEventDataStoreRequest' }),
)

export type RestoreEventDataStoreRequest = v.InferOutput<typeof RestoreEventDataStoreRequestSchema>

export const InvalidEventDataStoreStatusExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidEventDataStoreStatusException' }),
)

export type InvalidEventDataStoreStatusException = v.InferOutput<
  typeof InvalidEventDataStoreStatusExceptionSchema
>

export const StartImportResponseSchema = v.pipe(
  v.partial(
    v.object({
      ImportId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description(' The ID of the import. ')),
      ]),
      Destinations: v.intersect([
        ImportDestinationsSchema,
        v.pipe(v.any(), v.description(' The ARN of the destination event data store. ')),
      ]),
      ImportSource: v.intersect([
        ImportSourceSchema,
        v.pipe(v.any(), v.description(' The source S3 bucket for the import. ')),
      ]),
      StartEventTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
          ),
        ),
      ]),
      EndEventTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
          ),
        ),
      ]),
      ImportStatus: v.intersect([
        ImportStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Shows the status of the import after a <code>StartImport</code> request. An import finishes with a status of <code>COMPLETED</code> if there were no failures, or <code>FAILED</code> if there were failures. ',
          ),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(" The timestamp for the import's creation. ")),
      ]),
      UpdatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(" The timestamp of the import's last update, if applicable. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartImportResponse' }),
)

export type StartImportResponse = v.InferOutput<typeof StartImportResponseSchema>

export const StartImportRequestSchema = v.pipe(
  v.partial(
    v.object({
      Destinations: v.intersect([
        ImportDestinationsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ARN of the destination event data store. Use this parameter for a new import. ',
          ),
        ),
      ]),
      ImportSource: v.intersect([
        ImportSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The source S3 bucket for the import. Use this parameter for a new import. ',
          ),
        ),
      ]),
      StartEventTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Use with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. When you specify a time range, CloudTrail checks the prefix and log file names to verify the names contain a date between the specified <code>StartEventTime</code> and <code>EndEventTime</code> before attempting to import events. ',
          ),
        ),
      ]),
      EndEventTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Use with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. When you specify a time range, CloudTrail checks the prefix and log file names to verify the names contain a date between the specified <code>StartEventTime</code> and <code>EndEventTime</code> before attempting to import events. ',
          ),
        ),
      ]),
      ImportId: v.intersect([
        UUIDSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ID of the import. Use this parameter when you are retrying an import. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartImportRequest' }),
)

export type StartImportRequest = v.InferOutput<typeof StartImportRequestSchema>

export const AccountHasOngoingImportExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccountHasOngoingImportException' }),
)

export type AccountHasOngoingImportException = v.InferOutput<
  typeof AccountHasOngoingImportExceptionSchema
>

export const InvalidImportSourceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidImportSourceException' }),
)

export type InvalidImportSourceException = v.InferOutput<typeof InvalidImportSourceExceptionSchema>

export const StartLoggingResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
    ),
  ),
  v.metadata({ ref: 'StartLoggingResponse' }),
)

export type StartLoggingResponse = v.InferOutput<typeof StartLoggingResponseSchema>

export const StartLoggingRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the name or the CloudTrail ARN of the trail for which CloudTrail logs Amazon Web Services API calls. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
          ),
        ),
      ]),
    }),
    v.description(
      'The request to CloudTrail to start logging Amazon Web Services API calls for an account.',
    ),
  ),
  v.metadata({ ref: 'StartLoggingRequest' }),
)

export type StartLoggingRequest = v.InferOutput<typeof StartLoggingRequestSchema>

export const StartQueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      QueryId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The ID of the started query.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartQueryResponse' }),
)

export type StartQueryResponse = v.InferOutput<typeof StartQueryResponseSchema>

export const StartQueryRequestSchema = v.pipe(
  v.object({
    QueryStatement: v.intersect([
      QueryStatementSchema,
      v.pipe(v.any(), v.description('The SQL code of your query.')),
    ]),
    DeliveryS3Uri: v.optional(
      v.intersect([
        DeliveryS3UriSchema,
        v.pipe(
          v.any(),
          v.description(' The URI for the S3 bucket where CloudTrail delivers the query results. '),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartQueryRequest' }),
)

export type StartQueryRequest = v.InferOutput<typeof StartQueryRequestSchema>

export const InvalidQueryStatementExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidQueryStatementException' }),
)

export type InvalidQueryStatementException = v.InferOutput<
  typeof InvalidQueryStatementExceptionSchema
>

export const MaxConcurrentQueriesExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxConcurrentQueriesException' }),
)

export type MaxConcurrentQueriesException = v.InferOutput<
  typeof MaxConcurrentQueriesExceptionSchema
>

export const StopImportResponseSchema = v.pipe(
  v.partial(
    v.object({
      ImportId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description(' The ID for the import. ')),
      ]),
      ImportSource: v.intersect([
        ImportSourceSchema,
        v.pipe(v.any(), v.description(' The source S3 bucket for the import. ')),
      ]),
      Destinations: v.intersect([
        ImportDestinationsSchema,
        v.pipe(v.any(), v.description(' The ARN of the destination event data store. ')),
      ]),
      ImportStatus: v.intersect([
        ImportStatusSchema,
        v.pipe(v.any(), v.description(' The status of the import. ')),
      ]),
      CreatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(" The timestamp of the import's creation. ")),
      ]),
      UpdatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(" The timestamp of the import's last update. ")),
      ]),
      StartEventTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
          ),
        ),
      ]),
      EndEventTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
          ),
        ),
      ]),
      ImportStatistics: v.intersect([
        ImportStatisticsSchema,
        v.pipe(v.any(), v.description(' Returns information on the stopped import. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopImportResponse' }),
)

export type StopImportResponse = v.InferOutput<typeof StopImportResponseSchema>

export const StopImportRequestSchema = v.pipe(
  v.object({
    ImportId: v.intersect([UUIDSchema, v.pipe(v.any(), v.description(' The ID of the import. '))]),
  }),
  v.metadata({ ref: 'StopImportRequest' }),
)

export type StopImportRequest = v.InferOutput<typeof StopImportRequestSchema>

export const StopLoggingResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
    ),
  ),
  v.metadata({ ref: 'StopLoggingResponse' }),
)

export type StopLoggingResponse = v.InferOutput<typeof StopLoggingResponseSchema>

export const StopLoggingRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the name or the CloudTrail ARN of the trail for which CloudTrail will stop logging Amazon Web Services API calls. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
          ),
        ),
      ]),
    }),
    v.description(
      'Passes the request to CloudTrail to stop logging Amazon Web Services API calls for the specified account.',
    ),
  ),
  v.metadata({ ref: 'StopLoggingRequest' }),
)

export type StopLoggingRequest = v.InferOutput<typeof StopLoggingRequestSchema>

export const UpdateChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChannelArn: v.intersect([
        ChannelArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel that was updated.')),
      ]),
      Name: v.intersect([
        ChannelNameSchema,
        v.pipe(v.any(), v.description('The name of the channel that was updated.')),
      ]),
      Source: v.intersect([
        SourceSchema,
        v.pipe(v.any(), v.description('The event source of the channel that was updated.')),
      ]),
      Destinations: v.intersect([
        DestinationsSchema,
        v.pipe(
          v.any(),
          v.description('The event data stores that log events arriving through the channel.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateChannelResponse' }),
)

export type UpdateChannelResponse = v.InferOutput<typeof UpdateChannelResponseSchema>

export const UpdateChannelRequestSchema = v.pipe(
  v.object({
    Channel: v.intersect([
      ChannelArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN or ID (the ARN suffix) of the channel that you want to update.'),
      ),
    ]),
    Destinations: v.optional(
      v.intersect([
        DestinationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARNs of event data stores that you want to log events arriving through the channel.',
          ),
        ),
      ]),
    ),
    Name: v.optional(
      v.intersect([
        ChannelNameSchema,
        v.pipe(v.any(), v.description(' Changes the name of the channel. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateChannelRequest' }),
)

export type UpdateChannelRequest = v.InferOutput<typeof UpdateChannelRequestSchema>

export const UpdateEventDataStoreResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventDataStoreArn: v.intersect([
        EventDataStoreArnSchema,
        v.pipe(v.any(), v.description('The ARN of the event data store.')),
      ]),
      Name: v.intersect([
        EventDataStoreNameSchema,
        v.pipe(v.any(), v.description('The name of the event data store.')),
      ]),
      Status: v.intersect([
        EventDataStoreStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of an event data store. Values can be <code>ENABLED</code> and <code>PENDING_DELETION</code>.',
          ),
        ),
      ]),
      AdvancedEventSelectors: v.intersect([
        AdvancedEventSelectorsSchema,
        v.pipe(
          v.any(),
          v.description('The advanced event selectors that are applied to the event data store.'),
        ),
      ]),
      MultiRegionEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.',
          ),
        ),
      ]),
      OrganizationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
          ),
        ),
      ]),
      RetentionPeriod: v.intersect([
        RetentionPeriodSchema,
        v.pipe(v.any(), v.description('The retention period, in days.')),
      ]),
      TerminationProtectionEnabled: v.intersect([
        TerminationProtectionEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether termination protection is enabled for the event data store.',
          ),
        ),
      ]),
      CreatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp that shows when an event data store was first created.'),
        ),
      ]),
      UpdatedTimestamp: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp that shows when the event data store was last updated. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        EventDataStoreKmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateEventDataStoreResponse' }),
)

export type UpdateEventDataStoreResponse = v.InferOutput<typeof UpdateEventDataStoreResponseSchema>

export const UpdateEventDataStoreRequestSchema = v.pipe(
  v.object({
    EventDataStore: v.intersect([
      EventDataStoreArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN (or the ID suffix of the ARN) of the event data store that you want to update.',
        ),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        EventDataStoreNameSchema,
        v.pipe(v.any(), v.description('The event data store name.')),
      ]),
    ),
    AdvancedEventSelectors: v.optional(
      v.intersect([
        AdvancedEventSelectorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The advanced event selectors used to select events for the event data store. You can configure up to five advanced event selectors for each event data store.',
          ),
        ),
      ]),
    ),
    MultiRegionEnabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether an event data store collects events from all regions, or only from the region in which it was created.',
          ),
        ),
      ]),
    ),
    OrganizationEnabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether an event data store collects events logged for an organization in Organizations.',
          ),
        ),
      ]),
    ),
    RetentionPeriod: v.optional(
      v.intersect([
        RetentionPeriodSchema,
        v.pipe(v.any(), v.description('The retention period, in days.')),
      ]),
    ),
    TerminationProtectionEnabled: v.optional(
      v.intersect([
        TerminationProtectionEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates that termination protection is enabled and the event data store cannot be automatically deleted.',
          ),
        ),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        EventDataStoreKmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the KMS key ID to use to encrypt the events delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <important> <p>Disabling or deleting the KMS key, or removing CloudTrail permissions on the key, prevents CloudTrail from logging events to the event data store, and prevents users from querying the data in the event data store that was encrypted with the key. After you associate an event data store with a KMS key, the KMS key cannot be removed or changed. Before you disable or delete a KMS key that you are using with an event data store, delete or back up your event data store.</p> </important> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateEventDataStoreRequest' }),
)

export type UpdateEventDataStoreRequest = v.InferOutput<typeof UpdateEventDataStoreRequestSchema>

export const UpdateTrailResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Specifies the name of the trail.')),
        ]),
        S3BucketName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the name of the Amazon S3 bucket designated for publishing log files.',
            ),
          ),
        ]),
        S3KeyPrefix: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your IAM Log Files</a>.',
            ),
          ),
        ]),
        SnsTopicName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'This field is no longer in use. Use <a>UpdateTrailResponse$SnsTopicARN</a>.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        SnsTopicARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The following is the format of a topic ARN.</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
            ),
          ),
        ]),
        IncludeGlobalServiceEvents: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
            ),
          ),
        ]),
        IsMultiRegionTrail: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Specifies whether the trail exists in one region or in all regions.'),
          ),
        ]),
        TrailARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the ARN of the trail that was updated. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
            ),
          ),
        ]),
        LogFileValidationEnabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Specifies whether log file integrity validation is enabled.'),
          ),
        ]),
        CloudWatchLogsLogGroupArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the Amazon Resource Name (ARN) of the log group to which CloudTrail logs are delivered.',
            ),
          ),
        ]),
        CloudWatchLogsRoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
            ),
          ),
        ]),
        KmsKeyId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the KMS key ID that encrypts the logs delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
            ),
          ),
        ]),
        IsOrganizationTrail: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Specifies whether the trail is an organization trail.')),
        ]),
      }),
    ),
    v.description(
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
    ),
  ),
  v.metadata({ ref: 'UpdateTrailResponse' }),
)

export type UpdateTrailResponse = v.InferOutput<typeof UpdateTrailResponseSchema>

export const UpdateTrailRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the name of the trail or trail ARN. If <code>Name</code> is a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If <code>Name</code> is a trail ARN, it must be in the following format.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
          ),
        ),
      ]),
      S3BucketName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the name of the Amazon S3 bucket designated for publishing log files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
            ),
          ),
        ]),
      ),
      S3KeyPrefix: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
            ),
          ),
        ]),
      ),
      SnsTopicName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.',
            ),
          ),
        ]),
      ),
      IncludeGlobalServiceEvents: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
            ),
          ),
        ]),
      ),
      IsMultiRegionTrail: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the trail applies only to the current region or to all regions. The default is false. If the trail exists only in the current region and this value is set to true, shadow trails (replications of the trail) will be created in the other regions. If the trail exists in all regions and this value is set to false, the trail will remain in the region where it was created, and its shadow trails in other regions will be deleted. As a best practice, consider using trails that log events in all regions.',
            ),
          ),
        ]),
      ),
      EnableLogFileValidation: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies whether log file validation is enabled. The default is false.</p> <note> <p>When you disable log file integrity validation, the chain of digest files is broken after one hour. CloudTrail does not create digest files for log files that were delivered during a period in which log file integrity validation was disabled. For example, if you enable log file integrity validation at noon on January 1, disable it at noon on January 2, and re-enable it at noon on January 10, digest files will not be created for the log files delivered from noon on January 2 to noon on January 10. The same applies whenever you stop CloudTrail logging or delete a trail.</p> </note>',
            ),
          ),
        ]),
      ),
      CloudWatchLogsLogGroupArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs are delivered. You must use a log group that exists in your account.</p> <p>Not required unless you specify <code>CloudWatchLogsRoleArn</code>.</p>',
            ),
          ),
        ]),
      ),
      CloudWatchLogsRoleArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group. You must use a role that exists in your account.",
            ),
          ),
        ]),
      ),
      KmsKeyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by "alias/", a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p>alias/MyAliasName</p> </li> <li> <p>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</p> </li> <li> <p>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</p> </li> <li> <p>12345678-1234-1234-1234-123456789012</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      IsOrganizationTrail: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the trail is applied to all accounts in an organization in Organizations, or only for the current Amazon Web Services account. The default is false, and cannot be true unless the call is made on behalf of an Amazon Web Services account that is the management account or delegated administrator account for an organization in Organizations. If the trail is not an organization trail and this is set to <code>true</code>, the trail will be created in all Amazon Web Services accounts that belong to the organization. If the trail is an organization trail and this is set to <code>false</code>, the trail will remain in the current Amazon Web Services account but be deleted from all member accounts in the organization.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies settings to update for the trail.'),
  ),
  v.metadata({ ref: 'UpdateTrailRequest' }),
)

export type UpdateTrailRequest = v.InferOutput<typeof UpdateTrailRequestSchema>

export const QueryResultKeySchema = v.pipe(v.string(), v.metadata({ ref: 'QueryResultKey' }))

export type QueryResultKey = v.InferOutput<typeof QueryResultKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
