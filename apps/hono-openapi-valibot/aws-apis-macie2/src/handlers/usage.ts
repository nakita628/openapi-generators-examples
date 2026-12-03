import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ConflictExceptionSchema,
  OrderBySchema,
  GetUsageStatisticsResponseSchema,
  UsageStatisticsFilterSchema,
  UsageStatisticsSortKeySchema,
  GetUsageTotalsResponseSchema,
} from '../components'

export const usageHandler = new Hono()
  .post(
    '/usage/statistics',
    describeRoute({
      operationId: 'GetUsageStatistics',
      description: 'Retrieves (queries) quotas and aggregated usage data for one or more accounts.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetUsageStatisticsResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          filterBy: v.pipe(
            v.array(UsageStatisticsFilterSchema),
            v.description(
              'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
            ),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The maximum number of items to include in each page of the response.'),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              'The nextToken string that specifies which page of results to return in a paginated response.',
            ),
          ),
          sortBy: v.pipe(
            v.partial(
              v.object({
                key: v.intersect([
                  UsageStatisticsSortKeySchema,
                  v.pipe(v.any(), v.description('The field to sort the results by.')),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
            ),
          ),
          timeRange: v.pipe(
            v.picklist(['MONTH_TO_DATE', 'PAST_30_DAYS']),
            v.description(
              'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usage',
    describeRoute({
      operationId: 'GetUsageTotals',
      description: 'Retrieves (queries) aggregated usage data for an account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetUsageTotalsResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ timeRange: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
