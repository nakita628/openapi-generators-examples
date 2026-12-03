import { Elysia } from 'elysia'
import {
  DescribeModelCardRequestSchema,
  DescribeModelCardResponseSchema,
  EntityNameSchema,
  IamIdentitySchema,
  IntegerSchema,
  KmsKeyIdSchema,
  ModelCardArnSchema,
  ModelCardContentSchema,
  ModelCardProcessingStatusSchema,
  ModelCardSecurityConfigSchema,
  ModelCardStatusSchema,
  ResourceNotFoundSchema,
  StringSchema,
  TimestampSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribemodelcardModel } from './model'

export const xAmzTargetSagemakerDescribemodelcard = new Elysia()
  .model({
    DescribeModelCardRequest: DescribeModelCardRequestSchema,
    DescribeModelCardResponse: DescribeModelCardResponseSchema,
    EntityName: EntityNameSchema,
    IamIdentity: IamIdentitySchema,
    Integer: IntegerSchema,
    KmsKeyId: KmsKeyIdSchema,
    ModelCardArn: ModelCardArnSchema,
    ModelCardContent: ModelCardContentSchema,
    ModelCardProcessingStatus: ModelCardProcessingStatusSchema,
    ModelCardSecurityConfig: ModelCardSecurityConfigSchema,
    ModelCardStatus: ModelCardStatusSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeModelCard', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribemodelcardModel.DescribeModelCardHeaders,
    body: 'DescribeModelCardRequest',
    response: { 200: 'DescribeModelCardResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Describes the content, creation time, and security configuration of an Amazon SageMaker Model Card.',
      operationId: 'DescribeModelCard',
    },
  })
