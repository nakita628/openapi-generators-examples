import { Elysia, t } from 'elysia'
import { OrgsModel } from './model'

export const orgs = new Elysia().get('/orgs', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Organizations'],
    summary: 'List all the organizations a user belongs to',
    operationId: 'List all the organizations a user belongs to',
  },
})
