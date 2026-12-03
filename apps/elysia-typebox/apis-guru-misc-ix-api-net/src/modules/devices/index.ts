import { Elysia } from 'elysia'
import {
  DeviceSchema,
  DeviceCapabilitySchema,
  DeviceCapabilityPartialSchema,
  DevicePartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
} from '../../components/schemas'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .model({
    Device: DeviceSchema,
    DeviceCapability: DeviceCapabilitySchema,
    DeviceCapabilityPartial: DeviceCapabilityPartialSchema,
    DevicePartial: DevicePartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
  })
  .get('/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.devices_listQuery,
    response: {
      200: DevicesModel.devices_listResponse200,
      400: DevicesModel.devices_listResponse400,
      401: DevicesModel.devices_listResponse401,
      403: DevicesModel.devices_listResponse403,
    },
    detail: {
      tags: ['devices'],
      description: 'List available devices',
      operationId: 'devices_list',
    },
  })
  .get('/devices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.devices_readParams,
    response: {
      200: 'Device',
      401: DevicesModel.devices_readResponse401,
      403: DevicesModel.devices_readResponse403,
      404: DevicesModel.devices_readResponse404,
    },
    detail: {
      tags: ['devices'],
      description: 'Get a specific device identified by id',
      operationId: 'devices_read',
    },
  })
