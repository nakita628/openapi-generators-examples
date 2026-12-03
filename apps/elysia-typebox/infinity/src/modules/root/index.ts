import { Elysia } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', () => { throw new Error('Not implemented') }, {
  response: { 200: RootModel.redirect__getResponse200 },
  detail: { tags: [], summary: 'Redirect', operationId: 'redirect__get' },
})
