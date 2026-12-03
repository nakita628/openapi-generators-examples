import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006DeregisterOnPremisesInstanceHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006DeregisterOnPremisesInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeregisterOnPremisesInstance',
  postXAmzTargetCodeDeploy20141006DeregisterOnPremisesInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
