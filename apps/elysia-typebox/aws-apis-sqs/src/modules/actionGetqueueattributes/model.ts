import { t, type UnwrapSchema } from 'elysia'

export const ActionGetqueueattributesModel = {
  GET_GetQueueAttributesParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_GetQueueAttributesQuery: t.Object({
    AttributeNames: t.Optional(
      t.Array(
        t.UnionEnum(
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
        ),
      ),
    ),
    Action: t.Literal('GetQueueAttributes'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_GetQueueAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetQueueAttributesQuery: t.Object({
    Action: t.Literal('GetQueueAttributes'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_GetQueueAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetqueueattributesModel = {
  [k in keyof typeof ActionGetqueueattributesModel]: UnwrapSchema<
    (typeof ActionGetqueueattributesModel)[k]
  >
}
