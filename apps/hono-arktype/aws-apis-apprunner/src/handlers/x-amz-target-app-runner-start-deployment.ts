import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartDeploymentRequestSchema } from '../components'

export const xAmzTargetAppRunnerStartDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.StartDeployment',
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
      'x-amz-target': "'AppRunner.StartDeployment'",
    }),
  ),
  sValidator('json', StartDeploymentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
