import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CancelServicePipelineDeploymentHandler } from '../routes'

export const xAmzTargetAwsProton20200720CancelServicePipelineDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment',
  postXAmzTargetAwsProton20200720CancelServicePipelineDeploymentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
