import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateEnvironmentAccountConnection',
  postXAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
