import { Elysia } from 'elysia'
import {
  AwsAccountIdSchema,
  CreateRoleAliasResponseSchema,
  CredentialDurationSecondsSchema,
  DateTypeSchema,
  DeleteConflictExceptionSchema,
  DeleteRoleAliasResponseSchema,
  DescribeRoleAliasResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListRoleAliasesResponseSchema,
  MarkerSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleAliasSchema,
  RoleAliasArnSchema,
  RoleAliasDescriptionSchema,
  RoleAliasesSchema,
  RoleArnSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  UpdateRoleAliasResponseSchema,
} from '../../components/schemas'
import { RoleAliasesModel } from './model'

export const roleAliases = new Elysia()
  .model({
    AwsAccountId: AwsAccountIdSchema,
    CreateRoleAliasResponse: CreateRoleAliasResponseSchema,
    CredentialDurationSeconds: CredentialDurationSecondsSchema,
    DateType: DateTypeSchema,
    DeleteConflictException: DeleteConflictExceptionSchema,
    DeleteRoleAliasResponse: DeleteRoleAliasResponseSchema,
    DescribeRoleAliasResponse: DescribeRoleAliasResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListRoleAliasesResponse: ListRoleAliasesResponseSchema,
    Marker: MarkerSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleAlias: RoleAliasSchema,
    RoleAliasArn: RoleAliasArnSchema,
    RoleAliasDescription: RoleAliasDescriptionSchema,
    RoleAliases: RoleAliasesSchema,
    RoleArn: RoleArnSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateRoleAliasResponse: UpdateRoleAliasResponseSchema,
  })
  .get('/role-aliases/:roleAlias', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RoleAliasesModel.DescribeRoleAliasParams,
    headers: RoleAliasesModel.DescribeRoleAliasHeaders,
    response: {
      200: 'DescribeRoleAliasResponse',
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
        '<p>Describes a role alias.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeRoleAlias</a> action.</p>',
      operationId: 'DescribeRoleAlias',
    },
  })
  .put('/role-aliases/:roleAlias', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RoleAliasesModel.UpdateRoleAliasParams,
    headers: RoleAliasesModel.UpdateRoleAliasHeaders,
    body: RoleAliasesModel.UpdateRoleAliasBody,
    response: {
      200: 'UpdateRoleAliasResponse',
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
        '<p>Updates a role alias.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateRoleAlias</a> action.</p>',
      operationId: 'UpdateRoleAlias',
    },
  })
  .post('/role-aliases/:roleAlias', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RoleAliasesModel.CreateRoleAliasParams,
    headers: RoleAliasesModel.CreateRoleAliasHeaders,
    body: RoleAliasesModel.CreateRoleAliasBody,
    response: {
      200: 'CreateRoleAliasResponse',
      480: 'ResourceAlreadyExistsException',
      481: 'InvalidRequestException',
      482: 'LimitExceededException',
      483: 'ThrottlingException',
      484: 'UnauthorizedException',
      485: 'ServiceUnavailableException',
      486: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a role alias.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateRoleAlias</a> action.</p>',
      operationId: 'CreateRoleAlias',
    },
  })
  .delete('/role-aliases/:roleAlias', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RoleAliasesModel.DeleteRoleAliasParams,
    headers: RoleAliasesModel.DeleteRoleAliasHeaders,
    response: {
      200: 'DeleteRoleAliasResponse',
      480: 'DeleteConflictException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
      486: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a role alias</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteRoleAlias</a> action.</p>',
      operationId: 'DeleteRoleAlias',
    },
  })
  .get('/role-aliases', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RoleAliasesModel.ListRoleAliasesQuery,
    headers: RoleAliasesModel.ListRoleAliasesHeaders,
    response: {
      200: 'ListRoleAliasesResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the role aliases registered in your account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListRoleAliases</a> action.</p>',
      operationId: 'ListRoleAliases',
    },
  })
