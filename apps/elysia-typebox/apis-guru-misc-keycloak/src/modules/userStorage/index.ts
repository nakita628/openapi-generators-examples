import { Elysia, t } from 'elysia'
import { SynchronizationResultSchema } from '../../components/schemas'
import { UserStorageModel } from './model'

export const userStorage = new Elysia()
  .model({ SynchronizationResult: SynchronizationResultSchema })
  .get('/:realm/user-storage/:parentId/name', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserStorageModel.getByRealmUserStorageByParentIdNameParams,
    response: { '2XX': UserStorageModel.getByRealmUserStorageByParentIdNameResponse2XX },
    detail: {
      tags: ['User Storage Provider'],
      summary:
        'Need this for admin console to display simple name of provider when displaying user detail   KEYCLOAK-4328',
      operationId: 'getByRealmUserStorageByParentIdName',
    },
  })
  .post('/:realm/user-storage/:parentId/remove-imported-users', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserStorageModel.postByRealmUserStorageByParentIdRemoveImportedUsersParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['User Storage Provider'],
      summary: 'Remove imported users',
      operationId: 'postByRealmUserStorageByParentIdRemoveImportedUsers',
    },
  })
  .post('/:realm/user-storage/:parentId/sync', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserStorageModel.postByRealmUserStorageByParentIdSyncParams,
    query: UserStorageModel.postByRealmUserStorageByParentIdSyncQuery,
    response: { '2XX': 'SynchronizationResult' },
    detail: {
      tags: ['User Storage Provider'],
      summary:
        'Trigger sync of users   Action can be "triggerFullSync" or "triggerChangedUsersSync"',
      operationId: 'postByRealmUserStorageByParentIdSync',
    },
  })
  .post('/:realm/user-storage/:parentId/unlink-users', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserStorageModel.postByRealmUserStorageByParentIdUnlinkUsersParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['User Storage Provider'],
      summary: 'Unlink imported users from a storage provider',
      operationId: 'postByRealmUserStorageByParentIdUnlinkUsers',
    },
  })
  .post('/:realm/user-storage/:parentId/mappers/:id/sync', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserStorageModel.postByRealmUserStorageByParentIdMappersByIdSyncParams,
    query: UserStorageModel.postByRealmUserStorageByParentIdMappersByIdSyncQuery,
    response: { '2XX': 'SynchronizationResult' },
    detail: {
      tags: ['User Storage Provider'],
      summary:
        'Trigger sync of mapper data related to ldap mapper (roles, groups, …​)   direction is "fedToKeycloak" or "keycloakToFed"',
      operationId: 'postByRealmUserStorageByParentIdMappersByIdSync',
    },
  })
