import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CrawlerMetricsSchema,
  CrawlerMetricsListSchema,
  CrawlerNameListSchema,
  GetCrawlerMetricsRequestSchema,
  GetCrawlerMetricsResponseSchema,
  NameStringSchema,
  NonNegativeDoubleSchema,
  NonNegativeIntegerSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetcrawlermetricsModel } from './model'

export const xAmzTargetAwsglueGetcrawlermetrics = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CrawlerMetrics: CrawlerMetricsSchema,
    CrawlerMetricsList: CrawlerMetricsListSchema,
    CrawlerNameList: CrawlerNameListSchema,
    GetCrawlerMetricsRequest: GetCrawlerMetricsRequestSchema,
    GetCrawlerMetricsResponse: GetCrawlerMetricsResponseSchema,
    NameString: NameStringSchema,
    NonNegativeDouble: NonNegativeDoubleSchema,
    NonNegativeInteger: NonNegativeIntegerSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetCrawlerMetrics', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueGetcrawlermetricsModel.GetCrawlerMetricsQuery,
    headers: XAmzTargetAwsglueGetcrawlermetricsModel.GetCrawlerMetricsHeaders,
    body: 'GetCrawlerMetricsRequest',
    response: { 200: 'GetCrawlerMetricsResponse', 480: 'OperationTimeoutException' },
    detail: {
      tags: [],
      description: 'Retrieves metrics about specified crawlers.',
      operationId: 'GetCrawlerMetrics',
    },
  })
