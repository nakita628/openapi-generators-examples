import { Elysia } from 'elysia'
import {
  CreationTimestampSchema,
  DeletePullThroughCacheRuleRequestSchema,
  DeletePullThroughCacheRuleResponseSchema,
  InvalidParameterExceptionSchema,
  PullThroughCacheRuleNotFoundExceptionSchema,
  PullThroughCacheRuleRepositoryPrefixSchema,
  RegistryIdSchema,
  ServerExceptionSchema,
  UrlSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921DeletepullthroughcacheruleModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Deletepullthroughcacherule = new Elysia()
  .model({
    CreationTimestamp: CreationTimestampSchema,
    DeletePullThroughCacheRuleRequest: DeletePullThroughCacheRuleRequestSchema,
    DeletePullThroughCacheRuleResponse: DeletePullThroughCacheRuleResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    PullThroughCacheRuleNotFoundException: PullThroughCacheRuleNotFoundExceptionSchema,
    PullThroughCacheRuleRepositoryPrefix: PullThroughCacheRuleRepositoryPrefixSchema,
    RegistryId: RegistryIdSchema,
    ServerException: ServerExceptionSchema,
    Url: UrlSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921DeletepullthroughcacheruleModel.DeletePullThroughCacheRuleHeaders,
      body: 'DeletePullThroughCacheRuleRequest',
      response: {
        200: 'DeletePullThroughCacheRuleResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'ValidationException',
        483: 'PullThroughCacheRuleNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Deletes a pull through cache rule.',
        operationId: 'DeletePullThroughCacheRule',
      },
    },
  )
