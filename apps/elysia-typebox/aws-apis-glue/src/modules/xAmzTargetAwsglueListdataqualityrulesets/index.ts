import { Elysia } from 'elysia'
import {
  DataQualityRulesetFilterCriteriaSchema,
  DataQualityRulesetListSchema,
  DataQualityRulesetListDetailsSchema,
  DataQualityTargetTableSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListDataQualityRulesetsRequestSchema,
  ListDataQualityRulesetsResponseSchema,
  NameStringSchema,
  NullableIntegerSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  PaginationTokenSchema,
  TagValueSchema,
  TagsMapSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListdataqualityrulesetsModel } from './model'

export const xAmzTargetAwsglueListdataqualityrulesets = new Elysia()
  .model({
    DataQualityRulesetFilterCriteria: DataQualityRulesetFilterCriteriaSchema,
    DataQualityRulesetList: DataQualityRulesetListSchema,
    DataQualityRulesetListDetails: DataQualityRulesetListDetailsSchema,
    DataQualityTargetTable: DataQualityTargetTableSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListDataQualityRulesetsRequest: ListDataQualityRulesetsRequestSchema,
    ListDataQualityRulesetsResponse: ListDataQualityRulesetsResponseSchema,
    NameString: NameStringSchema,
    NullableInteger: NullableIntegerSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    PaginationToken: PaginationTokenSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ListDataQualityRulesets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueListdataqualityrulesetsModel.ListDataQualityRulesetsQuery,
    headers: XAmzTargetAwsglueListdataqualityrulesetsModel.ListDataQualityRulesetsHeaders,
    body: 'ListDataQualityRulesetsRequest',
    response: {
      200: 'ListDataQualityRulesetsResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Returns a paginated list of rulesets for the specified list of Glue tables.',
      operationId: 'ListDataQualityRulesets',
    },
  })
