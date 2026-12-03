import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  CategoryNameSchema,
  DeleteCallAnalyticsCategoryRequestSchema,
  DeleteCallAnalyticsCategoryResponseSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeDeletecallanalyticscategoryModel } from './model'

export const xAmzTargetTranscribeDeletecallanalyticscategory = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    CategoryName: CategoryNameSchema,
    DeleteCallAnalyticsCategoryRequest: DeleteCallAnalyticsCategoryRequestSchema,
    DeleteCallAnalyticsCategoryResponse: DeleteCallAnalyticsCategoryResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetTranscribeDeletecallanalyticscategoryModel.DeleteCallAnalyticsCategoryHeaders,
    body: 'DeleteCallAnalyticsCategoryRequest',
    response: {
      200: 'DeleteCallAnalyticsCategoryResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'BadRequestException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a Call Analytics category. To use this operation, specify the name of the category you want to delete using <code>CategoryName</code>. Category names are case sensitive.',
      operationId: 'DeleteCallAnalyticsCategory',
    },
  })
