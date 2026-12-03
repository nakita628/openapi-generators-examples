import { Elysia, t } from 'elysia'
import { ChannelSchema } from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({ Channel: ChannelSchema })
  .post('/channels/stop', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.calendarChannelsStopQuery,
    body: 'Channel',
    response: { 200: t.Void() },
    detail: {
      tags: ['channels'],
      description: 'Stop watching resources through this channel',
      operationId: 'calendar.channels.stop',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
        },
      ],
    },
  })
