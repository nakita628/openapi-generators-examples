import { Elysia, t } from 'elysia'
import { DeviceSchema, DeviceAccumulatorsSchema } from '../../components/schemas'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .model({ Device: DeviceSchema, DeviceAccumulators: DeviceAccumulatorsSchema })
  .get('/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.getDevicesQuery,
    response: { 200: DevicesModel.getDevicesResponse200, 400: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Fetch a list of Devices',
      description: "Without any params, returns a list of the user's devices",
      operationId: 'getDevices',
    },
  })
  .post('/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Device',
    response: { 200: 'Device' },
    detail: { tags: ['Devices'], summary: 'Create a Device', operationId: 'postDevices' },
  })
  .put('/devices/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.putDevicesByIdParams,
    body: 'Device',
    response: { 200: 'Device' },
    detail: { tags: ['Devices'], summary: 'Update a Device', operationId: 'putDevicesById' },
  })
  .delete('/devices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.deleteDevicesByIdParams,
    response: { 204: t.Void() },
    detail: { tags: ['Devices'], summary: 'Delete a Device', operationId: 'deleteDevicesById' },
  })
  .put('/devices/:id/accumulators', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.putDevicesByIdAccumulatorsParams,
    body: 'DeviceAccumulators',
    response: { 204: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Update total distance and hours of the Device',
      operationId: 'putDevicesByIdAccumulators',
    },
  })
