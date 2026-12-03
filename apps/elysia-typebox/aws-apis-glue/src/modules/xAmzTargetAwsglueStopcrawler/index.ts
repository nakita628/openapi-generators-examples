import { Elysia } from 'elysia'
import {
  CrawlerNotRunningExceptionSchema,
  CrawlerStoppingExceptionSchema,
  EntityNotFoundExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  StopCrawlerRequestSchema,
  StopCrawlerResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStopcrawlerModel } from './model'

export const xAmzTargetAwsglueStopcrawler = new Elysia()
  .model({
    CrawlerNotRunningException: CrawlerNotRunningExceptionSchema,
    CrawlerStoppingException: CrawlerStoppingExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    StopCrawlerRequest: StopCrawlerRequestSchema,
    StopCrawlerResponse: StopCrawlerResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StopCrawler', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStopcrawlerModel.StopCrawlerHeaders,
    body: 'StopCrawlerRequest',
    response: {
      200: 'StopCrawlerResponse',
      480: 'EntityNotFoundException',
      481: 'CrawlerNotRunningException',
      482: 'CrawlerStoppingException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'If the specified crawler is running, stops the crawl.',
      operationId: 'StopCrawler',
    },
  })
