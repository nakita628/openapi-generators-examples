import { Elysia, t } from 'elysia'
import {
  IruDeviceSchema,
  IruDeviceListResponseSchema,
  IruDeviceResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { IruDevicesModel } from './model'

export const iruDevices = new Elysia()
  .model({
    IruDevice: IruDeviceSchema,
    IruDeviceListResponse: IruDeviceListResponseSchema,
    IruDeviceResponse: IruDeviceResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/iru_devices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IruDevicesModel.PortalAPIIruDeviceControllerShowParams,
    response: {
      200: 'IruDeviceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Iru Devices'],
      summary: 'Show a synced Iru device',
      operationId: 'PortalAPI.IruDeviceController.show',
    },
  })
  .get('/iru_devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: IruDevicesModel.PortalAPIIruDeviceControllerIndexQuery,
    response: {
      200: 'IruDeviceListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Iru Devices'],
      summary: 'List synced Iru devices',
      operationId: 'PortalAPI.IruDeviceController.index',
    },
  })
