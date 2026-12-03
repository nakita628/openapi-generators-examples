import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CancelServiceInstanceDeploymentHandler } from '../routes'

export const xAmzTargetAwsProton20200720CancelServiceInstanceDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment',
  postXAmzTargetAwsProton20200720CancelServiceInstanceDeploymentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
