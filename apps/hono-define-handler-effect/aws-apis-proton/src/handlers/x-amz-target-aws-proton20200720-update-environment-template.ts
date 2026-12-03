import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateEnvironmentTemplateHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate',
  postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
