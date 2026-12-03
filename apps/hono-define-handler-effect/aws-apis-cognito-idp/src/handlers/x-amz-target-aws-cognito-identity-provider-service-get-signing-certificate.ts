import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetSigningCertificateHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate',
    postXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
