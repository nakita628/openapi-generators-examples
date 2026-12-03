import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartWorkflowRunRequestSchema } from '../components'

export const xAmzTargetAwsGlueStartWorkflowRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartWorkflowRun',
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
      'x-amz-target': "'AWSGlue.StartWorkflowRun'",
    }),
  ),
  sValidator('json', StartWorkflowRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
