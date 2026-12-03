import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RegisterTaskWithMaintenanceWindowRequestSchema } from '../components'

export const xAmzTargetAmazonSsmRegisterTaskWithMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow',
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
      'x-amz-target': "'AmazonSSM.RegisterTaskWithMaintenanceWindow'",
    }),
  ),
  sValidator('json', RegisterTaskWithMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
