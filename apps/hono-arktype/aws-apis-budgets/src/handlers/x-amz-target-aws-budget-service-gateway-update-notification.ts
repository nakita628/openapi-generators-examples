import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateNotificationRequestSchema } from '../components'

export const xAmzTargetAwsBudgetServiceGatewayUpdateNotificationHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification',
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
      'x-amz-target': "'AWSBudgetServiceGateway.UpdateNotification'",
    }),
  ),
  sValidator('json', UpdateNotificationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
