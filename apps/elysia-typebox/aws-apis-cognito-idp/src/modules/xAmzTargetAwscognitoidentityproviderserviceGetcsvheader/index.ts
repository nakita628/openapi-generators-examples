import { Elysia } from 'elysia'
import {
  GetCSVHeaderRequestSchema,
  GetCSVHeaderResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ListOfStringTypesSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceGetcsvheaderModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceGetcsvheader = new Elysia()
  .model({
    GetCSVHeaderRequest: GetCSVHeaderRequestSchema,
    GetCSVHeaderResponse: GetCSVHeaderResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListOfStringTypes: ListOfStringTypesSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringType: StringTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwscognitoidentityproviderserviceGetcsvheaderModel.GetCSVHeaderHeaders,
      body: 'GetCSVHeaderRequest',
      response: {
        200: 'GetCSVHeaderResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          'Gets the header information for the comma-separated value (CSV) file to be used as input for the user import job.',
        operationId: 'GetCSVHeader',
      },
    },
  )
