import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetEnvironmentTemplateVersionHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetEnvironmentTemplateVersionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion',
  postXAmzTargetAwsProton20200720GetEnvironmentTemplateVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
