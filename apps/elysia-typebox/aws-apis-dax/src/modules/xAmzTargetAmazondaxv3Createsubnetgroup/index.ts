import { Elysia } from 'elysia'
import {
  CreateSubnetGroupRequestSchema,
  CreateSubnetGroupResponseSchema,
  InvalidSubnetSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
  SubnetSchema,
  SubnetGroupSchema,
  SubnetGroupAlreadyExistsFaultSchema,
  SubnetGroupQuotaExceededFaultSchema,
  SubnetIdentifierListSchema,
  SubnetListSchema,
  SubnetQuotaExceededFaultSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3CreatesubnetgroupModel } from './model'

export const xAmzTargetAmazondaxv3Createsubnetgroup = new Elysia()
  .model({
    CreateSubnetGroupRequest: CreateSubnetGroupRequestSchema,
    CreateSubnetGroupResponse: CreateSubnetGroupResponseSchema,
    InvalidSubnet: InvalidSubnetSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
    Subnet: SubnetSchema,
    SubnetGroup: SubnetGroupSchema,
    SubnetGroupAlreadyExistsFault: SubnetGroupAlreadyExistsFaultSchema,
    SubnetGroupQuotaExceededFault: SubnetGroupQuotaExceededFaultSchema,
    SubnetIdentifierList: SubnetIdentifierListSchema,
    SubnetList: SubnetListSchema,
    SubnetQuotaExceededFault: SubnetQuotaExceededFaultSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3CreatesubnetgroupModel.CreateSubnetGroupHeaders,
    body: 'CreateSubnetGroupRequest',
    response: {
      200: 'CreateSubnetGroupResponse',
      480: 'SubnetGroupAlreadyExistsFault',
      481: 'SubnetGroupQuotaExceededFault',
      482: 'SubnetQuotaExceededFault',
      483: 'InvalidSubnet',
      484: 'ServiceLinkedRoleNotFoundFault',
    },
    detail: {
      tags: [],
      description: 'Creates a new subnet group.',
      operationId: 'CreateSubnetGroup',
    },
  })
