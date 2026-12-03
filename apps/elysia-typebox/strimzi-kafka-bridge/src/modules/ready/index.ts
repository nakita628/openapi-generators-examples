import { Elysia, t } from 'elysia'
import { ReadyModel } from './model'

export const ready = new Elysia().get('/ready', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 500: t.Void() },
  detail: {
    tags: [],
    description: 'Check if the bridge is ready and can accept requests.',
    operationId: 'ready',
  },
})
