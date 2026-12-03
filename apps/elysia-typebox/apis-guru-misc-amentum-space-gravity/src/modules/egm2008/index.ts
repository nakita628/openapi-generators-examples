import { Elysia } from 'elysia'
import { AnomalySchema, HeightSchema } from '../../components/schemas'
import { Egm2008Model } from './model'

export const egm2008 = new Elysia()
  .model({ Anomaly: AnomalySchema, Height: HeightSchema })
  .get('/egm2008/geoid_height', ({ query }) => { throw new Error('Not implemented') }, {
    query: Egm2008Model.appApiEgm2008EndpointsEGM2008CalculateHeightQuery,
    response: { 200: 'Height' },
    detail: {
      tags: ['egm2008'],
      summary: 'Calculate the geoid height\n',
      description: 'for a given latitude / longitude. \n',
      operationId: 'app.api_egm2008.endpoints.EGM2008.calculate_height',
    },
  })
  .get('/egm2008/gravity_anomaly', ({ query }) => { throw new Error('Not implemented') }, {
    query: Egm2008Model.appApiEgm2008EndpointsEGM2008CalculateAnomalyQuery,
    response: { 200: 'Anomaly' },
    detail: {
      tags: ['egm2008'],
      summary: 'Calculate gravity anomaly values\n',
      description: 'for a given latitude / longitude.\n',
      operationId: 'app.api_egm2008.endpoints.EGM2008.calculate_anomaly',
    },
  })
