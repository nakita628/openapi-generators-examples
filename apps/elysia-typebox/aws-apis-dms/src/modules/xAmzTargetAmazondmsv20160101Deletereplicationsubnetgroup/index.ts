import { Elysia } from 'elysia'
import {
  DeleteReplicationSubnetGroupMessageSchema,
  DeleteReplicationSubnetGroupResponseSchema,
  InvalidResourceStateFaultSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DeletereplicationsubnetgroupModel } from './model'

export const xAmzTargetAmazondmsv20160101Deletereplicationsubnetgroup = new Elysia()
  .model({
    DeleteReplicationSubnetGroupMessage: DeleteReplicationSubnetGroupMessageSchema,
    DeleteReplicationSubnetGroupResponse: DeleteReplicationSubnetGroupResponseSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101DeletereplicationsubnetgroupModel.DeleteReplicationSubnetGroupHeaders,
      body: 'DeleteReplicationSubnetGroupMessage',
      response: {
        200: 'DeleteReplicationSubnetGroupResponse',
        480: 'InvalidResourceStateFault',
        481: 'ResourceNotFoundFault',
      },
      detail: {
        tags: [],
        description: 'Deletes a subnet group.',
        operationId: 'DeleteReplicationSubnetGroup',
      },
    },
  )
