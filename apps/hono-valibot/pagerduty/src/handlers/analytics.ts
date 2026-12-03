import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AnalyticsModelSchema,
  AnalyticsPdAdvanceUsageFilterSchema,
  AnalyticsResponderFilterSchema,
  AnalyticsUserFilterSchema,
} from '../components'

export const analyticsHandler = new Hono()
  .post(
    '/analytics/metrics/incidents/all',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies/all',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services/all',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams/all',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/pd_advance_usage/features',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsPdAdvanceUsageFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/all',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsResponderFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/teams',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsResponderFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/users/all',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsUserFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/incidents',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          filters: v.pipe(
            v.partial(
              v.object({
                created_at_start: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
                  ),
                  v.metadata({ examples: ['2023-05-01T00:00:00-04:00'] }),
                ),
                created_at_end: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                  ),
                  v.metadata({ examples: ['2023-06-01T00:00:00-04:00'] }),
                ),
                updated_after: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
                  ),
                ),
                urgency: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where urgency matches the filter value.',
                  ),
                  v.metadata({ examples: ['high'] }),
                ),
                major: v.pipe(
                  v.boolean(),
                  v.description(
                    'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                team_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                  ),
                  v.metadata({ examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']] }),
                ),
                service_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of service IDs. Only results related to these services will be returned.',
                  ),
                  v.metadata({ examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']] }),
                ),
                priority_ids: v.pipe(
                  v.array(v.string()),
                  v.description('The priority_ids filter applied to the results.'),
                  v.metadata({ examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']] }),
                ),
                priority_names: v.pipe(
                  v.array(v.string()),
                  v.description('The priority_names filter applied to the results.'),
                  v.metadata({ examples: [['P1', 'P2', 'P3']] }),
                ),
                incident_type_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                  ),
                  v.metadata({ examples: [['PIJ90N7', 'PKL73Z2']] }),
                ),
              }),
            ),
            v.description(
              'Filters the result, only show incidents that match the conditions passed in the filter.',
            ),
          ),
          starting_after: v.pipe(
            v.string(),
            v.description(
              'A cursor to indicate the reference point that the results should follow',
            ),
          ),
          ending_before: v.pipe(
            v.string(),
            v.description(
              'A cursor to indicate the reference point that the results should precede',
            ),
          ),
          order: v.pipe(
            v.picklist(['asc', 'desc']),
            v.description(
              "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
            ),
          ),
          order_by: v.pipe(
            v.picklist(['created_at', 'seconds_to_resolve']),
            v.description("The column to use for ordering the results. Defaults to 'created_at'."),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)),
            v.description(
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            ),
            v.metadata({ examples: [20] }),
          ),
          time_zone: v.pipe(
            v.string(),
            v.description('The time zone to use for the results.'),
            v.metadata({ examples: ['Etc/UTC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/raw/incidents/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/raw/incidents/:id/responses',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)),
            v.description(
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            ),
            v.metadata({ examples: [20] }),
          ),
          order: v.pipe(
            v.picklist(['asc', 'desc']),
            v.description(
              'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
            ),
          ),
          order_by: v.pipe(
            v.literal('requested_at'),
            v.description('The column to use for ordering the results.'),
          ),
          time_zone: v.pipe(
            v.string(),
            v.description('The time zone to use for the results.'),
            v.metadata({ examples: ['Etc/UTC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/responders/:responder_id/incidents',
    sValidator('param', v.object({ responder_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          filters: v.pipe(
            v.partial(
              v.object({
                created_at_start: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
                  ),
                  v.metadata({ examples: ['2023-05-01T00:00:00-04:00'] }),
                ),
                created_at_end: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                  ),
                  v.metadata({ examples: ['2023-06-01T00:00:00-04:00'] }),
                ),
                urgency: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where urgency matches the filter value.',
                  ),
                  v.metadata({ examples: ['high'] }),
                ),
                major: v.pipe(
                  v.boolean(),
                  v.description(
                    'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                team_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                  ),
                  v.metadata({ examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']] }),
                ),
                service_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of service IDs. Only results related to these services will be returned.',
                  ),
                  v.metadata({ examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']] }),
                ),
                priority_ids: v.pipe(
                  v.array(v.string()),
                  v.description('The priority_ids filter applied to the results.'),
                  v.metadata({ examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']] }),
                ),
                priority_names: v.pipe(
                  v.array(v.string()),
                  v.description('The priority_names filter applied to the results.'),
                  v.metadata({ examples: [['P1', 'P2', 'P3']] }),
                ),
                incident_type_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                  ),
                  v.metadata({ examples: [['PIJ90N7', 'PKL73Z2']] }),
                ),
              }),
            ),
            v.description(
              'Filters the result, only show incidents that match the conditions passed in the filter.',
            ),
          ),
          starting_after: v.pipe(
            v.string(),
            v.description(
              'A cursor to indicate the reference point that the results should follow',
            ),
          ),
          ending_before: v.pipe(
            v.string(),
            v.description(
              'A cursor to indicate the reference point that the results should precede',
            ),
          ),
          order: v.pipe(
            v.picklist(['asc', 'desc']),
            v.description(
              'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
            ),
          ),
          order_by: v.pipe(
            v.literal('incident_created_at'),
            v.description(
              'The column to use for ordering the results. Defaults to `incident_created_at`.',
            ),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)),
            v.description(
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            ),
            v.metadata({ examples: [20] }),
          ),
          time_zone: v.pipe(
            v.string(),
            v.description('The time zone to use for the results.'),
            v.metadata({ examples: ['Etc/UTC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/users',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', AnalyticsUserFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
