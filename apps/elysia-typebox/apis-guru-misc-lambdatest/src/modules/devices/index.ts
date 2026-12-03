import { Elysia } from 'elysia'
import {
  AccessDeniedSchema,
  Android70Schema,
  Ios120Schema,
  OsDevicesSchema,
} from '../../components/schemas'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .model({
    AccessDenied: AccessDeniedSchema,
    Android70: Android70Schema,
    Ios120: Ios120Schema,
    OsDevices: OsDevicesSchema,
  })
  .get('/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.devicesQuery,
    response: { 200: 'OsDevices', 401: 'AccessDenied' },
    detail: {
      tags: ['Get Devices'],
      summary: 'Fetch all available device combinations.',
      description: 'Fetch all os devices combinations available on lambdatest platform.',
      operationId: 'devices',
      security: [{ basicAuth: [] }],
    },
  })
