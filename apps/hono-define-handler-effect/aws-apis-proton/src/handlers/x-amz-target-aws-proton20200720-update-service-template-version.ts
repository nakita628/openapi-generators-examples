import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateServiceTemplateVersionHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateServiceTemplateVersionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion',
  postXAmzTargetAwsProton20200720UpdateServiceTemplateVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
