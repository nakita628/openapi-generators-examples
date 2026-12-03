import { Elysia } from 'elysia'
import { DebugModel } from './model'

export const debug = new Elysia().get('/debug', () => { throw new Error('Not implemented') }, {
  response: { 200: DebugModel.debugResponse200 },
  detail: {
    tags: ['debug'],
    summary: 'Print debugging information',
    description: 'Print debugging information',
    operationId: 'debug',
  },
})
