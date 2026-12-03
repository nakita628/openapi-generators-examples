import { Hono } from 'hono'
import {
  getTopicsHandler,
  getTopicsTopicnameHandler,
  postTopicsTopicnameHandler,
  getTopicsTopicnamePartitionsHandler,
  getTopicsTopicnamePartitionsPartitionidHandler,
  postTopicsTopicnamePartitionsPartitionidHandler,
  getTopicsTopicnamePartitionsPartitionidOffsetsHandler,
} from '../routes'

export const topicsHandler = new Hono()
  .get(
    '/topics',
    getTopicsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/topics/:topicname',
    getTopicsTopicnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/topics/:topicname',
    postTopicsTopicnameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/topics/:topicname/partitions',
    getTopicsTopicnamePartitionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/topics/:topicname/partitions/:partitionid',
    getTopicsTopicnamePartitionsPartitionidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/topics/:topicname/partitions/:partitionid',
    postTopicsTopicnamePartitionsPartitionidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/topics/:topicname/partitions/:partitionid/offsets',
    getTopicsTopicnamePartitionsPartitionidOffsetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
