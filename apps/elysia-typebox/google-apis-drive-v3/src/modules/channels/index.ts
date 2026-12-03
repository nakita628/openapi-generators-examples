import { Elysia, t } from 'elysia'
import { ChannelSchema } from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({ Channel: ChannelSchema })
  .post('/channels/stop', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.driveChannelsStopQuery,
    body: 'Channel',
    response: { 200: t.Void() },
    detail: {
      tags: ['channels'],
      description: 'Stops watching resources through this channel.',
      operationId: 'drive.channels.stop',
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
