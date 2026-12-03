import { Elysia } from 'elysia'
import {
  ArtifactIdSchema,
  ArtifactUrlSchema,
  BadRequestExceptionSchema,
  GetArtifactUrlResultSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ArtifactsModel } from './model'

export const artifacts = new Elysia()
  .model({
    ArtifactId: ArtifactIdSchema,
    ArtifactUrl: ArtifactUrlSchema,
    BadRequestException: BadRequestExceptionSchema,
    GetArtifactUrlResult: GetArtifactUrlResultSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/artifacts/:artifactId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ArtifactsModel.GetArtifactUrlParams,
    headers: ArtifactsModel.GetArtifactUrlHeaders,
    response: {
      200: 'GetArtifactUrlResult',
      480: 'BadRequestException',
      481: 'UnauthorizedException',
      482: 'InternalFailureException',
      483: 'NotFoundException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: ' Returns the artifact info that corresponds to an artifact id. ',
      operationId: 'GetArtifactUrl',
    },
  })
