import { Elysia, t } from 'elysia'
import {
  ChannelDetailsSchema,
  ChannelStatusSchema,
  ErrorSchema,
  ExtrasSchema,
  MessageSchema,
  NotificationSchema,
  OccupancySchema,
  PresenceMessageSchema,
  PushSchema,
} from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({
    ChannelDetails: ChannelDetailsSchema,
    ChannelStatus: ChannelStatusSchema,
    Error: ErrorSchema,
    Extras: ExtrasSchema,
    Message: MessageSchema,
    Notification: NotificationSchema,
    Occupancy: OccupancySchema,
    PresenceMessage: PresenceMessageSchema,
    Push: PushSchema,
  })
  .get('/channels/:channel_id/messages', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.getMessagesByChannelParams,
    query: ChannelsModel.getMessagesByChannelQuery,
    headers: ChannelsModel.getMessagesByChannelHeaders,
    response: { '2XX': ChannelsModel.getMessagesByChannelResponse2XX, default: t.Void() },
    detail: {
      tags: ['History'],
      summary: 'Get message history for a channel',
      description: 'Get message history for a channel',
      operationId: 'getMessagesByChannel',
    },
  })
  .post('/channels/:channel_id/messages', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.publishMessagesToChannelParams,
    query: ChannelsModel.publishMessagesToChannelQuery,
    headers: ChannelsModel.publishMessagesToChannelHeaders,
    body: 'Message',
    response: { '2XX': ChannelsModel.publishMessagesToChannelResponse2XX, default: 'Error' },
    detail: {
      tags: ['Publishing'],
      summary: 'Publish a message to a channel',
      description: 'Publish a message to the specified channel',
      operationId: 'publishMessagesToChannel',
    },
  })
  .get('/channels/:channel_id/presence', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.getPresenceOfChannelParams,
    query: ChannelsModel.getPresenceOfChannelQuery,
    headers: ChannelsModel.getPresenceOfChannelHeaders,
    response: { 200: ChannelsModel.getPresenceOfChannelResponse200, default: 'Error' },
    detail: {
      tags: ['Status'],
      summary: 'Get presence of a channel',
      description: 'Get presence on a channel',
      operationId: 'getPresenceOfChannel',
    },
  })
  .get('/channels/:channel_id/presence/history', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.getPresenceHistoryOfChannelParams,
    query: ChannelsModel.getPresenceHistoryOfChannelQuery,
    headers: ChannelsModel.getPresenceHistoryOfChannelHeaders,
    response: { '2XX': ChannelsModel.getPresenceHistoryOfChannelResponse2XX, default: 'Error' },
    detail: {
      tags: ['History'],
      summary: 'Get presence history of a channel',
      description: 'Get presence on a channel',
      operationId: 'getPresenceHistoryOfChannel',
    },
  })
  .get('/channels/:channel_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.getMetadataOfChannelParams,
    query: ChannelsModel.getMetadataOfChannelQuery,
    headers: ChannelsModel.getMetadataOfChannelHeaders,
    response: { 200: 'ChannelDetails', default: 'Error' },
    detail: {
      tags: ['Status'],
      summary: 'Get metadata of a channel',
      description: 'Get metadata of a channel',
      operationId: 'getMetadataOfChannel',
    },
  })
  .get('/channels', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.getMetadataOfAllChannelsQuery,
    headers: ChannelsModel.getMetadataOfAllChannelsHeaders,
    response: { '2XX': ChannelsModel.getMetadataOfAllChannelsResponse2XX, default: 'Error' },
    detail: {
      tags: ['Status'],
      summary: 'Enumerate all active channels of the application',
      description: 'Enumerate all active channels of the application',
      operationId: 'getMetadataOfAllChannels',
    },
  })
