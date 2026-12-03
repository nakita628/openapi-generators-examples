import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateServiceRequestSchema } from '../components'

export const xAmzTargetAppRunnerCreateServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateService',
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
      'x-amz-target': "'AppRunner.CreateService'",
    }),
  ),
  sValidator('json', CreateServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
