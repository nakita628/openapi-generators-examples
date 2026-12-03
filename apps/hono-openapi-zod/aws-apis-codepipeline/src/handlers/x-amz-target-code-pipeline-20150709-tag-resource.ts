import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  TooManyTagsExceptionSchema,
  InvalidTagsExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidArnExceptionSchema,
  TagResourceOutputSchema,
  TagResourceInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TagResourceOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidArnException',
        content: { 'application/json': { schema: resolver(InvalidArnExceptionSchema) } },
      },
      '483': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '484': {
        description: 'InvalidTagsException',
        content: { 'application/json': { schema: resolver(InvalidTagsExceptionSchema) } },
      },
      '485': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': z.literal('CodePipeline_20150709.TagResource'),
    }),
  ),
  validator('json', TagResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
