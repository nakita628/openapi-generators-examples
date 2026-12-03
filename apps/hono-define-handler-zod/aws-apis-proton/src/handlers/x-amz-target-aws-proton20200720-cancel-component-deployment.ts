import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CancelComponentDeploymentHandler } from '../routes'

export const xAmzTargetAwsProton20200720CancelComponentDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CancelComponentDeployment',
  postXAmzTargetAwsProton20200720CancelComponentDeploymentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
