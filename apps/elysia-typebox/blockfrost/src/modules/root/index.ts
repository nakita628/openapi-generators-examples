import { Elysia } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', () => { throw new Error('Not implemented') }, {
  response: {
    200: RootModel.getResponse200,
    400: RootModel.getResponse400,
    403: RootModel.getResponse403,
    418: RootModel.getResponse418,
    429: RootModel.getResponse429,
    500: RootModel.getResponse500,
  },
  detail: {
    tags: ['Health'],
    summary: 'Root endpoint',
    description: 'Root endpoint has no other function than to point end users to documentation.\n',
    operationId: 'get',
  },
})
