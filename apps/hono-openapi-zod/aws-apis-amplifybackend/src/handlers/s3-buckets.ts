import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      nextToken: z.string().meta({ description: 'Reserved for future use.' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
