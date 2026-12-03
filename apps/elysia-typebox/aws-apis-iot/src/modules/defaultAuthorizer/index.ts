import { Elysia } from 'elysia'
import {
  AuthorizerArnSchema,
  AuthorizerDescriptionSchema,
  AuthorizerFunctionArnSchema,
  AuthorizerNameSchema,
  AuthorizerStatusSchema,
  BooleanKeySchema,
  ClearDefaultAuthorizerResponseSchema,
  DateTypeSchema,
  DescribeDefaultAuthorizerResponseSchema,
  EnableCachingForHttpSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  KeyValueSchema,
  PublicKeyMapSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  SetDefaultAuthorizerResponseSchema,
  ThrottlingExceptionSchema,
  TokenKeyNameSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DefaultAuthorizerModel } from './model'

export const defaultAuthorizer = new Elysia()
  .model({
    AuthorizerArn: AuthorizerArnSchema,
    AuthorizerDescription: AuthorizerDescriptionSchema,
    AuthorizerFunctionArn: AuthorizerFunctionArnSchema,
    AuthorizerName: AuthorizerNameSchema,
    AuthorizerStatus: AuthorizerStatusSchema,
    BooleanKey: BooleanKeySchema,
    ClearDefaultAuthorizerResponse: ClearDefaultAuthorizerResponseSchema,
    DateType: DateTypeSchema,
    DescribeDefaultAuthorizerResponse: DescribeDefaultAuthorizerResponseSchema,
    EnableCachingForHttp: EnableCachingForHttpSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    KeyValue: KeyValueSchema,
    PublicKeyMap: PublicKeyMapSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    SetDefaultAuthorizerResponse: SetDefaultAuthorizerResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TokenKeyName: TokenKeyNameSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/default-authorizer', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DefaultAuthorizerModel.DescribeDefaultAuthorizerHeaders,
    response: {
      200: 'DescribeDefaultAuthorizerResponse',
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
        '<p>Describes the default authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDefaultAuthorizer</a> action.</p>',
      operationId: 'DescribeDefaultAuthorizer',
    },
  })
  .post('/default-authorizer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DefaultAuthorizerModel.SetDefaultAuthorizerHeaders,
    body: DefaultAuthorizerModel.SetDefaultAuthorizerBody,
    response: {
      200: 'SetDefaultAuthorizerResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
      486: 'ResourceAlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the default authorizer. This will be used if a websocket connection is made without specifying an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetDefaultAuthorizer</a> action.</p>',
      operationId: 'SetDefaultAuthorizer',
    },
  })
  .delete('/default-authorizer', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DefaultAuthorizerModel.ClearDefaultAuthorizerHeaders,
    response: {
      200: 'ClearDefaultAuthorizerResponse',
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
        '<p>Clears the default authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ClearDefaultAuthorizer</a> action.</p>',
      operationId: 'ClearDefaultAuthorizer',
    },
  })
