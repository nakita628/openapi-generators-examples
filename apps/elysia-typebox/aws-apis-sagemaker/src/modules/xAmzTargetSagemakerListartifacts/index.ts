import { Elysia } from 'elysia'
import {
  ArtifactArnSchema,
  ArtifactSourceSchema,
  ArtifactSourceIdTypeSchema,
  ArtifactSourceTypeSchema,
  ArtifactSourceTypesSchema,
  ArtifactSummariesSchema,
  ArtifactSummarySchema,
  ExperimentEntityNameSchema,
  ListArtifactsRequestSchema,
  ListArtifactsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  SortArtifactsBySchema,
  SortOrderSchema,
  SourceUriSchema,
  String2048Schema,
  String256Schema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListartifactsModel } from './model'

export const xAmzTargetSagemakerListartifacts = new Elysia()
  .model({
    ArtifactArn: ArtifactArnSchema,
    ArtifactSource: ArtifactSourceSchema,
    ArtifactSourceIdType: ArtifactSourceIdTypeSchema,
    ArtifactSourceType: ArtifactSourceTypeSchema,
    ArtifactSourceTypes: ArtifactSourceTypesSchema,
    ArtifactSummaries: ArtifactSummariesSchema,
    ArtifactSummary: ArtifactSummarySchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ListArtifactsRequest: ListArtifactsRequestSchema,
    ListArtifactsResponse: ListArtifactsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortArtifactsBy: SortArtifactsBySchema,
    SortOrder: SortOrderSchema,
    SourceUri: SourceUriSchema,
    String2048: String2048Schema,
    String256: String256Schema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListArtifacts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListartifactsModel.ListArtifactsQuery,
    headers: XAmzTargetSagemakerListartifactsModel.ListArtifactsHeaders,
    body: 'ListArtifactsRequest',
    response: { 200: 'ListArtifactsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Lists the artifacts in your account and their properties.',
      operationId: 'ListArtifacts',
    },
  })
