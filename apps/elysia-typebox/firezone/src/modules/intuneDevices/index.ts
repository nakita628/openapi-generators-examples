import { Elysia, t } from 'elysia'
import {
  IntuneDeviceSchema,
  IntuneDeviceListResponseSchema,
  IntuneDeviceResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { IntuneDevicesModel } from './model'

export const intuneDevices = new Elysia()
  .model({
    IntuneDevice: IntuneDeviceSchema,
    IntuneDeviceListResponse: IntuneDeviceListResponseSchema,
    IntuneDeviceResponse: IntuneDeviceResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/intune_devices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntuneDevicesModel.PortalAPIIntuneDeviceControllerShowParams,
    response: {
      200: 'IntuneDeviceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Intune Devices'],
      summary: 'Show a synced Intune device',
      operationId: 'PortalAPI.IntuneDeviceController.show',
    },
  })
  .get('/intune_devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: IntuneDevicesModel.PortalAPIIntuneDeviceControllerIndexQuery,
    response: {
      200: 'IntuneDeviceListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Intune Devices'],
      summary: 'List synced Intune devices',
      operationId: 'PortalAPI.IntuneDeviceController.index',
    },
  })
