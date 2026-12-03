import { Elysia } from 'elysia'
import {
  DescribeHubRequestSchema,
  DescribeHubResponseSchema,
  FailureReasonSchema,
  HubArnSchema,
  HubDescriptionSchema,
  HubDisplayNameSchema,
  HubNameSchema,
  HubS3StorageConfigSchema,
  HubSearchKeywordSchema,
  HubSearchKeywordListSchema,
  HubStatusSchema,
  ResourceNotFoundSchema,
  S3OutputPathSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribehubModel } from './model'

export const xAmzTargetSagemakerDescribehub = new Elysia()
  .model({
    DescribeHubRequest: DescribeHubRequestSchema,
    DescribeHubResponse: DescribeHubResponseSchema,
    FailureReason: FailureReasonSchema,
    HubArn: HubArnSchema,
    HubDescription: HubDescriptionSchema,
    HubDisplayName: HubDisplayNameSchema,
    HubName: HubNameSchema,
    HubS3StorageConfig: HubS3StorageConfigSchema,
    HubSearchKeyword: HubSearchKeywordSchema,
    HubSearchKeywordList: HubSearchKeywordListSchema,
    HubStatus: HubStatusSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    S3OutputPath: S3OutputPathSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeHub', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribehubModel.DescribeHubHeaders,
    body: 'DescribeHubRequest',
    response: { 200: 'DescribeHubResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Describe a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
      operationId: 'DescribeHub',
    },
  })
