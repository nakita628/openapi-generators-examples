import { Elysia } from 'elysia'
import {
  DeleteParameterGroupRequestSchema,
  DeleteParameterGroupResponseSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidParameterGroupStateFaultSchema,
  InvalidParameterValueExceptionSchema,
  ParameterGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3DeleteparametergroupModel } from './model'

export const xAmzTargetAmazondaxv3Deleteparametergroup = new Elysia()
  .model({
    DeleteParameterGroupRequest: DeleteParameterGroupRequestSchema,
    DeleteParameterGroupResponse: DeleteParameterGroupResponseSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidParameterGroupStateFault: InvalidParameterGroupStateFaultSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ParameterGroupNotFoundFault: ParameterGroupNotFoundFaultSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3DeleteparametergroupModel.DeleteParameterGroupHeaders,
    body: 'DeleteParameterGroupRequest',
    response: {
      200: 'DeleteParameterGroupResponse',
      480: 'InvalidParameterGroupStateFault',
      481: 'ParameterGroupNotFoundFault',
      482: 'ServiceLinkedRoleNotFoundFault',
      483: 'InvalidParameterValueException',
      484: 'InvalidParameterCombinationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified parameter group. You cannot delete a parameter group if it is associated with any DAX clusters.',
      operationId: 'DeleteParameterGroup',
    },
  })
