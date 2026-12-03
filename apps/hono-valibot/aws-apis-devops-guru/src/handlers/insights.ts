import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({
        Id: v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ AccountId: v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)) })),
    ),
    sValidator(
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
  .delete(
    '/insights/:Id',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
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
  .post(
    '/insights',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        StatusFilter: v.pipe(
          v.partial(
            v.object({
              Ongoing: v.intersect([
                ListInsightsOngoingStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
              Closed: v.intersect([
                ListInsightsClosedStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
              Any: v.intersect([
                ListInsightsAnyStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description(
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
            ),
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
              v.codePoints(36),
            ),
            v.description(
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/insights/search',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        StartTimeRange: v.pipe(
          v.partial(
            v.object({
              FromTime: v.intersect([
                TimestampSchema,
                v.pipe(v.any(), v.description(' The start time of the time range. ')),
              ]),
              ToTime: v.intersect([
                TimestampSchema,
                v.pipe(v.any(), v.description(' The end time of the time range. ')),
              ]),
            }),
          ),
          v.description(
            ' A time range used to specify when the behavior of an insight or anomaly started. ',
          ),
        ),
        Filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Severities: v.intersect([
                  InsightSeveritiesSchema,
                  v.pipe(
                    v.any(),
                    v.description(' An array of severity values used to search for insights. '),
                  ),
                ]),
                Statuses: v.intersect([
                  InsightStatusesSchema,
                  v.pipe(
                    v.any(),
                    v.description(' An array of status values used to search for insights. '),
                  ),
                ]),
                ResourceCollection: ResourceCollectionSchema,
                ServiceCollection: v.intersect([
                  ServiceCollectionSchema,
                  v.pipe(
                    v.any(),
                    v.description('A collection of the names of Amazon Web Services services.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
            ),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description(
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
            ),
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
              v.codePoints(36),
            ),
            v.description(
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
            ),
          ),
        ),
        Type: v.pipe(
          v.picklist(['REACTIVE', 'PROACTIVE']),
          v.description(
            ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
