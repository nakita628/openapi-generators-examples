import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  CreateDeviceRequestSchema,
  DeviceSchema,
  ListDevicesResponseSchema,
  PushNotificationSettingsRequestSchema,
  ResponseSchema,
  UserObjectRequestSchema,
} from '../../components/schemas'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .model({
    APIError: APIErrorSchema,
    CreateDeviceRequest: CreateDeviceRequestSchema,
    Device: DeviceSchema,
    ListDevicesResponse: ListDevicesResponseSchema,
    PushNotificationSettingsRequest: PushNotificationSettingsRequestSchema,
    Response: ResponseSchema,
    UserObjectRequest: UserObjectRequestSchema,
  })
  .get('/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.ListDevicesQuery,
    response: { 200: 'ListDevicesResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Devices'],
      summary: 'List devices',
      description: 'Returns all available devices',
      operationId: 'ListDevices',
    },
  })
  .post('/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDeviceRequest',
    response: { 201: 'Response', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Devices', 'Push'],
      summary: 'Create device',
      description:
        'Adds a new device to a user, if the same device already exists the call will have no effect',
      operationId: 'CreateDevice',
    },
  })
  .delete('/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.DeleteDeviceQuery,
    response: { 200: 'Response', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Devices'],
      summary: 'Delete device',
      description: 'Deletes device',
      operationId: 'DeleteDevice',
    },
  })
