import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BeginScaDeviceRegistrationRequestSchema,
  FinishScaDeviceRegistrationRequestSchema,
  SubmitScaAssociationRequestSchema,
} from '../components'

export const scaDevicesHandler = new Hono()
  .post('/scaDevices', sValidator('json', BeginScaDeviceRegistrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/scaDevices/:deviceId',
    sValidator(
      'param',
      type({
        deviceId: type('string').narrow(
          (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scaDevices/:deviceId',
    sValidator(
      'param',
      type({
        deviceId: type('string').narrow(
          (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
        ),
      }),
    ),
    sValidator('json', FinishScaDeviceRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scaDevices/:deviceId/scaAssociations',
    sValidator(
      'param',
      type({
        deviceId: type('string').narrow(
          (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
        ),
      }),
    ),
    sValidator('json', SubmitScaAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
