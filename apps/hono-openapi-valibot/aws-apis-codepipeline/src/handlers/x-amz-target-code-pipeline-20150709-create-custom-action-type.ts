import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  CreateCustomActionTypeOutputSchema,
  CreateCustomActionTypeInputSchema,
  LimitExceededExceptionSchema,
  TooManyTagsExceptionSchema,
  InvalidTagsExceptionSchema,
  ConcurrentModificationExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709CreateCustomActionTypeHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType',
  describeRoute({
    operationId: 'CreateCustomActionType',
    description:
      'Creates a new custom action that can be used in all pipelines associated with the Amazon Web Services account. Only used for custom actions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateCustomActionTypeOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '483': {
        description: 'InvalidTagsException',
        content: { 'application/json': { schema: resolver(InvalidTagsExceptionSchema) } },
      },
      '484': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': v.literal('CodePipeline_20150709.CreateCustomActionType'),
    }),
  ),
  validator('json', CreateCustomActionTypeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
