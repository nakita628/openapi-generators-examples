import { Elysia, t } from 'elysia'
import { PublickeyModel } from './model'

export const publickey = new Elysia().get('/publickey', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Administration'],
    summary: 'Get public encryption key of the API.',
    operationId: 'getPublickey',
  },
})
