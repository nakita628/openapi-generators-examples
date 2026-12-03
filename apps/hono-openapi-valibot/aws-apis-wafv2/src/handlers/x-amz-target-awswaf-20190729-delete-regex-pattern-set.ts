import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFOptimisticLockExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
  WAFAssociatedItemExceptionSchema,
  DeleteRegexPatternSetResponseSchema,
  DeleteRegexPatternSetRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729DeleteRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet',
  describeRoute({
    operationId: 'DeleteRegexPatternSet',
    description: 'Deletes the specified <a>RegexPatternSet</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteRegexPatternSetResponseSchema) } },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: { 'application/json': { schema: resolver(WAFInternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'WAFInvalidParameterException',
        content: { 'application/json': { schema: resolver(WAFInvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'WAFNonexistentItemException',
        content: { 'application/json': { schema: resolver(WAFNonexistentItemExceptionSchema) } },
      },
      '483': {
        description: 'WAFOptimisticLockException',
        content: { 'application/json': { schema: resolver(WAFOptimisticLockExceptionSchema) } },
      },
      '484': {
        description: 'WAFAssociatedItemException',
        content: { 'application/json': { schema: resolver(WAFAssociatedItemExceptionSchema) } },
      },
      '485': {
        description: 'WAFTagOperationException',
        content: { 'application/json': { schema: resolver(WAFTagOperationExceptionSchema) } },
      },
      '486': {
        description: 'WAFTagOperationInternalErrorException',
        content: {
          'application/json': { schema: resolver(WAFTagOperationInternalErrorExceptionSchema) },
        },
      },
      '487': {
        description: 'WAFInvalidOperationException',
        content: { 'application/json': { schema: resolver(WAFInvalidOperationExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSWAF_20190729.DeleteRegexPatternSet'),
    }),
  ),
  validator('json', DeleteRegexPatternSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
