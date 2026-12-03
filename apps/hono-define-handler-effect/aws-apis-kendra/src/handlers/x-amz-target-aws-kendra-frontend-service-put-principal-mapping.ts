import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServicePutPrincipalMappingHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServicePutPrincipalMappingHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping',
  postXAmzTargetAWSKendraFrontendServicePutPrincipalMappingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
