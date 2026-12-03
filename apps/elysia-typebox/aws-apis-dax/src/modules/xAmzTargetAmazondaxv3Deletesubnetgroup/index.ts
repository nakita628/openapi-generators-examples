import { Elysia } from 'elysia'
import {
  DeleteSubnetGroupRequestSchema,
  DeleteSubnetGroupResponseSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
  SubnetGroupInUseFaultSchema,
  SubnetGroupNotFoundFaultSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3DeletesubnetgroupModel } from './model'

export const xAmzTargetAmazondaxv3Deletesubnetgroup = new Elysia()
  .model({
    DeleteSubnetGroupRequest: DeleteSubnetGroupRequestSchema,
    DeleteSubnetGroupResponse: DeleteSubnetGroupResponseSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
    SubnetGroupInUseFault: SubnetGroupInUseFaultSchema,
    SubnetGroupNotFoundFault: SubnetGroupNotFoundFaultSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3DeletesubnetgroupModel.DeleteSubnetGroupHeaders,
    body: 'DeleteSubnetGroupRequest',
    response: {
      200: 'DeleteSubnetGroupResponse',
      480: 'SubnetGroupInUseFault',
      481: 'SubnetGroupNotFoundFault',
      482: 'ServiceLinkedRoleNotFoundFault',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a subnet group.</p> <note> <p>You cannot delete a subnet group if it is associated with any DAX clusters.</p> </note>',
      operationId: 'DeleteSubnetGroup',
    },
  })
