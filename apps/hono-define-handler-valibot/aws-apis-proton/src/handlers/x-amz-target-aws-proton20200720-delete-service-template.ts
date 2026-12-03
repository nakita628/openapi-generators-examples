import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720DeleteServiceTemplateHandler } from '../routes'

export const xAmzTargetAwsProton20200720DeleteServiceTemplateHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate',
  postXAmzTargetAwsProton20200720DeleteServiceTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
