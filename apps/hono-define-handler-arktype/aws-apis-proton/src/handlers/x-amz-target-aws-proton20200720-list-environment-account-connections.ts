import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListEnvironmentAccountConnections',
  postXAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
