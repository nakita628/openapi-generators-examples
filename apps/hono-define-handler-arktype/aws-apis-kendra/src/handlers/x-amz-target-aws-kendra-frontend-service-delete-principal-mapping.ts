import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDeletePrincipalMappingHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping',
  postXAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
