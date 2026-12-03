import { Elysia, t } from 'elysia'
import { BlankEnumSchema, DeviceSchema, TimezoneEnumSchema } from '../../components/schemas'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .model({ BlankEnum: BlankEnumSchema, Device: DeviceSchema, TimezoneEnum: TimezoneEnumSchema })
  .get('/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.devices_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['devices'], operationId: 'devices_list', security: [{ tokenAuth: [] }] },
  })
  .post('/devices', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.devices_createQuery,
    body: 'Device',
    response: { 201: t.Void() },
    detail: { tags: ['devices'], operationId: 'devices_create', security: [{ tokenAuth: [] }] },
  })
  .get('/devices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.devices_retrieveParams,
    query: DevicesModel.devices_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['devices'], operationId: 'devices_retrieve', security: [{ tokenAuth: [] }] },
  })
