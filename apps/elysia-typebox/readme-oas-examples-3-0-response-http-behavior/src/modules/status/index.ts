import { Elysia, t } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia()
  .get('/status/302', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: [],
      summary: 'Redirect',
      description: 'Returns a `302 Found` status',
      operationId: 'redirect',
      security: [{ api_key: [] }],
    },
  })
  .get('/status/204', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: [],
      summary: 'No content',
      description: 'Returns a `204 No Content` with no body',
      operationId: 'nocontent',
      security: [{ api_key: [] }],
    },
  })
