import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListPrincipalPoliciesResponseSchema,
  MarkerSchema,
  PoliciesSchema,
  PolicySchema,
  PolicyArnSchema,
  PolicyNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { PrincipalPoliciesXAmznIotPrincipalModel } from './model'

export const principalPoliciesXAmznIotPrincipal = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListPrincipalPoliciesResponse: ListPrincipalPoliciesResponseSchema,
    Marker: MarkerSchema,
    Policies: PoliciesSchema,
    Policy: PolicySchema,
    PolicyArn: PolicyArnSchema,
    PolicyName: PolicyNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/principal-policies#x-amzn-iot-principal', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PrincipalPoliciesXAmznIotPrincipalModel.ListPrincipalPoliciesQuery,
    headers: PrincipalPoliciesXAmznIotPrincipalModel.ListPrincipalPoliciesHeaders,
    response: {
      200: 'ListPrincipalPoliciesResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the policies attached to the specified principal. If you use an Cognito identity, the ID must be in <a href="https://docs.aws.amazon.com/cognitoidentity/latest/APIReference/API_GetCredentialsForIdentity.html#API_GetCredentialsForIdentity_RequestSyntax">AmazonCognito Identity format</a>.</p> <p> <b>Note:</b> This action is deprecated and works as expected for backward compatibility, but we won\'t add enhancements. Use <a>ListAttachedPolicies</a> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPrincipalPolicies</a> action.</p>',
      operationId: 'ListPrincipalPolicies',
    },
  })
