import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DataSourceSchema,
  DescriptionStringSchema,
  GlueTableSchema,
  GlueTableAdditionalOptionsSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  NullableIntegerSchema,
  OperationTimeoutExceptionSchema,
  RoleStringSchema,
  StartDataQualityRuleRecommendationRunRequestSchema,
  StartDataQualityRuleRecommendationRunResponseSchema,
  TimeoutSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStartdataqualityrulerecommendationrunModel } from './model'

export const xAmzTargetAwsglueStartdataqualityrulerecommendationrun = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DataSource: DataSourceSchema,
    DescriptionString: DescriptionStringSchema,
    GlueTable: GlueTableSchema,
    GlueTableAdditionalOptions: GlueTableAdditionalOptionsSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    NullableInteger: NullableIntegerSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    RoleString: RoleStringSchema,
    StartDataQualityRuleRecommendationRunRequest:
      StartDataQualityRuleRecommendationRunRequestSchema,
    StartDataQualityRuleRecommendationRunResponse:
      StartDataQualityRuleRecommendationRunResponseSchema,
    Timeout: TimeoutSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsglueStartdataqualityrulerecommendationrunModel.StartDataQualityRuleRecommendationRunHeaders,
    body: 'StartDataQualityRuleRecommendationRunRequest',
    response: {
      200: 'StartDataQualityRuleRecommendationRunResponse',
      480: 'InvalidInputException',
      481: 'OperationTimeoutException',
      482: 'InternalServiceException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        "Starts a recommendation run that is used to generate rules when you don't know what rules to write. Glue Data Quality analyzes the data and comes up with recommendations for a potential ruleset. You can then triage the ruleset and modify the generated ruleset to your liking.",
      operationId: 'StartDataQualityRuleRecommendationRun',
    },
  })
