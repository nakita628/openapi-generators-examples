import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateEnvironmentTemplateHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateEnvironmentTemplateHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplate',
  postXAmzTargetAwsProton20200720CreateEnvironmentTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
