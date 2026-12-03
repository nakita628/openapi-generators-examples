import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateMaintenanceWindowTaskRequestSchema } from '../components'

export const xAmzTargetAmazonSsmUpdateMaintenanceWindowTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTask',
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
      'x-amz-target': "'AmazonSSM.UpdateMaintenanceWindowTask'",
    }),
  ),
  sValidator('json', UpdateMaintenanceWindowTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
