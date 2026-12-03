import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteConnectionRequestSchema } from '../components'

export const xAmzTargetAppRunnerDeleteConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteConnection',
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
      'x-amz-target': "'AppRunner.DeleteConnection'",
    }),
  ),
  sValidator('json', DeleteConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
