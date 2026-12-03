import { Elysia } from 'elysia'
import {
  ChangeSchema,
  ChangeListSchema,
  ChannelSchema,
  ContentRestrictionSchema,
  DriveSchema,
  FileSchema,
  LabelSchema,
  LabelFieldSchema,
  PermissionSchema,
  StartPageTokenSchema,
  TeamDriveSchema,
  UserSchema,
} from '../../components/schemas'
import { ChangesModel } from './model'

export const changes = new Elysia()
  .model({
    Change: ChangeSchema,
    ChangeList: ChangeListSchema,
    Channel: ChannelSchema,
    ContentRestriction: ContentRestrictionSchema,
    Drive: DriveSchema,
    File: FileSchema,
    Label: LabelSchema,
    LabelField: LabelFieldSchema,
    Permission: PermissionSchema,
    StartPageToken: StartPageTokenSchema,
    TeamDrive: TeamDriveSchema,
    User: UserSchema,
  })
  .get('/changes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChangesModel.driveChangesListQuery,
    response: { 200: 'ChangeList' },
    detail: {
      tags: ['changes'],
      description: 'Lists the changes for a user or shared drive.',
      operationId: 'drive.changes.list',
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
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .get('/changes/startPageToken', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChangesModel.driveChangesGetStartPageTokenQuery,
    response: { 200: 'StartPageToken' },
    detail: {
      tags: ['changes'],
      description: 'Gets the starting pageToken for listing future changes.',
      operationId: 'drive.changes.getStartPageToken',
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
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
  .post('/changes/watch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChangesModel.driveChangesWatchQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['changes'],
      description:
        'Subscribes to changes for a user. To use this method, you must include the pageToken query parameter.',
      operationId: 'drive.changes.watch',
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
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
