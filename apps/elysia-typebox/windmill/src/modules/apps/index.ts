import { Elysia } from 'elysia'
import { AppsModel } from './model'

export const apps = new Elysia()
  .get('/apps/hub/list', () => { throw new Error('Not implemented') }, {
    response: { 200: AppsModel.listHubAppsResponse200 },
    detail: { tags: ['app'], summary: 'list all hub apps', operationId: 'listHubApps' },
  })
  .get('/apps/hub/get/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.getHubAppByIdParams,
    response: { 200: AppsModel.getHubAppByIdResponse200 },
    detail: { tags: ['app'], summary: 'get hub app by id', operationId: 'getHubAppById' },
  })
  .get('/apps/hub/get_raw/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.getHubRawAppByIdParams,
    response: { 200: AppsModel.getHubRawAppByIdResponse200 },
    detail: { tags: ['app'], summary: 'get hub raw app by id', operationId: 'getHubRawAppById' },
  })
