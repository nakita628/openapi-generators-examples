import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionHandler } from '../routes'

export const xAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion',
  postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
