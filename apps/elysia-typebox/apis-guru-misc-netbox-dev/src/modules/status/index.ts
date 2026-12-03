import { Elysia, t } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia().get('/status', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['status'],
    description:
      "A lightweight read-only endpoint for conveying NetBox's current operational status.",
    operationId: 'status_list',
  },
})
