import { Elysia } from 'elysia'
import {
  ArtifactArnSchema,
  ArtifactSourceSchema,
  ArtifactSourceIdTypeSchema,
  ArtifactSourceTypeSchema,
  ArtifactSourceTypesSchema,
  DeleteArtifactRequestSchema,
  DeleteArtifactResponseSchema,
  ResourceNotFoundSchema,
  String2048Schema,
  String256Schema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteartifactModel } from './model'

export const xAmzTargetSagemakerDeleteartifact = new Elysia()
  .model({
    ArtifactArn: ArtifactArnSchema,
    ArtifactSource: ArtifactSourceSchema,
    ArtifactSourceIdType: ArtifactSourceIdTypeSchema,
    ArtifactSourceType: ArtifactSourceTypeSchema,
    ArtifactSourceTypes: ArtifactSourceTypesSchema,
    DeleteArtifactRequest: DeleteArtifactRequestSchema,
    DeleteArtifactResponse: DeleteArtifactResponseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    String2048: String2048Schema,
    String256: String256Schema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteArtifact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteartifactModel.DeleteArtifactHeaders,
    body: 'DeleteArtifactRequest',
    response: { 200: 'DeleteArtifactResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Deletes an artifact. Either <code>ArtifactArn</code> or <code>Source</code> must be specified.',
      operationId: 'DeleteArtifact',
    },
  })
