import { Elysia, t } from 'elysia'
import { DenyModel } from './model'

export const deny = new Elysia().get('/deny', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Response formats'],
    summary: 'Returns page denied by robots.txt rules.',
    operationId: 'getDeny',
  },
})
