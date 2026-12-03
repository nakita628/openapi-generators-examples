import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CancelEnvironmentDeploymentHandler } from '../routes'

export const xAmzTargetAwsProton20200720CancelEnvironmentDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CancelEnvironmentDeployment',
  postXAmzTargetAwsProton20200720CancelEnvironmentDeploymentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
