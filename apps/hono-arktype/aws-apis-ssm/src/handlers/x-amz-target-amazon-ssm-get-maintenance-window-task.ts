import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetMaintenanceWindowTaskRequestSchema } from '../components'

export const xAmzTargetAmazonSsmGetMaintenanceWindowTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowTask',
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
      'x-amz-target': "'AmazonSSM.GetMaintenanceWindowTask'",
    }),
  ),
  sValidator('json', GetMaintenanceWindowTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
