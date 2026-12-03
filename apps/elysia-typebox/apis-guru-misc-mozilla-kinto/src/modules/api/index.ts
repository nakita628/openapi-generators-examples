import { Elysia } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia().get('/__api__', () => { throw new Error('Not implemented') }, {
  response: { 200: ApiModel.get_openapi_specResponse200 },
  detail: { tags: ['Utilities'], operationId: 'get_openapi_spec' },
})
