import { Elysia } from 'elysia'
import {
  CreateHubRequestSchema,
  CreateHubResponseSchema,
  HubArnSchema,
  HubDescriptionSchema,
  HubDisplayNameSchema,
  HubNameSchema,
  HubS3StorageConfigSchema,
  HubSearchKeywordSchema,
  HubSearchKeywordListSchema,
  ResourceInUseSchema,
  ResourceLimitExceededSchema,
  S3OutputPathSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatehubModel } from './model'

export const xAmzTargetSagemakerCreatehub = new Elysia()
  .model({
    CreateHubRequest: CreateHubRequestSchema,
    CreateHubResponse: CreateHubResponseSchema,
    HubArn: HubArnSchema,
    HubDescription: HubDescriptionSchema,
    HubDisplayName: HubDisplayNameSchema,
    HubName: HubNameSchema,
    HubS3StorageConfig: HubS3StorageConfigSchema,
    HubSearchKeyword: HubSearchKeywordSchema,
    HubSearchKeywordList: HubSearchKeywordListSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    S3OutputPath: S3OutputPathSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateHub', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatehubModel.CreateHubHeaders,
    body: 'CreateHubRequest',
    response: { 200: 'CreateHubResponse', 480: 'ResourceInUse', 481: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        '<p>Create a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      operationId: 'CreateHub',
    },
  })
