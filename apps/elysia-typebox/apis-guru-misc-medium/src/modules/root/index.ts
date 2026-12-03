import { Elysia } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', () => { throw new Error('Not implemented') }, {
  response: { 200: RootModel.getResponse200 },
  detail: {
    tags: ['Welcome'],
    summary: 'Get Welcome',
    description: '**Test Endpoint**\nReturns the information about the Medium API\n',
    operationId: 'get',
  },
})
