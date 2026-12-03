import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChangeMessageVisibilityBatchRequestEntrySchema,
  DeleteMessageBatchRequestEntrySchema,
  MessageAttributeNameSchema,
  MessageAttributeValueSchema,
  MessageSystemAttributeValueSchema,
  QueueAttributeNameSchema,
  SendMessageBatchRequestEntrySchema,
  StringSchema,
  TagKeySchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAccountNumberQueueNameActionAddPermission: t.procedure
    .input(
      type({
        Label: 'string',
        AWSAccountIds: type(type(StringSchema).and('unknown')).array(),
        Actions: type(type(StringSchema).and('unknown')).array(),
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'AddPermission'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionChangeMessageVisibility: t.procedure
    .input(
      type({
        ReceiptHandle: 'string',
        VisibilityTimeout: 'number.integer',
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'ChangeMessageVisibility'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionChangeMessageVisibilityBatch: t.procedure
    .input(
      type({
        Entries: type(type(ChangeMessageVisibilityBatchRequestEntrySchema).and('unknown')).array(),
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'ChangeMessageVisibilityBatch'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteMessage: t.procedure
    .input(
      type({
        ReceiptHandle: 'string',
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'DeleteMessage'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteMessageBatch: t.procedure
    .input(
      type({
        Entries: type(type(DeleteMessageBatchRequestEntrySchema).and('unknown')).array(),
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'DeleteMessageBatch'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteQueue: t.procedure
    .input(
      type({
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'DeleteQueue'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionGetQueueAttributes: t.procedure
    .input(
      type({
        'AttributeNames?': type(type(QueueAttributeNameSchema).and('unknown')).array(),
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'GetQueueAttributes'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionListDeadLetterSourceQueues: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'MaxResults?': 'number.integer',
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'ListDeadLetterSourceQueues'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionListQueueTags: t.procedure
    .input(
      type({
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'ListQueueTags'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionPurgeQueue: t.procedure
    .input(
      type({
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'PurgeQueue'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionReceiveMessage: t.procedure
    .input(
      type({
        'AttributeNames?': type(type(QueueAttributeNameSchema).and('unknown')).array(),
        'MessageAttributeNames?': type(type(MessageAttributeNameSchema).and('unknown')).array(),
        'MaxNumberOfMessages?': 'number.integer',
        'VisibilityTimeout?': 'number.integer',
        'WaitTimeSeconds?': 'number.integer',
        'ReceiveRequestAttemptId?': 'string',
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'ReceiveMessage'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionRemovePermission: t.procedure
    .input(
      type({
        Label: 'string',
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'RemovePermission'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSendMessage: t.procedure
    .input(
      type({
        MessageBody: 'string',
        'DelaySeconds?': 'number.integer',
        'MessageAttribute?': type({ '[string]': MessageAttributeValueSchema }),
        'MessageSystemAttribute?': type({ '[string]': MessageSystemAttributeValueSchema }),
        'MessageDeduplicationId?': 'string',
        'MessageGroupId?': 'string',
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'SendMessage'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSendMessageBatch: t.procedure
    .input(
      type({
        Entries: type(type(SendMessageBatchRequestEntrySchema).and('unknown')).array(),
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'SendMessageBatch'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSetQueueAttributes: t.procedure
    .input(
      type({
        Attribute: type({ '[string]': StringSchema }),
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'SetQueueAttributes'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionTagQueue: t.procedure
    .input(
      type({
        Tags: type({ '[string]': TagValueSchema }),
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'TagQueue'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionUntagQueue: t.procedure
    .input(
      type({
        TagKeys: type(type(TagKeySchema).and('unknown')).array(),
        AccountNumber: 'number.integer',
        QueueName: 'string',
        Action: "'UntagQueue'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
