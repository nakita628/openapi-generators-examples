import { Elysia } from 'elysia'
import {
  CreationTimestampSchema,
  DescribePullThroughCacheRulesRequestSchema,
  DescribePullThroughCacheRulesResponseSchema,
  InvalidParameterExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  PullThroughCacheRuleSchema,
  PullThroughCacheRuleListSchema,
  PullThroughCacheRuleNotFoundExceptionSchema,
  PullThroughCacheRuleRepositoryPrefixSchema,
  PullThroughCacheRuleRepositoryPrefixListSchema,
  RegistryIdSchema,
  ServerExceptionSchema,
  UrlSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921DescribepullthroughcacherulesModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Describepullthroughcacherules =
  new Elysia()
    .model({
      CreationTimestamp: CreationTimestampSchema,
      DescribePullThroughCacheRulesRequest: DescribePullThroughCacheRulesRequestSchema,
      DescribePullThroughCacheRulesResponse: DescribePullThroughCacheRulesResponseSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      MaxResults: MaxResultsSchema,
      NextToken: NextTokenSchema,
      PullThroughCacheRule: PullThroughCacheRuleSchema,
      PullThroughCacheRuleList: PullThroughCacheRuleListSchema,
      PullThroughCacheRuleNotFoundException: PullThroughCacheRuleNotFoundExceptionSchema,
      PullThroughCacheRuleRepositoryPrefix: PullThroughCacheRuleRepositoryPrefixSchema,
      PullThroughCacheRuleRepositoryPrefixList: PullThroughCacheRuleRepositoryPrefixListSchema,
      RegistryId: RegistryIdSchema,
      ServerException: ServerExceptionSchema,
      Url: UrlSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetAmazonec2containerregistryV20150921DescribepullthroughcacherulesModel.DescribePullThroughCacheRulesQuery,
        headers:
          XAmzTargetAmazonec2containerregistryV20150921DescribepullthroughcacherulesModel.DescribePullThroughCacheRulesHeaders,
        body: 'DescribePullThroughCacheRulesRequest',
        response: {
          200: 'DescribePullThroughCacheRulesResponse',
          480: 'ServerException',
          481: 'InvalidParameterException',
          482: 'ValidationException',
          483: 'PullThroughCacheRuleNotFoundException',
        },
        detail: {
          tags: [],
          description: 'Returns the pull through cache rules for a registry.',
          operationId: 'DescribePullThroughCacheRules',
        },
      },
    )
