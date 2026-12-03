import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateDeviceFleetRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateDeviceFleetHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateDeviceFleet',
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
      'x-amz-target': "'SageMaker.CreateDeviceFleet'",
    }),
  ),
  sValidator('json', CreateDeviceFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
