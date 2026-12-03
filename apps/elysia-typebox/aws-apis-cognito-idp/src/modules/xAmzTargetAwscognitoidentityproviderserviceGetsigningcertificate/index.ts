import { Elysia } from 'elysia'
import {
  GetSigningCertificateRequestSchema,
  GetSigningCertificateResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringTypeSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceGetsigningcertificateModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceGetsigningcertificate = new Elysia()
  .model({
    GetSigningCertificateRequest: GetSigningCertificateRequestSchema,
    GetSigningCertificateResponse: GetSigningCertificateResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringType: StringTypeSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceGetsigningcertificateModel.GetSigningCertificateHeaders,
      body: 'GetSigningCertificateRequest',
      response: {
        200: 'GetSigningCertificateResponse',
        480: 'InternalErrorException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          "<p>This method takes a user pool ID, and returns the signing certificate. The issued certificate is valid for 10 years from the date of issue.</p> <p>Amazon Cognito issues and assigns a new signing certificate annually. This process returns a new value in the response to <code>GetSigningCertificate</code>, but doesn't invalidate the original certificate.</p>",
        operationId: 'GetSigningCertificate',
      },
    },
  )
