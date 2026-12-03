import { Elysia } from 'elysia'
import {
  ComparisonOperatorSchema,
  FieldNameStringSchema,
  FilterConditionSchema,
  IAMRoleArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LastModifiedTimestampSchema,
  ListResourcesResponseSchema,
  NullableBooleanSchema,
  OperationTimeoutExceptionSchema,
  ResourceArnStringSchema,
  ResourceInfoSchema,
  ResourceInfoListSchema,
  StringValueSchema,
  StringValueListSchema,
  TokenSchema,
} from '../../components/schemas'
import { ListresourcesModel } from './model'

export const listresources = new Elysia()
  .model({
    ComparisonOperator: ComparisonOperatorSchema,
    FieldNameString: FieldNameStringSchema,
    FilterCondition: FilterConditionSchema,
    IAMRoleArn: IAMRoleArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LastModifiedTimestamp: LastModifiedTimestampSchema,
    ListResourcesResponse: ListResourcesResponseSchema,
    NullableBoolean: NullableBooleanSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceArnString: ResourceArnStringSchema,
    ResourceInfo: ResourceInfoSchema,
    ResourceInfoList: ResourceInfoListSchema,
    StringValue: StringValueSchema,
    StringValueList: StringValueListSchema,
    Token: TokenSchema,
  })
  .post('/ListResources', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListresourcesModel.ListResourcesQuery,
    headers: ListresourcesModel.ListResourcesHeaders,
    body: ListresourcesModel.ListResourcesBody,
    response: {
      200: 'ListResourcesResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Lists the resources registered to be managed by the Data Catalog.',
      operationId: 'ListResources',
    },
  })
