import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  GatewayTimeoutExceptionSchema,
  TooManyRequestsExceptionSchema,
  BadRequestExceptionSchema,
  ListS3BucketsResponseSchema,
} from '../components'

export const s3BucketsHandler = new Hono().post(
  '/s3Buckets',
  describeRoute({
    operationId: 'ListS3Buckets',
    description: 'The list of S3 buckets in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListS3BucketsResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'GatewayTimeoutException',
        content: { 'application/json': { schema: resolver(GatewayTimeoutExceptionSchema) } },
      },
      '482': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '483': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.partial(
      v.object({ nextToken: v.pipe(v.string(), v.description('Reserved for future use.')) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
