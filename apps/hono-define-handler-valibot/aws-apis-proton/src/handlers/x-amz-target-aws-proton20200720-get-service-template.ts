import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetServiceTemplateHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetServiceTemplateHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetServiceTemplate',
  postXAmzTargetAwsProton20200720GetServiceTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
