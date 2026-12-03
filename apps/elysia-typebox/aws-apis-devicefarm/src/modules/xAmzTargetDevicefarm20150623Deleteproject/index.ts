import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DeleteProjectRequestSchema,
  DeleteProjectResultSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623DeleteprojectModel } from './model'

export const xAmzTargetDevicefarm20150623Deleteproject = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DeleteProjectRequest: DeleteProjectRequestSchema,
    DeleteProjectResult: DeleteProjectResultSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.DeleteProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623DeleteprojectModel.DeleteProjectHeaders,
    body: 'DeleteProjectRequest',
    response: {
      200: 'DeleteProjectResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an AWS Device Farm project, given the project ARN.</p> <p> Deleting this resource does not stop an in-progress run.</p>',
      operationId: 'DeleteProject',
    },
  })
