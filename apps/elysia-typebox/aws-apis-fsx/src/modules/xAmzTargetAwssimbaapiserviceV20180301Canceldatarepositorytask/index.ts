import { Elysia } from 'elysia'
import {
  BadRequestSchema,
  CancelDataRepositoryTaskRequestSchema,
  CancelDataRepositoryTaskResponseSchema,
  DataRepositoryTaskEndedSchema,
  DataRepositoryTaskLifecycleSchema,
  DataRepositoryTaskNotFoundSchema,
  InternalServerErrorSchema,
  TaskIdSchema,
  UnsupportedOperationSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301CanceldatarepositorytaskModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Canceldatarepositorytask = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    CancelDataRepositoryTaskRequest: CancelDataRepositoryTaskRequestSchema,
    CancelDataRepositoryTaskResponse: CancelDataRepositoryTaskResponseSchema,
    DataRepositoryTaskEnded: DataRepositoryTaskEndedSchema,
    DataRepositoryTaskLifecycle: DataRepositoryTaskLifecycleSchema,
    DataRepositoryTaskNotFound: DataRepositoryTaskNotFoundSchema,
    InternalServerError: InternalServerErrorSchema,
    TaskId: TaskIdSchema,
    UnsupportedOperation: UnsupportedOperationSchema,
  })
  .post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CancelDataRepositoryTask',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwssimbaapiserviceV20180301CanceldatarepositorytaskModel.CancelDataRepositoryTaskHeaders,
      body: 'CancelDataRepositoryTaskRequest',
      response: {
        200: 'CancelDataRepositoryTaskResponse',
        480: 'BadRequest',
        481: 'UnsupportedOperation',
        482: 'DataRepositoryTaskNotFound',
        483: 'DataRepositoryTaskEnded',
        484: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Cancels an existing Amazon FSx for Lustre data repository task if that task is in either the <code>PENDING</code> or <code>EXECUTING</code> state. When you cancel a task, Amazon FSx does the following.</p> <ul> <li> <p>Any files that FSx has already exported are not reverted.</p> </li> <li> <p>FSx continues to export any files that are "in-flight" when the cancel operation is received.</p> </li> <li> <p>FSx does not export any files that have not yet been exported.</p> </li> </ul>',
        operationId: 'CancelDataRepositoryTask',
      },
    },
  )
