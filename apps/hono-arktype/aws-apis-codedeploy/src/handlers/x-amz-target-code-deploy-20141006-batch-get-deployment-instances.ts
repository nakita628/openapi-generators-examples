import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchGetDeploymentInstancesInputSchema } from '../components'

export const xAmzTargetCodeDeploy20141006BatchGetDeploymentInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentInstances',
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
      'x-amz-target': "'CodeDeploy_20141006.BatchGetDeploymentInstances'",
    }),
  ),
  sValidator('json', BatchGetDeploymentInstancesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
