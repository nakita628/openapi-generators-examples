import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartMLEvaluationTaskRunRequestSchema } from '../components'

export const xAmzTargetAwsGlueStartMlEvaluationTaskRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun',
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
      'x-amz-target': "'AWSGlue.StartMLEvaluationTaskRun'",
    }),
  ),
  sValidator('json', StartMLEvaluationTaskRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
