import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceStopUserImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob',
  postXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
