import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestExceptionSchema,
  LimitExceededExceptionSchema,
  InternalFailureExceptionSchema,
  ListCallAnalyticsCategoriesResponseSchema,
  ListCallAnalyticsCategoriesRequestSchema,
} from '../components'

export const xAmzTargetTranscribeListCallAnalyticsCategoriesHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.ListCallAnalyticsCategories',
  describeRoute({
    operationId: 'ListCallAnalyticsCategories',
    description:
      '<p>Provides a list of Call Analytics categories, including all rules that make up each category.</p> <p>To get detailed information about a specific Call Analytics category, use the operation.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListCallAnalyticsCategoriesResponseSchema) },
        },
      },
      '480': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('Transcribe.ListCallAnalyticsCategories'),
    }),
  ),
  validator('json', ListCallAnalyticsCategoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
