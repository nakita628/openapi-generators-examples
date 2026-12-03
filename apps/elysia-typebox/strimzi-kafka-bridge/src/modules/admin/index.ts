import { Elysia, t } from 'elysia'
import { AdminModel } from './model'

export const admin = new Elysia().post('/admin/topics', () => { throw new Error('Not implemented') }, {
  response: { 201: t.Void() },
  detail: {
    tags: ['Topics'],
    description: 'Creates a topic with given name, partitions count, and replication factor.',
    operationId: 'createTopic',
  },
})
