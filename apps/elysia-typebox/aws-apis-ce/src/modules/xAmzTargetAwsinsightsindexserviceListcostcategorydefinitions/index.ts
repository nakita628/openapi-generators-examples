import { Elysia } from 'elysia'
import {
  ArnSchema,
  CostCategoryMaxResultsSchema,
  CostCategoryNameSchema,
  CostCategoryProcessingStatusSchema,
  CostCategoryProcessingStatusListSchema,
  CostCategoryReferenceSchema,
  CostCategoryReferencesListSchema,
  CostCategoryStatusSchema,
  CostCategoryStatusComponentSchema,
  CostCategoryValueSchema,
  CostCategoryValuesListSchema,
  LimitExceededExceptionSchema,
  ListCostCategoryDefinitionsRequestSchema,
  ListCostCategoryDefinitionsResponseSchema,
  NextPageTokenSchema,
  NonNegativeIntegerSchema,
  ZonedDateTimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceListcostcategorydefinitionsModel } from './model'

export const xAmzTargetAwsinsightsindexserviceListcostcategorydefinitions = new Elysia()
  .model({
    Arn: ArnSchema,
    CostCategoryMaxResults: CostCategoryMaxResultsSchema,
    CostCategoryName: CostCategoryNameSchema,
    CostCategoryProcessingStatus: CostCategoryProcessingStatusSchema,
    CostCategoryProcessingStatusList: CostCategoryProcessingStatusListSchema,
    CostCategoryReference: CostCategoryReferenceSchema,
    CostCategoryReferencesList: CostCategoryReferencesListSchema,
    CostCategoryStatus: CostCategoryStatusSchema,
    CostCategoryStatusComponent: CostCategoryStatusComponentSchema,
    CostCategoryValue: CostCategoryValueSchema,
    CostCategoryValuesList: CostCategoryValuesListSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListCostCategoryDefinitionsRequest: ListCostCategoryDefinitionsRequestSchema,
    ListCostCategoryDefinitionsResponse: ListCostCategoryDefinitionsResponseSchema,
    NextPageToken: NextPageTokenSchema,
    NonNegativeInteger: NonNegativeIntegerSchema,
    ZonedDateTime: ZonedDateTimeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsinsightsindexserviceListcostcategorydefinitionsModel.ListCostCategoryDefinitionsQuery,
      headers:
        XAmzTargetAwsinsightsindexserviceListcostcategorydefinitionsModel.ListCostCategoryDefinitionsHeaders,
      body: 'ListCostCategoryDefinitionsRequest',
      response: { 200: 'ListCostCategoryDefinitionsResponse', 480: 'LimitExceededException' },
      detail: {
        tags: [],
        description:
          'Returns the name, Amazon Resource Name (ARN), <code>NumberOfRules</code> and effective dates of all Cost Categories defined in the account. You have the option to use <code>EffectiveOn</code> to return a list of Cost Categories that were active on a specific date. If there is no <code>EffectiveOn</code> specified, you’ll see Cost Categories that are effective on the current date. If Cost Category is still effective, <code>EffectiveEnd</code> is omitted in the response. <code>ListCostCategoryDefinitions</code> supports pagination. The request can have a <code>MaxResults</code> range up to 100.',
        operationId: 'ListCostCategoryDefinitions',
      },
    },
  )
