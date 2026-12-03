import { Elysia, t } from 'elysia'
import { VersionResponseSchema } from '../../components/schemas'
import { InfoModel } from './model'

export const info = new Elysia()
  .model({ VersionResponse: VersionResponseSchema })
  .get('/info/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VersionResponse', 401: t.Void() },
    detail: {
      tags: ['Info'],
      summary: 'Show version info',
      description: 'Show version info',
      operationId: 'getVersion',
      security: [{ ApiKeyAuth: [] }],
    },
  })
