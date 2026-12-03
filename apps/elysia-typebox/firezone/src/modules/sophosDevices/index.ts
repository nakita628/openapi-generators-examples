import { Elysia, t } from 'elysia'
import {
  PaginationMetadataSchema,
  SophosDeviceSchema,
  SophosDeviceListResponseSchema,
  SophosDeviceResponseSchema,
} from '../../components/schemas'
import { SophosDevicesModel } from './model'

export const sophosDevices = new Elysia()
  .model({
    PaginationMetadata: PaginationMetadataSchema,
    SophosDevice: SophosDeviceSchema,
    SophosDeviceListResponse: SophosDeviceListResponseSchema,
    SophosDeviceResponse: SophosDeviceResponseSchema,
  })
  .get('/sophos_devices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SophosDevicesModel.PortalAPISophosDeviceControllerShowParams,
    response: {
      200: 'SophosDeviceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sophos Devices'],
      summary: 'Show a synced Sophos device',
      operationId: 'PortalAPI.SophosDeviceController.show',
    },
  })
  .get('/sophos_devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: SophosDevicesModel.PortalAPISophosDeviceControllerIndexQuery,
    response: {
      200: 'SophosDeviceListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sophos Devices'],
      summary: 'List synced Sophos devices',
      operationId: 'PortalAPI.SophosDeviceController.index',
    },
  })
