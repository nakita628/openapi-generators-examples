import { Elysia } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', () => { throw new Error('Not implemented') }, {
  response: { 200: RootModel.pingResponse200 },
  detail: { tags: [], description: 'Simple status check', operationId: 'ping' },
})
