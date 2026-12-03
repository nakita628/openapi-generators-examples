import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  OrderBySchema,
  UsageStatisticsFilterSchema,
  UsageStatisticsSortKeySchema,
} from '../components'

export const usageHandler = new Hono()
  .post(
    '/usage/statistics',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        filterBy: Type.Optional(
          Type.Array(UsageStatisticsFilterSchema, {
            description:
              'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            description: 'The maximum number of items to include in each page of the response.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'The nextToken string that specifies which page of results to return in a paginated response.',
          }),
        ),
        sortBy: Type.Optional(
          Type.Object(
            {
              key: Type.Optional(
                Type.Intersect([
                  UsageStatisticsSortKeySchema,
                  Type.Any({ description: 'The field to sort the results by.' }),
                ]),
              ),
              orderBy: Type.Optional(
                Type.Intersect([
                  OrderBySchema,
                  Type.Any({
                    description:
                      'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
            },
          ),
        ),
        timeRange: Type.Optional(
          Type.Union([Type.Literal('MONTH_TO_DATE'), Type.Literal('PAST_30_DAYS')], {
            description:
              'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usage',
    tbValidator('query', Type.Object({ timeRange: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
