import { Elysia } from 'elysia'
import {
  DescribeEdgePackagingJobRequestSchema,
  DescribeEdgePackagingJobResponseSchema,
  EdgeOutputConfigSchema,
  EdgePackagingJobArnSchema,
  EdgePackagingJobStatusSchema,
  EdgePresetDeploymentArtifactSchema,
  EdgePresetDeploymentOutputSchema,
  EdgePresetDeploymentStatusSchema,
  EdgePresetDeploymentTypeSchema,
  EdgeVersionSchema,
  EntityNameSchema,
  KmsKeyIdSchema,
  ResourceNotFoundSchema,
  RoleArnSchema,
  S3UriSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribeedgepackagingjobModel } from './model'

export const xAmzTargetSagemakerDescribeedgepackagingjob = new Elysia()
  .model({
    DescribeEdgePackagingJobRequest: DescribeEdgePackagingJobRequestSchema,
    DescribeEdgePackagingJobResponse: DescribeEdgePackagingJobResponseSchema,
    EdgeOutputConfig: EdgeOutputConfigSchema,
    EdgePackagingJobArn: EdgePackagingJobArnSchema,
    EdgePackagingJobStatus: EdgePackagingJobStatusSchema,
    EdgePresetDeploymentArtifact: EdgePresetDeploymentArtifactSchema,
    EdgePresetDeploymentOutput: EdgePresetDeploymentOutputSchema,
    EdgePresetDeploymentStatus: EdgePresetDeploymentStatusSchema,
    EdgePresetDeploymentType: EdgePresetDeploymentTypeSchema,
    EdgeVersion: EdgeVersionSchema,
    EntityName: EntityNameSchema,
    KmsKeyId: KmsKeyIdSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RoleArn: RoleArnSchema,
    S3Uri: S3UriSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeEdgePackagingJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribeedgepackagingjobModel.DescribeEdgePackagingJobHeaders,
    body: 'DescribeEdgePackagingJobRequest',
    response: { 200: 'DescribeEdgePackagingJobResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'A description of edge packaging jobs.',
      operationId: 'DescribeEdgePackagingJob',
    },
  })
