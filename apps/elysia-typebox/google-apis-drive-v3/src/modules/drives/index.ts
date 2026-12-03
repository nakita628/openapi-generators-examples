import { Elysia, t } from 'elysia'
import { DriveSchema, DriveListSchema } from '../../components/schemas'
import { DrivesModel } from './model'

export const drives = new Elysia()
  .model({ Drive: DriveSchema, DriveList: DriveListSchema })
  .get('/drives', ({ query }) => { throw new Error('Not implemented') }, {
    query: DrivesModel.driveDrivesListQuery,
    response: { 200: 'DriveList' },
    detail: {
      tags: ['drives'],
      description:
        " Lists the user's shared drives. This method accepts the `q` parameter, which is a search query combining one or more search terms. For more information, see the [Search for shared drives](/drive/api/guides/search-shareddrives) guide.",
      operationId: 'drive.drives.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .post('/drives', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DrivesModel.driveDrivesCreateQuery,
    body: 'Drive',
    response: { 200: 'Drive' },
    detail: {
      tags: ['drives'],
      description: 'Creates a shared drive.',
      operationId: 'drive.drives.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
    },
  })
  .get('/drives/:driveId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DrivesModel.driveDrivesGetParams,
    query: DrivesModel.driveDrivesGetQuery,
    response: { 200: 'Drive' },
    detail: {
      tags: ['drives'],
      description: "Gets a shared drive's metadata by ID.",
      operationId: 'drive.drives.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .delete('/drives/:driveId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DrivesModel.driveDrivesDeleteParams,
    query: DrivesModel.driveDrivesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['drives'],
      description:
        'Permanently deletes a shared drive for which the user is an `organizer`. The shared drive cannot contain any untrashed items.',
      operationId: 'drive.drives.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
    },
  })
  .patch('/drives/:driveId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DrivesModel.driveDrivesUpdateParams,
    query: DrivesModel.driveDrivesUpdateQuery,
    body: 'Drive',
    response: { 200: 'Drive' },
    detail: {
      tags: ['drives'],
      description: 'Updates the metadate for a shared drive.',
      operationId: 'drive.drives.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
    },
  })
  .post('/drives/:driveId/hide', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DrivesModel.driveDrivesHideParams,
    query: DrivesModel.driveDrivesHideQuery,
    response: { 200: 'Drive' },
    detail: {
      tags: ['drives'],
      description: 'Hides a shared drive from the default view.',
      operationId: 'drive.drives.hide',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
    },
  })
  .post('/drives/:driveId/unhide', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DrivesModel.driveDrivesUnhideParams,
    query: DrivesModel.driveDrivesUnhideQuery,
    response: { 200: 'Drive' },
    detail: {
      tags: ['drives'],
      description: 'Restores a shared drive to the default view.',
      operationId: 'drive.drives.unhide',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
    },
  })
