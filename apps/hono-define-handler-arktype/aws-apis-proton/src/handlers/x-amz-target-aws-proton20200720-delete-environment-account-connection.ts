import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionHandler } from '../routes'

export const xAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentAccountConnection',
  postXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
