import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  ArtifactSchema,
  ArtifactCategorySchema,
  ArtifactTypeSchema,
  ArtifactsSchema,
  LimitExceededExceptionSchema,
  ListArtifactsRequestSchema,
  ListArtifactsResultSchema,
  NameSchema,
  NotFoundExceptionSchema,
  PaginationTokenSchema,
  ServiceAccountExceptionSchema,
  StringSchema,
  URLSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListartifactsModel } from './model'

export const xAmzTargetDevicefarm20150623Listartifacts = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Artifact: ArtifactSchema,
    ArtifactCategory: ArtifactCategorySchema,
    ArtifactType: ArtifactTypeSchema,
    Artifacts: ArtifactsSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListArtifactsRequest: ListArtifactsRequestSchema,
    ListArtifactsResult: ListArtifactsResultSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    String: StringSchema,
    URL: URLSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListArtifacts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDevicefarm20150623ListartifactsModel.ListArtifactsQuery,
    headers: XAmzTargetDevicefarm20150623ListartifactsModel.ListArtifactsHeaders,
    body: 'ListArtifactsRequest',
    response: {
      200: 'ListArtifactsResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Gets information about artifacts.',
      operationId: 'ListArtifacts',
    },
  })
