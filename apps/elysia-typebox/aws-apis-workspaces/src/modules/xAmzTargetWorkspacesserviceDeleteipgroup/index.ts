import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteIpGroupRequestSchema,
  DeleteIpGroupResultSchema,
  InvalidParameterValuesExceptionSchema,
  IpGroupIdSchema,
  ResourceAssociatedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDeleteipgroupModel } from './model'

export const xAmzTargetWorkspacesserviceDeleteipgroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteIpGroupRequest: DeleteIpGroupRequestSchema,
    DeleteIpGroupResult: DeleteIpGroupResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    IpGroupId: IpGroupIdSchema,
    ResourceAssociatedException: ResourceAssociatedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DeleteIpGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceDeleteipgroupModel.DeleteIpGroupHeaders,
    body: 'DeleteIpGroupRequest',
    response: {
      200: 'DeleteIpGroupResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'ResourceAssociatedException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified IP access control group.</p> <p>You cannot delete an IP access control group that is associated with a directory.</p>',
      operationId: 'DeleteIpGroup',
    },
  })
