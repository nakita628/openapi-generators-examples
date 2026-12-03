import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceListTagsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource',
    postXAmzTargetAWSCognitoIdentityProviderServiceListTagsForResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
