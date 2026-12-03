import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddTagsOutputSchema,
  AddTagsInputSchema,
  InvalidInputExceptionSchema,
  InvalidTagExceptionSchema,
  TagLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
} from '../components'

export const xAmzTargetAmazonMl20141212AddTagsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.AddTags',
  describeRoute({
    operationId: 'AddTags',
    description:
      "Adds one or more tags to an object, up to a limit of 10. Each tag consists of a key and an optional value. If you add a tag using a key that is already associated with the ML object, <code>AddTags</code> updates the tag's value.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AddTagsOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InvalidTagException',
        content: { 'application/json': { schema: resolver(InvalidTagExceptionSchema) } },
      },
      '482': {
        description: 'TagLimitExceededException',
        content: { 'application/json': { schema: resolver(TagLimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonML_20141212.AddTags'),
    }),
  ),
  validator('json', AddTagsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
