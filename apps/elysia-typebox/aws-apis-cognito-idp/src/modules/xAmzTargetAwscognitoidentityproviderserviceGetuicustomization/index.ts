import { Elysia } from 'elysia'
import {
  CSSTypeSchema,
  CSSVersionTypeSchema,
  ClientIdTypeSchema,
  DateTypeSchema,
  GetUICustomizationRequestSchema,
  GetUICustomizationResponseSchema,
  ImageUrlTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UICustomizationTypeSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceGetuicustomizationModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceGetuicustomization = new Elysia()
  .model({
    CSSType: CSSTypeSchema,
    CSSVersionType: CSSVersionTypeSchema,
    ClientIdType: ClientIdTypeSchema,
    DateType: DateTypeSchema,
    GetUICustomizationRequest: GetUICustomizationRequestSchema,
    GetUICustomizationResponse: GetUICustomizationResponseSchema,
    ImageUrlType: ImageUrlTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UICustomizationType: UICustomizationTypeSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceGetuicustomizationModel.GetUICustomizationHeaders,
      body: 'GetUICustomizationRequest',
      response: {
        200: 'GetUICustomizationResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          "Gets the user interface (UI) Customization information for a particular app client's app UI, if any such information exists for the client. If nothing is set for the particular client, but there is an existing pool level customization (the app <code>clientId</code> is <code>ALL</code>), then that information is returned. If nothing is present, then an empty shape is returned.",
        operationId: 'GetUICustomization',
      },
    },
  )
