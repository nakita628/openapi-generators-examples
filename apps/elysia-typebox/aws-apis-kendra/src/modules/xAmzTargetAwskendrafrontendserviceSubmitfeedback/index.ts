import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClickFeedbackSchema,
  ClickFeedbackListSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  QueryIdSchema,
  RelevanceFeedbackSchema,
  RelevanceFeedbackListSchema,
  RelevanceTypeSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  ResultIdSchema,
  SubmitFeedbackRequestSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceSubmitfeedbackModel } from './model'

export const xAmzTargetAwskendrafrontendserviceSubmitfeedback = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClickFeedback: ClickFeedbackSchema,
    ClickFeedbackList: ClickFeedbackListSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    QueryId: QueryIdSchema,
    RelevanceFeedback: RelevanceFeedbackSchema,
    RelevanceFeedbackList: RelevanceFeedbackListSchema,
    RelevanceType: RelevanceTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    ResultId: ResultIdSchema,
    SubmitFeedbackRequest: SubmitFeedbackRequestSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwskendrafrontendserviceSubmitfeedbackModel.SubmitFeedbackHeaders,
    body: 'SubmitFeedbackRequest',
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'ResourceUnavailableException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Enables you to provide feedback to Amazon Kendra to improve the performance of your index.</p> <p> <code>SubmitFeedback</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
      operationId: 'SubmitFeedback',
    },
  })
