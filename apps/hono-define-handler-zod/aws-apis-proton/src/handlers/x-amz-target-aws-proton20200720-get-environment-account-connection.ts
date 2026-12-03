import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetEnvironmentAccountConnectionHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetEnvironmentAccountConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetEnvironmentAccountConnection',
  postXAmzTargetAwsProton20200720GetEnvironmentAccountConnectionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
