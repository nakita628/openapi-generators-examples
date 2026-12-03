import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteServiceRequestSchema } from '../components'

export const xAmzTargetAppRunnerDeleteServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteService',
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
      'x-amz-target': "'AppRunner.DeleteService'",
    }),
  ),
  sValidator('json', DeleteServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
