import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateServiceTemplateVersionHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateServiceTemplateVersionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateServiceTemplateVersion',
  postXAmzTargetAwsProton20200720CreateServiceTemplateVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
