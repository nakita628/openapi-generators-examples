import { Elysia } from 'elysia'
import {
  InvalidSubnetSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
  SubnetSchema,
  SubnetGroupSchema,
  SubnetGroupNotFoundFaultSchema,
  SubnetIdentifierListSchema,
  SubnetInUseSchema,
  SubnetListSchema,
  SubnetQuotaExceededFaultSchema,
  UpdateSubnetGroupRequestSchema,
  UpdateSubnetGroupResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3UpdatesubnetgroupModel } from './model'

export const xAmzTargetAmazondaxv3Updatesubnetgroup = new Elysia()
  .model({
    InvalidSubnet: InvalidSubnetSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
    Subnet: SubnetSchema,
    SubnetGroup: SubnetGroupSchema,
    SubnetGroupNotFoundFault: SubnetGroupNotFoundFaultSchema,
    SubnetIdentifierList: SubnetIdentifierListSchema,
    SubnetInUse: SubnetInUseSchema,
    SubnetList: SubnetListSchema,
    SubnetQuotaExceededFault: SubnetQuotaExceededFaultSchema,
    UpdateSubnetGroupRequest: UpdateSubnetGroupRequestSchema,
    UpdateSubnetGroupResponse: UpdateSubnetGroupResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3UpdatesubnetgroupModel.UpdateSubnetGroupHeaders,
    body: 'UpdateSubnetGroupRequest',
    response: {
      200: 'UpdateSubnetGroupResponse',
      480: 'SubnetGroupNotFoundFault',
      481: 'SubnetQuotaExceededFault',
      482: 'SubnetInUse',
      483: 'InvalidSubnet',
      484: 'ServiceLinkedRoleNotFoundFault',
    },
    detail: {
      tags: [],
      description: 'Modifies an existing subnet group.',
      operationId: 'UpdateSubnetGroup',
    },
  })
