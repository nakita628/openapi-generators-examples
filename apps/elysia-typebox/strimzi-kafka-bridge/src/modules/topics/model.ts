import { t, type UnwrapSchema } from 'elysia'

export const TopicsModel = {
  getTopicParams: t.Object({ topicname: t.String() }),
  sendParams: t.Object({ topicname: t.String() }),
  sendQuery: t.Object({ async: t.Optional(t.Boolean()) }),
  listPartitionsParams: t.Object({ topicname: t.String() }),
  getPartitionParams: t.Object({
    topicname: t.String(),
    partitionid: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
  sendToPartitionParams: t.Object({
    topicname: t.String(),
    partitionid: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
  sendToPartitionQuery: t.Object({ async: t.Optional(t.Boolean()) }),
  getOffsetsParams: t.Object({
    topicname: t.String(),
    partitionid: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
} as const

export type TopicsModel = { [k in keyof typeof TopicsModel]: UnwrapSchema<(typeof TopicsModel)[k]> }
