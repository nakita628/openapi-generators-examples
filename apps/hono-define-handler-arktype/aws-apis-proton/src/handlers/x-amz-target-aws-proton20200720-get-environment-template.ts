import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetEnvironmentTemplateHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetEnvironmentTemplateHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate',
  postXAmzTargetAwsProton20200720GetEnvironmentTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
