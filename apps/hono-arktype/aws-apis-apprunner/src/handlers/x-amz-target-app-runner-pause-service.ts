import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PauseServiceRequestSchema } from '../components'

export const xAmzTargetAppRunnerPauseServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.PauseService',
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
      'x-amz-target': "'AppRunner.PauseService'",
    }),
  ),
  sValidator('json', PauseServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
