import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DataQualityEvaluationRunAdditionalRunOptionsSchema,
  DataSourceSchema,
  DataSourceMapSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  GlueTableSchema,
  GlueTableAdditionalOptionsSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  NullableBooleanSchema,
  NullableIntegerSchema,
  OperationTimeoutExceptionSchema,
  RoleStringSchema,
  RulesetNamesSchema,
  StartDataQualityRulesetEvaluationRunRequestSchema,
  StartDataQualityRulesetEvaluationRunResponseSchema,
  TimeoutSchema,
  UriStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStartdataqualityrulesetevaluationrunModel } from './model'

export const xAmzTargetAwsglueStartdataqualityrulesetevaluationrun = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DataQualityEvaluationRunAdditionalRunOptions:
      DataQualityEvaluationRunAdditionalRunOptionsSchema,
    DataSource: DataSourceSchema,
    DataSourceMap: DataSourceMapSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueTable: GlueTableSchema,
    GlueTableAdditionalOptions: GlueTableAdditionalOptionsSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    NullableBoolean: NullableBooleanSchema,
    NullableInteger: NullableIntegerSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    RoleString: RoleStringSchema,
    RulesetNames: RulesetNamesSchema,
    StartDataQualityRulesetEvaluationRunRequest: StartDataQualityRulesetEvaluationRunRequestSchema,
    StartDataQualityRulesetEvaluationRunResponse:
      StartDataQualityRulesetEvaluationRunResponseSchema,
    Timeout: TimeoutSchema,
    UriString: UriStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsglueStartdataqualityrulesetevaluationrunModel.StartDataQualityRulesetEvaluationRunHeaders,
    body: 'StartDataQualityRulesetEvaluationRunRequest',
    response: {
      200: 'StartDataQualityRulesetEvaluationRunResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Once you have a ruleset definition (either recommended or your own), you call this operation to evaluate the ruleset against a data source (Glue table). The evaluation computes results which you can retrieve with the <code>GetDataQualityResult</code> API.',
      operationId: 'StartDataQualityRulesetEvaluationRun',
    },
  })
