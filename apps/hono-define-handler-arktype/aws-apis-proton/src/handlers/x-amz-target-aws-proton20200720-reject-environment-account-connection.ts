import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionHandler } from '../routes'

export const xAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.RejectEnvironmentAccountConnection',
  postXAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
