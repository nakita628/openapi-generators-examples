import { Elysia } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', () => { throw new Error('Not implemented') }, {
  response: { 200: RootModel.server_infoResponse200 },
  detail: { tags: ['Utilities'], operationId: 'server_info' },
})
