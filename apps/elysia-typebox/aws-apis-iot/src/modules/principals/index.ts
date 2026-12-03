import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListPrincipalThingsResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThingNameSchema,
  ThingNameListSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { PrincipalsModel } from './model'

export const principals = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListPrincipalThingsResponse: ListPrincipalThingsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThingName: ThingNameSchema,
    ThingNameList: ThingNameListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/principals/things#x-amzn-principal', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PrincipalsModel.ListPrincipalThingsQuery,
    headers: PrincipalsModel.ListPrincipalThingsHeaders,
    response: {
      200: 'ListPrincipalThingsResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the things associated with the specified principal. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPrincipalThings</a> action.</p>',
      operationId: 'ListPrincipalThings',
    },
  })
