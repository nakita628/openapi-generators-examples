import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  JobIdSchema,
  JobStatusSchema,
  ResourceNotFoundExceptionSchema,
  StopTextTranslationJobRequestSchema,
  StopTextTranslationJobResponseSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshinefrontendservice20170701StoptexttranslationjobModel } from './model'

export const xAmzTargetAwsshinefrontendservice20170701Stoptexttranslationjob = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    JobId: JobIdSchema,
    JobStatus: JobStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopTextTranslationJobRequest: StopTextTranslationJobRequestSchema,
    StopTextTranslationJobResponse: StopTextTranslationJobResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsshinefrontendservice20170701StoptexttranslationjobModel.StopTextTranslationJobHeaders,
      body: 'StopTextTranslationJobRequest',
      response: {
        200: 'StopTextTranslationJobResponse',
        480: 'ResourceNotFoundException',
        481: 'TooManyRequestsException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          "<p>Stops an asynchronous batch translation job that is in progress.</p> <p>If the job's state is <code>IN_PROGRESS</code>, the job will be marked for termination and put into the <code>STOP_REQUESTED</code> state. If the job completes before it can be stopped, it is put into the <code>COMPLETED</code> state. Otherwise, the job is put into the <code>STOPPED</code> state.</p> <p>Asynchronous batch translation jobs are started with the <a>StartTextTranslationJob</a> operation. You can use the <a>DescribeTextTranslationJob</a> or <a>ListTextTranslationJobs</a> operations to get a batch translation job's <code>JobId</code>.</p>",
        operationId: 'StopTextTranslationJob',
      },
    },
  )
