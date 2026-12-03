import { Elysia } from 'elysia'
import {
  AdClientSchema,
  AdClientsSchema,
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
    CustomChannel: CustomChannelSchema,
    CustomChannels: CustomChannelsSchema,
    UrlChannel: UrlChannelSchema,
    UrlChannels: UrlChannelsSchema,
  })
  .get('/adclients', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdclientsModel.adsensehostAdclientsListQuery,
    response: { 200: 'AdClients' },
    detail: {
      tags: ['adclients'],
      description: 'List all host ad clients in this AdSense account.',
      operationId: 'adsensehost.adclients.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .get('/adclients/:adClientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsensehostAdclientsGetParams,
    query: AdclientsModel.adsensehostAdclientsGetQuery,
    response: { 200: 'AdClient' },
    detail: {
      tags: ['adclients'],
      description: 'Get information about one of the ad clients in the Host AdSense account.',
      operationId: 'adsensehost.adclients.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .get('/adclients/:adClientId/customchannels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsensehostCustomchannelsListParams,
    query: AdclientsModel.adsensehostCustomchannelsListQuery,
    response: { 200: 'CustomChannels' },
    detail: {
      tags: ['customchannels'],
      description: 'List all host custom channels in this AdSense account.',
      operationId: 'adsensehost.customchannels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .put('/adclients/:adClientId/customchannels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsensehostCustomchannelsUpdateParams,
    query: AdclientsModel.adsensehostCustomchannelsUpdateQuery,
    body: 'CustomChannel',
    response: { 200: 'CustomChannel' },
    detail: {
      tags: ['customchannels'],
      description: 'Update a custom channel in the host AdSense account.',
      operationId: 'adsensehost.customchannels.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .post('/adclients/:adClientId/customchannels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsensehostCustomchannelsInsertParams,
    query: AdclientsModel.adsensehostCustomchannelsInsertQuery,
    body: 'CustomChannel',
    response: { 200: 'CustomChannel' },
    detail: {
      tags: ['customchannels'],
      description: 'Add a new custom channel to the host AdSense account.',
      operationId: 'adsensehost.customchannels.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .patch('/adclients/:adClientId/customchannels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsensehostCustomchannelsPatchParams,
    query: AdclientsModel.adsensehostCustomchannelsPatchQuery,
    body: 'CustomChannel',
    response: { 200: 'CustomChannel' },
    detail: {
      tags: ['customchannels'],
      description:
        'Update a custom channel in the host AdSense account. This method supports patch semantics.',
      operationId: 'adsensehost.customchannels.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .get('/adclients/:adClientId/customchannels/:customChannelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsensehostCustomchannelsGetParams,
    query: AdclientsModel.adsensehostCustomchannelsGetQuery,
    response: { 200: 'CustomChannel' },
    detail: {
      tags: ['customchannels'],
      description: 'Get a specific custom channel from the host AdSense account.',
      operationId: 'adsensehost.customchannels.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .delete('/adclients/:adClientId/customchannels/:customChannelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsensehostCustomchannelsDeleteParams,
    query: AdclientsModel.adsensehostCustomchannelsDeleteQuery,
    response: { 200: 'CustomChannel' },
    detail: {
      tags: ['customchannels'],
      description: 'Delete a specific custom channel from the host AdSense account.',
      operationId: 'adsensehost.customchannels.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .get('/adclients/:adClientId/urlchannels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsensehostUrlchannelsListParams,
    query: AdclientsModel.adsensehostUrlchannelsListQuery,
    response: { 200: 'UrlChannels' },
    detail: {
      tags: ['urlchannels'],
      description: 'List all host URL channels in the host AdSense account.',
      operationId: 'adsensehost.urlchannels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .post('/adclients/:adClientId/urlchannels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsensehostUrlchannelsInsertParams,
    query: AdclientsModel.adsensehostUrlchannelsInsertQuery,
    body: 'UrlChannel',
    response: { 200: 'UrlChannel' },
    detail: {
      tags: ['urlchannels'],
      description: 'Add a new URL channel to the host AdSense account.',
      operationId: 'adsensehost.urlchannels.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .delete('/adclients/:adClientId/urlchannels/:urlChannelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdclientsModel.adsensehostUrlchannelsDeleteParams,
    query: AdclientsModel.adsensehostUrlchannelsDeleteQuery,
    response: { 200: 'UrlChannel' },
    detail: {
      tags: ['urlchannels'],
      description: 'Delete a URL channel from the host AdSense account.',
      operationId: 'adsensehost.urlchannels.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
