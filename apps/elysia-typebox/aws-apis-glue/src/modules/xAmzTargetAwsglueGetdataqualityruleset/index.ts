import { Elysia } from 'elysia'
import {
  DataQualityRulesetStringSchema,
  DataQualityTargetTableSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  GetDataQualityRulesetRequestSchema,
  GetDataQualityRulesetResponseSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetdataqualityrulesetModel } from './model'

export const xAmzTargetAwsglueGetdataqualityruleset = new Elysia()
  .model({
    DataQualityRulesetString: DataQualityRulesetStringSchema,
    DataQualityTargetTable: DataQualityTargetTableSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetDataQualityRulesetRequest: GetDataQualityRulesetRequestSchema,
    GetDataQualityRulesetResponse: GetDataQualityRulesetResponseSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetDataQualityRuleset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetdataqualityrulesetModel.GetDataQualityRulesetHeaders,
    body: 'GetDataQualityRulesetRequest',
    response: {
      200: 'GetDataQualityRulesetResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Returns an existing ruleset by identifier or name.',
      operationId: 'GetDataQualityRuleset',
    },
  })
