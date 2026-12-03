import { Elysia } from 'elysia'
import { SystemObjectSchema } from '../../components/schemas'
import { AirqualityModel } from './model'

export const airquality = new Elysia()
  .model({ SystemObject: SystemObjectSchema })
  .get('/AirQuality', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['AirQuality'],
      summary: 'Gets air quality data feed',
      operationId: 'AirQuality_Get',
    },
  })
