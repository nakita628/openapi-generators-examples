import { Elysia } from 'elysia'
import {
  ArtifactArnSchema,
  ArtifactSourceSchema,
  ArtifactSourceIdTypeSchema,
  ArtifactSourceTypeSchema,
  ArtifactSourceTypesSchema,
  DescribeArtifactRequestSchema,
  DescribeArtifactResponseSchema,
  ExperimentEntityNameOrArnSchema,
  IamIdentitySchema,
  LineageEntityParametersSchema,
  LineageGroupArnSchema,
  MetadataPropertiesSchema,
  MetadataPropertyValueSchema,
  ResourceNotFoundSchema,
  StringSchema,
  String2048Schema,
  String256Schema,
  StringParameterValueSchema,
  TimestampSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribeartifactModel } from './model'

export const xAmzTargetSagemakerDescribeartifact = new Elysia()
  .model({
    ArtifactArn: ArtifactArnSchema,
    ArtifactSource: ArtifactSourceSchema,
    ArtifactSourceIdType: ArtifactSourceIdTypeSchema,
    ArtifactSourceType: ArtifactSourceTypeSchema,
    ArtifactSourceTypes: ArtifactSourceTypesSchema,
    DescribeArtifactRequest: DescribeArtifactRequestSchema,
    DescribeArtifactResponse: DescribeArtifactResponseSchema,
    ExperimentEntityNameOrArn: ExperimentEntityNameOrArnSchema,
    IamIdentity: IamIdentitySchema,
    LineageEntityParameters: LineageEntityParametersSchema,
    LineageGroupArn: LineageGroupArnSchema,
    MetadataProperties: MetadataPropertiesSchema,
    MetadataPropertyValue: MetadataPropertyValueSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    String: StringSchema,
    String2048: String2048Schema,
    String256: String256Schema,
    StringParameterValue: StringParameterValueSchema,
    Timestamp: TimestampSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeArtifact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribeartifactModel.DescribeArtifactHeaders,
    body: 'DescribeArtifactRequest',
    response: { 200: 'DescribeArtifactResponse', 480: 'ResourceNotFound' },
    detail: { tags: [], description: 'Describes an artifact.', operationId: 'DescribeArtifact' },
  })
