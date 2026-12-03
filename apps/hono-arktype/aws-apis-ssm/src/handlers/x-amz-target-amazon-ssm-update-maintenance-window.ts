import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateMaintenanceWindowRequestSchema } from '../components'

export const xAmzTargetAmazonSsmUpdateMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow',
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
      'x-amz-target': "'AmazonSSM.UpdateMaintenanceWindow'",
    }),
  ),
  sValidator('json', UpdateMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
