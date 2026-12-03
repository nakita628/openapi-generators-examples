import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RegisterAVSDeviceRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessRegisterAvsDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.RegisterAVSDevice'",
    }),
  ),
  sValidator('json', RegisterAVSDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
