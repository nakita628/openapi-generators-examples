import { Elysia } from 'elysia'
import {
  DataQualityRulesetStringSchema,
  DataSourceSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  ExecutionTimeSchema,
  GenericStringSchema,
  GetDataQualityRuleRecommendationRunRequestSchema,
  GetDataQualityRuleRecommendationRunResponseSchema,
  GlueTableSchema,
  GlueTableAdditionalOptionsSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  NullableIntegerSchema,
  OperationTimeoutExceptionSchema,
  RoleStringSchema,
  TaskStatusTypeSchema,
  TimeoutSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetdataqualityrulerecommendationrunModel } from './model'

export const xAmzTargetAwsglueGetdataqualityrulerecommendationrun = new Elysia()
  .model({
    DataQualityRulesetString: DataQualityRulesetStringSchema,
    DataSource: DataSourceSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ExecutionTime: ExecutionTimeSchema,
    GenericString: GenericStringSchema,
    GetDataQualityRuleRecommendationRunRequest: GetDataQualityRuleRecommendationRunRequestSchema,
    GetDataQualityRuleRecommendationRunResponse: GetDataQualityRuleRecommendationRunResponseSchema,
    GlueTable: GlueTableSchema,
    GlueTableAdditionalOptions: GlueTableAdditionalOptionsSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    NullableInteger: NullableIntegerSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    RoleString: RoleStringSchema,
    TaskStatusType: TaskStatusTypeSchema,
    Timeout: TimeoutSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsglueGetdataqualityrulerecommendationrunModel.GetDataQualityRuleRecommendationRunHeaders,
    body: 'GetDataQualityRuleRecommendationRunRequest',
    response: {
      200: 'GetDataQualityRuleRecommendationRunResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Gets the specified recommendation run that was used to generate rules.',
      operationId: 'GetDataQualityRuleRecommendationRun',
    },
  })
