import { t, type UnwrapSchema } from 'elysia'

export const ActionReceivemessageModel = {
  GET_ReceiveMessageParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_ReceiveMessageQuery: t.Object({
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
    MessageAttributeNames: t.Optional(t.Array(t.String())),
    MaxNumberOfMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    VisibilityTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    WaitTimeSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ReceiveRequestAttemptId: t.Optional(t.String()),
    Action: t.Literal('ReceiveMessage'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_ReceiveMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReceiveMessageQuery: t.Object({
    Action: t.Literal('ReceiveMessage'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_ReceiveMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReceivemessageModel = {
  [k in keyof typeof ActionReceivemessageModel]: UnwrapSchema<(typeof ActionReceivemessageModel)[k]>
}
