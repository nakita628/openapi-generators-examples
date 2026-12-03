import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PublishStateMachineVersionInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsPublishStateMachineVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.PublishStateMachineVersion',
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
      'x-amz-target': "'AWSStepFunctions.PublishStateMachineVersion'",
    }),
  ),
  sValidator('json', PublishStateMachineVersionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
