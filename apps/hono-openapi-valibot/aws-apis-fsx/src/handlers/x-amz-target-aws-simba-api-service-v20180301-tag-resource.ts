import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  ResourceNotFoundSchema,
  NotServiceResourceErrorSchema,
  ResourceDoesNotSupportTaggingSchema,
  TagResourceResponseSchema,
  TagResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description: 'Tags an Amazon FSx resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TagResourceResponseSchema) } },
      },
      '480': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(BadRequestSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '482': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
      '483': {
        description: 'NotServiceResourceError',
        content: { 'application/json': { schema: resolver(NotServiceResourceErrorSchema) } },
      },
      '484': {
        description: 'ResourceDoesNotSupportTagging',
        content: { 'application/json': { schema: resolver(ResourceDoesNotSupportTaggingSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSSimbaAPIService_v20180301.TagResource'),
    }),
  ),
  validator('json', TagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
