import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AnalyticsModelSchema,
  AnalyticsPdAdvanceUsageFilterSchema,
  AnalyticsResponderFilterSchema,
  AnalyticsUserFilterSchema,
} from '../components'

export const analyticsHandler = new Hono()
  .post(
    '/analytics/metrics/incidents/all',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies/all',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services/all',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams/all',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/pd_advance_usage/features',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsPdAdvanceUsageFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/all',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsResponderFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/teams',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsResponderFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/users/all',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsUserFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/incidents',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        filters: Type.Optional(
          Type.Object(
            {
              created_at_start: Type.Optional(
                Type.String({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
                  examples: ['2023-05-01T00:00:00-04:00'],
                }),
              ),
              created_at_end: Type.Optional(
                Type.String({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                  examples: ['2023-06-01T00:00:00-04:00'],
                }),
              ),
              updated_after: Type.Optional(
                Type.String({
                  description:
                    'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
                }),
              ),
              urgency: Type.Optional(
                Type.String({
                  description:
                    'Filters the result, showing only the incidents where urgency matches the filter value.',
                  examples: ['high'],
                }),
              ),
              major: Type.Optional(
                Type.Boolean({
                  description:
                    'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                  examples: [true],
                }),
              ),
              team_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                  examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
                }),
              ),
              service_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'An array of service IDs. Only results related to these services will be returned.',
                  examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
                }),
              ),
              priority_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'The priority_ids filter applied to the results.',
                  examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
                }),
              ),
              priority_names: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'The priority_names filter applied to the results.',
                  examples: [['P1', 'P2', 'P3']],
                }),
              ),
              incident_type_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                  examples: [['PIJ90N7', 'PKL73Z2']],
                }),
              ),
            },
            {
              description:
                'Filters the result, only show incidents that match the conditions passed in the filter.',
            },
          ),
        ),
        starting_after: Type.Optional(
          Type.String({
            description: 'A cursor to indicate the reference point that the results should follow',
          }),
        ),
        ending_before: Type.Optional(
          Type.String({
            description: 'A cursor to indicate the reference point that the results should precede',
          }),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description:
              "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
          }),
        ),
        order_by: Type.Optional(
          Type.Union([Type.Literal('created_at'), Type.Literal('seconds_to_resolve')], {
            description: "The column to use for ordering the results. Defaults to 'created_at'.",
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            exclusiveMinimum: 0,
            maximum: 1000,
            description:
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            examples: [20],
          }),
        ),
        time_zone: Type.Optional(
          Type.String({
            description: 'The time zone to use for the results.',
            examples: ['Etc/UTC'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/raw/incidents/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/raw/incidents/:id/responses',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        limit: Type.Optional(
          Type.Integer({
            exclusiveMinimum: 0,
            maximum: 1000,
            description:
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            examples: [20],
          }),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description:
              'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
          }),
        ),
        order_by: Type.Optional(
          Type.Literal('requested_at', {
            description: 'The column to use for ordering the results.',
          }),
        ),
        time_zone: Type.Optional(
          Type.String({
            description: 'The time zone to use for the results.',
            examples: ['Etc/UTC'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/responders/:responder_id/incidents',
    tbValidator('param', Type.Object({ responder_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        filters: Type.Optional(
          Type.Object(
            {
              created_at_start: Type.Optional(
                Type.String({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
                  examples: ['2023-05-01T00:00:00-04:00'],
                }),
              ),
              created_at_end: Type.Optional(
                Type.String({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                  examples: ['2023-06-01T00:00:00-04:00'],
                }),
              ),
              urgency: Type.Optional(
                Type.String({
                  description:
                    'Filters the result, showing only the incidents where urgency matches the filter value.',
                  examples: ['high'],
                }),
              ),
              major: Type.Optional(
                Type.Boolean({
                  description:
                    'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                  examples: [true],
                }),
              ),
              team_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                  examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
                }),
              ),
              service_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'An array of service IDs. Only results related to these services will be returned.',
                  examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
                }),
              ),
              priority_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'The priority_ids filter applied to the results.',
                  examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
                }),
              ),
              priority_names: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'The priority_names filter applied to the results.',
                  examples: [['P1', 'P2', 'P3']],
                }),
              ),
              incident_type_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                  examples: [['PIJ90N7', 'PKL73Z2']],
                }),
              ),
            },
            {
              description:
                'Filters the result, only show incidents that match the conditions passed in the filter.',
            },
          ),
        ),
        starting_after: Type.Optional(
          Type.String({
            description: 'A cursor to indicate the reference point that the results should follow',
          }),
        ),
        ending_before: Type.Optional(
          Type.String({
            description: 'A cursor to indicate the reference point that the results should precede',
          }),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description:
              'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
          }),
        ),
        order_by: Type.Optional(
          Type.Literal('incident_created_at', {
            description:
              'The column to use for ordering the results. Defaults to `incident_created_at`.',
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            exclusiveMinimum: 0,
            maximum: 1000,
            description:
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            examples: [20],
          }),
        ),
        time_zone: Type.Optional(
          Type.String({
            description: 'The time zone to use for the results.',
            examples: ['Etc/UTC'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/users',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator('json', AnalyticsUserFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
