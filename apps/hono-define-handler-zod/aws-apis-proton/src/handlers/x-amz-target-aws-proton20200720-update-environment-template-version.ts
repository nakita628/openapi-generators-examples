import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion',
  postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
