import { Elysia, t } from 'elysia'
import { VersionInfoSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ VersionInfo: VersionInfoSchema })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VersionInfo', '4XX': t.Void() },
    detail: {
      tags: ['Service'],
      summary: 'Returns information about the running Qdrant instance',
      description:
        'Returns information about the running Qdrant instance like version and commit id',
      operationId: 'root',
    },
  })
