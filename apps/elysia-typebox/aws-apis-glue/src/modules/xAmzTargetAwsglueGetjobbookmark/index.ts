import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  GetJobBookmarkRequestSchema,
  GetJobBookmarkResponseSchema,
  IntegerValueSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  JobBookmarkEntrySchema,
  JobNameSchema,
  JsonValueSchema,
  OperationTimeoutExceptionSchema,
  RunIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetjobbookmarkModel } from './model'

export const xAmzTargetAwsglueGetjobbookmark = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetJobBookmarkRequest: GetJobBookmarkRequestSchema,
    GetJobBookmarkResponse: GetJobBookmarkResponseSchema,
    IntegerValue: IntegerValueSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    JobBookmarkEntry: JobBookmarkEntrySchema,
    JobName: JobNameSchema,
    JsonValue: JsonValueSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    RunId: RunIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetJobBookmark', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetjobbookmarkModel.GetJobBookmarkHeaders,
    body: 'GetJobBookmarkRequest',
    response: {
      200: 'GetJobBookmarkResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information on a job bookmark entry.</p> <p>For more information about enabling and using job bookmarks, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html">Tracking processed data using job bookmarks</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Job parameters used by Glue</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-job.html#aws-glue-api-jobs-job-Job">Job structure</a> </p> </li> </ul>',
      operationId: 'GetJobBookmark',
    },
  })
