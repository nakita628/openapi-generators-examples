import { Elysia } from 'elysia'
import {
  CreateParameterGroupRequestSchema,
  CreateParameterGroupResponseSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidParameterGroupStateFaultSchema,
  InvalidParameterValueExceptionSchema,
  ParameterGroupSchema,
  ParameterGroupAlreadyExistsFaultSchema,
  ParameterGroupQuotaExceededFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3CreateparametergroupModel } from './model'

export const xAmzTargetAmazondaxv3Createparametergroup = new Elysia()
  .model({
    CreateParameterGroupRequest: CreateParameterGroupRequestSchema,
    CreateParameterGroupResponse: CreateParameterGroupResponseSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidParameterGroupStateFault: InvalidParameterGroupStateFaultSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ParameterGroup: ParameterGroupSchema,
    ParameterGroupAlreadyExistsFault: ParameterGroupAlreadyExistsFaultSchema,
    ParameterGroupQuotaExceededFault: ParameterGroupQuotaExceededFaultSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.CreateParameterGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3CreateparametergroupModel.CreateParameterGroupHeaders,
    body: 'CreateParameterGroupRequest',
    response: {
      200: 'CreateParameterGroupResponse',
      480: 'ParameterGroupQuotaExceededFault',
      481: 'ParameterGroupAlreadyExistsFault',
      482: 'InvalidParameterGroupStateFault',
      483: 'ServiceLinkedRoleNotFoundFault',
      484: 'InvalidParameterValueException',
      485: 'InvalidParameterCombinationException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new parameter group. A parameter group is a collection of parameters that you apply to all of the nodes in a DAX cluster.',
      operationId: 'CreateParameterGroup',
    },
  })
