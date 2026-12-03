import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetMaintenanceWindowRequestSchema } from '../components'

export const xAmzTargetAmazonSsmGetMaintenanceWindowHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindow',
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
      'x-amz-target': "'AmazonSSM.GetMaintenanceWindow'",
    }),
  ),
  sValidator('json', GetMaintenanceWindowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
