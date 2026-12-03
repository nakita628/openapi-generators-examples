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

export const AddTagsResponseSchema = Type.Object(
  {},
  {
    ref: 'AddTagsResponse',
    description: 'Returns the objects or data if successful. Otherwise, returns an error.',
  },
)

export type AddTagsResponse = Static<typeof AddTagsResponseSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 1, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'The key in a key-value pair. The key must be must be no longer than 128 Unicode characters. The key must be unique for the resource to which it applies.',
      }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'The value in a key-value pair of a tag. The value must be no longer than 256 Unicode characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'A custom key-value pair associated with a resource such as a CloudTrail trail, event data store, or channel.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsListSchema = Type.Array(TagSchema, {
  ref: 'TagsList',
  maxItems: 200,
  description: 'A list of tags.',
})

export type TagsList = Static<typeof TagsListSchema>

export const AddTagsRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the ARN of the trail, event data store, or channel to which one or more tags will be added.</p> <p>The format of a trail ARN is: <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>The format of an event data store ARN is: <code>arn:aws:cloudtrail:us-east-2:12345678910:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE</code> </p> <p>The format of a channel ARN is: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890</code> </p>',
      }),
    ]),
    TagsList: Type.Intersect([
      TagsListSchema,
      Type.Any({ description: 'Contains a list of tags, up to a limit of 50' }),
    ]),
  },
  {
    ref: 'AddTagsRequest',
    description: 'Specifies the tags to add to a trail, event data store, or channel.',
  },
)

export type AddTagsRequest = Static<typeof AddTagsRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const CloudTrailARNInvalidExceptionSchema = Type.Any({
  ref: 'CloudTrailARNInvalidException',
})

export type CloudTrailARNInvalidException = Static<typeof CloudTrailARNInvalidExceptionSchema>

export const ResourceTypeNotSupportedExceptionSchema = Type.Any({
  ref: 'ResourceTypeNotSupportedException',
})

export type ResourceTypeNotSupportedException = Static<
  typeof ResourceTypeNotSupportedExceptionSchema
>

export const TagsLimitExceededExceptionSchema = Type.Any({ ref: 'TagsLimitExceededException' })

export type TagsLimitExceededException = Static<typeof TagsLimitExceededExceptionSchema>

export const InvalidTrailNameExceptionSchema = Type.Any({ ref: 'InvalidTrailNameException' })

export type InvalidTrailNameException = Static<typeof InvalidTrailNameExceptionSchema>

export const InvalidTagParameterExceptionSchema = Type.Any({ ref: 'InvalidTagParameterException' })

export type InvalidTagParameterException = Static<typeof InvalidTagParameterExceptionSchema>

export const InactiveEventDataStoreExceptionSchema = Type.Any({
  ref: 'InactiveEventDataStoreException',
})

export type InactiveEventDataStoreException = Static<typeof InactiveEventDataStoreExceptionSchema>

export const EventDataStoreNotFoundExceptionSchema = Type.Any({
  ref: 'EventDataStoreNotFoundException',
})

export type EventDataStoreNotFoundException = Static<typeof EventDataStoreNotFoundExceptionSchema>

export const ChannelNotFoundExceptionSchema = Type.Any({ ref: 'ChannelNotFoundException' })

export type ChannelNotFoundException = Static<typeof ChannelNotFoundExceptionSchema>

export const UnsupportedOperationExceptionSchema = Type.Any({
  ref: 'UnsupportedOperationException',
})

export type UnsupportedOperationException = Static<typeof UnsupportedOperationExceptionSchema>

export const OperationNotPermittedExceptionSchema = Type.Any({
  ref: 'OperationNotPermittedException',
})

export type OperationNotPermittedException = Static<typeof OperationNotPermittedExceptionSchema>

export const NotOrganizationMasterAccountExceptionSchema = Type.Any({
  ref: 'NotOrganizationMasterAccountException',
})

export type NotOrganizationMasterAccountException = Static<
  typeof NotOrganizationMasterAccountExceptionSchema
>

export const NoManagementAccountSLRExistsExceptionSchema = Type.Any({
  ref: 'NoManagementAccountSLRExistsException',
})

export type NoManagementAccountSLRExistsException = Static<
  typeof NoManagementAccountSLRExistsExceptionSchema
>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const UUIDSchema = Type.String({
  ref: 'UUID',
  pattern: '^[a-f0-9\\-]+$',
  minLength: 36,
  maxLength: 36,
})

export type UUID = Static<typeof UUIDSchema>

export const QueryStatusSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('RUNNING'),
    Type.Literal('FINISHED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELLED'),
    Type.Literal('TIMED_OUT'),
  ],
  { ref: 'QueryStatus' },
)

export type QueryStatus = Static<typeof QueryStatusSchema>

export const CancelQueryResponseSchema = Type.Object(
  {
    QueryId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: 'The ID of the canceled query.' }),
    ]),
    QueryStatus: Type.Intersect([
      QueryStatusSchema,
      Type.Any({
        description:
          'Shows the status of a query after a <code>CancelQuery</code> request. Typically, the values shown are either <code>RUNNING</code> or <code>CANCELLED</code>.',
      }),
    ]),
  },
  { ref: 'CancelQueryResponse' },
)

export type CancelQueryResponse = Static<typeof CancelQueryResponseSchema>

export const EventDataStoreArnSchema = Type.String({
  ref: 'EventDataStoreArn',
  pattern: '^[a-zA-Z0-9._/\\-:]+$',
  minLength: 3,
  maxLength: 256,
})

export type EventDataStoreArn = Static<typeof EventDataStoreArnSchema>

export const CancelQueryRequestSchema = Type.Object(
  {
    EventDataStore: Type.Optional(
      Type.Intersect([
        EventDataStoreArnSchema,
        Type.Any({
          description:
            'The ARN (or the ID suffix of the ARN) of an event data store on which the specified query is running.EventDataStore is no longer required by CancelQueryRequest',
          deprecated: true,
        }),
      ]),
    ),
    QueryId: Type.Intersect([
      UUIDSchema,
      Type.Any({
        description:
          'The ID of the query that you want to cancel. The <code>QueryId</code> comes from the response of a <code>StartQuery</code> operation.',
      }),
    ]),
  },
  { ref: 'CancelQueryRequest' },
)

export type CancelQueryRequest = Static<typeof CancelQueryRequestSchema>

export const EventDataStoreARNInvalidExceptionSchema = Type.Any({
  ref: 'EventDataStoreARNInvalidException',
})

export type EventDataStoreARNInvalidException = Static<
  typeof EventDataStoreARNInvalidExceptionSchema
>

export const InactiveQueryExceptionSchema = Type.Any({ ref: 'InactiveQueryException' })

export type InactiveQueryException = Static<typeof InactiveQueryExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const QueryIdNotFoundExceptionSchema = Type.Any({ ref: 'QueryIdNotFoundException' })

export type QueryIdNotFoundException = Static<typeof QueryIdNotFoundExceptionSchema>

export const ChannelArnSchema = Type.String({
  ref: 'ChannelArn',
  pattern: '^[a-zA-Z0-9._/\\-:]+$',
  minLength: 3,
  maxLength: 256,
})

export type ChannelArn = Static<typeof ChannelArnSchema>

export const ChannelNameSchema = Type.String({
  ref: 'ChannelName',
  pattern: '^[a-zA-Z0-9._\\-]+$',
  minLength: 3,
  maxLength: 128,
})

export type ChannelName = Static<typeof ChannelNameSchema>

export const SourceSchema = Type.String({
  ref: 'Source',
  pattern: '.*',
  minLength: 1,
  maxLength: 256,
})

export type Source = Static<typeof SourceSchema>

export const DestinationTypeSchema = Type.Union(
  [Type.Literal('EVENT_DATA_STORE'), Type.Literal('AWS_SERVICE')],
  { ref: 'DestinationType' },
)

export type DestinationType = Static<typeof DestinationTypeSchema>

export const LocationSchema = Type.String({
  ref: 'Location',
  pattern: '^[a-zA-Z0-9._/\\-:]+$',
  minLength: 3,
  maxLength: 1024,
})

export type Location = Static<typeof LocationSchema>

export const DestinationSchema = Type.Object(
  {
    Type: Type.Intersect([
      DestinationTypeSchema,
      Type.Any({
        description:
          'The type of destination for events arriving from a channel. For channels used for a CloudTrail Lake integration, the value is <code>EventDataStore</code>. For service-linked channels, the value is <code>AWS_SERVICE</code>. ',
      }),
    ]),
    Location: Type.Intersect([
      LocationSchema,
      Type.Any({
        description:
          ' For channels used for a CloudTrail Lake integration, the location is the ARN of an event data store that receives events from a channel. For service-linked channels, the location is the name of the Amazon Web Services service.',
      }),
    ]),
  },
  {
    ref: 'Destination',
    description: 'Contains information about the destination receiving events.',
  },
)

export type Destination = Static<typeof DestinationSchema>

export const DestinationsSchema = Type.Array(DestinationSchema, {
  ref: 'Destinations',
  minItems: 1,
  maxItems: 200,
})

export type Destinations = Static<typeof DestinationsSchema>

export const CreateChannelResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([
        ChannelArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the new channel.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ChannelNameSchema,
        Type.Any({ description: 'The name of the new channel.' }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({ description: 'The partner or external event source name.' }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        DestinationsSchema,
        Type.Any({
          description: 'The event data stores that log the events arriving through the channel.',
        }),
      ]),
    ),
    Tags: Type.Optional(TagsListSchema),
  },
  { ref: 'CreateChannelResponse' },
)

export type CreateChannelResponse = Static<typeof CreateChannelResponseSchema>

export const CreateChannelRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ChannelNameSchema,
      Type.Any({ description: 'The name of the channel.' }),
    ]),
    Source: Type.Intersect([
      SourceSchema,
      Type.Any({
        description:
          '<p>The name of the partner or external event source. You cannot change this name after you create the channel. A maximum of one channel is allowed per source.</p> <p> A source can be either <code>Custom</code> for all valid non-Amazon Web Services events, or the name of a partner event source. For information about the source names for available partners, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-event-data-store-integration.html#cloudtrail-lake-partner-information">Additional information about integration partners</a> in the CloudTrail User Guide. </p>',
      }),
    ]),
    Destinations: Type.Intersect([
      DestinationsSchema,
      Type.Any({
        description:
          'One or more event data stores to which events arriving through a channel will be logged.',
      }),
    ]),
    Tags: Type.Optional(TagsListSchema),
  },
  { ref: 'CreateChannelRequest' },
)

export type CreateChannelRequest = Static<typeof CreateChannelRequestSchema>

export const ChannelMaxLimitExceededExceptionSchema = Type.Any({
  ref: 'ChannelMaxLimitExceededException',
})

export type ChannelMaxLimitExceededException = Static<typeof ChannelMaxLimitExceededExceptionSchema>

export const InvalidSourceExceptionSchema = Type.Any({ ref: 'InvalidSourceException' })

export type InvalidSourceException = Static<typeof InvalidSourceExceptionSchema>

export const ChannelAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ChannelAlreadyExistsException',
})

export type ChannelAlreadyExistsException = Static<typeof ChannelAlreadyExistsExceptionSchema>

export const InvalidEventDataStoreCategoryExceptionSchema = Type.Any({
  ref: 'InvalidEventDataStoreCategoryException',
})

export type InvalidEventDataStoreCategoryException = Static<
  typeof InvalidEventDataStoreCategoryExceptionSchema
>

export const EventDataStoreNameSchema = Type.String({
  ref: 'EventDataStoreName',
  pattern: '^[a-zA-Z0-9._\\-]+$',
  minLength: 3,
  maxLength: 128,
})

export type EventDataStoreName = Static<typeof EventDataStoreNameSchema>

export const EventDataStoreStatusSchema = Type.Union(
  [Type.Literal('CREATED'), Type.Literal('ENABLED'), Type.Literal('PENDING_DELETION')],
  { ref: 'EventDataStoreStatus' },
)

export type EventDataStoreStatus = Static<typeof EventDataStoreStatusSchema>

export const SelectorNameSchema = Type.String({
  ref: 'SelectorName',
  pattern: '.*',
  minLength: 0,
  maxLength: 1000,
})

export type SelectorName = Static<typeof SelectorNameSchema>

export const SelectorFieldSchema = Type.String({
  ref: 'SelectorField',
  pattern: '[\\w|\\d|\\.|_]+',
  minLength: 1,
  maxLength: 1000,
})

export type SelectorField = Static<typeof SelectorFieldSchema>

export const OperatorValueSchema = Type.String({
  ref: 'OperatorValue',
  pattern: '.+',
  minLength: 1,
  maxLength: 2048,
})

export type OperatorValue = Static<typeof OperatorValueSchema>

export const OperatorSchema = Type.Array(OperatorValueSchema, { ref: 'Operator', minItems: 1 })

export type Operator = Static<typeof OperatorSchema>

export const AdvancedFieldSelectorSchema = Type.Object(
  {
    Field: Type.Intersect([
      SelectorFieldSchema,
      Type.Any({
        description:
          "<p> A field in a CloudTrail event record on which to filter events to be logged. For event data stores for Config configuration items, Audit Manager evidence, or non-Amazon Web Services events, the field is used only for selecting events as filtering is not supported. </p> <p> For CloudTrail event records, supported fields include <code>readOnly</code>, <code>eventCategory</code>, <code>eventSource</code> (for management events), <code>eventName</code>, <code>resources.type</code>, and <code>resources.ARN</code>. </p> <p> For event data stores for Config configuration items, Audit Manager evidence, or non-Amazon Web Services events, the only supported field is <code>eventCategory</code>. </p> <ul> <li> <p> <b> <code>readOnly</code> </b> - Optional. Can be set to <code>Equals</code> a value of <code>true</code> or <code>false</code>. If you do not add this field, CloudTrail logs both <code>read</code> and <code>write</code> events. A value of <code>true</code> logs only <code>read</code> events. A value of <code>false</code> logs only <code>write</code> events.</p> </li> <li> <p> <b> <code>eventSource</code> </b> - For filtering management events only. This can be set only to <code>NotEquals</code> <code>kms.amazonaws.com</code>.</p> </li> <li> <p> <b> <code>eventName</code> </b> - Can use any operator. You can use it to ﬁlter in or ﬁlter out any data event logged to CloudTrail, such as <code>PutBucket</code> or <code>GetSnapshotBlock</code>. You can have multiple values for this ﬁeld, separated by commas.</p> </li> <li> <p> <b> <code>eventCategory</code> </b> - This is required and must be set to <code>Equals</code>. </p> <ul> <li> <p> For CloudTrail event records, the value must be <code>Management</code> or <code>Data</code>. </p> </li> <li> <p> For Config configuration items, the value must be <code>ConfigurationItem</code>. </p> </li> <li> <p> For Audit Manager evidence, the value must be <code>Evidence</code>. </p> </li> <li> <p> For non-Amazon Web Services events, the value must be <code>ActivityAuditLog</code>. </p> </li> </ul> </li> <li> <p> <b> <code>resources.type</code> </b> - This ﬁeld is required for CloudTrail data events. <code>resources.type</code> can only use the <code>Equals</code> operator, and the value can be one of the following:</p> <ul> <li> <p> <code>AWS::CloudTrail::Channel</code> </p> </li> <li> <p> <code>AWS::S3::Object</code> </p> </li> <li> <p> <code>AWS::Lambda::Function</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Table</code> </p> </li> <li> <p> <code>AWS::S3Outposts::Object</code> </p> </li> <li> <p> <code>AWS::ManagedBlockchain::Node</code> </p> </li> <li> <p> <code>AWS::S3ObjectLambda::AccessPoint</code> </p> </li> <li> <p> <code>AWS::EC2::Snapshot</code> </p> </li> <li> <p> <code>AWS::S3::AccessPoint</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Stream</code> </p> </li> <li> <p> <code>AWS::Glue::Table</code> </p> </li> <li> <p> <code>AWS::FinSpace::Environment</code> </p> </li> <li> <p> <code>AWS::SageMaker::ExperimentTrialComponent</code> </p> </li> <li> <p> <code>AWS::SageMaker::FeatureGroup</code> </p> </li> </ul> <p> You can have only one <code>resources.type</code> ﬁeld per selector. To log data events on more than one resource type, add another selector.</p> </li> <li> <p> <b> <code>resources.ARN</code> </b> - You can use any operator with <code>resources.ARN</code>, but if you use <code>Equals</code> or <code>NotEquals</code>, the value must exactly match the ARN of a valid resource of the type you've speciﬁed in the template as the value of resources.type. For example, if resources.type equals <code>AWS::S3::Object</code>, the ARN must be in one of the following formats. To log all data events for all objects in a specific S3 bucket, use the <code>StartsWith</code> operator, and include only the bucket ARN as the matching value.</p> <p>The trailing slash is intentional; do not exclude it. Replace the text between less than and greater than symbols (&lt;&gt;) with resource-specific information. </p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3:::&lt;bucket_name&gt;/</code> </p> </li> <li> <p> <code>arn:&lt;partition&gt;:s3:::&lt;bucket_name&gt;/&lt;object_path&gt;/</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3::AccessPoint</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in one of the following formats. To log events on all objects in an S3 access point, we recommend that you use only the access point ARN, don’t include the object path, and use the <code>StartsWith</code> or <code>NotStartsWith</code> operators.</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;</code> </p> </li> <li> <p> <code>arn:&lt;partition&gt;:s3:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;/object/&lt;object_path&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::Lambda::Function</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:lambda:&lt;region&gt;:&lt;account_ID&gt;:function:&lt;function_name&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::DynamoDB::Table</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:dynamodb:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;table_name&gt;</code> </p> </li> </ul> <p>When resources.type equals <code>AWS::CloudTrail::Channel</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:cloudtrail:&lt;region&gt;:&lt;account_ID&gt;:channel/&lt;channel_UUID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3Outposts::Object</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3-outposts:&lt;region&gt;:&lt;account_ID&gt;:&lt;object_path&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::ManagedBlockchain::Node</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:managedblockchain:&lt;region&gt;:&lt;account_ID&gt;:nodes/&lt;node_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::S3ObjectLambda::AccessPoint</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:s3-object-lambda:&lt;region&gt;:&lt;account_ID&gt;:accesspoint/&lt;access_point_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::EC2::Snapshot</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:ec2:&lt;region&gt;::snapshot/&lt;snapshot_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::DynamoDB::Stream</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:dynamodb:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;table_name&gt;/stream/&lt;date_time&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::Glue::Table</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:glue:&lt;region&gt;:&lt;account_ID&gt;:table/&lt;database_name&gt;/&lt;table_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::FinSpace::Environment</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:finspace:&lt;region&gt;:&lt;account_ID&gt;:environment/&lt;environment_ID&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::SageMaker::ExperimentTrialComponent</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:sagemaker:&lt;region&gt;:&lt;account_ID&gt;:experiment-trial-component/&lt;experiment_trial_component_name&gt;</code> </p> </li> </ul> <p>When <code>resources.type</code> equals <code>AWS::SageMaker::FeatureGroup</code>, and the operator is set to <code>Equals</code> or <code>NotEquals</code>, the ARN must be in the following format:</p> <ul> <li> <p> <code>arn:&lt;partition&gt;:sagemaker:&lt;region&gt;:&lt;account_ID&gt;:feature-group/&lt;feature_group_name&gt;</code> </p> </li> </ul> </li> </ul>",
      }),
    ]),
    Equals: Type.Optional(
      Type.Intersect([
        OperatorSchema,
        Type.Any({
          description:
            ' An operator that includes events that match the exact value of the event record field specified as the value of <code>Field</code>. This is the only valid operator that you can use with the <code>readOnly</code>, <code>eventCategory</code>, and <code>resources.type</code> fields.',
        }),
      ]),
    ),
    StartsWith: Type.Optional(
      Type.Intersect([
        OperatorSchema,
        Type.Any({
          description:
            'An operator that includes events that match the first few characters of the event record field specified as the value of <code>Field</code>.',
        }),
      ]),
    ),
    EndsWith: Type.Optional(
      Type.Intersect([
        OperatorSchema,
        Type.Any({
          description:
            'An operator that includes events that match the last few characters of the event record field specified as the value of <code>Field</code>.',
        }),
      ]),
    ),
    NotEquals: Type.Optional(
      Type.Intersect([
        OperatorSchema,
        Type.Any({
          description:
            ' An operator that excludes events that match the exact value of the event record field specified as the value of <code>Field</code>. ',
        }),
      ]),
    ),
    NotStartsWith: Type.Optional(
      Type.Intersect([
        OperatorSchema,
        Type.Any({
          description:
            ' An operator that excludes events that match the first few characters of the event record field specified as the value of <code>Field</code>. ',
        }),
      ]),
    ),
    NotEndsWith: Type.Optional(
      Type.Intersect([
        OperatorSchema,
        Type.Any({
          description:
            ' An operator that excludes events that match the last few characters of the event record field specified as the value of <code>Field</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AdvancedFieldSelector',
    description: 'A single selector statement in an advanced event selector.',
  },
)

export type AdvancedFieldSelector = Static<typeof AdvancedFieldSelectorSchema>

export const AdvancedFieldSelectorsSchema = Type.Array(AdvancedFieldSelectorSchema, {
  ref: 'AdvancedFieldSelectors',
  minItems: 1,
})

export type AdvancedFieldSelectors = Static<typeof AdvancedFieldSelectorsSchema>

export const AdvancedEventSelectorSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        SelectorNameSchema,
        Type.Any({
          description:
            'An optional, descriptive name for an advanced event selector, such as "Log data events for only two S3 buckets".',
        }),
      ]),
    ),
    FieldSelectors: Type.Intersect([
      AdvancedFieldSelectorsSchema,
      Type.Any({ description: 'Contains all selector statements in an advanced event selector.' }),
    ]),
  },
  {
    ref: 'AdvancedEventSelector',
    description:
      '<p>Advanced event selectors let you create fine-grained selectors for the following CloudTrail event record ﬁelds. They help you control costs by logging only those events that are important to you. For more information about advanced event selectors, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails</a> in the <i>CloudTrail User Guide</i>.</p> <ul> <li> <p> <code>readOnly</code> </p> </li> <li> <p> <code>eventSource</code> </p> </li> <li> <p> <code>eventName</code> </p> </li> <li> <p> <code>eventCategory</code> </p> </li> <li> <p> <code>resources.type</code> </p> </li> <li> <p> <code>resources.ARN</code> </p> </li> </ul> <p>You cannot apply both event selectors and advanced event selectors to a trail.</p>',
  },
)

export type AdvancedEventSelector = Static<typeof AdvancedEventSelectorSchema>

export const AdvancedEventSelectorsSchema = Type.Array(AdvancedEventSelectorSchema, {
  ref: 'AdvancedEventSelectors',
})

export type AdvancedEventSelectors = Static<typeof AdvancedEventSelectorsSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const RetentionPeriodSchema = Type.Integer({
  ref: 'RetentionPeriod',
  minimum: 7,
  maximum: 2557,
})

export type RetentionPeriod = Static<typeof RetentionPeriodSchema>

export const TerminationProtectionEnabledSchema = Type.Boolean({
  ref: 'TerminationProtectionEnabled',
})

export type TerminationProtectionEnabled = Static<typeof TerminationProtectionEnabledSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const EventDataStoreKmsKeyIdSchema = Type.String({
  ref: 'EventDataStoreKmsKeyId',
  pattern: '^[a-zA-Z0-9._/\\-:]+$',
  minLength: 1,
  maxLength: 350,
})

export type EventDataStoreKmsKeyId = Static<typeof EventDataStoreKmsKeyIdSchema>

export const CreateEventDataStoreResponseSchema = Type.Object(
  {
    EventDataStoreArn: Type.Optional(
      Type.Intersect([
        EventDataStoreArnSchema,
        Type.Any({ description: 'The ARN of the event data store.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EventDataStoreNameSchema,
        Type.Any({ description: 'The name of the event data store.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EventDataStoreStatusSchema,
        Type.Any({ description: 'The status of event data store creation.' }),
      ]),
    ),
    AdvancedEventSelectors: Type.Optional(
      Type.Intersect([
        AdvancedEventSelectorsSchema,
        Type.Any({
          description:
            'The advanced event selectors that were used to select the events for the data store.',
        }),
      ]),
    ),
    MultiRegionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the event data store collects events from all regions, or only from the region in which it was created.',
        }),
      ]),
    ),
    OrganizationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
        }),
      ]),
    ),
    RetentionPeriod: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({ description: 'The retention period of an event data store, in days.' }),
      ]),
    ),
    TerminationProtectionEnabled: Type.Optional(
      Type.Intersect([
        TerminationProtectionEnabledSchema,
        Type.Any({
          description:
            'Indicates whether termination protection is enabled for the event data store.',
        }),
      ]),
    ),
    TagsList: Type.Optional(TagsListSchema),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The timestamp that shows when the event data store was created.',
        }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The timestamp that shows when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        EventDataStoreKmsKeyIdSchema,
        Type.Any({
          description:
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateEventDataStoreResponse' },
)

export type CreateEventDataStoreResponse = Static<typeof CreateEventDataStoreResponseSchema>

export const CreateEventDataStoreRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventDataStoreNameSchema,
      Type.Any({ description: 'The name of the event data store.' }),
    ]),
    AdvancedEventSelectors: Type.Optional(
      Type.Intersect([
        AdvancedEventSelectorsSchema,
        Type.Any({
          description:
            '<p>The advanced event selectors to use to select the events for the data store. You can configure up to five advanced event selectors for each event data store.</p> <p> For more information about how to use advanced event selectors to log CloudTrail events, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html#creating-data-event-selectors-advanced">Log events by using advanced event selectors</a> in the CloudTrail User Guide.</p> <p>For more information about how to use advanced event selectors to include Config configuration items in your event data store, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-lake-cli.html#lake-cli-create-eds-config">Create an event data store for Config configuration items</a> in the CloudTrail User Guide.</p> <p>For more information about how to use advanced event selectors to include non-Amazon Web Services events in your event data store, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-lake-cli.html#lake-cli-create-integration">Create an integration to log events from outside Amazon Web Services</a> in the CloudTrail User Guide.</p>',
        }),
      ]),
    ),
    MultiRegionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the event data store includes events from all regions, or only from the region in which the event data store is created.',
        }),
      ]),
    ),
    OrganizationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether an event data store collects events logged for an organization in Organizations.',
        }),
      ]),
    ),
    RetentionPeriod: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({
          description:
            'The retention period of the event data store, in days. You can set a retention period of up to 2557 days, the equivalent of seven years.',
        }),
      ]),
    ),
    TerminationProtectionEnabled: Type.Optional(
      Type.Intersect([
        TerminationProtectionEnabledSchema,
        Type.Any({
          description:
            'Specifies whether termination protection is enabled for the event data store. If termination protection is enabled, you cannot delete the event data store until termination protection is disabled.',
        }),
      ]),
    ),
    TagsList: Type.Optional(TagsListSchema),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        EventDataStoreKmsKeyIdSchema,
        Type.Any({
          description:
            '<p>Specifies the KMS key ID to use to encrypt the events delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <important> <p>Disabling or deleting the KMS key, or removing CloudTrail permissions on the key, prevents CloudTrail from logging events to the event data store, and prevents users from querying the data in the event data store that was encrypted with the key. After you associate an event data store with a KMS key, the KMS key cannot be removed or changed. Before you disable or delete a KMS key that you are using with an event data store, delete or back up your event data store.</p> </important> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateEventDataStoreRequest' },
)

export type CreateEventDataStoreRequest = Static<typeof CreateEventDataStoreRequestSchema>

export const EventDataStoreAlreadyExistsExceptionSchema = Type.Any({
  ref: 'EventDataStoreAlreadyExistsException',
})

export type EventDataStoreAlreadyExistsException = Static<
  typeof EventDataStoreAlreadyExistsExceptionSchema
>

export const EventDataStoreMaxLimitExceededExceptionSchema = Type.Any({
  ref: 'EventDataStoreMaxLimitExceededException',
})

export type EventDataStoreMaxLimitExceededException = Static<
  typeof EventDataStoreMaxLimitExceededExceptionSchema
>

export const InvalidEventSelectorsExceptionSchema = Type.Any({
  ref: 'InvalidEventSelectorsException',
})

export type InvalidEventSelectorsException = Static<typeof InvalidEventSelectorsExceptionSchema>

export const InsufficientEncryptionPolicyExceptionSchema = Type.Any({
  ref: 'InsufficientEncryptionPolicyException',
})

export type InsufficientEncryptionPolicyException = Static<
  typeof InsufficientEncryptionPolicyExceptionSchema
>

export const InvalidKmsKeyIdExceptionSchema = Type.Any({ ref: 'InvalidKmsKeyIdException' })

export type InvalidKmsKeyIdException = Static<typeof InvalidKmsKeyIdExceptionSchema>

export const KmsKeyNotFoundExceptionSchema = Type.Any({ ref: 'KmsKeyNotFoundException' })

export type KmsKeyNotFoundException = Static<typeof KmsKeyNotFoundExceptionSchema>

export const KmsExceptionSchema = Type.Any({ ref: 'KmsException' })

export type KmsException = Static<typeof KmsExceptionSchema>

export const CloudTrailAccessNotEnabledExceptionSchema = Type.Any({
  ref: 'CloudTrailAccessNotEnabledException',
})

export type CloudTrailAccessNotEnabledException = Static<
  typeof CloudTrailAccessNotEnabledExceptionSchema
>

export const InsufficientDependencyServiceAccessPermissionExceptionSchema = Type.Any({
  ref: 'InsufficientDependencyServiceAccessPermissionException',
})

export type InsufficientDependencyServiceAccessPermissionException = Static<
  typeof InsufficientDependencyServiceAccessPermissionExceptionSchema
>

export const OrganizationsNotInUseExceptionSchema = Type.Any({
  ref: 'OrganizationsNotInUseException',
})

export type OrganizationsNotInUseException = Static<typeof OrganizationsNotInUseExceptionSchema>

export const OrganizationNotInAllFeaturesModeExceptionSchema = Type.Any({
  ref: 'OrganizationNotInAllFeaturesModeException',
})

export type OrganizationNotInAllFeaturesModeException = Static<
  typeof OrganizationNotInAllFeaturesModeExceptionSchema
>

export const CreateTrailResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Specifies the name of the trail.' })]),
    ),
    S3BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the Amazon S3 bucket designated for publishing log files.',
        }),
      ]),
    ),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>.',
        }),
      ]),
    ),
    SnsTopicName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'This field is no longer in use. Use SnsTopicARN.',
          deprecated: true,
        }),
      ]),
    ),
    SnsTopicARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The format of a topic ARN is:</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
        }),
      ]),
    ),
    IncludeGlobalServiceEvents: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
        }),
      ]),
    ),
    IsMultiRegionTrail: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the trail exists in one region or in all regions.',
        }),
      ]),
    ),
    TrailARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the ARN of the trail that was created. The format of a trail ARN is:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        }),
      ]),
    ),
    LogFileValidationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether log file integrity validation is enabled.' }),
      ]),
    ),
    CloudWatchLogsLogGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the Amazon Resource Name (ARN) of the log group to which CloudTrail logs will be delivered.',
        }),
      ]),
    ),
    CloudWatchLogsRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
      ]),
    ),
    IsOrganizationTrail: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the trail is an organization trail.' }),
      ]),
    ),
  },
  {
    ref: 'CreateTrailResponse',
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export type CreateTrailResponse = Static<typeof CreateTrailResponseSchema>

export const CreateTrailRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the name of the trail. The name must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul>',
      }),
    ]),
    S3BucketName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the name of the Amazon S3 bucket designated for publishing log files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
      }),
    ]),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
        }),
      ]),
    ),
    SnsTopicName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.',
        }),
      ]),
    ),
    IncludeGlobalServiceEvents: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
        }),
      ]),
    ),
    IsMultiRegionTrail: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the trail is created in the current region or in all regions. The default is false, which creates a trail only in the region where you are signed in. As a best practice, consider creating trails that log events in all regions.',
        }),
      ]),
    ),
    EnableLogFileValidation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether log file integrity validation is enabled. The default is false.</p> <note> <p>When you disable log file integrity validation, the chain of digest files is broken after one hour. CloudTrail does not create digest files for log files that were delivered during a period in which log file integrity validation was disabled. For example, if you enable log file integrity validation at noon on January 1, disable it at noon on January 2, and re-enable it at noon on January 10, digest files will not be created for the log files delivered from noon on January 2 to noon on January 10. The same applies whenever you stop CloudTrail logging or delete a trail.</p> </note>',
        }),
      ]),
    ),
    CloudWatchLogsLogGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered. You must use a log group that exists in your account.</p> <p>Not required unless you specify <code>CloudWatchLogsRoleArn</code>.</p>',
        }),
      ]),
    ),
    CloudWatchLogsRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group. You must use a role that exists in your account.",
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
        }),
      ]),
    ),
    IsOrganizationTrail: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the trail is created for all accounts in an organization in Organizations, or only for the current Amazon Web Services account. The default is false, and cannot be true unless the call is made on behalf of an Amazon Web Services account that is the management account or delegated administrator account for an organization in Organizations.',
        }),
      ]),
    ),
    TagsList: Type.Optional(TagsListSchema),
  },
  { ref: 'CreateTrailRequest', description: 'Specifies the settings for each trail.' },
)

export type CreateTrailRequest = Static<typeof CreateTrailRequestSchema>

export const MaximumNumberOfTrailsExceededExceptionSchema = Type.Any({
  ref: 'MaximumNumberOfTrailsExceededException',
})

export type MaximumNumberOfTrailsExceededException = Static<
  typeof MaximumNumberOfTrailsExceededExceptionSchema
>

export const TrailAlreadyExistsExceptionSchema = Type.Any({ ref: 'TrailAlreadyExistsException' })

export type TrailAlreadyExistsException = Static<typeof TrailAlreadyExistsExceptionSchema>

export const S3BucketDoesNotExistExceptionSchema = Type.Any({
  ref: 'S3BucketDoesNotExistException',
})

export type S3BucketDoesNotExistException = Static<typeof S3BucketDoesNotExistExceptionSchema>

export const InsufficientS3BucketPolicyExceptionSchema = Type.Any({
  ref: 'InsufficientS3BucketPolicyException',
})

export type InsufficientS3BucketPolicyException = Static<
  typeof InsufficientS3BucketPolicyExceptionSchema
>

export const InsufficientSnsTopicPolicyExceptionSchema = Type.Any({
  ref: 'InsufficientSnsTopicPolicyException',
})

export type InsufficientSnsTopicPolicyException = Static<
  typeof InsufficientSnsTopicPolicyExceptionSchema
>

export const InvalidS3BucketNameExceptionSchema = Type.Any({ ref: 'InvalidS3BucketNameException' })

export type InvalidS3BucketNameException = Static<typeof InvalidS3BucketNameExceptionSchema>

export const InvalidS3PrefixExceptionSchema = Type.Any({ ref: 'InvalidS3PrefixException' })

export type InvalidS3PrefixException = Static<typeof InvalidS3PrefixExceptionSchema>

export const InvalidSnsTopicNameExceptionSchema = Type.Any({ ref: 'InvalidSnsTopicNameException' })

export type InvalidSnsTopicNameException = Static<typeof InvalidSnsTopicNameExceptionSchema>

export const TrailNotProvidedExceptionSchema = Type.Any({ ref: 'TrailNotProvidedException' })

export type TrailNotProvidedException = Static<typeof TrailNotProvidedExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = Type.Any({
  ref: 'InvalidParameterCombinationException',
})

export type InvalidParameterCombinationException = Static<
  typeof InvalidParameterCombinationExceptionSchema
>

export const KmsKeyDisabledExceptionSchema = Type.Any({ ref: 'KmsKeyDisabledException' })

export type KmsKeyDisabledException = Static<typeof KmsKeyDisabledExceptionSchema>

export const InvalidCloudWatchLogsLogGroupArnExceptionSchema = Type.Any({
  ref: 'InvalidCloudWatchLogsLogGroupArnException',
})

export type InvalidCloudWatchLogsLogGroupArnException = Static<
  typeof InvalidCloudWatchLogsLogGroupArnExceptionSchema
>

export const InvalidCloudWatchLogsRoleArnExceptionSchema = Type.Any({
  ref: 'InvalidCloudWatchLogsRoleArnException',
})

export type InvalidCloudWatchLogsRoleArnException = Static<
  typeof InvalidCloudWatchLogsRoleArnExceptionSchema
>

export const CloudWatchLogsDeliveryUnavailableExceptionSchema = Type.Any({
  ref: 'CloudWatchLogsDeliveryUnavailableException',
})

export type CloudWatchLogsDeliveryUnavailableException = Static<
  typeof CloudWatchLogsDeliveryUnavailableExceptionSchema
>

export const CloudTrailInvalidClientTokenIdExceptionSchema = Type.Any({
  ref: 'CloudTrailInvalidClientTokenIdException',
})

export type CloudTrailInvalidClientTokenIdException = Static<
  typeof CloudTrailInvalidClientTokenIdExceptionSchema
>

export const DeleteChannelResponseSchema = Type.Object({}, { ref: 'DeleteChannelResponse' })

export type DeleteChannelResponse = Static<typeof DeleteChannelResponseSchema>

export const DeleteChannelRequestSchema = Type.Object(
  {
    Channel: Type.Intersect([
      ChannelArnSchema,
      Type.Any({
        description:
          'The ARN or the <code>UUID</code> value of the channel that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteChannelRequest' },
)

export type DeleteChannelRequest = Static<typeof DeleteChannelRequestSchema>

export const ChannelARNInvalidExceptionSchema = Type.Any({ ref: 'ChannelARNInvalidException' })

export type ChannelARNInvalidException = Static<typeof ChannelARNInvalidExceptionSchema>

export const DeleteEventDataStoreResponseSchema = Type.Object(
  {},
  { ref: 'DeleteEventDataStoreResponse' },
)

export type DeleteEventDataStoreResponse = Static<typeof DeleteEventDataStoreResponseSchema>

export const DeleteEventDataStoreRequestSchema = Type.Object(
  {
    EventDataStore: Type.Intersect([
      EventDataStoreArnSchema,
      Type.Any({
        description: 'The ARN (or the ID suffix of the ARN) of the event data store to delete.',
      }),
    ]),
  },
  { ref: 'DeleteEventDataStoreRequest' },
)

export type DeleteEventDataStoreRequest = Static<typeof DeleteEventDataStoreRequestSchema>

export const EventDataStoreTerminationProtectedExceptionSchema = Type.Any({
  ref: 'EventDataStoreTerminationProtectedException',
})

export type EventDataStoreTerminationProtectedException = Static<
  typeof EventDataStoreTerminationProtectedExceptionSchema
>

export const EventDataStoreHasOngoingImportExceptionSchema = Type.Any({
  ref: 'EventDataStoreHasOngoingImportException',
})

export type EventDataStoreHasOngoingImportException = Static<
  typeof EventDataStoreHasOngoingImportExceptionSchema
>

export const ChannelExistsForEDSExceptionSchema = Type.Any({ ref: 'ChannelExistsForEDSException' })

export type ChannelExistsForEDSException = Static<typeof ChannelExistsForEDSExceptionSchema>

export const DeleteResourcePolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyResponse' },
)

export type DeleteResourcePolicyResponse = Static<typeof DeleteResourcePolicyResponseSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '^[a-zA-Z0-9._/\\-:]+$',
  minLength: 3,
  maxLength: 256,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          " The Amazon Resource Name (ARN) of the CloudTrail channel you're deleting the resource-based policy from. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ",
      }),
    ]),
  },
  { ref: 'DeleteResourcePolicyRequest' },
)

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const ResourceARNNotValidExceptionSchema = Type.Any({ ref: 'ResourceARNNotValidException' })

export type ResourceARNNotValidException = Static<typeof ResourceARNNotValidExceptionSchema>

export const ResourcePolicyNotFoundExceptionSchema = Type.Any({
  ref: 'ResourcePolicyNotFoundException',
})

export type ResourcePolicyNotFoundException = Static<typeof ResourcePolicyNotFoundExceptionSchema>

export const DeleteTrailResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteTrailResponse',
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export type DeleteTrailResponse = Static<typeof DeleteTrailResponseSchema>

export const DeleteTrailRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the name or the CloudTrail ARN of the trail to be deleted. The following is the format of a trail ARN. <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> ',
      }),
    ]),
  },
  {
    ref: 'DeleteTrailRequest',
    description: 'The request that specifies the name of a trail to delete.',
  },
)

export type DeleteTrailRequest = Static<typeof DeleteTrailRequestSchema>

export const TrailNotFoundExceptionSchema = Type.Any({ ref: 'TrailNotFoundException' })

export type TrailNotFoundException = Static<typeof TrailNotFoundExceptionSchema>

export const InvalidHomeRegionExceptionSchema = Type.Any({ ref: 'InvalidHomeRegionException' })

export type InvalidHomeRegionException = Static<typeof InvalidHomeRegionExceptionSchema>

export const DeregisterOrganizationDelegatedAdminResponseSchema = Type.Object(
  {},
  {
    ref: 'DeregisterOrganizationDelegatedAdminResponse',
    description: 'Returns the following response if successful. Otherwise, returns an error.',
  },
)

export type DeregisterOrganizationDelegatedAdminResponse = Static<
  typeof DeregisterOrganizationDelegatedAdminResponseSchema
>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '\\d+',
  minLength: 12,
  maxLength: 16,
})

export type AccountId = Static<typeof AccountIdSchema>

export const DeregisterOrganizationDelegatedAdminRequestSchema = Type.Object(
  {
    DelegatedAdminAccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'A delegated administrator account ID. This is a member account in an organization that is currently designated as a delegated administrator.',
      }),
    ]),
  },
  {
    ref: 'DeregisterOrganizationDelegatedAdminRequest',
    description:
      'Removes CloudTrail delegated administrator permissions from a specified member account in an organization that is currently designated as a delegated administrator.',
  },
)

export type DeregisterOrganizationDelegatedAdminRequest = Static<
  typeof DeregisterOrganizationDelegatedAdminRequestSchema
>

export const AccountNotFoundExceptionSchema = Type.Any({ ref: 'AccountNotFoundException' })

export type AccountNotFoundException = Static<typeof AccountNotFoundExceptionSchema>

export const AccountNotRegisteredExceptionSchema = Type.Any({
  ref: 'AccountNotRegisteredException',
})

export type AccountNotRegisteredException = Static<typeof AccountNotRegisteredExceptionSchema>

export const NotOrganizationManagementAccountExceptionSchema = Type.Any({
  ref: 'NotOrganizationManagementAccountException',
})

export type NotOrganizationManagementAccountException = Static<
  typeof NotOrganizationManagementAccountExceptionSchema
>

export const QueryStatementSchema = Type.String({
  ref: 'QueryStatement',
  pattern: '\\(\\?s\\).*',
  minLength: 1,
  maxLength: 10000,
})

export type QueryStatement = Static<typeof QueryStatementSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const QueryStatisticsForDescribeQuerySchema = Type.Object(
  {
    EventsMatched: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of events that matched a query.' }),
      ]),
    ),
    EventsScanned: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The number of events that the query scanned in the event data store.',
        }),
      ]),
    ),
    BytesScanned: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total bytes that the query scanned in the event data store. This value matches the number of bytes for which your account is billed for the query, unless the query is still running.',
        }),
      ]),
    ),
    ExecutionTimeInMillis: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: "The query's run time, in milliseconds." }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The creation time of the query.' })]),
    ),
  },
  {
    ref: 'QueryStatisticsForDescribeQuery',
    description:
      "Gets metadata about a query, including the number of events that were matched, the total number of events scanned, the query run time in milliseconds, and the query's creation time.",
  },
)

export type QueryStatisticsForDescribeQuery = Static<typeof QueryStatisticsForDescribeQuerySchema>

export const ErrorMessageSchema = Type.String({
  ref: 'ErrorMessage',
  pattern: '.*',
  minLength: 4,
  maxLength: 1000,
})

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const DeliveryS3UriSchema = Type.String({
  ref: 'DeliveryS3Uri',
  pattern: 's3://[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](/.*)?',
  maxLength: 1024,
})

export type DeliveryS3Uri = Static<typeof DeliveryS3UriSchema>

export const DeliveryStatusSchema = Type.Union(
  [
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('FAILED_SIGNING_FILE'),
    Type.Literal('PENDING'),
    Type.Literal('RESOURCE_NOT_FOUND'),
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('ACCESS_DENIED_SIGNING_FILE'),
    Type.Literal('CANCELLED'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'DeliveryStatus' },
)

export type DeliveryStatus = Static<typeof DeliveryStatusSchema>

export const DescribeQueryResponseSchema = Type.Object(
  {
    QueryId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'The ID of the query.' })]),
    ),
    QueryString: Type.Optional(
      Type.Intersect([QueryStatementSchema, Type.Any({ description: 'The SQL code of a query.' })]),
    ),
    QueryStatus: Type.Optional(
      Type.Intersect([
        QueryStatusSchema,
        Type.Any({
          description:
            'The status of a query. Values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code> ',
        }),
      ]),
    ),
    QueryStatistics: Type.Optional(
      Type.Intersect([
        QueryStatisticsForDescribeQuerySchema,
        Type.Any({
          description:
            "Metadata about a query, including the number of events that were matched, the total number of events scanned, the query run time in milliseconds, and the query's creation time.",
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The error message returned if a query failed.' }),
      ]),
    ),
    DeliveryS3Uri: Type.Optional(
      Type.Intersect([
        DeliveryS3UriSchema,
        Type.Any({
          description:
            'The URI for the S3 bucket where CloudTrail delivered query results, if applicable.',
        }),
      ]),
    ),
    DeliveryStatus: Type.Optional(
      Type.Intersect([DeliveryStatusSchema, Type.Any({ description: 'The delivery status.' })]),
    ),
  },
  { ref: 'DescribeQueryResponse' },
)

export type DescribeQueryResponse = Static<typeof DescribeQueryResponseSchema>

export const DescribeQueryRequestSchema = Type.Object(
  {
    EventDataStore: Type.Optional(
      Type.Intersect([
        EventDataStoreArnSchema,
        Type.Any({
          description:
            'The ARN (or the ID suffix of the ARN) of an event data store on which the specified query was run.EventDataStore is no longer required by DescribeQueryRequest',
          deprecated: true,
        }),
      ]),
    ),
    QueryId: Type.Intersect([UUIDSchema, Type.Any({ description: 'The query ID.' })]),
  },
  { ref: 'DescribeQueryRequest' },
)

export type DescribeQueryRequest = Static<typeof DescribeQueryRequestSchema>

export const TrailSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Name of the trail set by calling <a>CreateTrail</a>. The maximum length is 128 characters.',
        }),
      ]),
    ),
    S3BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Name of the Amazon S3 bucket into which CloudTrail delivers your trail files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
        }),
      ]),
    ),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
        }),
      ]),
    ),
    SnsTopicName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'This field is no longer in use. Use SnsTopicARN.',
          deprecated: true,
        }),
      ]),
    ),
    SnsTopicARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The following is the format of a topic ARN.</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
        }),
      ]),
    ),
    IncludeGlobalServiceEvents: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <b>True</b> to include Amazon Web Services API calls from Amazon Web Services global services such as IAM. Otherwise, <b>False</b>.',
        }),
      ]),
    ),
    IsMultiRegionTrail: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the trail exists only in one region or exists in all regions.',
        }),
      ]),
    ),
    HomeRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The region in which the trail was created.' }),
      ]),
    ),
    TrailARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the ARN of the trail. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        }),
      ]),
    ),
    LogFileValidationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether log file validation is enabled.' }),
      ]),
    ),
    CloudWatchLogsLogGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered.',
        }),
      ]),
    ),
    CloudWatchLogsRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the KMS key ID that encrypts the logs delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
      ]),
    ),
    HasCustomEventSelectors: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies if the trail has custom event selectors.' }),
      ]),
    ),
    HasInsightSelectors: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether a trail has insight types specified in an <code>InsightSelector</code> list.',
        }),
      ]),
    ),
    IsOrganizationTrail: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the trail is an organization trail.' }),
      ]),
    ),
  },
  { ref: 'Trail', description: 'The settings for a trail.' },
)

export type Trail = Static<typeof TrailSchema>

export const TrailListSchema = Type.Array(TrailSchema, { ref: 'TrailList' })

export type TrailList = Static<typeof TrailListSchema>

export const DescribeTrailsResponseSchema = Type.Object(
  {
    trailList: Type.Optional(
      Type.Intersect([
        TrailListSchema,
        Type.Any({
          description:
            "The list of trail objects. Trail objects with string values are only returned if values for the objects exist in a trail's configuration. For example, <code>SNSTopicName</code> and <code>SNSTopicARN</code> are only returned in results if a trail is configured to send SNS notifications. Similarly, <code>KMSKeyId</code> only appears in results if a trail's log files are encrypted with KMS customer managed keys.",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeTrailsResponse',
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export type DescribeTrailsResponse = Static<typeof DescribeTrailsResponseSchema>

export const TrailNameListSchema = Type.Array(StringSchema, { ref: 'TrailNameList' })

export type TrailNameList = Static<typeof TrailNameListSchema>

export const DescribeTrailsRequestSchema = Type.Object(
  {
    trailNameList: Type.Optional(
      Type.Intersect([
        TrailNameListSchema,
        Type.Any({
          description:
            '<p>Specifies a list of trail names, trail ARNs, or both, of the trails to describe. The format of a trail ARN is:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>If an empty list is specified, information for the trail in the current region is returned.</p> <ul> <li> <p>If an empty list is specified and <code>IncludeShadowTrails</code> is false, then information for all trails in the current region is returned.</p> </li> <li> <p>If an empty list is specified and IncludeShadowTrails is null or true, then information for all trails in the current region and any associated shadow trails in other regions is returned.</p> </li> </ul> <note> <p>If one or more trail names are specified, information is returned only if the names match the names of trails belonging only to the current region and current account. To return information about a trail in another region, you must specify its trail ARN.</p> </note>',
        }),
      ]),
    ),
    includeShadowTrails: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether to include shadow trails in the response. A shadow trail is the replication in a region of a trail that was created in a different region, or in the case of an organization trail, the replication of an organization trail in member accounts. If you do not include shadow trails, organization trails in a member account and region replication trails will not be returned. The default is true.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTrailsRequest', description: 'Returns information about the trail.' },
)

export type DescribeTrailsRequest = Static<typeof DescribeTrailsRequestSchema>

export const SourceConfigSchema = Type.Object(
  {
    ApplyToAllRegions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies whether the channel applies to a single region or to all regions.',
        }),
      ]),
    ),
    AdvancedEventSelectors: Type.Optional(
      Type.Intersect([
        AdvancedEventSelectorsSchema,
        Type.Any({
          description: ' The advanced event selectors that are configured for the channel.',
        }),
      ]),
    ),
  },
  { ref: 'SourceConfig', description: ' Contains configuration information about the channel. ' },
)

export type SourceConfig = Static<typeof SourceConfigSchema>

export const IngestionStatusSchema = Type.Object(
  {
    LatestIngestionSuccessTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The time stamp of the most recent successful ingestion of events for the channel.',
        }),
      ]),
    ),
    LatestIngestionSuccessEventID: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description: 'The event ID of the most recent successful ingestion of events.',
        }),
      ]),
    ),
    LatestIngestionErrorCode: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The error code for the most recent failure to ingest events.' }),
      ]),
    ),
    LatestIngestionAttemptTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The time stamp of the most recent attempt to ingest events on the channel.',
        }),
      ]),
    ),
    LatestIngestionAttemptEventID: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'The event ID of the most recent attempt to ingest events.' }),
      ]),
    ),
  },
  {
    ref: 'IngestionStatus',
    description:
      'A table showing information about the most recent successful and failed attempts to ingest events.',
  },
)

export type IngestionStatus = Static<typeof IngestionStatusSchema>

export const GetChannelResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([
        ChannelArnSchema,
        Type.Any({
          description: 'The ARN of an channel returned by a <code>GetChannel</code> request.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ChannelNameSchema,
        Type.Any({
          description:
            ' The name of the CloudTrail channel. For service-linked channels, the name is <code>aws-service-channel/service-name/custom-suffix</code> where <code>service-name</code> represents the name of the Amazon Web Services service that created the channel and <code>custom-suffix</code> represents the suffix generated by the Amazon Web Services service. ',
        }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({ description: 'The source for the CloudTrail channel.' }),
      ]),
    ),
    SourceConfig: Type.Optional(
      Type.Intersect([
        SourceConfigSchema,
        Type.Any({
          description:
            ' Provides information about the advanced event selectors configured for the channel, and whether the channel applies to all regions or a single region. ',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        DestinationsSchema,
        Type.Any({
          description:
            'The destinations for the channel. For channels created for integrations, the destinations are the event data stores that log events arriving through the channel. For service-linked channels, the destination is the Amazon Web Services service that created the service-linked channel to receive events.',
        }),
      ]),
    ),
    IngestionStatus: Type.Optional(
      Type.Intersect([
        IngestionStatusSchema,
        Type.Any({
          description:
            'A table showing information about the most recent successful and failed attempts to ingest events.',
        }),
      ]),
    ),
  },
  { ref: 'GetChannelResponse' },
)

export type GetChannelResponse = Static<typeof GetChannelResponseSchema>

export const GetChannelRequestSchema = Type.Object(
  {
    Channel: Type.Intersect([
      ChannelArnSchema,
      Type.Any({ description: 'The ARN or <code>UUID</code> of a channel.' }),
    ]),
  },
  { ref: 'GetChannelRequest' },
)

export type GetChannelRequest = Static<typeof GetChannelRequestSchema>

export const GetEventDataStoreResponseSchema = Type.Object(
  {
    EventDataStoreArn: Type.Optional(
      Type.Intersect([
        EventDataStoreArnSchema,
        Type.Any({ description: 'The event data store Amazon Resource Number (ARN).' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EventDataStoreNameSchema,
        Type.Any({ description: 'The name of the event data store.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EventDataStoreStatusSchema,
        Type.Any({
          description:
            'The status of an event data store. Values can be <code>ENABLED</code> and <code>PENDING_DELETION</code>.',
        }),
      ]),
    ),
    AdvancedEventSelectors: Type.Optional(
      Type.Intersect([
        AdvancedEventSelectorsSchema,
        Type.Any({
          description: 'The advanced event selectors used to select events for the data store.',
        }),
      ]),
    ),
    MultiRegionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.',
        }),
      ]),
    ),
    OrganizationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
        }),
      ]),
    ),
    RetentionPeriod: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({ description: 'The retention period of the event data store, in days.' }),
      ]),
    ),
    TerminationProtectionEnabled: Type.Optional(
      Type.Intersect([
        TerminationProtectionEnabledSchema,
        Type.Any({ description: 'Indicates that termination protection is enabled.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: "The timestamp of the event data store's creation." }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Shows the time that an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        EventDataStoreKmsKeyIdSchema,
        Type.Any({
          description:
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'GetEventDataStoreResponse' },
)

export type GetEventDataStoreResponse = Static<typeof GetEventDataStoreResponseSchema>

export const GetEventDataStoreRequestSchema = Type.Object(
  {
    EventDataStore: Type.Intersect([
      EventDataStoreArnSchema,
      Type.Any({
        description:
          'The ARN (or ID suffix of the ARN) of the event data store about which you want information.',
      }),
    ]),
  },
  { ref: 'GetEventDataStoreRequest' },
)

export type GetEventDataStoreRequest = Static<typeof GetEventDataStoreRequestSchema>

export const ReadWriteTypeSchema = Type.Union(
  [Type.Literal('ReadOnly'), Type.Literal('WriteOnly'), Type.Literal('All')],
  { ref: 'ReadWriteType' },
)

export type ReadWriteType = Static<typeof ReadWriteTypeSchema>

export const DataResourceValuesSchema = Type.Array(StringSchema, { ref: 'DataResourceValues' })

export type DataResourceValues = Static<typeof DataResourceValuesSchema>

export const DataResourceSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The resource type in which you want to log data events. You can specify the following <i>basic</i> event selector resource types:</p> <ul> <li> <p> <code>AWS::S3::Object</code> </p> </li> <li> <p> <code>AWS::Lambda::Function</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Table</code> </p> </li> </ul> <p>The following resource types are also available through <i>advanced</i> event selectors. Basic event selector resource types are valid in advanced event selectors, but advanced event selector resource types are not valid in basic event selectors. For more information, see <a>AdvancedFieldSelector$Field</a>.</p> <ul> <li> <p> <code>AWS::CloudTrail::Channel</code> </p> </li> <li> <p> <code>AWS::S3Outposts::Object</code> </p> </li> <li> <p> <code>AWS::ManagedBlockchain::Node</code> </p> </li> <li> <p> <code>AWS::S3ObjectLambda::AccessPoint</code> </p> </li> <li> <p> <code>AWS::EC2::Snapshot</code> </p> </li> <li> <p> <code>AWS::S3::AccessPoint</code> </p> </li> <li> <p> <code>AWS::DynamoDB::Stream</code> </p> </li> <li> <p> <code>AWS::Glue::Table</code> </p> </li> <li> <p> <code>AWS::FinSpace::Environment</code> </p> </li> <li> <p> <code>AWS::SageMaker::ExperimentTrialComponent</code> </p> </li> <li> <p> <code>AWS::SageMaker::FeatureGroup</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        DataResourceValuesSchema,
        Type.Any({
          description:
            '<p>An array of Amazon Resource Name (ARN) strings or partial ARN strings for the specified objects.</p> <ul> <li> <p>To log data events for all objects in all S3 buckets in your Amazon Web Services account, specify the prefix as <code>arn:aws:s3</code>.</p> <note> <p>This also enables logging of data event activity performed by any user or role in your Amazon Web Services account, even if that activity is performed on a bucket that belongs to another Amazon Web Services account.</p> </note> </li> <li> <p>To log data events for all objects in an S3 bucket, specify the bucket and an empty object prefix such as <code>arn:aws:s3:::bucket-1/</code>. The trail logs data events for all objects in this S3 bucket.</p> </li> <li> <p>To log data events for specific objects, specify the S3 bucket and object prefix such as <code>arn:aws:s3:::bucket-1/example-images</code>. The trail logs data events for objects in this S3 bucket that match the prefix.</p> </li> <li> <p>To log data events for all Lambda functions in your Amazon Web Services account, specify the prefix as <code>arn:aws:lambda</code>.</p> <note> <p>This also enables logging of <code>Invoke</code> activity performed by any user or role in your Amazon Web Services account, even if that activity is performed on a function that belongs to another Amazon Web Services account. </p> </note> </li> <li> <p>To log data events for a specific Lambda function, specify the function ARN.</p> <note> <p>Lambda function ARNs are exact. For example, if you specify a function ARN <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld</i>, data events will only be logged for <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld</i>. They will not be logged for <i>arn:aws:lambda:us-west-2:111111111111:function:helloworld2</i>.</p> </note> </li> <li> <p>To log data events for all DynamoDB tables in your Amazon Web Services account, specify the prefix as <code>arn:aws:dynamodb</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DataResource',
    description:
      "<p>The Amazon S3 buckets, Lambda functions, or Amazon DynamoDB tables that you specify in your event selectors for your trail to log data events. Data events provide information about the resource operations performed on or within a resource itself. These are also known as data plane operations. You can specify up to 250 data resources for a trail.</p> <note> <p>The total number of allowed data resources is 250. This number can be distributed between 1 and 5 event selectors, but the total cannot exceed 250 across all selectors for the trail.</p> <p>If you are using advanced event selectors, the maximum total number of values for all conditions, across all advanced event selectors for the trail, is 500.</p> </note> <p>The following example demonstrates how logging works when you configure logging of all data events for an S3 bucket named <code>bucket-1</code>. In this example, the CloudTrail user specified an empty prefix, and the option to log both <code>Read</code> and <code>Write</code> data events.</p> <ol> <li> <p>A user uploads an image file to <code>bucket-1</code>.</p> </li> <li> <p>The <code>PutObject</code> API operation is an Amazon S3 object-level API. It is recorded as a data event in CloudTrail. Because the CloudTrail user specified an S3 bucket with an empty prefix, events that occur on any object in that bucket are logged. The trail processes and logs the event.</p> </li> <li> <p>A user uploads an object to an Amazon S3 bucket named <code>arn:aws:s3:::bucket-2</code>.</p> </li> <li> <p>The <code>PutObject</code> API operation occurred for an object in an S3 bucket that the CloudTrail user didn't specify for the trail. The trail doesn’t log the event.</p> </li> </ol> <p>The following example demonstrates how logging works when you configure logging of Lambda data events for a Lambda function named <i>MyLambdaFunction</i>, but not for all Lambda functions.</p> <ol> <li> <p>A user runs a script that includes a call to the <i>MyLambdaFunction</i> function and the <i>MyOtherLambdaFunction</i> function.</p> </li> <li> <p>The <code>Invoke</code> API operation on <i>MyLambdaFunction</i> is an Lambda API. It is recorded as a data event in CloudTrail. Because the CloudTrail user specified logging data events for <i>MyLambdaFunction</i>, any invocations of that function are logged. The trail processes and logs the event.</p> </li> <li> <p>The <code>Invoke</code> API operation on <i>MyOtherLambdaFunction</i> is an Lambda API. Because the CloudTrail user did not specify logging data events for all Lambda functions, the <code>Invoke</code> operation for <i>MyOtherLambdaFunction</i> does not match the function specified for the trail. The trail doesn’t log the event. </p> </li> </ol>",
  },
)

export type DataResource = Static<typeof DataResourceSchema>

export const DataResourcesSchema = Type.Array(DataResourceSchema, { ref: 'DataResources' })

export type DataResources = Static<typeof DataResourcesSchema>

export const ExcludeManagementEventSourcesSchema = Type.Array(StringSchema, {
  ref: 'ExcludeManagementEventSources',
})

export type ExcludeManagementEventSources = Static<typeof ExcludeManagementEventSourcesSchema>

export const EventSelectorSchema = Type.Object(
  {
    ReadWriteType: Type.Optional(
      Type.Intersect([
        ReadWriteTypeSchema,
        Type.Any({
          description:
            '<p>Specify if you want your trail to log read-only events, write-only events, or all. For example, the EC2 <code>GetConsoleOutput</code> is a read-only API operation and <code>RunInstances</code> is a write-only API operation.</p> <p> By default, the value is <code>All</code>.</p>',
        }),
      ]),
    ),
    IncludeManagementEvents: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specify if you want your event selector to include management events for your trail.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html">Management Events</a> in the <i>CloudTrail User Guide</i>.</p> <p>By default, the value is <code>true</code>.</p> <p>The first copy of management events is free. You are charged for additional copies of management events that you are logging on any subsequent trail in the same region. For more information about CloudTrail pricing, see <a href="http://aws.amazon.com/cloudtrail/pricing/">CloudTrail Pricing</a>.</p>',
        }),
      ]),
    ),
    DataResources: Type.Optional(
      Type.Intersect([
        DataResourcesSchema,
        Type.Any({
          description:
            '<p>CloudTrail supports data event logging for Amazon S3 objects, Lambda functions, and Amazon DynamoDB tables with basic event selectors. You can specify up to 250 resources for an individual event selector, but the total number of data resources cannot exceed 250 across all event selectors in a trail. This limit does not apply if you configure resource logging for all data events.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Data Events</a> and <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/WhatIsCloudTrail-Limits.html">Limits in CloudTrail</a> in the <i>CloudTrail User Guide</i>.</p>',
        }),
      ]),
    ),
    ExcludeManagementEventSources: Type.Optional(
      Type.Intersect([
        ExcludeManagementEventSourcesSchema,
        Type.Any({
          description:
            'An optional list of service event sources from which you do not want management events to be logged on your trail. In this release, the list can be empty (disables the filter), or it can filter out Key Management Service or Amazon RDS Data API events by containing <code>kms.amazonaws.com</code> or <code>rdsdata.amazonaws.com</code>. By default, <code>ExcludeManagementEventSources</code> is empty, and KMS and Amazon RDS Data API events are logged to your trail. You can exclude management event sources only in regions that support the event source.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventSelector',
    description:
      "<p>Use event selectors to further specify the management and data event settings for your trail. By default, trails created without specific event selectors will be configured to log all read and write management events, and no data events. When an event occurs in your account, CloudTrail evaluates the event selector for all trails. For each trail, if the event matches any event selector, the trail processes and logs the event. If the event doesn't match any event selector, the trail doesn't log the event.</p> <p>You can configure up to five event selectors for a trail.</p> <p>You cannot apply both event selectors and advanced event selectors to a trail.</p>",
  },
)

export type EventSelector = Static<typeof EventSelectorSchema>

export const EventSelectorsSchema = Type.Array(EventSelectorSchema, { ref: 'EventSelectors' })

export type EventSelectors = Static<typeof EventSelectorsSchema>

export const GetEventSelectorsResponseSchema = Type.Object(
  {
    TrailARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The specified trail ARN that has the event selectors.' }),
      ]),
    ),
    EventSelectors: Type.Optional(
      Type.Intersect([
        EventSelectorsSchema,
        Type.Any({ description: 'The event selectors that are configured for the trail.' }),
      ]),
    ),
    AdvancedEventSelectors: Type.Optional(
      Type.Intersect([
        AdvancedEventSelectorsSchema,
        Type.Any({
          description: ' The advanced event selectors that are configured for the trail. ',
        }),
      ]),
    ),
  },
  { ref: 'GetEventSelectorsResponse' },
)

export type GetEventSelectorsResponse = Static<typeof GetEventSelectorsResponseSchema>

export const GetEventSelectorsRequestSchema = Type.Object(
  {
    TrailName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the format:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
      }),
    ]),
  },
  { ref: 'GetEventSelectorsRequest' },
)

export type GetEventSelectorsRequest = Static<typeof GetEventSelectorsRequestSchema>

export const ImportDestinationsSchema = Type.Array(EventDataStoreArnSchema, {
  ref: 'ImportDestinations',
  minItems: 1,
  maxItems: 1,
})

export type ImportDestinations = Static<typeof ImportDestinationsSchema>

export const S3ImportSourceSchema = Type.Object(
  {
    S3LocationUri: Type.Intersect([
      StringSchema,
      Type.Any({ description: ' The URI for the source S3 bucket. ' }),
    ]),
    S3BucketRegion: Type.Intersect([
      StringSchema,
      Type.Any({ description: ' The region associated with the source S3 bucket. ' }),
    ]),
    S3BucketAccessRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: ' The IAM ARN role used to access the source S3 bucket. ' }),
    ]),
  },
  { ref: 'S3ImportSource', description: ' The settings for the source S3 bucket. ' },
)

export type S3ImportSource = Static<typeof S3ImportSourceSchema>

export const ImportSourceSchema = Type.Object(
  {
    S3: Type.Intersect([
      S3ImportSourceSchema,
      Type.Any({ description: ' The source S3 bucket. ' }),
    ]),
  },
  { ref: 'ImportSource', description: ' The import source. ' },
)

export type ImportSource = Static<typeof ImportSourceSchema>

export const ImportStatusSchema = Type.Union(
  [
    Type.Literal('INITIALIZING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('FAILED'),
    Type.Literal('STOPPED'),
    Type.Literal('COMPLETED'),
  ],
  { ref: 'ImportStatus' },
)

export type ImportStatus = Static<typeof ImportStatusSchema>

export const ImportStatisticsSchema = Type.Object(
  {
    PrefixesFound: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: ' The number of S3 prefixes found for the import. ' }),
      ]),
    ),
    PrefixesCompleted: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: ' The number of S3 prefixes that completed import. ' }),
      ]),
    ),
    FilesCompleted: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of log files that completed import.' }),
      ]),
    ),
    EventsCompleted: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: ' The number of trail events imported into the event data store. ',
        }),
      ]),
    ),
    FailedEntries: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: ' The number of failed entries. ' })]),
    ),
  },
  {
    ref: 'ImportStatistics',
    description:
      ' Provides statistics for the specified <code>ImportID</code>. CloudTrail does not update import statistics in real-time. Returned values for parameters such as <code>EventsCompleted</code> may be lower than the actual value, because CloudTrail updates statistics incrementally over the course of the import. ',
  },
)

export type ImportStatistics = Static<typeof ImportStatisticsSchema>

export const GetImportResponseSchema = Type.Object(
  {
    ImportId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: ' The ID of the import. ' })]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ImportDestinationsSchema,
        Type.Any({ description: ' The ARN of the destination event data store. ' }),
      ]),
    ),
    ImportSource: Type.Optional(
      Type.Intersect([ImportSourceSchema, Type.Any({ description: ' The source S3 bucket. ' })]),
    ),
    StartEventTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
      ]),
    ),
    EndEventTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
      ]),
    ),
    ImportStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({ description: ' The status of the import. ' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: " The timestamp of the import's creation. " }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' The timestamp of when the import was updated. ' }),
      ]),
    ),
    ImportStatistics: Type.Optional(
      Type.Intersect([
        ImportStatisticsSchema,
        Type.Any({
          description:
            ' Provides statistics for the import. CloudTrail does not update import statistics in real-time. Returned values for parameters such as <code>EventsCompleted</code> may be lower than the actual value, because CloudTrail updates statistics incrementally over the course of the import. ',
        }),
      ]),
    ),
  },
  { ref: 'GetImportResponse' },
)

export type GetImportResponse = Static<typeof GetImportResponseSchema>

export const GetImportRequestSchema = Type.Object(
  { ImportId: Type.Intersect([UUIDSchema, Type.Any({ description: ' The ID for the import. ' })]) },
  { ref: 'GetImportRequest' },
)

export type GetImportRequest = Static<typeof GetImportRequestSchema>

export const ImportNotFoundExceptionSchema = Type.Any({ ref: 'ImportNotFoundException' })

export type ImportNotFoundException = Static<typeof ImportNotFoundExceptionSchema>

export const InsightTypeSchema = Type.Union(
  [Type.Literal('ApiCallRateInsight'), Type.Literal('ApiErrorRateInsight')],
  { ref: 'InsightType' },
)

export type InsightType = Static<typeof InsightTypeSchema>

export const InsightSelectorSchema = Type.Object(
  {
    InsightType: Type.Optional(
      Type.Intersect([
        InsightTypeSchema,
        Type.Any({
          description:
            'The type of insights to log on a trail. <code>ApiCallRateInsight</code> and <code>ApiErrorRateInsight</code> are valid insight types.',
        }),
      ]),
    ),
  },
  {
    ref: 'InsightSelector',
    description: 'A JSON string that contains a list of insight types that are logged on a trail.',
  },
)

export type InsightSelector = Static<typeof InsightSelectorSchema>

export const InsightSelectorsSchema = Type.Array(InsightSelectorSchema, { ref: 'InsightSelectors' })

export type InsightSelectors = Static<typeof InsightSelectorsSchema>

export const GetInsightSelectorsResponseSchema = Type.Object(
  {
    TrailARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a trail for which you want to get Insights selectors.',
        }),
      ]),
    ),
    InsightSelectors: Type.Optional(
      Type.Intersect([
        InsightSelectorsSchema,
        Type.Any({
          description:
            'A JSON string that contains the insight types you want to log on a trail. In this release, <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code> are supported as insight types.',
        }),
      ]),
    ),
  },
  { ref: 'GetInsightSelectorsResponse' },
)

export type GetInsightSelectorsResponse = Static<typeof GetInsightSelectorsResponseSchema>

export const GetInsightSelectorsRequestSchema = Type.Object(
  {
    TrailName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the format:</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
      }),
    ]),
  },
  { ref: 'GetInsightSelectorsRequest' },
)

export type GetInsightSelectorsRequest = Static<typeof GetInsightSelectorsRequestSchema>

export const InsightNotEnabledExceptionSchema = Type.Any({ ref: 'InsightNotEnabledException' })

export type InsightNotEnabledException = Static<typeof InsightNotEnabledExceptionSchema>

export const QueryStatisticsSchema = Type.Object(
  {
    ResultsCount: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of results returned.' })]),
    ),
    TotalResultsCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The total number of results returned by a query.' }),
      ]),
    ),
    BytesScanned: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total bytes that the query scanned in the event data store. This value matches the number of bytes for which your account is billed for the query, unless the query is still running.',
        }),
      ]),
    ),
  },
  { ref: 'QueryStatistics', description: 'Metadata about a query, such as the number of results.' },
)

export type QueryStatistics = Static<typeof QueryStatisticsSchema>

export const QueryResultValueSchema = Type.String({ ref: 'QueryResultValue' })

export type QueryResultValue = Static<typeof QueryResultValueSchema>

export const QueryResultColumnSchema = Type.Record(Type.String(), QueryResultValueSchema, {
  ref: 'QueryResultColumn',
})

export type QueryResultColumn = Static<typeof QueryResultColumnSchema>

export const QueryResultRowSchema = Type.Array(QueryResultColumnSchema, { ref: 'QueryResultRow' })

export type QueryResultRow = Static<typeof QueryResultRowSchema>

export const QueryResultRowsSchema = Type.Array(QueryResultRowSchema, { ref: 'QueryResultRows' })

export type QueryResultRows = Static<typeof QueryResultRowsSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '.*',
  minLength: 4,
  maxLength: 1000,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const GetQueryResultsResponseSchema = Type.Object(
  {
    QueryStatus: Type.Optional(
      Type.Intersect([
        QueryStatusSchema,
        Type.Any({
          description:
            'The status of the query. Values include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
        }),
      ]),
    ),
    QueryStatistics: Type.Optional(
      Type.Intersect([
        QueryStatisticsSchema,
        Type.Any({ description: 'Shows the count of query results.' }),
      ]),
    ),
    QueryResultRows: Type.Optional(
      Type.Intersect([
        QueryResultRowsSchema,
        Type.Any({ description: 'Contains the individual event results of the query.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token you can use to get the next page of query results.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The error message returned if a query failed.' }),
      ]),
    ),
  },
  { ref: 'GetQueryResultsResponse' },
)

export type GetQueryResultsResponse = Static<typeof GetQueryResultsResponseSchema>

export const MaxQueryResultsSchema = Type.Integer({
  ref: 'MaxQueryResults',
  minimum: 1,
  maximum: 1000,
})

export type MaxQueryResults = Static<typeof MaxQueryResultsSchema>

export const GetQueryResultsRequestSchema = Type.Object(
  {
    EventDataStore: Type.Optional(
      Type.Intersect([
        EventDataStoreArnSchema,
        Type.Any({
          description:
            'The ARN (or ID suffix of the ARN) of the event data store against which the query was run.EventDataStore is no longer required by GetQueryResultsRequest',
          deprecated: true,
        }),
      ]),
    ),
    QueryId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: 'The ID of the query for which you want to get results.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token you can use to get the next page of query results.' }),
      ]),
    ),
    MaxQueryResults: Type.Optional(
      Type.Intersect([
        MaxQueryResultsSchema,
        Type.Any({
          description: 'The maximum number of query results to display on a single page.',
        }),
      ]),
    ),
  },
  { ref: 'GetQueryResultsRequest' },
)

export type GetQueryResultsRequest = Static<typeof GetQueryResultsRequestSchema>

export const InvalidMaxResultsExceptionSchema = Type.Any({ ref: 'InvalidMaxResultsException' })

export type InvalidMaxResultsException = Static<typeof InvalidMaxResultsExceptionSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ResourcePolicySchema = Type.String({
  ref: 'ResourcePolicy',
  minLength: 1,
  maxLength: 8192,
})

export type ResourcePolicy = Static<typeof ResourcePolicySchema>

export const GetResourcePolicyResponseSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to resource-based policy. ',
        }),
      ]),
    ),
    ResourcePolicy: Type.Optional(
      Type.Intersect([
        ResourcePolicySchema,
        Type.Any({
          description:
            ' A JSON-formatted string that contains the resource-based policy attached to the CloudTrail channel. ',
        }),
      ]),
    ),
  },
  { ref: 'GetResourcePolicyResponse' },
)

export type GetResourcePolicyResponse = Static<typeof GetResourcePolicyResponseSchema>

export const GetResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ',
      }),
    ]),
  },
  { ref: 'GetResourcePolicyRequest' },
)

export type GetResourcePolicyRequest = Static<typeof GetResourcePolicyRequestSchema>

export const GetTrailResponseSchema = Type.Object(
  { Trail: Type.Optional(TrailSchema) },
  { ref: 'GetTrailResponse' },
)

export type GetTrailResponse = Static<typeof GetTrailResponseSchema>

export const GetTrailRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name or the Amazon Resource Name (ARN) of the trail for which you want to retrieve settings information.',
      }),
    ]),
  },
  { ref: 'GetTrailRequest' },
)

export type GetTrailRequest = Static<typeof GetTrailRequestSchema>

export const GetTrailStatusResponseSchema = Type.Object(
  {
    IsLogging: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether the CloudTrail trail is currently logging Amazon Web Services API calls.',
        }),
      ]),
    ),
    LatestDeliveryError: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Displays any Amazon S3 error that CloudTrail encountered when attempting to deliver log files to the designated bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error Responses</a> in the Amazon S3 API Reference. </p> <note> <p>This error occurs only when there is a problem with the destination S3 bucket, and does not occur for requests that time out. To resolve the issue, create a new bucket, and then call <code>UpdateTrail</code> to specify the new bucket; or fix the existing objects so that CloudTrail can again write to the bucket.</p> </note>',
        }),
      ]),
    ),
    LatestNotificationError: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Displays any Amazon SNS error that CloudTrail encountered when attempting to send a notification. For more information about Amazon SNS errors, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon SNS Developer Guide</a>. ',
        }),
      ]),
    ),
    LatestDeliveryTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            "Specifies the date and time that CloudTrail last delivered log files to an account's Amazon S3 bucket.",
        }),
      ]),
    ),
    LatestNotificationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            "Specifies the date and time of the most recent Amazon SNS notification that CloudTrail has written a new log file to an account's Amazon S3 bucket.",
        }),
      ]),
    ),
    StartLoggingTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Specifies the most recent date and time when CloudTrail started recording API calls for an Amazon Web Services account.',
        }),
      ]),
    ),
    StopLoggingTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Specifies the most recent date and time when CloudTrail stopped recording API calls for an Amazon Web Services account.',
        }),
      ]),
    ),
    LatestCloudWatchLogsDeliveryError: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Displays any CloudWatch Logs error that CloudTrail encountered when attempting to deliver logs to CloudWatch Logs.',
        }),
      ]),
    ),
    LatestCloudWatchLogsDeliveryTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Displays the most recent date and time when CloudTrail delivered logs to CloudWatch Logs.',
        }),
      ]),
    ),
    LatestDigestDeliveryTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            "Specifies the date and time that CloudTrail last delivered a digest file to an account's Amazon S3 bucket.",
        }),
      ]),
    ),
    LatestDigestDeliveryError: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Displays any Amazon S3 error that CloudTrail encountered when attempting to deliver a digest file to the designated bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html">Error Responses</a> in the Amazon S3 API Reference. </p> <note> <p>This error occurs only when there is a problem with the destination S3 bucket, and does not occur for requests that time out. To resolve the issue, create a new bucket, and then call <code>UpdateTrail</code> to specify the new bucket; or fix the existing objects so that CloudTrail can again write to the bucket.</p> </note>',
        }),
      ]),
    ),
    LatestDeliveryAttemptTime: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'This field is no longer in use.' })]),
    ),
    LatestNotificationAttemptTime: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'This field is no longer in use.' })]),
    ),
    LatestNotificationAttemptSucceeded: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'This field is no longer in use.' })]),
    ),
    LatestDeliveryAttemptSucceeded: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'This field is no longer in use.' })]),
    ),
    TimeLoggingStarted: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'This field is no longer in use.' })]),
    ),
    TimeLoggingStopped: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'This field is no longer in use.' })]),
    ),
  },
  {
    ref: 'GetTrailStatusResponse',
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export type GetTrailStatusResponse = Static<typeof GetTrailStatusResponseSchema>

export const GetTrailStatusRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the name or the CloudTrail ARN of the trail for which you are requesting status. To get the status of a shadow trail (a replication of the trail in another region), you must specify its ARN. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
      }),
    ]),
  },
  {
    ref: 'GetTrailStatusRequest',
    description: 'The name of a trail about which you want the current status.',
  },
)

export type GetTrailStatusRequest = Static<typeof GetTrailStatusRequestSchema>

export const ChannelSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([
        ChannelArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of a channel.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ChannelNameSchema,
        Type.Any({
          description:
            ' The name of the CloudTrail channel. For service-linked channels, the name is <code>aws-service-channel/service-name/custom-suffix</code> where <code>service-name</code> represents the name of the Amazon Web Services service that created the channel and <code>custom-suffix</code> represents the suffix created by the Amazon Web Services service. ',
        }),
      ]),
    ),
  },
  { ref: 'Channel', description: 'Contains information about a returned CloudTrail channel.' },
)

export type Channel = Static<typeof ChannelSchema>

export const ChannelsSchema = Type.Array(ChannelSchema, { ref: 'Channels' })

export type Channels = Static<typeof ChannelsSchema>

export const ListChannelsResponseSchema = Type.Object(
  {
    Channels: Type.Optional(
      Type.Intersect([
        ChannelsSchema,
        Type.Any({ description: ' The list of channels in the account. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next page of results after a previous API call.',
        }),
      ]),
    ),
  },
  { ref: 'ListChannelsResponse' },
)

export type ListChannelsResponse = Static<typeof ListChannelsResponseSchema>

export const ListChannelsMaxResultsCountSchema = Type.Integer({
  ref: 'ListChannelsMaxResultsCount',
  minimum: 1,
  maximum: 1000,
})

export type ListChannelsMaxResultsCount = Static<typeof ListChannelsMaxResultsCountSchema>

export const ListChannelsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListChannelsMaxResultsCountSchema,
        Type.Any({
          description: ' The maximum number of CloudTrail channels to display on a single page. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
        }),
      ]),
    ),
  },
  { ref: 'ListChannelsRequest' },
)

export type ListChannelsRequest = Static<typeof ListChannelsRequestSchema>

export const EventDataStoreSchema = Type.Object(
  {
    EventDataStoreArn: Type.Optional(
      Type.Intersect([
        EventDataStoreArnSchema,
        Type.Any({ description: 'The ARN of the event data store.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EventDataStoreNameSchema,
        Type.Any({ description: 'The name of the event data store.' }),
      ]),
    ),
    TerminationProtectionEnabled: Type.Optional(
      Type.Intersect([
        TerminationProtectionEnabledSchema,
        Type.Any({
          description:
            'Indicates whether the event data store is protected from termination.TerminationProtectionEnabled is no longer returned by ListEventDataStores',
          deprecated: true,
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EventDataStoreStatusSchema,
        Type.Any({
          description:
            'The status of an event data store. Values are <code>ENABLED</code> and <code>PENDING_DELETION</code>.Status is no longer returned by ListEventDataStores',
          deprecated: true,
        }),
      ]),
    ),
    AdvancedEventSelectors: Type.Optional(
      Type.Intersect([
        AdvancedEventSelectorsSchema,
        Type.Any({
          description:
            'The advanced event selectors that were used to select events for the data store.AdvancedEventSelectors is no longer returned by ListEventDataStores',
          deprecated: true,
        }),
      ]),
    ),
    MultiRegionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.MultiRegionEnabled is no longer returned by ListEventDataStores',
          deprecated: true,
        }),
      ]),
    ),
    OrganizationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates that an event data store is collecting logged events for an organization.OrganizationEnabled is no longer returned by ListEventDataStores',
          deprecated: true,
        }),
      ]),
    ),
    RetentionPeriod: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({
          description:
            'The retention period, in days.RetentionPeriod is no longer returned by ListEventDataStores',
          deprecated: true,
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            "The timestamp of the event data store's creation.CreatedTimestamp is no longer returned by ListEventDataStores",
          deprecated: true,
        }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The timestamp showing when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.UpdatedTimestamp is no longer returned by ListEventDataStores',
          deprecated: true,
        }),
      ]),
    ),
  },
  {
    ref: 'EventDataStore',
    description:
      'A storage lake of event data against which you can run complex SQL-based queries. An event data store can include events that you have logged on your account from the last 90 to 2557 days (about three months to up to seven years). To select events for an event data store, use <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html#creating-data-event-selectors-advanced">advanced event selectors</a>.',
  },
)

export type EventDataStore = Static<typeof EventDataStoreSchema>

export const EventDataStoresSchema = Type.Array(EventDataStoreSchema, { ref: 'EventDataStores' })

export type EventDataStores = Static<typeof EventDataStoresSchema>

export const ListEventDataStoresResponseSchema = Type.Object(
  {
    EventDataStores: Type.Optional(
      Type.Intersect([
        EventDataStoresSchema,
        Type.Any({
          description:
            'Contains information about event data stores in the account, in the current region.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token you can use to get the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListEventDataStoresResponse' },
)

export type ListEventDataStoresResponse = Static<typeof ListEventDataStoresResponseSchema>

export const ListEventDataStoresMaxResultsCountSchema = Type.Integer({
  ref: 'ListEventDataStoresMaxResultsCount',
  minimum: 1,
  maximum: 1000,
})

export type ListEventDataStoresMaxResultsCount = Static<
  typeof ListEventDataStoresMaxResultsCountSchema
>

export const ListEventDataStoresRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'A token you can use to get the next page of event data store results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListEventDataStoresMaxResultsCountSchema,
        Type.Any({
          description: 'The maximum number of event data stores to display on a single page.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventDataStoresRequest' },
)

export type ListEventDataStoresRequest = Static<typeof ListEventDataStoresRequestSchema>

export const ImportFailureStatusSchema = Type.Union(
  [Type.Literal('FAILED'), Type.Literal('RETRY'), Type.Literal('SUCCEEDED')],
  { ref: 'ImportFailureStatus' },
)

export type ImportFailureStatus = Static<typeof ImportFailureStatusSchema>

export const ImportFailureListItemSchema = Type.Object(
  {
    Location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The location of the failure in the S3 bucket. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ImportFailureStatusSchema,
        Type.Any({ description: ' The status of the import. ' }),
      ]),
    ),
    ErrorType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The type of import error. ' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' Provides the reason the import failed. ' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' When the import was last updated. ' }),
      ]),
    ),
  },
  { ref: 'ImportFailureListItem', description: ' Provides information about an import failure. ' },
)

export type ImportFailureListItem = Static<typeof ImportFailureListItemSchema>

export const ImportFailureListSchema = Type.Array(ImportFailureListItemSchema, {
  ref: 'ImportFailureList',
})

export type ImportFailureList = Static<typeof ImportFailureListSchema>

export const ListImportFailuresResponseSchema = Type.Object(
  {
    Failures: Type.Optional(
      Type.Intersect([
        ImportFailureListSchema,
        Type.Any({ description: ' Contains information about the import failures. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: ' A token you can use to get the next page of results. ' }),
      ]),
    ),
  },
  { ref: 'ListImportFailuresResponse' },
)

export type ListImportFailuresResponse = Static<typeof ListImportFailuresResponseSchema>

export const ListImportFailuresMaxResultsCountSchema = Type.Integer({
  ref: 'ListImportFailuresMaxResultsCount',
  minimum: 1,
  maximum: 1000,
})

export type ListImportFailuresMaxResultsCount = Static<
  typeof ListImportFailuresMaxResultsCountSchema
>

export const ListImportFailuresRequestSchema = Type.Object(
  {
    ImportId: Type.Intersect([UUIDSchema, Type.Any({ description: ' The ID of the import. ' })]),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListImportFailuresMaxResultsCountSchema,
        Type.Any({ description: ' The maximum number of failures to display on a single page. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: ' A token you can use to get the next page of import failures. ' }),
      ]),
    ),
  },
  { ref: 'ListImportFailuresRequest' },
)

export type ListImportFailuresRequest = Static<typeof ListImportFailuresRequestSchema>

export const ImportsListItemSchema = Type.Object(
  {
    ImportId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: ' The ID of the import. ' })]),
    ),
    ImportStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({ description: ' The status of the import. ' }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ImportDestinationsSchema,
        Type.Any({ description: ' The ARN of the destination event data store. ' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: " The timestamp of the import's creation. " }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: " The timestamp of the import's last update. " }),
      ]),
    ),
  },
  {
    ref: 'ImportsListItem',
    description: ' Contains information about an import that was returned by a lookup request. ',
  },
)

export type ImportsListItem = Static<typeof ImportsListItemSchema>

export const ImportsListSchema = Type.Array(ImportsListItemSchema, { ref: 'ImportsList' })

export type ImportsList = Static<typeof ImportsListSchema>

export const ListImportsResponseSchema = Type.Object(
  {
    Imports: Type.Optional(
      Type.Intersect([
        ImportsListSchema,
        Type.Any({ description: ' The list of returned imports. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: ' A token you can use to get the next page of import results. ' }),
      ]),
    ),
  },
  { ref: 'ListImportsResponse' },
)

export type ListImportsResponse = Static<typeof ListImportsResponseSchema>

export const ListImportsMaxResultsCountSchema = Type.Integer({
  ref: 'ListImportsMaxResultsCount',
  minimum: 1,
  maximum: 1000,
})

export type ListImportsMaxResultsCount = Static<typeof ListImportsMaxResultsCountSchema>

export const ListImportsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListImportsMaxResultsCountSchema,
        Type.Any({ description: ' The maximum number of imports to display on a single page. ' }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        EventDataStoreArnSchema,
        Type.Any({ description: ' The ARN of the destination event data store. ' }),
      ]),
    ),
    ImportStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({ description: ' The status of the import. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: ' A token you can use to get the next page of import results. ' }),
      ]),
    ),
  },
  { ref: 'ListImportsRequest' },
)

export type ListImportsRequest = Static<typeof ListImportsRequestSchema>

export const ByteBufferSchema = Type.String({ ref: 'ByteBuffer' })

export type ByteBuffer = Static<typeof ByteBufferSchema>

export const PublicKeySchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        ByteBufferSchema,
        Type.Any({ description: 'The DER encoded public key value in PKCS#1 format.' }),
      ]),
    ),
    ValidityStartTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The starting time of validity of the public key.' }),
      ]),
    ),
    ValidityEndTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The ending time of validity of the public key.' }),
      ]),
    ),
    Fingerprint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The fingerprint of the public key.' }),
      ]),
    ),
  },
  { ref: 'PublicKey', description: 'Contains information about a returned public key.' },
)

export type PublicKey = Static<typeof PublicKeySchema>

export const PublicKeyListSchema = Type.Array(PublicKeySchema, { ref: 'PublicKeyList' })

export type PublicKeyList = Static<typeof PublicKeyListSchema>

export const ListPublicKeysResponseSchema = Type.Object(
  {
    PublicKeyList: Type.Optional(
      Type.Intersect([
        PublicKeyListSchema,
        Type.Any({
          description:
            '<p>Contains an array of PublicKey objects.</p> <note> <p>The returned public keys may have validity time ranges that overlap.</p> </note>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
  },
  {
    ref: 'ListPublicKeysResponse',
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export type ListPublicKeysResponse = Static<typeof ListPublicKeysResponseSchema>

export const ListPublicKeysRequestSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Optionally specifies, in UTC, the start of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used, and the current public key is returned.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Optionally specifies, in UTC, the end of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
  },
  {
    ref: 'ListPublicKeysRequest',
    description: 'Requests the public keys for a specified time range.',
  },
)

export type ListPublicKeysRequest = Static<typeof ListPublicKeysRequestSchema>

export const InvalidTimeRangeExceptionSchema = Type.Any({ ref: 'InvalidTimeRangeException' })

export type InvalidTimeRangeException = Static<typeof InvalidTimeRangeExceptionSchema>

export const InvalidTokenExceptionSchema = Type.Any({ ref: 'InvalidTokenException' })

export type InvalidTokenException = Static<typeof InvalidTokenExceptionSchema>

export const QuerySchema = Type.Object(
  {
    QueryId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'The ID of a query.' })]),
    ),
    QueryStatus: Type.Optional(
      Type.Intersect([
        QueryStatusSchema,
        Type.Any({
          description:
            'The status of the query. This can be <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The creation time of a query.' })]),
    ),
  },
  {
    ref: 'Query',
    description:
      'A SQL string of criteria about events that you want to collect in an event data store.',
  },
)

export type Query = Static<typeof QuerySchema>

export const QueriesSchema = Type.Array(QuerySchema, { ref: 'Queries' })

export type Queries = Static<typeof QueriesSchema>

export const ListQueriesResponseSchema = Type.Object(
  {
    Queries: Type.Optional(
      Type.Intersect([
        QueriesSchema,
        Type.Any({
          description:
            'Lists matching query results, and shows query ID, status, and creation time of each query.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token you can use to get the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListQueriesResponse' },
)

export type ListQueriesResponse = Static<typeof ListQueriesResponseSchema>

export const ListQueriesMaxResultsCountSchema = Type.Integer({
  ref: 'ListQueriesMaxResultsCount',
  minimum: 1,
  maximum: 1000,
})

export type ListQueriesMaxResultsCount = Static<typeof ListQueriesMaxResultsCountSchema>

export const ListQueriesRequestSchema = Type.Object(
  {
    EventDataStore: Type.Intersect([
      EventDataStoreArnSchema,
      Type.Any({
        description:
          'The ARN (or the ID suffix of the ARN) of an event data store on which queries were run.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token you can use to get the next page of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListQueriesMaxResultsCountSchema,
        Type.Any({ description: 'The maximum number of queries to show on a page.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Use with <code>EndTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Use with <code>StartTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
        }),
      ]),
    ),
    QueryStatus: Type.Optional(
      Type.Intersect([
        QueryStatusSchema,
        Type.Any({
          description:
            'The status of queries that you want to return in results. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListQueriesRequest' },
)

export type ListQueriesRequest = Static<typeof ListQueriesRequestSchema>

export const InvalidDateRangeExceptionSchema = Type.Any({ ref: 'InvalidDateRangeException' })

export type InvalidDateRangeException = Static<typeof InvalidDateRangeExceptionSchema>

export const InvalidQueryStatusExceptionSchema = Type.Any({ ref: 'InvalidQueryStatusException' })

export type InvalidQueryStatusException = Static<typeof InvalidQueryStatusExceptionSchema>

export const ResourceTagSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the ARN of the resource.' }),
      ]),
    ),
    TagsList: Type.Optional(
      Type.Intersect([TagsListSchema, Type.Any({ description: 'A list of tags.' })]),
    ),
  },
  { ref: 'ResourceTag', description: 'A resource tag.' },
)

export type ResourceTag = Static<typeof ResourceTagSchema>

export const ResourceTagListSchema = Type.Array(ResourceTagSchema, { ref: 'ResourceTagList' })

export type ResourceTagList = Static<typeof ResourceTagListSchema>

export const ListTagsResponseSchema = Type.Object(
  {
    ResourceTagList: Type.Optional(
      Type.Intersect([
        ResourceTagListSchema,
        Type.Any({ description: 'A list of resource tags.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
  },
  {
    ref: 'ListTagsResponse',
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const ResourceIdListSchema = Type.Array(StringSchema, { ref: 'ResourceIdList' })

export type ResourceIdList = Static<typeof ResourceIdListSchema>

export const ListTagsRequestSchema = Type.Object(
  {
    ResourceIdList: Type.Intersect([
      ResourceIdListSchema,
      Type.Any({
        description:
          'Specifies a list of trail, event data store, or channel ARNs whose tags will be listed. The list has a limit of 20 ARNs.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
  },
  { ref: 'ListTagsRequest', description: 'Specifies a list of tags to return.' },
)

export type ListTagsRequest = Static<typeof ListTagsRequestSchema>

export const TrailInfoSchema = Type.Object(
  {
    TrailARN: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of a trail.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a trail.' })]),
    ),
    HomeRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services Region in which a trail was created.' }),
      ]),
    ),
  },
  {
    ref: 'TrailInfo',
    description:
      "Information about a CloudTrail trail, including the trail's name, home region, and Amazon Resource Name (ARN).",
  },
)

export type TrailInfo = Static<typeof TrailInfoSchema>

export const TrailsSchema = Type.Array(TrailInfoSchema, { ref: 'Trails' })

export type Trails = Static<typeof TrailsSchema>

export const ListTrailsResponseSchema = Type.Object(
  {
    Trails: Type.Optional(
      Type.Intersect([
        TrailsSchema,
        Type.Any({
          description: 'Returns the name, ARN, and home region of trails in the current account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The token to use to get the next page of results after a previous API call. If the token does not appear, there are no more results to return. The token must be passed in with the same parameters as the previous call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
        }),
      ]),
    ),
  },
  { ref: 'ListTrailsResponse' },
)

export type ListTrailsResponse = Static<typeof ListTrailsResponseSchema>

export const ListTrailsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
        }),
      ]),
    ),
  },
  { ref: 'ListTrailsRequest' },
)

export type ListTrailsRequest = Static<typeof ListTrailsRequestSchema>

export const ResourceSchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of a resource referenced by the event returned. When the resource type cannot be determined, null is returned. Some examples of resource types are: <b>Instance</b> for EC2, <b>Trail</b> for CloudTrail, <b>DBInstance</b> for Amazon RDS, and <b>AccessKey</b> for IAM. To learn more about how to look up and filter events by the resource types supported for a service, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html#filtering-cloudtrail-events">Filtering CloudTrail Events</a>.',
        }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the resource referenced by the event returned. These are user-created names whose values will depend on the environment. For example, the resource name might be "auto-scaling-test-group" for an Auto Scaling Group or "i-1234567" for an EC2 Instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'Resource',
    description: 'Specifies the type and name of a resource referenced by an event.',
  },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourceListSchema = Type.Array(ResourceSchema, {
  ref: 'ResourceList',
  description: 'A list of resources referenced by the event returned.',
})

export type ResourceList = Static<typeof ResourceListSchema>

export const EventSchema = Type.Object(
  {
    EventId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The CloudTrail ID of the event returned.' }),
      ]),
    ),
    EventName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the event returned.' })]),
    ),
    ReadOnly: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Information about whether the event is a write event or a read event. ',
        }),
      ]),
    ),
    AccessKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services access key ID that was used to sign the request. If the request was made with temporary security credentials, this is the access key ID of the temporary credentials.',
        }),
      ]),
    ),
    EventTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time of the event returned.' }),
      ]),
    ),
    EventSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services service to which the request was made.' }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A user name or role name of the requester that called the API in the event returned.',
        }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({ description: 'A list of resources referenced by the event returned.' }),
      ]),
    ),
    CloudTrailEvent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A JSON string that contains a representation of the event returned.',
        }),
      ]),
    ),
  },
  {
    ref: 'Event',
    description:
      'Contains information about an event that was returned by a lookup request. The result includes a representation of a CloudTrail event.',
  },
)

export type Event = Static<typeof EventSchema>

export const EventsListSchema = Type.Array(EventSchema, { ref: 'EventsList' })

export type EventsList = Static<typeof EventsListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const LookupEventsResponseSchema = Type.Object(
  {
    Events: Type.Optional(
      Type.Intersect([
        EventsListSchema,
        Type.Any({
          description:
            'A list of events returned based on the lookup attributes specified and the CloudTrail event. The events list is sorted by time. The most recent event is listed first.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The token to use to get the next page of results after a previous API call. If the token does not appear, there are no more results to return. The token must be passed in with the same parameters as the previous call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
        }),
      ]),
    ),
  },
  { ref: 'LookupEventsResponse', description: 'Contains a response to a LookupEvents action.' },
)

export type LookupEventsResponse = Static<typeof LookupEventsResponseSchema>

export const LookupAttributeKeySchema = Type.Union(
  [
    Type.Literal('EventId'),
    Type.Literal('EventName'),
    Type.Literal('ReadOnly'),
    Type.Literal('Username'),
    Type.Literal('ResourceType'),
    Type.Literal('ResourceName'),
    Type.Literal('EventSource'),
    Type.Literal('AccessKeyId'),
  ],
  { ref: 'LookupAttributeKey' },
)

export type LookupAttributeKey = Static<typeof LookupAttributeKeySchema>

export const LookupAttributeValueSchema = Type.String({
  ref: 'LookupAttributeValue',
  minLength: 1,
  maxLength: 2000,
})

export type LookupAttributeValue = Static<typeof LookupAttributeValueSchema>

export const LookupAttributeSchema = Type.Object(
  {
    AttributeKey: Type.Intersect([
      LookupAttributeKeySchema,
      Type.Any({ description: 'Specifies an attribute on which to filter the events returned.' }),
    ]),
    AttributeValue: Type.Intersect([
      LookupAttributeValueSchema,
      Type.Any({ description: 'Specifies a value for the specified AttributeKey.' }),
    ]),
  },
  {
    ref: 'LookupAttribute',
    description: 'Specifies an attribute and value that filter the events returned.',
  },
)

export type LookupAttribute = Static<typeof LookupAttributeSchema>

export const LookupAttributesListSchema = Type.Array(LookupAttributeSchema, {
  ref: 'LookupAttributesList',
})

export type LookupAttributesList = Static<typeof LookupAttributesListSchema>

export const EventCategorySchema = Type.Literal('insight', { ref: 'EventCategory' })

export type EventCategory = Static<typeof EventCategorySchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 50 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const LookupEventsRequestSchema = Type.Object(
  {
    LookupAttributes: Type.Optional(
      Type.Intersect([
        LookupAttributesListSchema,
        Type.Any({
          description:
            'Contains a list of lookup attributes. Currently the list can contain only one item.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Specifies that only events that occur after or at the specified time are returned. If the specified start time is after the specified end time, an error is returned.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Specifies that only events that occur before or at the specified time are returned. If the specified end time is before the specified start time, an error is returned.',
        }),
      ]),
    ),
    EventCategory: Type.Optional(
      Type.Intersect([
        EventCategorySchema,
        Type.Any({
          description:
            'Specifies the event category. If you do not specify an event category, events of the category are not returned in the response. For example, if you do not specify <code>insight</code> as the value of <code>EventCategory</code>, no Insights events are returned.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The number of events to return. Possible values are 1 through 50. The default is 50.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The token to use to get the next page of results after a previous API call. This token must be passed in with the same parameters that were specified in the original call. For example, if the original call specified an AttributeKey of 'Username' with a value of 'root', the call with NextToken should include those same parameters.",
        }),
      ]),
    ),
  },
  { ref: 'LookupEventsRequest', description: 'Contains a request for LookupEvents.' },
)

export type LookupEventsRequest = Static<typeof LookupEventsRequestSchema>

export const InvalidLookupAttributesExceptionSchema = Type.Any({
  ref: 'InvalidLookupAttributesException',
})

export type InvalidLookupAttributesException = Static<typeof InvalidLookupAttributesExceptionSchema>

export const InvalidEventCategoryExceptionSchema = Type.Any({
  ref: 'InvalidEventCategoryException',
})

export type InvalidEventCategoryException = Static<typeof InvalidEventCategoryExceptionSchema>

export const PutEventSelectorsResponseSchema = Type.Object(
  {
    TrailARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the ARN of the trail that was updated with event selectors. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        }),
      ]),
    ),
    EventSelectors: Type.Optional(
      Type.Intersect([
        EventSelectorsSchema,
        Type.Any({ description: 'Specifies the event selectors configured for your trail.' }),
      ]),
    ),
    AdvancedEventSelectors: Type.Optional(
      Type.Intersect([
        AdvancedEventSelectorsSchema,
        Type.Any({
          description: 'Specifies the advanced event selectors configured for your trail.',
        }),
      ]),
    ),
  },
  { ref: 'PutEventSelectorsResponse' },
)

export type PutEventSelectorsResponse = Static<typeof PutEventSelectorsResponseSchema>

export const PutEventSelectorsRequestSchema = Type.Object(
  {
    TrailName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If you specify a trail ARN, it must be in the following format.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
      }),
    ]),
    EventSelectors: Type.Optional(
      Type.Intersect([
        EventSelectorsSchema,
        Type.Any({
          description:
            'Specifies the settings for your event selectors. You can configure up to five event selectors for a trail. You can use either <code>EventSelectors</code> or <code>AdvancedEventSelectors</code> in a <code>PutEventSelectors</code> request, but not both. If you apply <code>EventSelectors</code> to a trail, any existing <code>AdvancedEventSelectors</code> are overwritten.',
        }),
      ]),
    ),
    AdvancedEventSelectors: Type.Optional(
      Type.Intersect([
        AdvancedEventSelectorsSchema,
        Type.Any({
          description:
            ' Specifies the settings for advanced event selectors. You can add advanced event selectors, and conditions for your advanced event selectors, up to a maximum of 500 values for all conditions and selectors on a trail. You can use either <code>AdvancedEventSelectors</code> or <code>EventSelectors</code>, but not both. If you apply <code>AdvancedEventSelectors</code> to a trail, any existing <code>EventSelectors</code> are overwritten. For more information about advanced event selectors, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails</a> in the <i>CloudTrail User Guide</i>. ',
        }),
      ]),
    ),
  },
  { ref: 'PutEventSelectorsRequest' },
)

export type PutEventSelectorsRequest = Static<typeof PutEventSelectorsRequestSchema>

export const PutInsightSelectorsResponseSchema = Type.Object(
  {
    TrailARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a trail for which you want to change or add Insights selectors.',
        }),
      ]),
    ),
    InsightSelectors: Type.Optional(
      Type.Intersect([
        InsightSelectorsSchema,
        Type.Any({
          description:
            'A JSON string that contains the Insights event types that you want to log on a trail. The valid Insights types in this release are <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code>.',
        }),
      ]),
    ),
  },
  { ref: 'PutInsightSelectorsResponse' },
)

export type PutInsightSelectorsResponse = Static<typeof PutInsightSelectorsResponseSchema>

export const PutInsightSelectorsRequestSchema = Type.Object(
  {
    TrailName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the CloudTrail trail for which you want to change or add Insights selectors.',
      }),
    ]),
    InsightSelectors: Type.Intersect([
      InsightSelectorsSchema,
      Type.Any({
        description:
          'A JSON string that contains the insight types you want to log on a trail. <code>ApiCallRateInsight</code> and <code>ApiErrorRateInsight</code> are valid insight types.',
      }),
    ]),
  },
  { ref: 'PutInsightSelectorsRequest' },
)

export type PutInsightSelectorsRequest = Static<typeof PutInsightSelectorsRequestSchema>

export const InvalidInsightSelectorsExceptionSchema = Type.Any({
  ref: 'InvalidInsightSelectorsException',
})

export type InvalidInsightSelectorsException = Static<typeof InvalidInsightSelectorsExceptionSchema>

export const PutResourcePolicyResponseSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. ',
        }),
      ]),
    ),
    ResourcePolicy: Type.Optional(
      Type.Intersect([
        ResourcePolicySchema,
        Type.Any({
          description:
            ' The JSON-formatted string of the Amazon Web Services resource-based policy attached to the CloudTrail channel. ',
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyResponse' },
)

export type PutResourcePolicyResponse = Static<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) of the CloudTrail channel attached to the resource-based policy. The following is the format of a resource ARN: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/MyChannel</code>. ',
      }),
    ]),
    ResourcePolicy: Type.Intersect([
      ResourcePolicySchema,
      Type.Any({
        description:
          '<p> A JSON-formatted string for an Amazon Web Services resource-based policy. </p> <p>The following are requirements for the resource policy:</p> <ul> <li> <p> Contains only one action: cloudtrail-data:PutAuditEvents </p> </li> <li> <p> Contains at least one statement. The policy can have a maximum of 20 statements. </p> </li> <li> <p> Each statement contains at least one principal. A statement can have a maximum of 50 principals. </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'PutResourcePolicyRequest' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const ResourcePolicyNotValidExceptionSchema = Type.Any({
  ref: 'ResourcePolicyNotValidException',
})

export type ResourcePolicyNotValidException = Static<typeof ResourcePolicyNotValidExceptionSchema>

export const RegisterOrganizationDelegatedAdminResponseSchema = Type.Object(
  {},
  {
    ref: 'RegisterOrganizationDelegatedAdminResponse',
    description: 'Returns the following response if successful. Otherwise, returns an error.',
  },
)

export type RegisterOrganizationDelegatedAdminResponse = Static<
  typeof RegisterOrganizationDelegatedAdminResponseSchema
>

export const RegisterOrganizationDelegatedAdminRequestSchema = Type.Object(
  {
    MemberAccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'An organization member account ID that you want to designate as a delegated administrator.',
      }),
    ]),
  },
  {
    ref: 'RegisterOrganizationDelegatedAdminRequest',
    description:
      'Specifies an organization member account ID as a CloudTrail delegated administrator.',
  },
)

export type RegisterOrganizationDelegatedAdminRequest = Static<
  typeof RegisterOrganizationDelegatedAdminRequestSchema
>

export const AccountRegisteredExceptionSchema = Type.Any({ ref: 'AccountRegisteredException' })

export type AccountRegisteredException = Static<typeof AccountRegisteredExceptionSchema>

export const CannotDelegateManagementAccountExceptionSchema = Type.Any({
  ref: 'CannotDelegateManagementAccountException',
})

export type CannotDelegateManagementAccountException = Static<
  typeof CannotDelegateManagementAccountExceptionSchema
>

export const DelegatedAdminAccountLimitExceededExceptionSchema = Type.Any({
  ref: 'DelegatedAdminAccountLimitExceededException',
})

export type DelegatedAdminAccountLimitExceededException = Static<
  typeof DelegatedAdminAccountLimitExceededExceptionSchema
>

export const RemoveTagsResponseSchema = Type.Object(
  {},
  {
    ref: 'RemoveTagsResponse',
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export type RemoveTagsResponse = Static<typeof RemoveTagsResponseSchema>

export const RemoveTagsRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the ARN of the trail, event data store, or channel from which tags should be removed.</p> <p> Example trail ARN format: <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p> <p>Example event data store ARN format: <code>arn:aws:cloudtrail:us-east-2:12345678910:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE</code> </p> <p>Example channel ARN format: <code>arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890</code> </p>',
      }),
    ]),
    TagsList: Type.Intersect([
      TagsListSchema,
      Type.Any({ description: 'Specifies a list of tags to be removed.' }),
    ]),
  },
  {
    ref: 'RemoveTagsRequest',
    description: 'Specifies the tags to remove from a trail, event data store, or channel.',
  },
)

export type RemoveTagsRequest = Static<typeof RemoveTagsRequestSchema>

export const RestoreEventDataStoreResponseSchema = Type.Object(
  {
    EventDataStoreArn: Type.Optional(
      Type.Intersect([
        EventDataStoreArnSchema,
        Type.Any({ description: 'The event data store ARN.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EventDataStoreNameSchema,
        Type.Any({ description: 'The name of the event data store.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EventDataStoreStatusSchema,
        Type.Any({ description: 'The status of the event data store.' }),
      ]),
    ),
    AdvancedEventSelectors: Type.Optional(
      Type.Intersect([
        AdvancedEventSelectorsSchema,
        Type.Any({ description: 'The advanced event selectors that were used to select events.' }),
      ]),
    ),
    MultiRegionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the event data store is collecting events from all regions, or only from the region in which the event data store was created.',
        }),
      ]),
    ),
    OrganizationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
        }),
      ]),
    ),
    RetentionPeriod: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({ description: 'The retention period, in days.' }),
      ]),
    ),
    TerminationProtectionEnabled: Type.Optional(
      Type.Intersect([
        TerminationProtectionEnabledSchema,
        Type.Any({
          description:
            'Indicates that termination protection is enabled and the event data store cannot be automatically deleted.',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: "The timestamp of an event data store's creation." }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The timestamp that shows when an event data store was updated, if applicable. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        EventDataStoreKmsKeyIdSchema,
        Type.Any({
          description:
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'RestoreEventDataStoreResponse' },
)

export type RestoreEventDataStoreResponse = Static<typeof RestoreEventDataStoreResponseSchema>

export const RestoreEventDataStoreRequestSchema = Type.Object(
  {
    EventDataStore: Type.Intersect([
      EventDataStoreArnSchema,
      Type.Any({
        description:
          'The ARN (or the ID suffix of the ARN) of the event data store that you want to restore.',
      }),
    ]),
  },
  { ref: 'RestoreEventDataStoreRequest' },
)

export type RestoreEventDataStoreRequest = Static<typeof RestoreEventDataStoreRequestSchema>

export const InvalidEventDataStoreStatusExceptionSchema = Type.Any({
  ref: 'InvalidEventDataStoreStatusException',
})

export type InvalidEventDataStoreStatusException = Static<
  typeof InvalidEventDataStoreStatusExceptionSchema
>

export const StartImportResponseSchema = Type.Object(
  {
    ImportId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: ' The ID of the import. ' })]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ImportDestinationsSchema,
        Type.Any({ description: ' The ARN of the destination event data store. ' }),
      ]),
    ),
    ImportSource: Type.Optional(
      Type.Intersect([
        ImportSourceSchema,
        Type.Any({ description: ' The source S3 bucket for the import. ' }),
      ]),
    ),
    StartEventTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
      ]),
    ),
    EndEventTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
      ]),
    ),
    ImportStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({
          description:
            ' Shows the status of the import after a <code>StartImport</code> request. An import finishes with a status of <code>COMPLETED</code> if there were no failures, or <code>FAILED</code> if there were failures. ',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: " The timestamp for the import's creation. " }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: " The timestamp of the import's last update, if applicable. " }),
      ]),
    ),
  },
  { ref: 'StartImportResponse' },
)

export type StartImportResponse = Static<typeof StartImportResponseSchema>

export const StartImportRequestSchema = Type.Object(
  {
    Destinations: Type.Optional(
      Type.Intersect([
        ImportDestinationsSchema,
        Type.Any({
          description:
            ' The ARN of the destination event data store. Use this parameter for a new import. ',
        }),
      ]),
    ),
    ImportSource: Type.Optional(
      Type.Intersect([
        ImportSourceSchema,
        Type.Any({
          description:
            ' The source S3 bucket for the import. Use this parameter for a new import. ',
        }),
      ]),
    ),
    StartEventTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' Use with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. When you specify a time range, CloudTrail checks the prefix and log file names to verify the names contain a date between the specified <code>StartEventTime</code> and <code>EndEventTime</code> before attempting to import events. ',
        }),
      ]),
    ),
    EndEventTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' Use with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. When you specify a time range, CloudTrail checks the prefix and log file names to verify the names contain a date between the specified <code>StartEventTime</code> and <code>EndEventTime</code> before attempting to import events. ',
        }),
      ]),
    ),
    ImportId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description:
            ' The ID of the import. Use this parameter when you are retrying an import. ',
        }),
      ]),
    ),
  },
  { ref: 'StartImportRequest' },
)

export type StartImportRequest = Static<typeof StartImportRequestSchema>

export const AccountHasOngoingImportExceptionSchema = Type.Any({
  ref: 'AccountHasOngoingImportException',
})

export type AccountHasOngoingImportException = Static<typeof AccountHasOngoingImportExceptionSchema>

export const InvalidImportSourceExceptionSchema = Type.Any({ ref: 'InvalidImportSourceException' })

export type InvalidImportSourceException = Static<typeof InvalidImportSourceExceptionSchema>

export const StartLoggingResponseSchema = Type.Object(
  {},
  {
    ref: 'StartLoggingResponse',
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export type StartLoggingResponse = Static<typeof StartLoggingResponseSchema>

export const StartLoggingRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the name or the CloudTrail ARN of the trail for which CloudTrail logs Amazon Web Services API calls. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
      }),
    ]),
  },
  {
    ref: 'StartLoggingRequest',
    description:
      'The request to CloudTrail to start logging Amazon Web Services API calls for an account.',
  },
)

export type StartLoggingRequest = Static<typeof StartLoggingRequestSchema>

export const StartQueryResponseSchema = Type.Object(
  {
    QueryId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'The ID of the started query.' })]),
    ),
  },
  { ref: 'StartQueryResponse' },
)

export type StartQueryResponse = Static<typeof StartQueryResponseSchema>

export const StartQueryRequestSchema = Type.Object(
  {
    QueryStatement: Type.Intersect([
      QueryStatementSchema,
      Type.Any({ description: 'The SQL code of your query.' }),
    ]),
    DeliveryS3Uri: Type.Optional(
      Type.Intersect([
        DeliveryS3UriSchema,
        Type.Any({
          description: ' The URI for the S3 bucket where CloudTrail delivers the query results. ',
        }),
      ]),
    ),
  },
  { ref: 'StartQueryRequest' },
)

export type StartQueryRequest = Static<typeof StartQueryRequestSchema>

export const InvalidQueryStatementExceptionSchema = Type.Any({
  ref: 'InvalidQueryStatementException',
})

export type InvalidQueryStatementException = Static<typeof InvalidQueryStatementExceptionSchema>

export const MaxConcurrentQueriesExceptionSchema = Type.Any({
  ref: 'MaxConcurrentQueriesException',
})

export type MaxConcurrentQueriesException = Static<typeof MaxConcurrentQueriesExceptionSchema>

export const StopImportResponseSchema = Type.Object(
  {
    ImportId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: ' The ID for the import. ' })]),
    ),
    ImportSource: Type.Optional(
      Type.Intersect([
        ImportSourceSchema,
        Type.Any({ description: ' The source S3 bucket for the import. ' }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        ImportDestinationsSchema,
        Type.Any({ description: ' The ARN of the destination event data store. ' }),
      ]),
    ),
    ImportStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({ description: ' The status of the import. ' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: " The timestamp of the import's creation. " }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: " The timestamp of the import's last update. " }),
      ]),
    ),
    StartEventTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' Used with <code>EndEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
      ]),
    ),
    EndEventTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            ' Used with <code>StartEventTime</code> to bound a <code>StartImport</code> request, and limit imported trail events to only those events logged within a specified time period. ',
        }),
      ]),
    ),
    ImportStatistics: Type.Optional(
      Type.Intersect([
        ImportStatisticsSchema,
        Type.Any({ description: ' Returns information on the stopped import. ' }),
      ]),
    ),
  },
  { ref: 'StopImportResponse' },
)

export type StopImportResponse = Static<typeof StopImportResponseSchema>

export const StopImportRequestSchema = Type.Object(
  { ImportId: Type.Intersect([UUIDSchema, Type.Any({ description: ' The ID of the import. ' })]) },
  { ref: 'StopImportRequest' },
)

export type StopImportRequest = Static<typeof StopImportRequestSchema>

export const StopLoggingResponseSchema = Type.Object(
  {},
  {
    ref: 'StopLoggingResponse',
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export type StopLoggingResponse = Static<typeof StopLoggingResponseSchema>

export const StopLoggingRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the name or the CloudTrail ARN of the trail for which CloudTrail will stop logging Amazon Web Services API calls. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
      }),
    ]),
  },
  {
    ref: 'StopLoggingRequest',
    description:
      'Passes the request to CloudTrail to stop logging Amazon Web Services API calls for the specified account.',
  },
)

export type StopLoggingRequest = Static<typeof StopLoggingRequestSchema>

export const UpdateChannelResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([
        ChannelArnSchema,
        Type.Any({ description: 'The ARN of the channel that was updated.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ChannelNameSchema,
        Type.Any({ description: 'The name of the channel that was updated.' }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({ description: 'The event source of the channel that was updated.' }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        DestinationsSchema,
        Type.Any({
          description: 'The event data stores that log events arriving through the channel.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateChannelResponse' },
)

export type UpdateChannelResponse = Static<typeof UpdateChannelResponseSchema>

export const UpdateChannelRequestSchema = Type.Object(
  {
    Channel: Type.Intersect([
      ChannelArnSchema,
      Type.Any({
        description: 'The ARN or ID (the ARN suffix) of the channel that you want to update.',
      }),
    ]),
    Destinations: Type.Optional(
      Type.Intersect([
        DestinationsSchema,
        Type.Any({
          description:
            'The ARNs of event data stores that you want to log events arriving through the channel.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ChannelNameSchema,
        Type.Any({ description: ' Changes the name of the channel. ' }),
      ]),
    ),
  },
  { ref: 'UpdateChannelRequest' },
)

export type UpdateChannelRequest = Static<typeof UpdateChannelRequestSchema>

export const UpdateEventDataStoreResponseSchema = Type.Object(
  {
    EventDataStoreArn: Type.Optional(
      Type.Intersect([
        EventDataStoreArnSchema,
        Type.Any({ description: 'The ARN of the event data store.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EventDataStoreNameSchema,
        Type.Any({ description: 'The name of the event data store.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EventDataStoreStatusSchema,
        Type.Any({
          description:
            'The status of an event data store. Values can be <code>ENABLED</code> and <code>PENDING_DELETION</code>.',
        }),
      ]),
    ),
    AdvancedEventSelectors: Type.Optional(
      Type.Intersect([
        AdvancedEventSelectorsSchema,
        Type.Any({
          description: 'The advanced event selectors that are applied to the event data store.',
        }),
      ]),
    ),
    MultiRegionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the event data store includes events from all regions, or only from the region in which it was created.',
        }),
      ]),
    ),
    OrganizationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether an event data store is collecting logged events for an organization in Organizations.',
        }),
      ]),
    ),
    RetentionPeriod: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({ description: 'The retention period, in days.' }),
      ]),
    ),
    TerminationProtectionEnabled: Type.Optional(
      Type.Intersect([
        TerminationProtectionEnabledSchema,
        Type.Any({
          description:
            'Indicates whether termination protection is enabled for the event data store.',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The timestamp that shows when an event data store was first created.',
        }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The timestamp that shows when the event data store was last updated. <code>UpdatedTimestamp</code> is always either the same or newer than the time shown in <code>CreatedTimestamp</code>.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        EventDataStoreKmsKeyIdSchema,
        Type.Any({
          description:
            '<p>Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEventDataStoreResponse' },
)

export type UpdateEventDataStoreResponse = Static<typeof UpdateEventDataStoreResponseSchema>

export const UpdateEventDataStoreRequestSchema = Type.Object(
  {
    EventDataStore: Type.Intersect([
      EventDataStoreArnSchema,
      Type.Any({
        description:
          'The ARN (or the ID suffix of the ARN) of the event data store that you want to update.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        EventDataStoreNameSchema,
        Type.Any({ description: 'The event data store name.' }),
      ]),
    ),
    AdvancedEventSelectors: Type.Optional(
      Type.Intersect([
        AdvancedEventSelectorsSchema,
        Type.Any({
          description:
            'The advanced event selectors used to select events for the event data store. You can configure up to five advanced event selectors for each event data store.',
        }),
      ]),
    ),
    MultiRegionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether an event data store collects events from all regions, or only from the region in which it was created.',
        }),
      ]),
    ),
    OrganizationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether an event data store collects events logged for an organization in Organizations.',
        }),
      ]),
    ),
    RetentionPeriod: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({ description: 'The retention period, in days.' }),
      ]),
    ),
    TerminationProtectionEnabled: Type.Optional(
      Type.Intersect([
        TerminationProtectionEnabledSchema,
        Type.Any({
          description:
            'Indicates that termination protection is enabled and the event data store cannot be automatically deleted.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        EventDataStoreKmsKeyIdSchema,
        Type.Any({
          description:
            '<p>Specifies the KMS key ID to use to encrypt the events delivered by CloudTrail. The value can be an alias name prefixed by <code>alias/</code>, a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <important> <p>Disabling or deleting the KMS key, or removing CloudTrail permissions on the key, prevents CloudTrail from logging events to the event data store, and prevents users from querying the data in the event data store that was encrypted with the key. After you associate an event data store with a KMS key, the KMS key cannot be removed or changed. Before you disable or delete a KMS key that you are using with an event data store, delete or back up your event data store.</p> </important> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p> <code>alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</code> </p> </li> <li> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p> </li> <li> <p> <code>12345678-1234-1234-1234-123456789012</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEventDataStoreRequest' },
)

export type UpdateEventDataStoreRequest = Static<typeof UpdateEventDataStoreRequestSchema>

export const UpdateTrailResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Specifies the name of the trail.' })]),
    ),
    S3BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the Amazon S3 bucket designated for publishing log files.',
        }),
      ]),
    ),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your IAM Log Files</a>.',
        }),
      ]),
    ),
    SnsTopicName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This field is no longer in use. Use <a>UpdateTrailResponse$SnsTopicARN</a>.',
          deprecated: true,
        }),
      ]),
    ),
    SnsTopicARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log files are delivered. The following is the format of a topic ARN.</p> <p> <code>arn:aws:sns:us-east-2:123456789012:MyTopic</code> </p>',
        }),
      ]),
    ),
    IncludeGlobalServiceEvents: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
        }),
      ]),
    ),
    IsMultiRegionTrail: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the trail exists in one region or in all regions.',
        }),
      ]),
    ),
    TrailARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the ARN of the trail that was updated. The following is the format of a trail ARN.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
        }),
      ]),
    ),
    LogFileValidationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether log file integrity validation is enabled.' }),
      ]),
    ),
    CloudWatchLogsLogGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the Amazon Resource Name (ARN) of the log group to which CloudTrail logs are delivered.',
        }),
      ]),
    ),
    CloudWatchLogsRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the KMS key ID that encrypts the logs delivered by CloudTrail. The value is a fully specified ARN to a KMS key in the following format.</p> <p> <code>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
      ]),
    ),
    IsOrganizationTrail: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the trail is an organization trail.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateTrailResponse',
    description:
      'Returns the objects or data listed below if successful. Otherwise, returns an error.',
  },
)

export type UpdateTrailResponse = Static<typeof UpdateTrailResponseSchema>

export const UpdateTrailRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the name of the trail or trail ARN. If <code>Name</code> is a trail name, the string must meet the following requirements:</p> <ul> <li> <p>Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.), underscores (_), or dashes (-)</p> </li> <li> <p>Start with a letter or number, and end with a letter or number</p> </li> <li> <p>Be between 3 and 128 characters</p> </li> <li> <p>Have no adjacent periods, underscores or dashes. Names like <code>my-_namespace</code> and <code>my--namespace</code> are not valid.</p> </li> <li> <p>Not be in IP address format (for example, 192.168.5.4)</p> </li> </ul> <p>If <code>Name</code> is a trail ARN, it must be in the following format.</p> <p> <code>arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail</code> </p>',
      }),
    ]),
    S3BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the Amazon S3 bucket designated for publishing log files. See <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create_trail_naming_policy.html">Amazon S3 Bucket Naming Requirements</a>.',
        }),
      ]),
    ),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-find-log-files.html">Finding Your CloudTrail Log Files</a>. The maximum length is 200 characters.',
        }),
      ]),
    ),
    SnsTopicName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.',
        }),
      ]),
    ),
    IncludeGlobalServiceEvents: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the trail is publishing events from global services such as IAM to the log files.',
        }),
      ]),
    ),
    IsMultiRegionTrail: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the trail applies only to the current region or to all regions. The default is false. If the trail exists only in the current region and this value is set to true, shadow trails (replications of the trail) will be created in the other regions. If the trail exists in all regions and this value is set to false, the trail will remain in the region where it was created, and its shadow trails in other regions will be deleted. As a best practice, consider using trails that log events in all regions.',
        }),
      ]),
    ),
    EnableLogFileValidation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether log file validation is enabled. The default is false.</p> <note> <p>When you disable log file integrity validation, the chain of digest files is broken after one hour. CloudTrail does not create digest files for log files that were delivered during a period in which log file integrity validation was disabled. For example, if you enable log file integrity validation at noon on January 1, disable it at noon on January 2, and re-enable it at noon on January 10, digest files will not be created for the log files delivered from noon on January 2 to noon on January 10. The same applies whenever you stop CloudTrail logging or delete a trail.</p> </note>',
        }),
      ]),
    ),
    CloudWatchLogsLogGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs are delivered. You must use a log group that exists in your account.</p> <p>Not required unless you specify <code>CloudWatchLogsRoleArn</code>.</p>',
        }),
      ]),
    ),
    CloudWatchLogsRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group. You must use a role that exists in your account.",
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by "alias/", a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.</p> <p>CloudTrail also supports KMS multi-Region keys. For more information about multi-Region keys, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html">Using multi-Region keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>Examples:</p> <ul> <li> <p>alias/MyAliasName</p> </li> <li> <p>arn:aws:kms:us-east-2:123456789012:alias/MyAliasName</p> </li> <li> <p>arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012</p> </li> <li> <p>12345678-1234-1234-1234-123456789012</p> </li> </ul>',
        }),
      ]),
    ),
    IsOrganizationTrail: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the trail is applied to all accounts in an organization in Organizations, or only for the current Amazon Web Services account. The default is false, and cannot be true unless the call is made on behalf of an Amazon Web Services account that is the management account or delegated administrator account for an organization in Organizations. If the trail is not an organization trail and this is set to <code>true</code>, the trail will be created in all Amazon Web Services accounts that belong to the organization. If the trail is an organization trail and this is set to <code>false</code>, the trail will remain in the current Amazon Web Services account but be deleted from all member accounts in the organization.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateTrailRequest', description: 'Specifies settings to update for the trail.' },
)

export type UpdateTrailRequest = Static<typeof UpdateTrailRequestSchema>

export const QueryResultKeySchema = Type.String({ ref: 'QueryResultKey' })

export type QueryResultKey = Static<typeof QueryResultKeySchema>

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
