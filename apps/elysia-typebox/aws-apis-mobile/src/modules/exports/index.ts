import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DownloadUrlSchema,
  ErrorMessageSchema,
  ExportProjectResultSchema,
  InternalFailureExceptionSchema,
  NotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ShareUrlSchema,
  SnapshotIdSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ExportsModel } from './model'

export const exports = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DownloadUrl: DownloadUrlSchema,
    ErrorMessage: ErrorMessageSchema,
    ExportProjectResult: ExportProjectResultSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ShareUrl: ShareUrlSchema,
    SnapshotId: SnapshotIdSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/exports/:projectId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExportsModel.ExportProjectParams,
    headers: ExportsModel.ExportProjectHeaders,
    response: {
      200: 'ExportProjectResult',
      480: 'InternalFailureException',
      481: 'ServiceUnavailableException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
      484: 'BadRequestException',
      485: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        ' Exports project configuration to a snapshot which can be downloaded and shared. Note that mobile app push credentials are encrypted in exported projects, so they can only be shared successfully within the same AWS account. ',
      operationId: 'ExportProject',
    },
  })
