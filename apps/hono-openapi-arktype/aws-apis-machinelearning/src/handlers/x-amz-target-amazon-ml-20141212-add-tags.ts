import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonML_20141212.AddTags'",
    }),
  ),
  validator('json', AddTagsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
