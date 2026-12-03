import { Elysia } from 'elysia'
import { ChannelModel } from './model'

export const channel = new Elysia()
  .get('/channel', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelModel.listChannelsQuery,
    response: { 200: ChannelModel.listChannelsResponse200 },
    detail: {
      tags: ['Channel'],
      summary: 'Channel Collection',
      description:
        'If you are interested in a list of channels that have had there schedule updated you can filter by the following query params.\n - scheduleStart\n - scheduleEnd\n - scheduleUpdatedSince\n\nadding these query params will filter the channel collection to only return channels that have been updated within the given range, updatedSince stores the state of your previous call.\n\nExample Usage: Every 10 minutes get me the channels that have updated schedules for the next 2 weeks.\n\n/channel?platform={uuid}&scheduleStart={today}&scheduleEnd={today + 2 weeks}&updatedSince={10 minutes ago}\n\nAlso please note epg numbers are only exposed when a platform and region are passed to the query.',
      operationId: 'listChannels',
      security: [{ apikey: [] }],
    },
  })
  .get('/channel/:channelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelModel.getChannelParams,
    query: ChannelModel.getChannelQuery,
    response: { 200: ChannelModel.getChannelResponse200 },
    detail: {
      tags: ['Channel'],
      summary: 'Channel Detail',
      description: 'Return the content of the selected channel.',
      operationId: 'getChannel',
      security: [{ apikey: [] }],
    },
  })
