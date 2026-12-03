import { Elysia, t } from 'elysia'
import {
  PaginationMetadataSchema,
  SentinelOneDeviceSchema,
  SentinelOneDeviceListResponseSchema,
  SentinelOneDeviceResponseSchema,
} from '../../components/schemas'
import { SentineloneDevicesModel } from './model'

export const sentineloneDevices = new Elysia()
  .model({
    PaginationMetadata: PaginationMetadataSchema,
    SentinelOneDevice: SentinelOneDeviceSchema,
    SentinelOneDeviceListResponse: SentinelOneDeviceListResponseSchema,
    SentinelOneDeviceResponse: SentinelOneDeviceResponseSchema,
  })
  .get('/sentinelone_devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: SentineloneDevicesModel.PortalAPISentinelOneDeviceControllerIndexQuery,
    response: {
      200: 'SentinelOneDeviceListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['SentinelOne Devices'],
      summary: 'List synced SentinelOne devices',
      operationId: 'PortalAPI.SentinelOneDeviceController.index',
    },
  })
  .get('/sentinelone_devices/:sentinelone_agent', ({ params }) => { throw new Error('Not implemented') }, {
    params: SentineloneDevicesModel.PortalAPISentinelOneDeviceControllerShowParams,
    response: {
      200: 'SentinelOneDeviceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['SentinelOne Devices'],
      summary: 'Show a synced SentinelOne device',
      operationId: 'PortalAPI.SentinelOneDeviceController.show',
    },
  })
