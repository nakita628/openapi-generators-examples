import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'Transcribe.ListCallAnalyticsCategories'",
    }),
  ),
  validator('json', ListCallAnalyticsCategoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
