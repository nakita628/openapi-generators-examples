import { Elysia } from 'elysia'
import {
  BatchStopJobRunErrorSchema,
  BatchStopJobRunErrorListSchema,
  BatchStopJobRunJobRunIdListSchema,
  BatchStopJobRunRequestSchema,
  BatchStopJobRunResponseSchema,
  BatchStopJobRunSuccessfulSubmissionSchema,
  BatchStopJobRunSuccessfulSubmissionListSchema,
  DescriptionStringSchema,
  ErrorDetailSchema,
  IdStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueBatchstopjobrunModel } from './model'

export const xAmzTargetAwsglueBatchstopjobrun = new Elysia()
  .model({
    BatchStopJobRunError: BatchStopJobRunErrorSchema,
    BatchStopJobRunErrorList: BatchStopJobRunErrorListSchema,
    BatchStopJobRunJobRunIdList: BatchStopJobRunJobRunIdListSchema,
    BatchStopJobRunRequest: BatchStopJobRunRequestSchema,
    BatchStopJobRunResponse: BatchStopJobRunResponseSchema,
    BatchStopJobRunSuccessfulSubmission: BatchStopJobRunSuccessfulSubmissionSchema,
    BatchStopJobRunSuccessfulSubmissionList: BatchStopJobRunSuccessfulSubmissionListSchema,
    DescriptionString: DescriptionStringSchema,
    ErrorDetail: ErrorDetailSchema,
    IdString: IdStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.BatchStopJobRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueBatchstopjobrunModel.BatchStopJobRunHeaders,
    body: 'BatchStopJobRunRequest',
    response: {
      200: 'BatchStopJobRunResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Stops one or more job runs for a specified job definition.',
      operationId: 'BatchStopJobRun',
    },
  })
