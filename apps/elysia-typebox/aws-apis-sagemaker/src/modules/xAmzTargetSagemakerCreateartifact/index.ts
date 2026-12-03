import { Elysia } from 'elysia'
import {
  ArtifactArnSchema,
  ArtifactSourceSchema,
  ArtifactSourceIdTypeSchema,
  ArtifactSourceTypeSchema,
  ArtifactSourceTypesSchema,
  CreateArtifactRequestSchema,
  CreateArtifactResponseSchema,
  ExperimentEntityNameSchema,
  LineageEntityParametersSchema,
  MetadataPropertiesSchema,
  MetadataPropertyValueSchema,
  ResourceLimitExceededSchema,
  String2048Schema,
  String256Schema,
  StringParameterValueSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreateartifactModel } from './model'

export const xAmzTargetSagemakerCreateartifact = new Elysia()
  .model({
    ArtifactArn: ArtifactArnSchema,
    ArtifactSource: ArtifactSourceSchema,
    ArtifactSourceIdType: ArtifactSourceIdTypeSchema,
    ArtifactSourceType: ArtifactSourceTypeSchema,
    ArtifactSourceTypes: ArtifactSourceTypesSchema,
    CreateArtifactRequest: CreateArtifactRequestSchema,
    CreateArtifactResponse: CreateArtifactResponseSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    LineageEntityParameters: LineageEntityParametersSchema,
    MetadataProperties: MetadataPropertiesSchema,
    MetadataPropertyValue: MetadataPropertyValueSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    String2048: String2048Schema,
    String256: String256Schema,
    StringParameterValue: StringParameterValueSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateArtifact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreateartifactModel.CreateArtifactHeaders,
    body: 'CreateArtifactRequest',
    response: { 200: 'CreateArtifactResponse', 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        'Creates an <i>artifact</i>. An artifact is a lineage tracking entity that represents a URI addressable object or data. Some examples are the S3 URI of a dataset and the ECR registry path of an image. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
      operationId: 'CreateArtifact',
    },
  })
