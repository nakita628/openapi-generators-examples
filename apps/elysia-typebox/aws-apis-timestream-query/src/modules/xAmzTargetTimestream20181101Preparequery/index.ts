import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ColumnInfoSchema,
  ColumnInfoListSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  NullableBooleanSchema,
  ParameterMappingSchema,
  ParameterMappingListSchema,
  PrepareQueryRequestSchema,
  PrepareQueryResponseSchema,
  QueryStringSchema,
  ResourceNameSchema,
  ScalarTypeSchema,
  SelectColumnSchema,
  SelectColumnListSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  TypeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101PreparequeryModel } from './model'

export const xAmzTargetTimestream20181101Preparequery = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ColumnInfo: ColumnInfoSchema,
    ColumnInfoList: ColumnInfoListSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    ParameterMapping: ParameterMappingSchema,
    ParameterMappingList: ParameterMappingListSchema,
    PrepareQueryRequest: PrepareQueryRequestSchema,
    PrepareQueryResponse: PrepareQueryResponseSchema,
    QueryString: QueryStringSchema,
    ResourceName: ResourceNameSchema,
    ScalarType: ScalarTypeSchema,
    SelectColumn: SelectColumnSchema,
    SelectColumnList: SelectColumnListSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Type: TypeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.PrepareQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101PreparequeryModel.PrepareQueryHeaders,
    body: 'PrepareQueryRequest',
    response: {
      200: 'PrepareQueryResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description:
        'A synchronous operation that allows you to submit a query with parameters to be stored by Timestream for later running. Timestream only supports using this operation with the <code>PrepareQueryRequest$ValidateOnly</code> set to <code>true</code>. ',
      operationId: 'PrepareQuery',
    },
  })
