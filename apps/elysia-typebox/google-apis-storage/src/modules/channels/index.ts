import { Elysia, t } from 'elysia'
import { ChannelSchema } from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({ Channel: ChannelSchema })
  .post('/channels/stop', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.storageChannelsStopQuery,
    body: 'Channel',
    response: { 200: t.Void() },
    detail: {
      tags: ['channels'],
      description: 'Stop watching resources through this channel',
      operationId: 'storage.channels.stop',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
    },
  })
