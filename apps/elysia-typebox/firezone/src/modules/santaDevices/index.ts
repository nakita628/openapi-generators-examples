import { Elysia, t } from 'elysia'
import {
  PaginationMetadataSchema,
  SantaDeviceSchema,
  SantaDeviceListResponseSchema,
  SantaDeviceResponseSchema,
} from '../../components/schemas'
import { SantaDevicesModel } from './model'

export const santaDevices = new Elysia()
  .model({
    PaginationMetadata: PaginationMetadataSchema,
    SantaDevice: SantaDeviceSchema,
    SantaDeviceListResponse: SantaDeviceListResponseSchema,
    SantaDeviceResponse: SantaDeviceResponseSchema,
  })
  .get('/santa_devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: SantaDevicesModel.PortalAPISantaDeviceControllerIndexQuery,
    response: {
      200: 'SantaDeviceListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Santa Devices'],
      summary: 'List synced Santa devices',
      operationId: 'PortalAPI.SantaDeviceController.index',
    },
  })
  .get('/santa_devices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SantaDevicesModel.PortalAPISantaDeviceControllerShowParams,
    response: {
      200: 'SantaDeviceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Santa Devices'],
      summary: 'Show a synced Santa device',
      operationId: 'PortalAPI.SantaDeviceController.show',
    },
  })
