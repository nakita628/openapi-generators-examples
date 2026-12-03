import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ResumeServiceRequestSchema } from '../components'

export const xAmzTargetAppRunnerResumeServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ResumeService',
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
      'x-amz-target': "'AppRunner.ResumeService'",
    }),
  ),
  sValidator('json', ResumeServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
