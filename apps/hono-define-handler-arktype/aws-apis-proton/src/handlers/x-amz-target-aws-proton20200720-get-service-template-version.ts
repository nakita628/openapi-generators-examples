import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetServiceTemplateVersionHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetServiceTemplateVersionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion',
  postXAmzTargetAwsProton20200720GetServiceTemplateVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
