import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionHandler } from '../routes'

export const xAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.AcceptEnvironmentAccountConnection',
  postXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
