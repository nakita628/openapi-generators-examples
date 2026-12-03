import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  DeviceFarmArnSchema,
  InternalServiceExceptionSchema,
  ListTestGridSessionArtifactsRequestSchema,
  ListTestGridSessionArtifactsResultSchema,
  MaxPageSizeSchema,
  NotFoundExceptionSchema,
  PaginationTokenSchema,
  SensitiveStringSchema,
  StringSchema,
  TestGridSessionArtifactSchema,
  TestGridSessionArtifactCategorySchema,
  TestGridSessionArtifactTypeSchema,
  TestGridSessionArtifactsSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListtestgridsessionartifactsModel } from './model'

export const xAmzTargetDevicefarm20150623Listtestgridsessionartifacts = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ListTestGridSessionArtifactsRequest: ListTestGridSessionArtifactsRequestSchema,
    ListTestGridSessionArtifactsResult: ListTestGridSessionArtifactsResultSchema,
    MaxPageSize: MaxPageSizeSchema,
    NotFoundException: NotFoundExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    SensitiveString: SensitiveStringSchema,
    String: StringSchema,
    TestGridSessionArtifact: TestGridSessionArtifactSchema,
    TestGridSessionArtifactCategory: TestGridSessionArtifactCategorySchema,
    TestGridSessionArtifactType: TestGridSessionArtifactTypeSchema,
    TestGridSessionArtifacts: TestGridSessionArtifactsSchema,
  })
  .post(
    '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionArtifacts',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetDevicefarm20150623ListtestgridsessionartifactsModel.ListTestGridSessionArtifactsQuery,
      headers:
        XAmzTargetDevicefarm20150623ListtestgridsessionartifactsModel.ListTestGridSessionArtifactsHeaders,
      body: 'ListTestGridSessionArtifactsRequest',
      response: {
        200: 'ListTestGridSessionArtifactsResult',
        480: 'NotFoundException',
        481: 'ArgumentException',
        482: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description: 'Retrieves a list of artifacts created during the session.',
        operationId: 'ListTestGridSessionArtifacts',
      },
    },
  )
