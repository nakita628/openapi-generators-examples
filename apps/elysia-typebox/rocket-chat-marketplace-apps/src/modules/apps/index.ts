import { Elysia } from 'elysia'
import { AppsModel } from './model'

export const apps = new Elysia()
  .get('/apps/count', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppsModel.getAppsCountHeaders,
    response: { 200: AppsModel.getAppsCountResponse200, 401: AppsModel.getAppsCountResponse401 },
    detail: {
      tags: ['Manage Apps'],
      summary: 'Get Apps Count',
      description:
        'Get a total count of apps in your workspace including private and public apps.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0     | Added       |',
      operationId: 'get-apps-count',
    },
  })
  .get('/apps/buildExternalAppRequest', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppsModel.getAppsBuildExternalAppRequestHeaders,
    response: {
      200: AppsModel.getAppsBuildExternalAppRequestResponse200,
      401: AppsModel.getAppsBuildExternalAppRequestResponse401,
    },
    detail: {
      tags: ['Manage Apps'],
      summary: 'Generate External App Request Form',
      description:
        'Build an external app request form. This endpoint returns a link that workspace users can use to request an app externally without being in Rocket.Chat. ',
      operationId: 'get-apps-buildExternalAppRequest',
    },
  })
