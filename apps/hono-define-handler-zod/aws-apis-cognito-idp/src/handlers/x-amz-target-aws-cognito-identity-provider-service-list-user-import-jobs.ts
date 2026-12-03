import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceListUserImportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs',
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserImportJobsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
