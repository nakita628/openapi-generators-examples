import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateDeviceRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessUpdateDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateDevice',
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
      'x-amz-target': "'AlexaForBusiness.UpdateDevice'",
    }),
  ),
  sValidator('json', UpdateDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
