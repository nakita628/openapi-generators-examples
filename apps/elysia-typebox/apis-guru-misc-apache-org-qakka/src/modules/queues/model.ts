import { t, type UnwrapSchema } from 'elysia'

export const QueuesModel = {
  deleteQueueParams: t.Object({ queueName: t.String() }),
  deleteQueueQuery: t.Object({ confirm: t.Optional(t.Boolean({ default: false })) }),
  getQueueConfigParams: t.Object({ queueName: t.String() }),
  updateQueueConfigParams: t.Object({ queueName: t.String() }),
  getMessageDataParams: t.Object({ queueName: t.String(), queueMessageId: t.String() }),
  getNextMessagesParams: t.Object({ queueName: t.String() }),
  getNextMessagesQuery: t.Object({ count: t.Optional(t.String({ default: '1' })) }),
  sendMessageBinaryParams: t.Object({ queueName: t.String() }),
  sendMessageBinaryQuery: t.Object({
    regions: t.Optional(t.String()),
    delay: t.Optional(t.String()),
    expiration: t.Optional(t.String()),
    contentType: t.String(),
  }),
  sendMessageBinaryBody: t.Array(t.String({ format: 'byte' })),
  ackMessageParams: t.Object({ queueName: t.String(), queueMessageId: t.String() }),
} as const

export type QueuesModel = { [k in keyof typeof QueuesModel]: UnwrapSchema<(typeof QueuesModel)[k]> }
