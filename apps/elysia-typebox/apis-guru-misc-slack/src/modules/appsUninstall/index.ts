import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AppsUninstallModel } from './model'

export const appsUninstall = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/apps.uninstall', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsUninstallModel.apps_uninstallQuery,
    response: {
      200: AppsUninstallModel.apps_uninstallResponse200,
      default: AppsUninstallModel.apps_uninstallResponsedefault,
    },
    detail: {
      tags: ['apps'],
      description: 'Uninstalls your app from a workspace.',
      operationId: 'apps_uninstall',
      security: [{ slackAuth: ['none'] }],
    },
  })
