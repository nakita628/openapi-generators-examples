import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.Get_Channels_Query,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Channels'],
      summary: 'List all the channels.',
      description: 'Get the list of all the channels TV & iPlayer.',
      operationId: 'Get_Channels_',
    },
  })
  .get('/channels/:channel/broadcasts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.GetBroadcastsByChannelParams,
    query: ChannelsModel.GetBroadcastsByChannelQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Programmes (TLEOs)'],
      summary: 'Get broadcasts by channel',
      description: 'Get broadcasts by channel',
      operationId: 'Get_Broadcasts by channel_',
    },
  })
  .get('/channels/:channel/highlights', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.GetHighlightsByChannelParams,
    query: ChannelsModel.GetHighlightsByChannelQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Channels'],
      summary: 'List the highlights for a channel.',
      description: 'Get the editorial highlights of a given channel in TV & iPlayer.',
      operationId: 'Get_Highlights by channel_',
    },
  })
  .get('/channels/:channel/programmes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.GetProgrammesByChannelParams,
    query: ChannelsModel.GetProgrammesByChannelQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Programmes (TLEOs)'],
      summary: 'Get programmes by channel',
      description: 'Get programmes by channel',
      operationId: 'Get_Programmes by channel_',
    },
  })
  .get('/channels/:channel/schedule/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.GetScheduleByChannelParams,
    query: ChannelsModel.GetScheduleByChannelQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Channels'],
      summary: 'Get schedule by channel',
      description: 'Get schedule by channel',
      operationId: 'Get_Schedule by channel_',
    },
  })
