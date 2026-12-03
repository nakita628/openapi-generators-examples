import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteScheduledActionRequestSchema } from '../components'

export const xAmzTargetAnyScaleFrontendServiceDeleteScheduledActionHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction',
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
      'x-amz-target': "'AnyScaleFrontendService.DeleteScheduledAction'",
    }),
  ),
  sValidator('json', DeleteScheduledActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
