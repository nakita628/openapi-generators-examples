import { Elysia } from 'elysia'
import {
  AddCustomAttributesRequestSchema,
  AddCustomAttributesResponseSchema,
  AttributeDataTypeSchema,
  BooleanTypeSchema,
  CustomAttributeNameTypeSchema,
  CustomAttributesListTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  NumberAttributeConstraintsTypeSchema,
  ResourceNotFoundExceptionSchema,
  SchemaAttributeTypeSchema,
  StringAttributeConstraintsTypeSchema,
  StringTypeSchema,
  TooManyRequestsExceptionSchema,
  UserImportInProgressExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAddcustomattributesModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAddcustomattributes = new Elysia()
  .model({
    AddCustomAttributesRequest: AddCustomAttributesRequestSchema,
    AddCustomAttributesResponse: AddCustomAttributesResponseSchema,
    AttributeDataType: AttributeDataTypeSchema,
    BooleanType: BooleanTypeSchema,
    CustomAttributeNameType: CustomAttributeNameTypeSchema,
    CustomAttributesListType: CustomAttributesListTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    NumberAttributeConstraintsType: NumberAttributeConstraintsTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SchemaAttributeType: SchemaAttributeTypeSchema,
    StringAttributeConstraintsType: StringAttributeConstraintsTypeSchema,
    StringType: StringTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserImportInProgressException: UserImportInProgressExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAddcustomattributesModel.AddCustomAttributesHeaders,
      body: 'AddCustomAttributesRequest',
      response: {
        200: 'AddCustomAttributesResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'UserImportInProgressException',
        485: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Adds additional user attributes to the user pool schema.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AddCustomAttributes',
      },
    },
  )
