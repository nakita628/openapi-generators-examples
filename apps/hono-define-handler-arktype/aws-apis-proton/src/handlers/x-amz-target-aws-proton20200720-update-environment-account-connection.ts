import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentAccountConnection',
  postXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
