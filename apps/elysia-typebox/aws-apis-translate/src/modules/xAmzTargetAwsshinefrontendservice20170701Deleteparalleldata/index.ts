import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteParallelDataRequestSchema,
  DeleteParallelDataResponseSchema,
  InternalServerExceptionSchema,
  ParallelDataStatusSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshinefrontendservice20170701DeleteparalleldataModel } from './model'

export const xAmzTargetAwsshinefrontendservice20170701Deleteparalleldata = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteParallelDataRequest: DeleteParallelDataRequestSchema,
    DeleteParallelDataResponse: DeleteParallelDataResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ParallelDataStatus: ParallelDataStatusSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsshinefrontendservice20170701DeleteparalleldataModel.DeleteParallelDataHeaders,
      body: 'DeleteParallelDataRequest',
      response: {
        200: 'DeleteParallelDataResponse',
        480: 'ConcurrentModificationException',
        481: 'ResourceNotFoundException',
        482: 'TooManyRequestsException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Deletes a parallel data resource in Amazon Translate.',
        operationId: 'DeleteParallelData',
      },
    },
  )
