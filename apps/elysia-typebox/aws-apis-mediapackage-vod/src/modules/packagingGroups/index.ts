import { Elysia } from 'elysia'
import {
  AuthorizationSchema,
  ConfigureLogsResponseSchema,
  CreatePackagingGroupResponseSchema,
  DeletePackagingGroupResponseSchema,
  DescribePackagingGroupResponseSchema,
  EgressAccessLogsSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  ListPackagingGroupsResponseSchema,
  NotFoundExceptionSchema,
  PackagingGroupSchema,
  ServiceUnavailableExceptionSchema,
  TagsSchema,
  TooManyRequestsExceptionSchema,
  UnprocessableEntityExceptionSchema,
  UpdatePackagingGroupResponseSchema,
  IntegerSchema,
  ListOfPackagingGroupSchema,
  StringSchema,
} from '../../components/schemas'
import { PackagingGroupsModel } from './model'

export const packagingGroups = new Elysia()
  .model({
    Authorization: AuthorizationSchema,
    ConfigureLogsResponse: ConfigureLogsResponseSchema,
    CreatePackagingGroupResponse: CreatePackagingGroupResponseSchema,
    DeletePackagingGroupResponse: DeletePackagingGroupResponseSchema,
    DescribePackagingGroupResponse: DescribePackagingGroupResponseSchema,
    EgressAccessLogs: EgressAccessLogsSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListPackagingGroupsResponse: ListPackagingGroupsResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    PackagingGroup: PackagingGroupSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tags: TagsSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnprocessableEntityException: UnprocessableEntityExceptionSchema,
    UpdatePackagingGroupResponse: UpdatePackagingGroupResponseSchema,
    Integer: IntegerSchema,
    ListOfPackagingGroup: ListOfPackagingGroupSchema,
    String: StringSchema,
  })
  .put('/packaging_groups/:id/configure_logs', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PackagingGroupsModel.ConfigureLogsParams,
    headers: PackagingGroupsModel.ConfigureLogsHeaders,
    body: PackagingGroupsModel.ConfigureLogsBody,
    response: {
      200: 'ConfigureLogsResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: "Changes the packaging group's properities to configure log subscription",
      operationId: 'ConfigureLogs',
    },
  })
  .get('/packaging_groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PackagingGroupsModel.ListPackagingGroupsQuery,
    headers: PackagingGroupsModel.ListPackagingGroupsHeaders,
    response: {
      200: 'ListPackagingGroupsResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Returns a collection of MediaPackage VOD PackagingGroup resources.',
      operationId: 'ListPackagingGroups',
    },
  })
  .post('/packaging_groups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PackagingGroupsModel.CreatePackagingGroupHeaders,
    body: PackagingGroupsModel.CreatePackagingGroupBody,
    response: {
      200: 'CreatePackagingGroupResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates a new MediaPackage VOD PackagingGroup resource.',
      operationId: 'CreatePackagingGroup',
    },
  })
  .get('/packaging_groups/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PackagingGroupsModel.DescribePackagingGroupParams,
    headers: PackagingGroupsModel.DescribePackagingGroupHeaders,
    response: {
      200: 'DescribePackagingGroupResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Returns a description of a MediaPackage VOD PackagingGroup resource.',
      operationId: 'DescribePackagingGroup',
    },
  })
  .put('/packaging_groups/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PackagingGroupsModel.UpdatePackagingGroupParams,
    headers: PackagingGroupsModel.UpdatePackagingGroupHeaders,
    body: PackagingGroupsModel.UpdatePackagingGroupBody,
    response: {
      200: 'UpdatePackagingGroupResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "Updates a specific packaging group. You can't change the id attribute or any other system-generated attributes.",
      operationId: 'UpdatePackagingGroup',
    },
  })
  .delete('/packaging_groups/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PackagingGroupsModel.DeletePackagingGroupParams,
    headers: PackagingGroupsModel.DeletePackagingGroupHeaders,
    response: {
      202: 'DeletePackagingGroupResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Deletes a MediaPackage VOD PackagingGroup resource.',
      operationId: 'DeletePackagingGroup',
    },
  })
