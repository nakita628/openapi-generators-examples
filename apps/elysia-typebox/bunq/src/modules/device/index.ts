import { Elysia } from 'elysia'
import {
  DeviceListingSchema,
  DeviceReadSchema,
  DeviceServerSchema,
  ErrorSchema,
} from '../../components/schemas'
import { DeviceModel } from './model'

export const device = new Elysia()
  .model({
    DeviceListing: DeviceListingSchema,
    DeviceRead: DeviceReadSchema,
    DeviceServer: DeviceServerSchema,
    Error: ErrorSchema,
  })
  .get('/device/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.READ_DeviceParams,
    headers: DeviceModel.READ_DeviceHeaders,
    response: { 200: 'DeviceRead', 400: DeviceModel.READ_DeviceResponse400 },
    detail: {
      tags: ['device'],
      description: 'Get a single Device. A Device is either a DevicePhone or a DeviceServer.',
      operationId: 'READ_Device',
    },
  })
  .get('/device', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DeviceModel.List_all_DeviceHeaders,
    response: {
      200: DeviceModel.List_all_DeviceResponse200,
      400: DeviceModel.List_all_DeviceResponse400,
    },
    detail: {
      tags: ['device'],
      description:
        'Get a collection of Devices. A Device is either a DevicePhone or a DeviceServer.',
      operationId: 'List_all_Device',
    },
  })
