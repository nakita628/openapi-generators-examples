import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDescribePrincipalMappingHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping',
  postXAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
