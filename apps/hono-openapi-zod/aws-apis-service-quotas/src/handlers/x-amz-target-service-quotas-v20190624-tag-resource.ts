import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  NoSuchResourceExceptionSchema,
  IllegalArgumentExceptionSchema,
  TagResourceResponseSchema,
  TagResourceRequestSchema,
  TooManyTagsExceptionSchema,
  TagPolicyViolationExceptionSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      'Adds tags to the specified applied quota. You can include one or more tags to add to the quota.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TagResourceResponseSchema) } },
      },
      '480': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '481': {
        description: 'NoSuchResourceException',
        content: { 'application/json': { schema: resolver(NoSuchResourceExceptionSchema) } },
      },
      '482': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '483': {
        description: 'TagPolicyViolationException',
        content: { 'application/json': { schema: resolver(TagPolicyViolationExceptionSchema) } },
      },
      '484': {
        description: 'IllegalArgumentException',
        content: { 'application/json': { schema: resolver(IllegalArgumentExceptionSchema) } },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '486': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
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
      'x-amz-target': z.literal('ServiceQuotasV20190624.TagResource'),
    }),
  ),
  validator('json', TagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
