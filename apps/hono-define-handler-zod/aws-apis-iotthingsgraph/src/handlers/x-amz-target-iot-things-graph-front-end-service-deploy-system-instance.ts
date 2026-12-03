import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance',
  postXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
