import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListPolicyPrincipalsResponseSchema,
  MarkerSchema,
  PrincipalArnSchema,
  PrincipalsSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { PolicyPrincipalsXAmznIotPolicyModel } from './model'

export const policyPrincipalsXAmznIotPolicy = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListPolicyPrincipalsResponse: ListPolicyPrincipalsResponseSchema,
    Marker: MarkerSchema,
    PrincipalArn: PrincipalArnSchema,
    Principals: PrincipalsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/policy-principals#x-amzn-iot-policy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PolicyPrincipalsXAmznIotPolicyModel.ListPolicyPrincipalsQuery,
    headers: PolicyPrincipalsXAmznIotPolicyModel.ListPolicyPrincipalsHeaders,
    response: {
      200: 'ListPolicyPrincipalsResponse',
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
        '<p>Lists the principals associated with the specified policy.</p> <p> <b>Note:</b> This action is deprecated and works as expected for backward compatibility, but we won\'t add enhancements. Use <a>ListTargetsForPolicy</a> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPolicyPrincipals</a> action.</p>',
      operationId: 'ListPolicyPrincipals',
    },
  })
