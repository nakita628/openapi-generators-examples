import { Elysia, t } from 'elysia'
import {
  DefenderDeviceSchema,
  DefenderDeviceListResponseSchema,
  DefenderDeviceResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { DefenderDevicesModel } from './model'

export const defenderDevices = new Elysia()
  .model({
    DefenderDevice: DefenderDeviceSchema,
    DefenderDeviceListResponse: DefenderDeviceListResponseSchema,
    DefenderDeviceResponse: DefenderDeviceResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/defender_devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DefenderDevicesModel.PortalAPIDefenderDeviceControllerIndexQuery,
    response: {
      200: 'DefenderDeviceListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Defender Devices'],
      summary: 'List synced Defender devices',
      operationId: 'PortalAPI.DefenderDeviceController.index',
    },
  })
  .get('/defender_devices/:defender_device', ({ params }) => { throw new Error('Not implemented') }, {
    params: DefenderDevicesModel.PortalAPIDefenderDeviceControllerShowParams,
    response: {
      200: 'DefenderDeviceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Defender Devices'],
      summary: 'Show a synced Defender device',
      operationId: 'PortalAPI.DefenderDeviceController.show',
    },
  })
