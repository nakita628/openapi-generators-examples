import { Elysia } from 'elysia'
import {
  AWSAccountIdTypeSchema,
  ArnTypeSchema,
  CustomDomainConfigTypeSchema,
  DescribeUserPoolDomainRequestSchema,
  DescribeUserPoolDomainResponseSchema,
  DomainDescriptionTypeSchema,
  DomainStatusTypeSchema,
  DomainTypeSchema,
  DomainVersionTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketTypeSchema,
  StringTypeSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceDescribeuserpooldomainModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceDescribeuserpooldomain = new Elysia()
  .model({
    AWSAccountIdType: AWSAccountIdTypeSchema,
    ArnType: ArnTypeSchema,
    CustomDomainConfigType: CustomDomainConfigTypeSchema,
    DescribeUserPoolDomainRequest: DescribeUserPoolDomainRequestSchema,
    DescribeUserPoolDomainResponse: DescribeUserPoolDomainResponseSchema,
    DomainDescriptionType: DomainDescriptionTypeSchema,
    DomainStatusType: DomainStatusTypeSchema,
    DomainType: DomainTypeSchema,
    DomainVersionType: DomainVersionTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3BucketType: S3BucketTypeSchema,
    StringType: StringTypeSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceDescribeuserpooldomainModel.DescribeUserPoolDomainHeaders,
      body: 'DescribeUserPoolDomainRequest',
      response: {
        200: 'DescribeUserPoolDomainResponse',
        480: 'NotAuthorizedException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description: 'Gets information about a domain.',
        operationId: 'DescribeUserPoolDomain',
      },
    },
  )
