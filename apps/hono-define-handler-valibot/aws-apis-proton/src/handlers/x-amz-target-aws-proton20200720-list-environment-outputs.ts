import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListEnvironmentOutputsHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListEnvironmentOutputsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs',
  postXAmzTargetAwsProton20200720ListEnvironmentOutputsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
