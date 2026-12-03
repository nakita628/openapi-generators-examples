import { Elysia, t } from 'elysia'
import { TestModel } from './model'

export const test = new Elysia()
  .post('/test/sync', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Test synchronization on a random connection.',
      description: 'It can be used to test receiving data on your webhooks.<br><br>',
      operationId: 'postTestSync',
    },
  })
  .post('/test/webhooks', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Administration'],
      summary: 'Test synchronization on a random connection.',
      description: 'It can be used to test receiving data on your webhooks.<br><br>',
      operationId: 'postTestWebhooks',
    },
  })
