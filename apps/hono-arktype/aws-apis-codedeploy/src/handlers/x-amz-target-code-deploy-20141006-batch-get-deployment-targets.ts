import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchGetDeploymentTargetsInputSchema } from '../components'

export const xAmzTargetCodeDeploy20141006BatchGetDeploymentTargetsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentTargets',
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
      'x-amz-target': "'CodeDeploy_20141006.BatchGetDeploymentTargets'",
    }),
  ),
  sValidator('json', BatchGetDeploymentTargetsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
