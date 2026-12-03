import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateContainerServiceDeploymentHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateContainerServiceDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment',
  postXAmzTargetLightsail20161128CreateContainerServiceDeploymentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
