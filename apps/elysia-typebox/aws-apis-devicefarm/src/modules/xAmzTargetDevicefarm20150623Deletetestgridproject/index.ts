import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  CannotDeleteExceptionSchema,
  DeleteTestGridProjectRequestSchema,
  DeleteTestGridProjectResultSchema,
  DeviceFarmArnSchema,
  InternalServiceExceptionSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623DeletetestgridprojectModel } from './model'

export const xAmzTargetDevicefarm20150623Deletetestgridproject = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    CannotDeleteException: CannotDeleteExceptionSchema,
    DeleteTestGridProjectRequest: DeleteTestGridProjectRequestSchema,
    DeleteTestGridProjectResult: DeleteTestGridProjectResultSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.DeleteTestGridProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623DeletetestgridprojectModel.DeleteTestGridProjectHeaders,
    body: 'DeleteTestGridProjectRequest',
    response: {
      200: 'DeleteTestGridProjectResult',
      480: 'NotFoundException',
      481: 'ArgumentException',
      482: 'CannotDeleteException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p> Deletes a Selenium testing project and all content generated under it. </p> <important> <p>You cannot undo this operation.</p> </important> <note> <p>You cannot delete a project if it has active sessions.</p> </note>',
      operationId: 'DeleteTestGridProject',
    },
  })
