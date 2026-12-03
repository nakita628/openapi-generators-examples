import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartDeviceSyncRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessStartDeviceSyncHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.StartDeviceSync',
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
      'x-amz-target': "'AlexaForBusiness.StartDeviceSync'",
    }),
  ),
  sValidator('json', StartDeviceSyncRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
