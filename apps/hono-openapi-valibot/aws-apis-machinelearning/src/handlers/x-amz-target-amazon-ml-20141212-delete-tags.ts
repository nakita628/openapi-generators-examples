import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  InvalidTagExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  DeleteTagsOutputSchema,
  DeleteTagsInputSchema,
} from '../components'

export const xAmzTargetAmazonMl20141212DeleteTagsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DeleteTags',
  describeRoute({
    operationId: 'DeleteTags',
    description:
      "<p>Deletes the specified tags associated with an ML object. After this operation is complete, you can't recover deleted tags.</p> <p>If you specify a tag that doesn't exist, Amazon ML ignores it.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteTagsOutputSchema) } },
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
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonML_20141212.DeleteTags'),
    }),
  ),
  validator('json', DeleteTagsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
