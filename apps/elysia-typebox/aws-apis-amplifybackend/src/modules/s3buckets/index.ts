import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  GatewayTimeoutExceptionSchema,
  ListOfS3BucketInfoSchema,
  ListS3BucketsResponseSchema,
  NotFoundExceptionSchema,
  S3BucketInfoSchema,
  TooManyRequestsExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { S3bucketsModel } from './model'

export const s3buckets = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    GatewayTimeoutException: GatewayTimeoutExceptionSchema,
    ListOfS3BucketInfo: ListOfS3BucketInfoSchema,
    ListS3BucketsResponse: ListS3BucketsResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    S3BucketInfo: S3BucketInfoSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    String: StringSchema,
  })
  .post('/s3Buckets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: S3bucketsModel.ListS3BucketsHeaders,
    body: S3bucketsModel.ListS3BucketsBody,
    response: {
      200: 'ListS3BucketsResponse',
      480: 'NotFoundException',
      481: 'GatewayTimeoutException',
      482: 'TooManyRequestsException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'The list of S3 buckets in your account.',
      operationId: 'ListS3Buckets',
    },
  })
