import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  BeginScaDeviceRegistrationRequestSchema,
  FinishScaDeviceRegistrationRequestSchema,
  SubmitScaAssociationRequestSchema,
} from '../components'

export const scaDevicesHandler = new Hono()
  .post(
    '/scaDevices',
    sValidator('json', Schema.toStandardSchemaV1(BeginScaDeviceRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scaDevices/:deviceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 30, {
              expected: 'a string of 30 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scaDevices/:deviceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 30, {
              expected: 'a string of 30 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FinishScaDeviceRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scaDevices/:deviceId/scaAssociations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 30, {
              expected: 'a string of 30 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubmitScaAssociationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
