import { Elysia, t } from 'elysia'
import { AppEntitySchema } from '../../components/schemas'
import { AppsModel } from './model'

export const apps = new Elysia()
  .model({ AppEntity: AppEntitySchema })
  .get('/apps', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.GetAppsQuery,
    response: {
      200: AppsModel.GetAppsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['apps'],
      summary: 'List Apps',
      description: 'List Apps',
      operationId: 'GetApps',
    },
  })
