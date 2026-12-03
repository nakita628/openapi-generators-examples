import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateHandler } from '../routes'

export const xAmzTargetAwsProton20200720DeleteEnvironmentTemplateHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate',
  postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
