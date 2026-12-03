import { Elysia } from 'elysia'
import { AppSchema, AppIconsSchema, AppListSchema } from '../../components/schemas'
import { AppsModel } from './model'

export const apps = new Elysia()
  .model({ App: AppSchema, AppIcons: AppIconsSchema, AppList: AppListSchema })
  .get('/apps', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.driveAppsListQuery,
    response: { 200: 'AppList' },
    detail: {
      tags: ['apps'],
      description: "Lists a user's installed apps.",
      operationId: 'drive.apps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.apps.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.apps.readonly'],
        },
      ],
    },
  })
  .get('/apps/:appId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.driveAppsGetParams,
    query: AppsModel.driveAppsGetQuery,
    response: { 200: 'App' },
    detail: {
      tags: ['apps'],
      description: 'Gets a specific app.',
      operationId: 'drive.apps.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.apps.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.apps.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
