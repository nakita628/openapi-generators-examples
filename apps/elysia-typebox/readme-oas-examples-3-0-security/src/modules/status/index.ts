import { Elysia, t } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia().post('/status/401', () => { throw new Error('Not implemented') }, {
  response: { 401: t.Void() },
  detail: {
    tags: ['Other'],
    summary: 'Forced invalid authentication',
    description:
      'This endpoint requires an authentication header but making any request to it will forcefully return a 401 status code for invalid auth.',
    operationId: 'postStatus401',
    security: [{ apiKey_header: [] }],
  },
})
