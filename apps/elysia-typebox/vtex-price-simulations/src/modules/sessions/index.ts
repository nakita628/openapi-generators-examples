import { Elysia } from 'elysia'
import { SessionsModel } from './model'

export const sessions = new Elysia().post('/sessions', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: SessionsModel.postSessionsHeaders,
  body: SessionsModel.postSessionsBody,
  response: { 200: SessionsModel.postSessionsResponse200 },
  detail: {
    tags: ['Session Management'],
    summary: 'Update Order Configuration',
    description:
      'Updates the Order Configuration. You should use this route every time you edit a configuration value',
    operationId: 'postSessions',
  },
})
