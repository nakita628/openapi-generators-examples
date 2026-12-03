import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListActionTypesOutputSchema,
  ListActionTypesInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709ListActionTypesHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListActionTypes',
  describeRoute({
    operationId: 'ListActionTypes',
    description: 'Gets a summary of all CodePipeline action types associated with your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListActionTypesOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ nextToken: v.string() }))),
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
      'x-amz-target': v.literal('CodePipeline_20150709.ListActionTypes'),
    }),
  ),
  validator('json', ListActionTypesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
