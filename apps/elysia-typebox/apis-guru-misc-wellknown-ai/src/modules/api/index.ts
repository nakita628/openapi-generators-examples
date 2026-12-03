import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia().get('/api/plugins', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: [],
    description:
      'Returns a list of Wellknown ai-plugins json objects from the Wellknown ai-plugins registry.',
    operationId: 'getApiPlugins',
  },
})
