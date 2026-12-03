import { Elysia } from 'elysia'
import {
  ChangeTypeSchema,
  DescribeDefaultParametersRequestSchema,
  DescribeDefaultParametersResponseSchema,
  IntegerOptionalSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  IsModifiableSchema,
  NodeTypeSpecificValueSchema,
  NodeTypeSpecificValueListSchema,
  ParameterSchema,
  ParameterListSchema,
  ParameterTypeSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3DescribedefaultparametersModel } from './model'

export const xAmzTargetAmazondaxv3Describedefaultparameters = new Elysia()
  .model({
    ChangeType: ChangeTypeSchema,
    DescribeDefaultParametersRequest: DescribeDefaultParametersRequestSchema,
    DescribeDefaultParametersResponse: DescribeDefaultParametersResponseSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    IsModifiable: IsModifiableSchema,
    NodeTypeSpecificValue: NodeTypeSpecificValueSchema,
    NodeTypeSpecificValueList: NodeTypeSpecificValueListSchema,
    Parameter: ParameterSchema,
    ParameterList: ParameterListSchema,
    ParameterType: ParameterTypeSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3DescribedefaultparametersModel.DescribeDefaultParametersHeaders,
    body: 'DescribeDefaultParametersRequest',
    response: {
      200: 'DescribeDefaultParametersResponse',
      480: 'ServiceLinkedRoleNotFoundFault',
      481: 'InvalidParameterValueException',
      482: 'InvalidParameterCombinationException',
    },
    detail: {
      tags: [],
      description: 'Returns the default system parameter information for the DAX caching software.',
      operationId: 'DescribeDefaultParameters',
    },
  })
