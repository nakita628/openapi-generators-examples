import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateEnrollmentStatusRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus',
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
      'x-amz-target': "'ComputeOptimizerService.UpdateEnrollmentStatus'",
    }),
  ),
  sValidator('json', UpdateEnrollmentStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
