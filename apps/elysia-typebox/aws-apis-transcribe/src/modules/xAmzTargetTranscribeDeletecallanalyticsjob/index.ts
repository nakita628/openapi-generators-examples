import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  CallAnalyticsJobNameSchema,
  DeleteCallAnalyticsJobRequestSchema,
  DeleteCallAnalyticsJobResponseSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeDeletecallanalyticsjobModel } from './model'

export const xAmzTargetTranscribeDeletecallanalyticsjob = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    CallAnalyticsJobName: CallAnalyticsJobNameSchema,
    DeleteCallAnalyticsJobRequest: DeleteCallAnalyticsJobRequestSchema,
    DeleteCallAnalyticsJobResponse: DeleteCallAnalyticsJobResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
  })
  .post('/#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeDeletecallanalyticsjobModel.DeleteCallAnalyticsJobHeaders,
    body: 'DeleteCallAnalyticsJobRequest',
    response: {
      200: 'DeleteCallAnalyticsJobResponse',
      480: 'LimitExceededException',
      481: 'BadRequestException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a Call Analytics job. To use this operation, specify the name of the job you want to delete using <code>CallAnalyticsJobName</code>. Job names are case sensitive.',
      operationId: 'DeleteCallAnalyticsJob',
    },
  })
