import { t } from 'elysia'

export const StringSchema = t.String()

export const OverLimitSchema = t.Unknown()

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const CancelMessageMoveTaskResultSchema = t.Object({
  ApproximateNumberOfMessagesMoved: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const UnsupportedOperationSchema = t.Unknown()

export const MessageNotInflightSchema = t.Unknown()

export const ReceiptHandleIsInvalidSchema = t.Unknown()

export const ChangeMessageVisibilityBatchResultEntrySchema = t.Object(
  { Id: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      'Encloses the <code>Id</code> of an entry in <code> <a>ChangeMessageVisibilityBatch</a>.</code> ',
  },
)

export const ChangeMessageVisibilityBatchResultEntryListSchema = t.Array(
  t.Intersect([ChangeMessageVisibilityBatchResultEntrySchema, t.Unknown()]),
)

export const BooleanSchema = t.Boolean()

export const BatchResultErrorEntrySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    SenderFault: t.Intersect([BooleanSchema, t.Unknown()]),
    Code: t.Intersect([StringSchema, t.Unknown()]),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Gives a detailed description of the result of an action on each entry in the request.',
  },
)

export const BatchResultErrorEntryListSchema = t.Array(
  t.Intersect([BatchResultErrorEntrySchema, t.Unknown()]),
)

export const ChangeMessageVisibilityBatchResultSchema = t.Object(
  {
    Successful: t.Intersect([ChangeMessageVisibilityBatchResultEntryListSchema, t.Unknown()]),
    Failed: t.Intersect([BatchResultErrorEntryListSchema, t.Unknown()]),
  },
  {
    description:
      'For each message in the batch, the response contains a <code> <a>ChangeMessageVisibilityBatchResultEntry</a> </code> tag if the message succeeds or a <code> <a>BatchResultErrorEntry</a> </code> tag if the message fails.',
  },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ChangeMessageVisibilityBatchRequestEntrySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    ReceiptHandle: t.Intersect([StringSchema, t.Unknown()]),
    VisibilityTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Encloses a receipt handle and an entry ID for each message in <code> <a>ChangeMessageVisibilityBatch</a>.</code> ',
  },
)

export const TooManyEntriesInBatchRequestSchema = t.Unknown()

export const EmptyBatchRequestSchema = t.Unknown()

export const BatchEntryIdsNotDistinctSchema = t.Unknown()

export const InvalidBatchEntryIdSchema = t.Unknown()

export const CreateQueueResultSchema = t.Object(
  { QueueUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Returns the <code>QueueUrl</code> attribute of the created queue.' },
)

export const TagValueSchema = t.String()

export const QueueDeletedRecentlySchema = t.Unknown()

export const QueueNameExistsSchema = t.Unknown()

export const InvalidIdFormatSchema = t.Unknown()

export const DeleteMessageBatchResultEntrySchema = t.Object(
  { Id: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      'Encloses the <code>Id</code> of an entry in <code> <a>DeleteMessageBatch</a>.</code> ',
  },
)

export const DeleteMessageBatchResultEntryListSchema = t.Array(
  t.Intersect([DeleteMessageBatchResultEntrySchema, t.Unknown()]),
)

export const DeleteMessageBatchResultSchema = t.Object(
  {
    Successful: t.Intersect([DeleteMessageBatchResultEntryListSchema, t.Unknown()]),
    Failed: t.Intersect([BatchResultErrorEntryListSchema, t.Unknown()]),
  },
  {
    description:
      "For each message in the batch, the response contains a <code> <a>DeleteMessageBatchResultEntry</a> </code> tag if the message is deleted or a <code> <a>BatchResultErrorEntry</a> </code> tag if the message can't be deleted.",
  },
)

export const DeleteMessageBatchRequestEntrySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    ReceiptHandle: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Encloses a receipt handle and an identifier for it.' },
)

export const QueueAttributeMapSchema = t.Record(t.String(), StringSchema)

export const GetQueueAttributesResultSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([QueueAttributeMapSchema, t.Unknown()])) },
  { description: 'A list of returned queue attributes.' },
)

export const QueueAttributeNameSchema = t.UnionEnum(
  [
    'All',
    'Policy',
    'VisibilityTimeout',
    'MaximumMessageSize',
    'MessageRetentionPeriod',
    'ApproximateNumberOfMessages',
    'ApproximateNumberOfMessagesNotVisible',
    'CreatedTimestamp',
    'LastModifiedTimestamp',
    'QueueArn',
    'ApproximateNumberOfMessagesDelayed',
    'DelaySeconds',
    'ReceiveMessageWaitTimeSeconds',
    'RedrivePolicy',
    'FifoQueue',
    'ContentBasedDeduplication',
    'KmsMasterKeyId',
    'KmsDataKeyReusePeriodSeconds',
    'DeduplicationScope',
    'FifoThroughputLimit',
    'RedriveAllowPolicy',
    'SqsManagedSseEnabled',
  ],
  { default: undefined },
)

export const InvalidAttributeNameSchema = t.Unknown()

export const GetQueueUrlResultSchema = t.Object(
  { QueueUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-api-responses.html">Interpreting Responses</a> in the <i>Amazon SQS Developer Guide</i>.',
  },
)

export const QueueDoesNotExistSchema = t.Unknown()

export const QueueUrlListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const TokenSchema = t.String()

export const ListDeadLetterSourceQueuesResultSchema = t.Object(
  {
    queueUrls: t.Intersect([QueueUrlListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { description: 'A list of your dead letter source queues.' },
)

export const ListMessageMoveTasksResultEntrySchema = t.Object(
  {
    TaskHandle: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxNumberOfMessagesPerSecond: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ApproximateNumberOfMessagesMoved: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ApproximateNumberOfMessagesToMove: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartedTimestamp: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Contains the details of a message movement task. ' },
)

export const ListMessageMoveTasksResultEntryListSchema = t.Array(
  t.Intersect([ListMessageMoveTasksResultEntrySchema, t.Unknown()]),
)

export const ListMessageMoveTasksResultSchema = t.Object({
  Results: t.Optional(t.Intersect([ListMessageMoveTasksResultEntryListSchema, t.Unknown()])),
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema)

export const ListQueueTagsResultSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const ListQueuesResultSchema = t.Object(
  {
    QueueUrls: t.Optional(t.Intersect([QueueUrlListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { description: 'A list of your queues.' },
)

export const PurgeQueueInProgressSchema = t.Unknown()

export const MessageSystemAttributeMapSchema = t.Record(t.String(), StringSchema)

export const BinarySchema = t.String()

export const StringListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const BinaryListSchema = t.Array(t.Intersect([BinarySchema, t.Unknown()]))

export const MessageAttributeValueSchema = t.Object(
  {
    StringValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BinaryValue: t.Optional(t.Intersect([BinarySchema, t.Unknown()])),
    StringListValues: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    BinaryListValues: t.Optional(t.Intersect([BinaryListSchema, t.Unknown()])),
    DataType: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The user-specified message attribute value. For string data types, the <code>Value</code> attribute has the same restrictions on the content as the message body. For more information, see <code> <a>SendMessage</a>.</code> </p> <p> <code>Name</code>, <code>type</code>, <code>value</code> and the message body must not be empty or null. All parts of the message attribute, including <code>Name</code>, <code>Type</code>, and <code>Value</code>, are part of the message size restriction (256 KiB or 262,144 bytes).</p>',
  },
)

export const MessageBodyAttributeMapSchema = t.Record(t.String(), MessageAttributeValueSchema)

export const MessageSchema = t.Object(
  {
    MessageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReceiptHandle: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MD5OfBody: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([MessageSystemAttributeMapSchema, t.Unknown()])),
    MD5OfMessageAttributes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessageAttributes: t.Optional(t.Intersect([MessageBodyAttributeMapSchema, t.Unknown()])),
  },
  { description: 'An Amazon SQS message.' },
)

export const MessageListSchema = t.Array(t.Intersect([MessageSchema, t.Unknown()]))

export const ReceiveMessageResultSchema = t.Object(
  { Messages: t.Optional(t.Intersect([MessageListSchema, t.Unknown()])) },
  { description: 'A list of received messages.' },
)

export const MessageAttributeNameSchema = t.String()

export const SendMessageResultSchema = t.Object(
  {
    MD5OfMessageBody: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MD5OfMessageAttributes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MD5OfMessageSystemAttributes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SequenceNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The <code>MD5OfMessageBody</code> and <code>MessageId</code> elements.' },
)

export const MessageSystemAttributeValueSchema = t.Object(
  {
    StringValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BinaryValue: t.Optional(t.Intersect([BinarySchema, t.Unknown()])),
    StringListValues: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    BinaryListValues: t.Optional(t.Intersect([BinaryListSchema, t.Unknown()])),
    DataType: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The user-specified message system attribute value. For string data types, the <code>Value</code> attribute has the same restrictions on the content as the message body. For more information, see <code> <a>SendMessage</a>.</code> </p> <p> <code>Name</code>, <code>type</code>, <code>value</code> and the message body must not be empty or null.</p>',
  },
)

export const InvalidMessageContentsSchema = t.Unknown()

export const SendMessageBatchResultEntrySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    MessageId: t.Intersect([StringSchema, t.Unknown()]),
    MD5OfMessageBody: t.Intersect([StringSchema, t.Unknown()]),
    MD5OfMessageAttributes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MD5OfMessageSystemAttributes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SequenceNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Encloses a <code>MessageId</code> for a successfully-enqueued message in a <code> <a>SendMessageBatch</a>.</code> ',
  },
)

export const SendMessageBatchResultEntryListSchema = t.Array(
  t.Intersect([SendMessageBatchResultEntrySchema, t.Unknown()]),
)

export const SendMessageBatchResultSchema = t.Object(
  {
    Successful: t.Intersect([SendMessageBatchResultEntryListSchema, t.Unknown()]),
    Failed: t.Intersect([BatchResultErrorEntryListSchema, t.Unknown()]),
  },
  {
    description:
      'For each message in the batch, the response contains a <code> <a>SendMessageBatchResultEntry</a> </code> tag if the message succeeds or a <code> <a>BatchResultErrorEntry</a> </code> tag if the message fails.',
  },
)

export const MessageBodySystemAttributeMapSchema = t.Record(
  t.String(),
  MessageSystemAttributeValueSchema,
)

export const SendMessageBatchRequestEntrySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    MessageBody: t.Intersect([StringSchema, t.Unknown()]),
    DelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MessageAttributes: t.Optional(t.Intersect([MessageBodyAttributeMapSchema, t.Unknown()])),
    MessageSystemAttributes: t.Optional(
      t.Intersect([MessageBodySystemAttributeMapSchema, t.Unknown()]),
    ),
    MessageDeduplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessageGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the details of a single Amazon SQS message along with an <code>Id</code>.',
  },
)

export const BatchRequestTooLongSchema = t.Unknown()

export const StartMessageMoveTaskResultSchema = t.Object({
  TaskHandle: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TagKeySchema = t.String()

export const AWSAccountIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const ActionNameListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const AddPermissionRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    Label: t.Intersect([StringSchema, t.Unknown()]),
    AWSAccountIds: t.Intersect([AWSAccountIdListSchema, t.Unknown()]),
    Actions: t.Intersect([ActionNameListSchema, t.Unknown()]),
  },
  { title: 'AddPermissionRequest', description: '<p/>' },
)

export const AttributeNameListSchema = t.Array(t.Intersect([QueueAttributeNameSchema, t.Unknown()]))

export const BoxedIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const CancelMessageMoveTaskRequestSchema = t.Object(
  { TaskHandle: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'CancelMessageMoveTaskRequest' },
)

export const ChangeMessageVisibilityBatchRequestEntryListSchema = t.Array(
  t.Intersect([ChangeMessageVisibilityBatchRequestEntrySchema, t.Unknown()]),
)

export const ChangeMessageVisibilityBatchRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    Entries: t.Intersect([ChangeMessageVisibilityBatchRequestEntryListSchema, t.Unknown()]),
  },
  { title: 'ChangeMessageVisibilityBatchRequest', description: '<p/>' },
)

export const ChangeMessageVisibilityRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    ReceiptHandle: t.Intersect([StringSchema, t.Unknown()]),
    VisibilityTimeout: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { title: 'ChangeMessageVisibilityRequest' },
)

export const CreateQueueRequestSchema = t.Object(
  {
    QueueName: t.Intersect([StringSchema, t.Unknown()]),
    Attributes: t.Optional(t.Intersect([QueueAttributeMapSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateQueueRequest', description: '<p/>' },
)

export const DeleteMessageBatchRequestEntryListSchema = t.Array(
  t.Intersect([DeleteMessageBatchRequestEntrySchema, t.Unknown()]),
)

export const DeleteMessageBatchRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    Entries: t.Intersect([DeleteMessageBatchRequestEntryListSchema, t.Unknown()]),
  },
  { title: 'DeleteMessageBatchRequest', description: '<p/>' },
)

export const DeleteMessageRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    ReceiptHandle: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DeleteMessageRequest', description: '<p/>' },
)

export const DeleteQueueRequestSchema = t.Object(
  { QueueUrl: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteQueueRequest', description: '<p/>' },
)

export const GetQueueAttributesRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    AttributeNames: t.Optional(t.Intersect([AttributeNameListSchema, t.Unknown()])),
  },
  { title: 'GetQueueAttributesRequest', description: '<p/>' },
)

export const GetQueueUrlRequestSchema = t.Object(
  {
    QueueName: t.Intersect([StringSchema, t.Unknown()]),
    QueueOwnerAWSAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetQueueUrlRequest', description: '<p/>' },
)

export const ListDeadLetterSourceQueuesRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  { title: 'ListDeadLetterSourceQueuesRequest', description: '<p/>' },
)

export const ListMessageMoveTasksRequestSchema = t.Object(
  {
    SourceArn: t.Intersect([StringSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'ListMessageMoveTasksRequest' },
)

export const ListQueueTagsRequestSchema = t.Object(
  { QueueUrl: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'ListQueueTagsRequest' },
)

export const ListQueuesRequestSchema = t.Object(
  {
    QueueNamePrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  { title: 'ListQueuesRequest', description: '<p/>' },
)

export const MessageAttributeNameListSchema = t.Array(
  t.Intersect([MessageAttributeNameSchema, t.Unknown()]),
)

export const MessageSystemAttributeNameSchema = t.UnionEnum(
  [
    'SenderId',
    'SentTimestamp',
    'ApproximateReceiveCount',
    'ApproximateFirstReceiveTimestamp',
    'SequenceNumber',
    'MessageDeduplicationId',
    'MessageGroupId',
    'AWSTraceHeader',
    'DeadLetterQueueSourceArn',
  ],
  { default: undefined },
)

export const MessageSystemAttributeNameForSendsSchema = t.Literal('AWSTraceHeader')

export const PurgeQueueRequestSchema = t.Object(
  { QueueUrl: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'PurgeQueueRequest', description: '<p/>' },
)

export const ReceiveMessageRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    AttributeNames: t.Optional(t.Intersect([AttributeNameListSchema, t.Unknown()])),
    MessageAttributeNames: t.Optional(t.Intersect([MessageAttributeNameListSchema, t.Unknown()])),
    MaxNumberOfMessages: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VisibilityTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    WaitTimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ReceiveRequestAttemptId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ReceiveMessageRequest', description: '<p/>' },
)

export const RemovePermissionRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    Label: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RemovePermissionRequest', description: '<p/>' },
)

export const SendMessageBatchRequestEntryListSchema = t.Array(
  t.Intersect([SendMessageBatchRequestEntrySchema, t.Unknown()]),
)

export const SendMessageBatchRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    Entries: t.Intersect([SendMessageBatchRequestEntryListSchema, t.Unknown()]),
  },
  { title: 'SendMessageBatchRequest', description: '<p/>' },
)

export const SendMessageRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    MessageBody: t.Intersect([StringSchema, t.Unknown()]),
    DelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MessageAttributes: t.Optional(t.Intersect([MessageBodyAttributeMapSchema, t.Unknown()])),
    MessageSystemAttributes: t.Optional(
      t.Intersect([MessageBodySystemAttributeMapSchema, t.Unknown()]),
    ),
    MessageDeduplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MessageGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'SendMessageRequest', description: '<p/>' },
)

export const SetQueueAttributesRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    Attributes: t.Intersect([QueueAttributeMapSchema, t.Unknown()]),
  },
  { title: 'SetQueueAttributesRequest', description: '<p/>' },
)

export const StartMessageMoveTaskRequestSchema = t.Object(
  {
    SourceArn: t.Intersect([StringSchema, t.Unknown()]),
    DestinationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxNumberOfMessagesPerSecond: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'StartMessageMoveTaskRequest' },
)

export const TagKeyListSchema = t.Array(t.Intersect([TagKeySchema, t.Unknown()]))

export const TagQueueRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Intersect([TagMapSchema, t.Unknown()]),
  },
  { title: 'TagQueueRequest' },
)

export const UntagQueueRequestSchema = t.Object(
  {
    QueueUrl: t.Intersect([StringSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagQueueRequest' },
)
