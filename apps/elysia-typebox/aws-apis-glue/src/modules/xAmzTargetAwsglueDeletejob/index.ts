import { Elysia } from 'elysia'
import {
  DeleteJobRequestSchema,
  DeleteJobResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletejobModel } from './model'

export const xAmzTargetAwsglueDeletejob = new Elysia()
  .model({
    DeleteJobRequest: DeleteJobRequestSchema,
    DeleteJobResponse: DeleteJobResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletejobModel.DeleteJobHeaders,
    body: 'DeleteJobRequest',
    response: {
      200: 'DeleteJobResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a specified job definition. If the job definition is not found, no exception is thrown.',
      operationId: 'DeleteJob',
    },
  })
