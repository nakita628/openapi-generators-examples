import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetCalculationExecutionStatusRequestSchema } from '../components'

export const xAmzTargetAmazonAthenaGetCalculationExecutionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus',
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
      'x-amz-target': "'AmazonAthena.GetCalculationExecutionStatus'",
    }),
  ),
  sValidator('json', GetCalculationExecutionStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
