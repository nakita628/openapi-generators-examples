import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetMaintenanceWindowExecutionRequestSchema } from '../components'

export const xAmzTargetAmazonSsmGetMaintenanceWindowExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution',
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
      'x-amz-target': "'AmazonSSM.GetMaintenanceWindowExecution'",
    }),
  ),
  sValidator('json', GetMaintenanceWindowExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
