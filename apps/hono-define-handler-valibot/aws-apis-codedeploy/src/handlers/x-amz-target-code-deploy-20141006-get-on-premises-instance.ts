import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006GetOnPremisesInstanceHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006GetOnPremisesInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetOnPremisesInstance',
  postXAmzTargetCodeDeploy20141006GetOnPremisesInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
