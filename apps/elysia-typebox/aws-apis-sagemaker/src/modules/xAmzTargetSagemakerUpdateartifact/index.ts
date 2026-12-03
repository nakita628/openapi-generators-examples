import { Elysia } from 'elysia'
import {
  ArtifactArnSchema,
  ConflictExceptionSchema,
  ExperimentEntityNameSchema,
  LineageEntityParametersSchema,
  ListLineageEntityParameterKeySchema,
  ResourceNotFoundSchema,
  StringParameterValueSchema,
  UpdateArtifactRequestSchema,
  UpdateArtifactResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdateartifactModel } from './model'

export const xAmzTargetSagemakerUpdateartifact = new Elysia()
  .model({
    ArtifactArn: ArtifactArnSchema,
    ConflictException: ConflictExceptionSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    LineageEntityParameters: LineageEntityParametersSchema,
    ListLineageEntityParameterKey: ListLineageEntityParameterKeySchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StringParameterValue: StringParameterValueSchema,
    UpdateArtifactRequest: UpdateArtifactRequestSchema,
    UpdateArtifactResponse: UpdateArtifactResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateArtifact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdateartifactModel.UpdateArtifactHeaders,
    body: 'UpdateArtifactRequest',
    response: { 200: 'UpdateArtifactResponse', 480: 'ConflictException', 481: 'ResourceNotFound' },
    detail: { tags: [], description: 'Updates an artifact.', operationId: 'UpdateArtifact' },
  })
