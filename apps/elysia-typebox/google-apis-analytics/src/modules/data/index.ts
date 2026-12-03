import { Elysia } from 'elysia'
import { GaDataSchema, McfDataSchema, RealtimeDataSchema } from '../../components/schemas'
import { DataModel } from './model'

export const data = new Elysia()
  .model({ GaData: GaDataSchema, McfData: McfDataSchema, RealtimeData: RealtimeDataSchema })
  .get('/data/ga', ({ query }) => { throw new Error('Not implemented') }, {
    query: DataModel.analyticsDataGaGetQuery,
    response: { 200: 'GaData' },
    detail: {
      tags: ['data'],
      description: 'Returns Analytics data for a view (profile).',
      operationId: 'analytics.data.ga.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .get('/data/mcf', ({ query }) => { throw new Error('Not implemented') }, {
    query: DataModel.analyticsDataMcfGetQuery,
    response: { 200: 'McfData' },
    detail: {
      tags: ['data'],
      description: 'Returns Analytics Multi-Channel Funnels data for a view (profile).',
      operationId: 'analytics.data.mcf.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .get('/data/realtime', ({ query }) => { throw new Error('Not implemented') }, {
    query: DataModel.analyticsDataRealtimeGetQuery,
    response: { 200: 'RealtimeData' },
    detail: {
      tags: ['data'],
      description: 'Returns real time data for a view (profile).',
      operationId: 'analytics.data.realtime.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
