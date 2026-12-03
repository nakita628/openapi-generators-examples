import { Elysia } from 'elysia'
import {
  CSSTypeSchema,
  CSSVersionTypeSchema,
  ClientIdTypeSchema,
  DateTypeSchema,
  ImageFileTypeSchema,
  ImageUrlTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SetUICustomizationRequestSchema,
  SetUICustomizationResponseSchema,
  TooManyRequestsExceptionSchema,
  UICustomizationTypeSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceSetuicustomizationModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceSetuicustomization = new Elysia()
  .model({
    CSSType: CSSTypeSchema,
    CSSVersionType: CSSVersionTypeSchema,
    ClientIdType: ClientIdTypeSchema,
    DateType: DateTypeSchema,
    ImageFileType: ImageFileTypeSchema,
    ImageUrlType: ImageUrlTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SetUICustomizationRequest: SetUICustomizationRequestSchema,
    SetUICustomizationResponse: SetUICustomizationResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UICustomizationType: UICustomizationTypeSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceSetuicustomizationModel.SetUICustomizationHeaders,
      body: 'SetUICustomizationRequest',
      response: {
        200: 'SetUICustomizationResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          "<p>Sets the user interface (UI) customization information for a user pool's built-in app UI.</p> <p>You can specify app UI customization settings for a single client (with a specific <code>clientId</code>) or for all clients (by setting the <code>clientId</code> to <code>ALL</code>). If you specify <code>ALL</code>, the default configuration is used for every client that has no previously set UI customization. If you specify UI customization settings for a particular client, it will no longer return to the <code>ALL</code> configuration.</p> <note> <p>To use this API, your user pool must have a domain associated with it. Otherwise, there is no place to host the app's pages, and the service will throw an error.</p> </note>",
        operationId: 'SetUICustomization',
      },
    },
  )
