import { Elysia } from 'elysia'
import { GroupsSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ Groups: GroupsSchema })
  .get('/:groupUniqueId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RootModel.groupsSettingsGroupsGetParams,
    query: RootModel.groupsSettingsGroupsGetQuery,
    response: { 200: 'Groups' },
    detail: {
      tags: ['groups'],
      description: 'Gets one resource by id.',
      operationId: 'groupsSettings.groups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.groups.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.groups.settings'],
        },
      ],
    },
  })
  .put('/:groupUniqueId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.groupsSettingsGroupsUpdateParams,
    query: RootModel.groupsSettingsGroupsUpdateQuery,
    body: 'Groups',
    response: { 200: 'Groups' },
    detail: {
      tags: ['groups'],
      description: 'Updates an existing resource.',
      operationId: 'groupsSettings.groups.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.groups.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.groups.settings'],
        },
      ],
    },
  })
  .patch('/:groupUniqueId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.groupsSettingsGroupsPatchParams,
    query: RootModel.groupsSettingsGroupsPatchQuery,
    body: 'Groups',
    response: { 200: 'Groups' },
    detail: {
      tags: ['groups'],
      description: 'Updates an existing resource. This method supports patch semantics.',
      operationId: 'groupsSettings.groups.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.groups.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.groups.settings'],
        },
      ],
    },
  })
