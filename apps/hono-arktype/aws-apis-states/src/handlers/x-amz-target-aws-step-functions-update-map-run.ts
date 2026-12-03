import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateMapRunInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsUpdateMapRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.UpdateMapRun',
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
      'x-amz-target': "'AWSStepFunctions.UpdateMapRun'",
    }),
  ),
  sValidator('json', UpdateMapRunInputSchema),
  (c) => { throw new Error('Not implemented') },
)
