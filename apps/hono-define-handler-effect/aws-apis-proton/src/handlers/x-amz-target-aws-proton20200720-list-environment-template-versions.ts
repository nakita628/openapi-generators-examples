import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions',
  postXAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
