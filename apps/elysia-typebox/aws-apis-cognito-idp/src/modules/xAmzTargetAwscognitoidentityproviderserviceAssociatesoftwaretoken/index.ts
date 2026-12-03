import { Elysia } from 'elysia'
import {
  AssociateSoftwareTokenRequestSchema,
  AssociateSoftwareTokenResponseSchema,
  ConcurrentModificationExceptionSchema,
  ForbiddenExceptionSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SecretCodeTypeSchema,
  SessionTypeSchema,
  SoftwareTokenMFANotFoundExceptionSchema,
  TokenModelTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAssociatesoftwaretokenModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAssociatesoftwaretoken = new Elysia()
  .model({
    AssociateSoftwareTokenRequest: AssociateSoftwareTokenRequestSchema,
    AssociateSoftwareTokenResponse: AssociateSoftwareTokenResponseSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecretCodeType: SecretCodeTypeSchema,
    SessionType: SessionTypeSchema,
    SoftwareTokenMFANotFoundException: SoftwareTokenMFANotFoundExceptionSchema,
    TokenModelType: TokenModelTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAssociatesoftwaretokenModel.AssociateSoftwareTokenHeaders,
      body: 'AssociateSoftwareTokenRequest',
      response: {
        200: 'AssociateSoftwareTokenResponse',
        480: 'ConcurrentModificationException',
        481: 'InvalidParameterException',
        482: 'NotAuthorizedException',
        483: 'ResourceNotFoundException',
        484: 'InternalErrorException',
        485: 'SoftwareTokenMFANotFoundException',
        486: 'ForbiddenException',
      },
      detail: {
        tags: [],
        description:
          "<p>Begins setup of time-based one-time password (TOTP) multi-factor authentication (MFA) for a user, with a unique private key that Amazon Cognito generates and returns in the API response. You can authorize an <code>AssociateSoftwareToken</code> request with either the user's access token, or a session string from a challenge response that you received from Amazon Cognito.</p> <note> <p>Amazon Cognito disassociates an existing software token when you verify the new token in a <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerifySoftwareToken.html\"> VerifySoftwareToken</a> API request. If you don't verify the software token and your user pool doesn't require MFA, the user can then authenticate with user name and password credentials alone. If your user pool requires TOTP MFA, Amazon Cognito generates an <code>MFA_SETUP</code> or <code>SOFTWARE_TOKEN_SETUP</code> challenge each time your user signs. Complete setup with <code>AssociateSoftwareToken</code> and <code>VerifySoftwareToken</code>.</p> <p>After you set up software token MFA for your user, Amazon Cognito generates a <code>SOFTWARE_TOKEN_MFA</code> challenge when they authenticate. Respond to this challenge with your user's TOTP.</p> </note> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
        operationId: 'AssociateSoftwareToken',
      },
    },
  )
