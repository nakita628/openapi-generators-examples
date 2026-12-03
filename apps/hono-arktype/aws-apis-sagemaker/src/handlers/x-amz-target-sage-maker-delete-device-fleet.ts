import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteDeviceFleetRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteDeviceFleetHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteDeviceFleet',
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
      'x-amz-target': "'SageMaker.DeleteDeviceFleet'",
    }),
  ),
  sValidator('json', DeleteDeviceFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
