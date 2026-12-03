import { Elysia, t } from 'elysia'
import { TeamDriveSchema, TeamDriveListSchema } from '../../components/schemas'
import { TeamdrivesModel } from './model'

export const teamdrives = new Elysia()
  .model({ TeamDrive: TeamDriveSchema, TeamDriveList: TeamDriveListSchema })
  .get('/teamdrives', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamdrivesModel.driveTeamdrivesListQuery,
    response: { 200: 'TeamDriveList' },
    detail: {
      tags: ['teamdrives'],
      description: 'Deprecated: Use `drives.list` instead.',
      operationId: 'drive.teamdrives.list',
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
  .post('/teamdrives', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TeamdrivesModel.driveTeamdrivesCreateQuery,
    body: 'TeamDrive',
    response: { 200: 'TeamDrive' },
    detail: {
      tags: ['teamdrives'],
      description: 'Deprecated: Use `drives.create` instead.',
      operationId: 'drive.teamdrives.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
    },
  })
  .get('/teamdrives/:teamDriveId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamdrivesModel.driveTeamdrivesGetParams,
    query: TeamdrivesModel.driveTeamdrivesGetQuery,
    response: { 200: 'TeamDrive' },
    detail: {
      tags: ['teamdrives'],
      description: 'Deprecated: Use `drives.get` instead.',
      operationId: 'drive.teamdrives.get',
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
  .delete('/teamdrives/:teamDriveId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamdrivesModel.driveTeamdrivesDeleteParams,
    query: TeamdrivesModel.driveTeamdrivesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['teamdrives'],
      description: 'Deprecated: Use `drives.delete` instead.',
      operationId: 'drive.teamdrives.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
    },
  })
  .patch('/teamdrives/:teamDriveId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TeamdrivesModel.driveTeamdrivesUpdateParams,
    query: TeamdrivesModel.driveTeamdrivesUpdateQuery,
    body: 'TeamDrive',
    response: { 200: 'TeamDrive' },
    detail: {
      tags: ['teamdrives'],
      description: 'Deprecated: Use `drives.update` instead.',
      operationId: 'drive.teamdrives.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
    },
  })
