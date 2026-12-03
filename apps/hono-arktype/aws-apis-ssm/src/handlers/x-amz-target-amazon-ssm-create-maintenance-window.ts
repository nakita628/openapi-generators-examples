import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateMaintenanceWindowRequestSchema } from '../components'

export const xAmzTargetAmazonSsmCreateMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow',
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
      'x-amz-target': "'AmazonSSM.CreateMaintenanceWindow'",
    }),
  ),
  sValidator('json', CreateMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
