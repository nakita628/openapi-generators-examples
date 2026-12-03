import { Elysia } from 'elysia'
import { ZoneSchema, ZoneNameSchema } from '../../components/schemas'
import { ZoneModel } from './model'

export const zone = new Elysia()
  .model({ Zone: ZoneSchema, ZoneName: ZoneNameSchema })
  .get('/zone', () => { throw new Error('Not implemented') }, {
    response: { 200: ZoneModel.listZonesResponse200 },
    detail: { tags: ['zone'], summary: 'List Zones', operationId: 'list-zones' },
  })
