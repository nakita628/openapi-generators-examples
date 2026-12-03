import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeHandler } from '../routes'

export const xAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeHandler =
  new Hono().post(
    '/#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange',
    postXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
