import { Elysia } from 'elysia'
import {
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  ObjsResourcesSchema,
  ObjsScopesSchema,
} from '../../components/schemas'
import { AppsPermissionsInfoModel } from './model'

export const appsPermissionsInfo = new Elysia()
  .model({
    DefsChannel: DefsChannelSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsTeam: DefsTeamSchema,
    ObjsResources: ObjsResourcesSchema,
    ObjsScopes: ObjsScopesSchema,
  })
  .get('/apps.permissions.info', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsPermissionsInfoModel.apps_permissions_infoQuery,
    response: {
      200: AppsPermissionsInfoModel.apps_permissions_infoResponse200,
      default: AppsPermissionsInfoModel.apps_permissions_infoResponsedefault,
    },
    detail: {
      tags: ['apps.permissions', 'apps'],
      description: 'Returns list of permissions this app has on a team.',
      operationId: 'apps_permissions_info',
      security: [{ slackAuth: ['none'] }],
    },
  })
