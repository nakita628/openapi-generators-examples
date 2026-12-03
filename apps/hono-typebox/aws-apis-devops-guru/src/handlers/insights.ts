import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TimestampSchema,
  ServiceCollectionSchema,
  ResourceCollectionSchema,
  ListInsightsOngoingStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsAnyStatusFilterSchema,
  InsightSeveritiesSchema,
  InsightStatusesSchema,
} from '../components'

export const insightsHandler = new Hono()
  .get(
    '/insights/:Id',
    tbValidator(
      'param',
      Type.Object({ Id: Type.String({ pattern: '^[\\w-]*$', minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        AccountId: Type.Optional(
          Type.String({ pattern: '^\\d{12}$', minLength: 12, maxLength: 12 }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/insights/:Id',
    tbValidator(
      'param',
      Type.Object({ Id: Type.String({ pattern: '^[\\w-]*$', minLength: 1, maxLength: 100 }) }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/insights',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        StatusFilter: Type.Object(
          {
            Ongoing: Type.Optional(
              Type.Intersect([
                ListInsightsOngoingStatusFilterSchema,
                Type.Any({
                  description:
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                }),
              ]),
            ),
            Closed: Type.Optional(
              Type.Intersect([
                ListInsightsClosedStatusFilterSchema,
                Type.Any({
                  description:
                    ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                }),
              ]),
            ),
            Any: Type.Optional(
              Type.Intersect([
                ListInsightsAnyStatusFilterSchema,
                Type.Any({
                  description:
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                }),
              ]),
            ),
          },
          {
            description:
              ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
          },
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 36,
            maxLength: 36,
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/insights/search',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        StartTimeRange: Type.Object(
          {
            FromTime: Type.Optional(
              Type.Intersect([
                TimestampSchema,
                Type.Any({ description: ' The start time of the time range. ' }),
              ]),
            ),
            ToTime: Type.Optional(
              Type.Intersect([
                TimestampSchema,
                Type.Any({ description: ' The end time of the time range. ' }),
              ]),
            ),
          },
          {
            description:
              ' A time range used to specify when the behavior of an insight or anomaly started. ',
          },
        ),
        Filters: Type.Optional(
          Type.Object(
            {
              Severities: Type.Optional(
                Type.Intersect([
                  InsightSeveritiesSchema,
                  Type.Any({
                    description: ' An array of severity values used to search for insights. ',
                  }),
                ]),
              ),
              Statuses: Type.Optional(
                Type.Intersect([
                  InsightStatusesSchema,
                  Type.Any({
                    description: ' An array of status values used to search for insights. ',
                  }),
                ]),
              ),
              ResourceCollection: Type.Optional(ResourceCollectionSchema),
              ServiceCollection: Type.Optional(
                Type.Intersect([
                  ServiceCollectionSchema,
                  Type.Any({
                    description: 'A collection of the names of Amazon Web Services services.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
            },
          ),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 36,
            maxLength: 36,
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
        ),
        Type: Type.Union([Type.Literal('REACTIVE'), Type.Literal('PROACTIVE')], {
          description:
            ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
