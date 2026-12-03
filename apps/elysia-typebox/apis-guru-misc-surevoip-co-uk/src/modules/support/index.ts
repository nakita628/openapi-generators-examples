import { Elysia, t } from 'elysia'
import { SupportModel } from './model'

export const support = new Elysia().post('/support/echo', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['echo'],
    summary: 'Return your POSTed data for testing',
    operationId: 'postSupportEcho',
  },
})
