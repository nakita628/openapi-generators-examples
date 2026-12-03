import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { NewTopicSchema } from '../components'

export const adminHandler = new Hono().post(
  '/admin/topics',
  describeRoute({
    tags: ['Topics'],
    description: 'Creates a topic with given name, partitions count, and replication factor.',
    operationId: 'createTopic',
    responses: { '201': { description: 'Created.' } },
  }),
  validator('json', Schema.toStandardSchemaV1(NewTopicSchema)),
  (c) => { throw new Error('Not implemented') },
)
