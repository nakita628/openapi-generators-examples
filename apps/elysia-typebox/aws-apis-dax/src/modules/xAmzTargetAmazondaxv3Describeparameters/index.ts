import { Elysia } from 'elysia'
import {
  ChangeTypeSchema,
  DescribeParametersRequestSchema,
  DescribeParametersResponseSchema,
  IntegerOptionalSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  IsModifiableSchema,
  NodeTypeSpecificValueSchema,
  NodeTypeSpecificValueListSchema,
  ParameterSchema,
  ParameterGroupNotFoundFaultSchema,
  ParameterListSchema,
  ParameterTypeSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3DescribeparametersModel } from './model'

export const xAmzTargetAmazondaxv3Describeparameters = new Elysia()
  .model({
    ChangeType: ChangeTypeSchema,
    DescribeParametersRequest: DescribeParametersRequestSchema,
    DescribeParametersResponse: DescribeParametersResponseSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    IsModifiable: IsModifiableSchema,
    NodeTypeSpecificValue: NodeTypeSpecificValueSchema,
    NodeTypeSpecificValueList: NodeTypeSpecificValueListSchema,
    Parameter: ParameterSchema,
    ParameterGroupNotFoundFault: ParameterGroupNotFoundFaultSchema,
    ParameterList: ParameterListSchema,
    ParameterType: ParameterTypeSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.DescribeParameters', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3DescribeparametersModel.DescribeParametersHeaders,
    body: 'DescribeParametersRequest',
    response: {
      200: 'DescribeParametersResponse',
      480: 'ParameterGroupNotFoundFault',
      481: 'ServiceLinkedRoleNotFoundFault',
      482: 'InvalidParameterValueException',
      483: 'InvalidParameterCombinationException',
    },
    detail: {
      tags: [],
      description: 'Returns the detailed parameter list for a particular parameter group.',
      operationId: 'DescribeParameters',
    },
  })
