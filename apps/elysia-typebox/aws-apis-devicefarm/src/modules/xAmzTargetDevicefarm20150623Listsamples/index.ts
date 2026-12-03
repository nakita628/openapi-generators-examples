import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ListSamplesRequestSchema,
  ListSamplesResultSchema,
  NotFoundExceptionSchema,
  PaginationTokenSchema,
  SampleSchema,
  SampleTypeSchema,
  SamplesSchema,
  ServiceAccountExceptionSchema,
  URLSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListsamplesModel } from './model'

export const xAmzTargetDevicefarm20150623Listsamples = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListSamplesRequest: ListSamplesRequestSchema,
    ListSamplesResult: ListSamplesResultSchema,
    NotFoundException: NotFoundExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    Sample: SampleSchema,
    SampleType: SampleTypeSchema,
    Samples: SamplesSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    URL: URLSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListSamples', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDevicefarm20150623ListsamplesModel.ListSamplesQuery,
    headers: XAmzTargetDevicefarm20150623ListsamplesModel.ListSamplesHeaders,
    body: 'ListSamplesRequest',
    response: {
      200: 'ListSamplesResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Gets information about samples, given an AWS Device Farm job ARN.',
      operationId: 'ListSamples',
    },
  })
