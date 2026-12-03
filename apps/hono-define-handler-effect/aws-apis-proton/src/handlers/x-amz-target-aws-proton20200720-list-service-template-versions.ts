import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListServiceTemplateVersionsHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListServiceTemplateVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions',
  postXAmzTargetAwsProton20200720ListServiceTemplateVersionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
