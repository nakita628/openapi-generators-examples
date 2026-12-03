import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CancelTaskExecutionRequestSchema } from '../components'

export const xAmzTargetFmrsServiceCancelTaskExecutionHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CancelTaskExecution',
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
      'x-amz-target': "'FmrsService.CancelTaskExecution'",
    }),
  ),
  sValidator('json', CancelTaskExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
