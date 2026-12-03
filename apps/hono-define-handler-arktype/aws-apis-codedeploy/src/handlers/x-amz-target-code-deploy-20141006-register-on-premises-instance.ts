import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.RegisterOnPremisesInstance',
  postXAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
