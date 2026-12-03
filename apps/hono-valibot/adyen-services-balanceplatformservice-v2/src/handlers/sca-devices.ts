import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BeginScaDeviceRegistrationRequestSchema,
  FinishScaDeviceRegistrationRequestSchema,
  SubmitScaAssociationRequestSchema,
} from '../components'

export const scaDevicesHandler = new Hono()
  .post('/scaDevices', sValidator('json', BeginScaDeviceRegistrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/scaDevices/:deviceId',
    sValidator('param', v.object({ deviceId: v.pipe(v.string(), v.codePoints(30)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scaDevices/:deviceId',
    sValidator('param', v.object({ deviceId: v.pipe(v.string(), v.codePoints(30)) })),
    sValidator('json', FinishScaDeviceRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scaDevices/:deviceId/scaAssociations',
    sValidator('param', v.object({ deviceId: v.pipe(v.string(), v.codePoints(30)) })),
    sValidator('json', SubmitScaAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
