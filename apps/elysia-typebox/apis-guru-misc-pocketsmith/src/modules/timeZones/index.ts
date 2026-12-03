import { Elysia } from 'elysia'
import { TimeZoneSchema } from '../../components/schemas'
import { TimeZonesModel } from './model'

export const timeZones = new Elysia()
  .model({ TimeZone: TimeZoneSchema })
  .get('/time_zones', () => { throw new Error('Not implemented') }, {
    response: { 200: TimeZonesModel.getTime_zonesResponse200 },
    detail: {
      tags: ['Time Zones'],
      summary: 'List time zones',
      description: 'Lists time zones.',
      operationId: 'getTime_zones',
    },
  })
