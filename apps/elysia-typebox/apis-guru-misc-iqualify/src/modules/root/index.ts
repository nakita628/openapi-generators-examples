import { Elysia } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', () => { throw new Error('Not implemented') }, {
  response: { 200: RootModel.getResponse200 },
  detail: {
    tags: ['API info'],
    summary: 'List supported endpoints URLs',
    description: 'Responds with all supported endpoints URLs for v2 version.',
    operationId: 'get',
  },
})
