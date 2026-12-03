import { Elysia } from 'elysia'
import {
  CrawlerRunningExceptionSchema,
  EntityNotFoundExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  StartCrawlerRequestSchema,
  StartCrawlerResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStartcrawlerModel } from './model'

export const xAmzTargetAwsglueStartcrawler = new Elysia()
  .model({
    CrawlerRunningException: CrawlerRunningExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    StartCrawlerRequest: StartCrawlerRequestSchema,
    StartCrawlerResponse: StartCrawlerResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StartCrawler', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStartcrawlerModel.StartCrawlerHeaders,
    body: 'StartCrawlerRequest',
    response: {
      200: 'StartCrawlerResponse',
      480: 'EntityNotFoundException',
      481: 'CrawlerRunningException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        'Starts a crawl using the specified crawler, regardless of what is scheduled. If the crawler is already running, returns a <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-exceptions.html#aws-glue-api-exceptions-CrawlerRunningException">CrawlerRunningException</a>.',
      operationId: 'StartCrawler',
    },
  })
