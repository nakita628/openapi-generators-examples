import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetEnrollmentStatusRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetEnrollmentStatusHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus',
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
      'x-amz-target': "'ComputeOptimizerService.GetEnrollmentStatus'",
    }),
  ),
  sValidator('json', GetEnrollmentStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
