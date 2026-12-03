import { Elysia } from 'elysia'
import {
  CreatePullThroughCacheRuleRequestSchema,
  CreatePullThroughCacheRuleResponseSchema,
  CreationTimestampSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  PullThroughCacheRuleAlreadyExistsExceptionSchema,
  PullThroughCacheRuleRepositoryPrefixSchema,
  RegistryIdSchema,
  ServerExceptionSchema,
  UnsupportedUpstreamRegistryExceptionSchema,
  UrlSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921CreatepullthroughcacheruleModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Createpullthroughcacherule = new Elysia()
  .model({
    CreatePullThroughCacheRuleRequest: CreatePullThroughCacheRuleRequestSchema,
    CreatePullThroughCacheRuleResponse: CreatePullThroughCacheRuleResponseSchema,
    CreationTimestamp: CreationTimestampSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PullThroughCacheRuleAlreadyExistsException: PullThroughCacheRuleAlreadyExistsExceptionSchema,
    PullThroughCacheRuleRepositoryPrefix: PullThroughCacheRuleRepositoryPrefixSchema,
    RegistryId: RegistryIdSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedUpstreamRegistryException: UnsupportedUpstreamRegistryExceptionSchema,
    Url: UrlSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921CreatepullthroughcacheruleModel.CreatePullThroughCacheRuleHeaders,
      body: 'CreatePullThroughCacheRuleRequest',
      response: {
        200: 'CreatePullThroughCacheRuleResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'ValidationException',
        483: 'PullThroughCacheRuleAlreadyExistsException',
        484: 'UnsupportedUpstreamRegistryException',
        485: 'LimitExceededException',
      },
      detail: {
        tags: [],
        description:
          'Creates a pull through cache rule. A pull through cache rule provides a way to cache images from an external public registry in your Amazon ECR private registry.',
        operationId: 'CreatePullThroughCacheRule',
      },
    },
  )
