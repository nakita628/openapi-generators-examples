import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  CreateDataQualityRulesetRequestSchema,
  CreateDataQualityRulesetResponseSchema,
  DataQualityRulesetStringSchema,
  DataQualityTargetTableSchema,
  DescriptionStringSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  TagValueSchema,
  TagsMapSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCreatedataqualityrulesetModel } from './model'

export const xAmzTargetAwsglueCreatedataqualityruleset = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    CreateDataQualityRulesetRequest: CreateDataQualityRulesetRequestSchema,
    CreateDataQualityRulesetResponse: CreateDataQualityRulesetResponseSchema,
    DataQualityRulesetString: DataQualityRulesetStringSchema,
    DataQualityTargetTable: DataQualityTargetTableSchema,
    DescriptionString: DescriptionStringSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CreateDataQualityRuleset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCreatedataqualityrulesetModel.CreateDataQualityRulesetHeaders,
    body: 'CreateDataQualityRulesetRequest',
    response: {
      200: 'CreateDataQualityRulesetResponse',
      480: 'InvalidInputException',
      481: 'AlreadyExistsException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
      484: 'ResourceNumberLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a data quality ruleset with DQDL rules applied to a specified Glue table.</p> <p>You create the ruleset using the Data Quality Definition Language (DQDL). For more information, see the Glue developer guide.</p>',
      operationId: 'CreateDataQualityRuleset',
    },
  })
