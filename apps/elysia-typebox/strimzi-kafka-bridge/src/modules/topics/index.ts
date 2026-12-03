import { Elysia, t } from 'elysia'
import { TopicsModel } from './model'

export const topics = new Elysia()
  .get('/topics', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Topics'],
      description: 'Retrieves a list of all topics.',
      operationId: 'listTopics',
    },
  })
  .get('/topics/:topicname', ({ params }) => { throw new Error('Not implemented') }, {
    params: TopicsModel.getTopicParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Topics'],
      description: 'Retrieves the metadata about a given topic.',
      operationId: 'getTopic',
    },
  })
  .post('/topics/:topicname', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TopicsModel.sendParams,
    query: TopicsModel.sendQuery,
    response: { 200: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Topics', 'Producer'],
      description:
        'Sends one or more records to a given topic, optionally specifying a partition, key, or both.',
      operationId: 'send',
    },
  })
  .get('/topics/:topicname/partitions', ({ params }) => { throw new Error('Not implemented') }, {
    params: TopicsModel.listPartitionsParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Topics'],
      description: 'Retrieves a list of partitions for the topic.',
      operationId: 'listPartitions',
    },
  })
  .get('/topics/:topicname/partitions/:partitionid', ({ params }) => { throw new Error('Not implemented') }, {
    params: TopicsModel.getPartitionParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Topics'],
      description: 'Retrieves partition metadata for the topic partition.',
      operationId: 'getPartition',
    },
  })
  .post('/topics/:topicname/partitions/:partitionid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TopicsModel.sendToPartitionParams,
    query: TopicsModel.sendToPartitionQuery,
    response: { 200: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Topics', 'Producer'],
      description:
        'Sends one or more records to a given topic partition, optionally specifying a key.',
      operationId: 'sendToPartition',
    },
  })
  .get('/topics/:topicname/partitions/:partitionid/offsets', ({ params }) => { throw new Error('Not implemented') }, {
    params: TopicsModel.getOffsetsParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Topics'],
      description: 'Retrieves a summary of the offsets for the topic partition.',
      operationId: 'getOffsets',
    },
  })
