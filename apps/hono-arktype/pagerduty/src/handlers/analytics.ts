import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AnalyticsModelSchema,
  AnalyticsPdAdvanceUsageFilterSchema,
  AnalyticsResponderFilterSchema,
  AnalyticsUserFilterSchema,
} from '../components'

export const analyticsHandler = new Hono()
  .post(
    '/analytics/metrics/incidents/all',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies/all',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services/all',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams/all',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/pd_advance_usage/features',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsPdAdvanceUsageFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/all',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsResponderFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/teams',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsResponderFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/users/all',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsUserFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/incidents',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'filters?': type({
          'created_at_start?': type('string').describe(
            'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
          ),
          'created_at_end?': type('string').describe(
            'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
          ),
          'updated_after?': type('string').describe(
            'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
          ),
          'urgency?': type('string').describe(
            'Filters the result, showing only the incidents where urgency matches the filter value.',
          ),
          'major?': type('boolean').describe(
            'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
          ),
          'team_ids?': type('string[]').describe(
            'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
          ),
          'service_ids?': type('string[]').describe(
            'An array of service IDs. Only results related to these services will be returned.',
          ),
          'priority_ids?': type('string[]').describe(
            'The priority_ids filter applied to the results.',
          ),
          'priority_names?': type('string[]').describe(
            'The priority_names filter applied to the results.',
          ),
          'incident_type_ids?': type('string[]').describe(
            'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
          ),
        }).describe(
          'Filters the result, only show incidents that match the conditions passed in the filter.',
        ),
        'starting_after?': type('string').describe(
          'A cursor to indicate the reference point that the results should follow',
        ),
        'ending_before?': type('string').describe(
          'A cursor to indicate the reference point that the results should precede',
        ),
        'order?': type("'asc' | 'desc'").describe(
          "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
        ),
        'order_by?': type("'created_at' | 'seconds_to_resolve'").describe(
          "The column to use for ordering the results. Defaults to 'created_at'.",
        ),
        'limit?': type('number.integer > 0 & number.integer <= 1000').describe(
          'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
        ),
        'time_zone?': type('string').describe('The time zone to use for the results.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/raw/incidents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/raw/incidents/:id/responses',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'limit?': type('number.integer > 0 & number.integer <= 1000').describe(
          'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
        ),
        'order?': type("'asc' | 'desc'").describe(
          'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
        ),
        'order_by?': type("'requested_at'").describe('The column to use for ordering the results.'),
        'time_zone?': type('string').describe('The time zone to use for the results.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/responders/:responder_id/incidents',
    sValidator('param', type({ responder_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'filters?': type({
          'created_at_start?': type('string').describe(
            'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
          ),
          'created_at_end?': type('string').describe(
            'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
          ),
          'urgency?': type('string').describe(
            'Filters the result, showing only the incidents where urgency matches the filter value.',
          ),
          'major?': type('boolean').describe(
            'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
          ),
          'team_ids?': type('string[]').describe(
            'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
          ),
          'service_ids?': type('string[]').describe(
            'An array of service IDs. Only results related to these services will be returned.',
          ),
          'priority_ids?': type('string[]').describe(
            'The priority_ids filter applied to the results.',
          ),
          'priority_names?': type('string[]').describe(
            'The priority_names filter applied to the results.',
          ),
          'incident_type_ids?': type('string[]').describe(
            'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
          ),
        }).describe(
          'Filters the result, only show incidents that match the conditions passed in the filter.',
        ),
        'starting_after?': type('string').describe(
          'A cursor to indicate the reference point that the results should follow',
        ),
        'ending_before?': type('string').describe(
          'A cursor to indicate the reference point that the results should precede',
        ),
        'order?': type("'asc' | 'desc'").describe(
          'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
        ),
        'order_by?': type("'incident_created_at'").describe(
          'The column to use for ordering the results. Defaults to `incident_created_at`.',
        ),
        'limit?': type('number.integer > 0 & number.integer <= 1000').describe(
          'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
        ),
        'time_zone?': type('string').describe('The time zone to use for the results.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/users',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', AnalyticsUserFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
