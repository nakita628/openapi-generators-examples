import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DirectoryIdSchema,
  DisassociateIpGroupsRequestSchema,
  DisassociateIpGroupsResultSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  IpGroupIdSchema,
  IpGroupIdListSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDisassociateipgroupsModel } from './model'

export const xAmzTargetWorkspacesserviceDisassociateipgroups = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DisassociateIpGroupsRequest: DisassociateIpGroupsRequestSchema,
    DisassociateIpGroupsResult: DisassociateIpGroupsResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    IpGroupId: IpGroupIdSchema,
    IpGroupIdList: IpGroupIdListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DisassociateIpGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceDisassociateipgroupsModel.DisassociateIpGroupsHeaders,
    body: 'DisassociateIpGroupsRequest',
    response: {
      200: 'DisassociateIpGroupsResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'InvalidResourceStateException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Disassociates the specified IP access control group from the specified directory.',
      operationId: 'DisassociateIpGroups',
    },
  })
