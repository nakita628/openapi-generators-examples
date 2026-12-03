import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateServiceTemplateHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateServiceTemplateHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate',
  postXAmzTargetAwsProton20200720UpdateServiceTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
