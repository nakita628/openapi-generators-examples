import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResumeResourceRequestSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastResumeresourceModel } from './model'

export const xAmzTargetAmazonforecastResumeresource = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResumeResourceRequest: ResumeResourceRequestSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ResumeResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastResumeresourceModel.ResumeResourceHeaders,
    body: 'ResumeResourceRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'LimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description: 'Resumes a stopped monitor resource.',
      operationId: 'ResumeResource',
    },
  })
