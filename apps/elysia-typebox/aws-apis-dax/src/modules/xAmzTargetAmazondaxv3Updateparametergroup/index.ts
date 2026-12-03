import { Elysia } from 'elysia'
import {
  InvalidParameterCombinationExceptionSchema,
  InvalidParameterGroupStateFaultSchema,
  InvalidParameterValueExceptionSchema,
  ParameterGroupSchema,
  ParameterGroupNotFoundFaultSchema,
  ParameterNameValueSchema,
  ParameterNameValueListSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
  UpdateParameterGroupRequestSchema,
  UpdateParameterGroupResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3UpdateparametergroupModel } from './model'

export const xAmzTargetAmazondaxv3Updateparametergroup = new Elysia()
  .model({
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidParameterGroupStateFault: InvalidParameterGroupStateFaultSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ParameterGroup: ParameterGroupSchema,
    ParameterGroupNotFoundFault: ParameterGroupNotFoundFaultSchema,
    ParameterNameValue: ParameterNameValueSchema,
    ParameterNameValueList: ParameterNameValueListSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
    UpdateParameterGroupRequest: UpdateParameterGroupRequestSchema,
    UpdateParameterGroupResponse: UpdateParameterGroupResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3UpdateparametergroupModel.UpdateParameterGroupHeaders,
    body: 'UpdateParameterGroupRequest',
    response: {
      200: 'UpdateParameterGroupResponse',
      480: 'InvalidParameterGroupStateFault',
      481: 'ParameterGroupNotFoundFault',
      482: 'ServiceLinkedRoleNotFoundFault',
      483: 'InvalidParameterValueException',
      484: 'InvalidParameterCombinationException',
    },
    detail: {
      tags: [],
      description:
        'Modifies the parameters of a parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
      operationId: 'UpdateParameterGroup',
    },
  })
