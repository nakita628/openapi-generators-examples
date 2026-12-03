import { Elysia } from 'elysia'
import {
  AttributeMappingTypeSchema,
  DateTypeSchema,
  GetIdentityProviderByIdentifierRequestSchema,
  GetIdentityProviderByIdentifierResponseSchema,
  IdentityProviderTypeSchema,
  IdentityProviderTypeTypeSchema,
  IdpIdentifierTypeSchema,
  IdpIdentifiersListTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ProviderDetailsTypeSchema,
  ProviderNameTypeSchema,
  ResourceNotFoundExceptionSchema,
  StringTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceGetidentityproviderbyidentifierModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceGetidentityproviderbyidentifier =
  new Elysia()
    .model({
      AttributeMappingType: AttributeMappingTypeSchema,
      DateType: DateTypeSchema,
      GetIdentityProviderByIdentifierRequest: GetIdentityProviderByIdentifierRequestSchema,
      GetIdentityProviderByIdentifierResponse: GetIdentityProviderByIdentifierResponseSchema,
      IdentityProviderType: IdentityProviderTypeSchema,
      IdentityProviderTypeType: IdentityProviderTypeTypeSchema,
      IdpIdentifierType: IdpIdentifierTypeSchema,
      IdpIdentifiersListType: IdpIdentifiersListTypeSchema,
      InternalErrorException: InternalErrorExceptionSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      NotAuthorizedException: NotAuthorizedExceptionSchema,
      ProviderDetailsType: ProviderDetailsTypeSchema,
      ProviderNameType: ProviderNameTypeSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      StringType: StringTypeSchema,
      TooManyRequestsException: TooManyRequestsExceptionSchema,
      UserPoolIdType: UserPoolIdTypeSchema,
    })
    .post(
      '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAwscognitoidentityproviderserviceGetidentityproviderbyidentifierModel.GetIdentityProviderByIdentifierHeaders,
        body: 'GetIdentityProviderByIdentifierRequest',
        response: {
          200: 'GetIdentityProviderByIdentifierResponse',
          480: 'InvalidParameterException',
          481: 'ResourceNotFoundException',
          482: 'NotAuthorizedException',
          483: 'TooManyRequestsException',
          484: 'InternalErrorException',
        },
        detail: {
          tags: [],
          description: 'Gets the specified IdP.',
          operationId: 'GetIdentityProviderByIdentifier',
        },
      },
    )
