import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetCsvHeaderHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader',
  postXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeaderHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
