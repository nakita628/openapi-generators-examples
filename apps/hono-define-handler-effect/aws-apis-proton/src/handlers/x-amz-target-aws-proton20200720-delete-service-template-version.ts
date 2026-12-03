import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720DeleteServiceTemplateVersionHandler } from '../routes'

export const xAmzTargetAwsProton20200720DeleteServiceTemplateVersionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion',
  postXAmzTargetAwsProton20200720DeleteServiceTemplateVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
