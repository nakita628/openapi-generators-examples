import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssociateIpGroupsRequestSchema,
  AssociateIpGroupsResultSchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  IpGroupIdSchema,
  IpGroupIdListSchema,
  OperationNotSupportedExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceAssociateipgroupsModel } from './model'

export const xAmzTargetWorkspacesserviceAssociateipgroups = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssociateIpGroupsRequest: AssociateIpGroupsRequestSchema,
    AssociateIpGroupsResult: AssociateIpGroupsResultSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    IpGroupId: IpGroupIdSchema,
    IpGroupIdList: IpGroupIdListSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.AssociateIpGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceAssociateipgroupsModel.AssociateIpGroupsHeaders,
    body: 'AssociateIpGroupsRequest',
    response: {
      200: 'AssociateIpGroupsResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'ResourceLimitExceededException',
      483: 'InvalidResourceStateException',
      484: 'AccessDeniedException',
      485: 'OperationNotSupportedException',
    },
    detail: {
      tags: [],
      description: 'Associates the specified IP access control group with the specified directory.',
      operationId: 'AssociateIpGroups',
    },
  })
