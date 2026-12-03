import { Elysia, t } from 'elysia'
import {
  ErrorMessageSchema,
  GraphErrorSchema,
  OAuth2PermissionGrantSchema,
  OAuth2PermissionGrantListResultSchema,
  OdataErrorSchema,
} from '../../components/schemas'
import { Oauth2permissiongrantsModel } from './model'

export const oauth2permissiongrants = new Elysia()
  .model({
    ErrorMessage: ErrorMessageSchema,
    GraphError: GraphErrorSchema,
    OAuth2PermissionGrant: OAuth2PermissionGrantSchema,
    OAuth2PermissionGrantListResult: OAuth2PermissionGrantListResultSchema,
    OdataError: OdataErrorSchema,
  })
  .get('/:tenantID/oauth2PermissionGrants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Oauth2permissiongrantsModel.OAuth2PermissionGrant_ListParams,
    query: Oauth2permissiongrantsModel.OAuth2PermissionGrant_ListQuery,
    response: { 200: 'OAuth2PermissionGrantListResult' },
    detail: {
      tags: ['OAuth2PermissionGrant_List'],
      description: 'Queries OAuth2 permissions grants for the relevant SP ObjectId of an app.',
      operationId: 'OAuth2PermissionGrant_List',
    },
  })
  .post('/:tenantID/oauth2PermissionGrants', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: Oauth2permissiongrantsModel.OAuth2PermissionGrant_CreateParams,
    query: Oauth2permissiongrantsModel.OAuth2PermissionGrant_CreateQuery,
    body: 'OAuth2PermissionGrant',
    response: { 201: 'OAuth2PermissionGrant' },
    detail: {
      tags: ['OAuth2PermissionGrant_Create'],
      description: 'Grants OAuth2 permissions for the relevant resource Ids of an app.',
      operationId: 'OAuth2PermissionGrant_Create',
    },
  })
  .delete('/:tenantID/oauth2PermissionGrants/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Oauth2permissiongrantsModel.OAuth2PermissionGrant_DeleteParams,
    query: Oauth2permissiongrantsModel.OAuth2PermissionGrant_DeleteQuery,
    response: { 204: t.Void(), default: 'GraphError' },
    detail: {
      tags: ['OAuth2PermissionGrant_delete'],
      description: 'Delete a OAuth2 permission grant for the relevant resource Ids of an app.',
      operationId: 'OAuth2PermissionGrant_Delete',
    },
  })
