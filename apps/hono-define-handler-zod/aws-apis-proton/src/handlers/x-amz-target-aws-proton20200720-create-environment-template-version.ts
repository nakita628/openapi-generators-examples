import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateEnvironmentTemplateVersion',
  postXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
