import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  CreateModelCardRequestSchema,
  CreateModelCardResponseSchema,
  EntityNameSchema,
  KmsKeyIdSchema,
  ModelCardArnSchema,
  ModelCardContentSchema,
  ModelCardSecurityConfigSchema,
  ModelCardStatusSchema,
  ResourceLimitExceededSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatemodelcardModel } from './model'

export const xAmzTargetSagemakerCreatemodelcard = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    CreateModelCardRequest: CreateModelCardRequestSchema,
    CreateModelCardResponse: CreateModelCardResponseSchema,
    EntityName: EntityNameSchema,
    KmsKeyId: KmsKeyIdSchema,
    ModelCardArn: ModelCardArnSchema,
    ModelCardContent: ModelCardContentSchema,
    ModelCardSecurityConfig: ModelCardSecurityConfigSchema,
    ModelCardStatus: ModelCardStatusSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateModelCard', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatemodelcardModel.CreateModelCardHeaders,
    body: 'CreateModelCardRequest',
    response: {
      200: 'CreateModelCardResponse',
      480: 'ResourceLimitExceeded',
      481: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an Amazon SageMaker Model Card.</p> <p>For information about how to use model cards, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html">Amazon SageMaker Model Card</a>.</p>',
      operationId: 'CreateModelCard',
    },
  })
