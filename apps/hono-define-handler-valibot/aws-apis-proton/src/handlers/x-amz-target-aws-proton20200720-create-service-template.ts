import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateServiceTemplateHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateServiceTemplateHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateServiceTemplate',
  postXAmzTargetAwsProton20200720CreateServiceTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
