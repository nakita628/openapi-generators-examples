import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  BeginScaDeviceRegistrationRequestSchema,
  FinishScaDeviceRegistrationRequestSchema,
  SubmitScaAssociationRequestSchema,
} from '../components'

export const scaDevicesHandler = new Hono()
  .post('/scaDevices', tbValidator('json', BeginScaDeviceRegistrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/scaDevices/:deviceId',
    tbValidator('param', Type.Object({ deviceId: Type.String({ minLength: 30, maxLength: 30 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scaDevices/:deviceId',
    tbValidator('param', Type.Object({ deviceId: Type.String({ minLength: 30, maxLength: 30 }) })),
    tbValidator('json', FinishScaDeviceRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scaDevices/:deviceId/scaAssociations',
    tbValidator('param', Type.Object({ deviceId: Type.String({ minLength: 30, maxLength: 30 }) })),
    tbValidator('json', SubmitScaAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
