import { Elysia } from 'elysia'
import {
  AdClientSchema,
  AdClientsSchema,
  AdCodeSchema,
  AdStyleSchema,
  AdUnitSchema,
  AdUnitsSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  UrlChannelSchema,
  UrlChannelsSchema,
} from '../../components/schemas'
import { AdclientsModel } from './model'

export const adclients = new Elysia()
  .model({
    AdClient: AdClientSchema,
    AdClients: AdClientsSchema,
    AdCode: AdCodeSchema,
    AdStyle: AdStyleSchema,
    AdUnit: AdUnitSchema,
    AdUnits: AdUnitsSchema,
    CustomChannel: CustomChannelSchema,
    CustomChannels: CustomChannelsSchema,
    UrlChannel: UrlChannelSchema,
    UrlChannels: UrlChannelsSchema,
  })
  .get('/adclients', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdclientsModel.adsenseAdclientsListQuery,
    response: { 200: 'AdClients' },
    detail: {
      tags: ['adclients'],
      description: 'List all ad clients in this AdSense account.',
      operationId: 'adsense.adclients.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/adclients/:adClientId/adunits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsenseAdunitsListParams,
    query: AdclientsModel.adsenseAdunitsListQuery,
    response: { 200: 'AdUnits' },
    detail: {
      tags: ['adunits'],
      description: 'List all ad units in the specified ad client for this AdSense account.',
      operationId: 'adsense.adunits.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/adclients/:adClientId/adunits/:adUnitId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsenseAdunitsGetParams,
    query: AdclientsModel.adsenseAdunitsGetQuery,
    response: { 200: 'AdUnit' },
    detail: {
      tags: ['adunits'],
      description: 'Gets the specified ad unit in the specified ad client.',
      operationId: 'adsense.adunits.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/adclients/:adClientId/adunits/:adUnitId/adcode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsenseAdunitsGetAdCodeParams,
    query: AdclientsModel.adsenseAdunitsGetAdCodeQuery,
    response: { 200: 'AdCode' },
    detail: {
      tags: ['adunits'],
      description: 'Get ad code for the specified ad unit.',
      operationId: 'adsense.adunits.getAdCode',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/adclients/:adClientId/adunits/:adUnitId/customchannels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsenseAdunitsCustomchannelsListParams,
    query: AdclientsModel.adsenseAdunitsCustomchannelsListQuery,
    response: { 200: 'CustomChannels' },
    detail: {
      tags: ['adunits'],
      description: 'List all custom channels which the specified ad unit belongs to.',
      operationId: 'adsense.adunits.customchannels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/adclients/:adClientId/customchannels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsenseCustomchannelsListParams,
    query: AdclientsModel.adsenseCustomchannelsListQuery,
    response: { 200: 'CustomChannels' },
    detail: {
      tags: ['customchannels'],
      description: 'List all custom channels in the specified ad client for this AdSense account.',
      operationId: 'adsense.customchannels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/adclients/:adClientId/customchannels/:customChannelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsenseCustomchannelsGetParams,
    query: AdclientsModel.adsenseCustomchannelsGetQuery,
    response: { 200: 'CustomChannel' },
    detail: {
      tags: ['customchannels'],
      description: 'Get the specified custom channel from the specified ad client.',
      operationId: 'adsense.customchannels.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get(
    '/adclients/:adClientId/customchannels/:customChannelId/adunits',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdclientsModel.adsenseCustomchannelsAdunitsListParams,
      query: AdclientsModel.adsenseCustomchannelsAdunitsListQuery,
      response: { 200: 'AdUnits' },
      detail: {
        tags: ['customchannels'],
        description: 'List all ad units in the specified custom channel.',
        operationId: 'adsense.customchannels.adunits.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adsense'],
            Oauth2c: ['https://www.googleapis.com/auth/adsense'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
          },
        ],
      },
    },
  )
  .get('/adclients/:adClientId/urlchannels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsenseUrlchannelsListParams,
    query: AdclientsModel.adsenseUrlchannelsListQuery,
    response: { 200: 'UrlChannels' },
    detail: {
      tags: ['urlchannels'],
      description: 'List all URL channels in the specified ad client for this AdSense account.',
      operationId: 'adsense.urlchannels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
