import { Elysia } from 'elysia'
import {
  DataQualityRuleResultSchema,
  DataQualityRuleResultStatusSchema,
  DataQualityRuleResultsSchema,
  DataSourceSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  EvaluatedMetricsMapSchema,
  GenericBoundedDoubleSchema,
  GenericStringSchema,
  GetDataQualityResultRequestSchema,
  GetDataQualityResultResponseSchema,
  GlueTableSchema,
  GlueTableAdditionalOptionsSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  NullableDoubleSchema,
  OperationTimeoutExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetdataqualityresultModel } from './model'

export const xAmzTargetAwsglueGetdataqualityresult = new Elysia()
  .model({
    DataQualityRuleResult: DataQualityRuleResultSchema,
    DataQualityRuleResultStatus: DataQualityRuleResultStatusSchema,
    DataQualityRuleResults: DataQualityRuleResultsSchema,
    DataSource: DataSourceSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EvaluatedMetricsMap: EvaluatedMetricsMapSchema,
    GenericBoundedDouble: GenericBoundedDoubleSchema,
    GenericString: GenericStringSchema,
    GetDataQualityResultRequest: GetDataQualityResultRequestSchema,
    GetDataQualityResultResponse: GetDataQualityResultResponseSchema,
    GlueTable: GlueTableSchema,
    GlueTableAdditionalOptions: GlueTableAdditionalOptionsSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    NullableDouble: NullableDoubleSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetDataQualityResult', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetdataqualityresultModel.GetDataQualityResultHeaders,
    body: 'GetDataQualityResultRequest',
    response: {
      200: 'GetDataQualityResultResponse',
      480: 'InvalidInputException',
      481: 'OperationTimeoutException',
      482: 'InternalServiceException',
      483: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the result of a data quality rule evaluation.',
      operationId: 'GetDataQualityResult',
    },
  })
