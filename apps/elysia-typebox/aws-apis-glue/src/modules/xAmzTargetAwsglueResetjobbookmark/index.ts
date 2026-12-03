import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  IntegerValueSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  JobBookmarkEntrySchema,
  JobNameSchema,
  JsonValueSchema,
  OperationTimeoutExceptionSchema,
  ResetJobBookmarkRequestSchema,
  ResetJobBookmarkResponseSchema,
  RunIdSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueResetjobbookmarkModel } from './model'

export const xAmzTargetAwsglueResetjobbookmark = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    IntegerValue: IntegerValueSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    JobBookmarkEntry: JobBookmarkEntrySchema,
    JobName: JobNameSchema,
    JsonValue: JsonValueSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResetJobBookmarkRequest: ResetJobBookmarkRequestSchema,
    ResetJobBookmarkResponse: ResetJobBookmarkResponseSchema,
    RunId: RunIdSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ResetJobBookmark', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueResetjobbookmarkModel.ResetJobBookmarkHeaders,
    body: 'ResetJobBookmarkRequest',
    response: {
      200: 'ResetJobBookmarkResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        '<p>Resets a bookmark entry.</p> <p>For more information about enabling and using job bookmarks, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html">Tracking processed data using job bookmarks</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Job parameters used by Glue</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-job.html#aws-glue-api-jobs-job-Job">Job structure</a> </p> </li> </ul>',
      operationId: 'ResetJobBookmark',
    },
  })
