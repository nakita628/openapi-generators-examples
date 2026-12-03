import { Elysia } from 'elysia'
import {
  CrawlerRunningExceptionSchema,
  DeleteCrawlerRequestSchema,
  DeleteCrawlerResponseSchema,
  EntityNotFoundExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  SchedulerTransitioningExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletecrawlerModel } from './model'

export const xAmzTargetAwsglueDeletecrawler = new Elysia()
  .model({
    CrawlerRunningException: CrawlerRunningExceptionSchema,
    DeleteCrawlerRequest: DeleteCrawlerRequestSchema,
    DeleteCrawlerResponse: DeleteCrawlerResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    SchedulerTransitioningException: SchedulerTransitioningExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteCrawler', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletecrawlerModel.DeleteCrawlerHeaders,
    body: 'DeleteCrawlerRequest',
    response: {
      200: 'DeleteCrawlerResponse',
      480: 'EntityNotFoundException',
      481: 'CrawlerRunningException',
      482: 'SchedulerTransitioningException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        'Removes a specified crawler from the Glue Data Catalog, unless the crawler state is <code>RUNNING</code>.',
      operationId: 'DeleteCrawler',
    },
  })
