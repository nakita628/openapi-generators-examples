import { Elysia } from 'elysia'
import { GroupsSchema } from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({ Groups: GroupsSchema })
  .post('/groups/v1/groups/:groupId/archive', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.groupsmigrationArchiveInsertParams,
    query: GroupsModel.groupsmigrationArchiveInsertQuery,
    response: { 200: 'Groups' },
    detail: {
      tags: ['archive'],
      description: 'Inserts a new mail into the archive of the Google group.',
      operationId: 'groupsmigration.archive.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.groups.migration'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.groups.migration'],
        },
      ],
    },
  })
