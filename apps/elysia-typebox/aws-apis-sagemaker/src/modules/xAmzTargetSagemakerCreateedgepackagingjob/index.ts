import { Elysia, t } from 'elysia'
import {
  CreateEdgePackagingJobRequestSchema,
  EdgeOutputConfigSchema,
  EdgePresetDeploymentTypeSchema,
  EdgeVersionSchema,
  EntityNameSchema,
  KmsKeyIdSchema,
  ResourceLimitExceededSchema,
  RoleArnSchema,
  S3UriSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreateedgepackagingjobModel } from './model'

export const xAmzTargetSagemakerCreateedgepackagingjob = new Elysia()
  .model({
    CreateEdgePackagingJobRequest: CreateEdgePackagingJobRequestSchema,
    EdgeOutputConfig: EdgeOutputConfigSchema,
    EdgePresetDeploymentType: EdgePresetDeploymentTypeSchema,
    EdgeVersion: EdgeVersionSchema,
    EntityName: EntityNameSchema,
    KmsKeyId: KmsKeyIdSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    RoleArn: RoleArnSchema,
    S3Uri: S3UriSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateEdgePackagingJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreateedgepackagingjobModel.CreateEdgePackagingJobHeaders,
    body: 'CreateEdgePackagingJobRequest',
    response: { 200: t.Void(), 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        'Starts a SageMaker Edge Manager model packaging job. Edge Manager will use the model artifacts from the Amazon Simple Storage Service bucket that you specify. After the model has been packaged, Amazon SageMaker saves the resulting artifacts to an S3 bucket that you specify.',
      operationId: 'CreateEdgePackagingJob',
    },
  })
