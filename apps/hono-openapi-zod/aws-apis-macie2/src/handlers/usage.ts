import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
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
      }),
    ),
    validator(
      'json',
      z.object({
        filterBy: z
          .array(UsageStatisticsFilterSchema)
          .meta({
            description:
              'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .meta({
            description: 'The maximum number of items to include in each page of the response.',
          })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'The nextToken string that specifies which page of results to return in a paginated response.',
          })
          .exactOptional(),
        sortBy: z
          .object({
            key: z
              .intersection(
                UsageStatisticsSortKeySchema,
                z.any().meta({ description: 'The field to sort the results by.' }),
              )
              .exactOptional(),
            orderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
          })
          .exactOptional(),
        timeRange: z
          .enum(['MONTH_TO_DATE', 'PAST_30_DAYS'])
          .meta({
            description:
              'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
          })
          .exactOptional(),
      }),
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
    validator('query', z.object({ timeRange: z.string().exactOptional() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
