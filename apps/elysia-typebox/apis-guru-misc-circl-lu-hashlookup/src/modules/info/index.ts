import { Elysia, t } from 'elysia'
import { InfoModel } from './model'

export const info = new Elysia().get('/info', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['default'],
    description: 'Info about the hashlookup database',
    operationId: 'get_info',
  },
})
