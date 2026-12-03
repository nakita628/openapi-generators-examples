import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies/all',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services/all',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams/all',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/pd_advance_usage/features',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsPdAdvanceUsageFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/all',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsResponderFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/teams',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsResponderFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/users/all',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsUserFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/incidents',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        filters: z
          .object({
            created_at_start: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
                examples: ['2023-05-01T00:00:00-04:00'],
              })
              .exactOptional(),
            created_at_end: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                examples: ['2023-06-01T00:00:00-04:00'],
              })
              .exactOptional(),
            updated_after: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
              })
              .exactOptional(),
            urgency: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where urgency matches the filter value.',
                examples: ['high'],
              })
              .exactOptional(),
            major: z
              .boolean()
              .meta({
                description:
                  'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                examples: [true],
              })
              .exactOptional(),
            team_ids: z
              .array(z.string())
              .meta({
                description:
                  'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
              })
              .exactOptional(),
            service_ids: z
              .array(z.string())
              .meta({
                description:
                  'An array of service IDs. Only results related to these services will be returned.',
                examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
              })
              .exactOptional(),
            priority_ids: z
              .array(z.string())
              .meta({
                description: 'The priority_ids filter applied to the results.',
                examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
              })
              .exactOptional(),
            priority_names: z
              .array(z.string())
              .meta({
                description: 'The priority_names filter applied to the results.',
                examples: [['P1', 'P2', 'P3']],
              })
              .exactOptional(),
            incident_type_ids: z
              .array(z.string())
              .meta({
                description:
                  'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                examples: [['PIJ90N7', 'PKL73Z2']],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Filters the result, only show incidents that match the conditions passed in the filter.',
          })
          .exactOptional(),
        starting_after: z
          .string()
          .meta({
            description: 'A cursor to indicate the reference point that the results should follow',
          })
          .exactOptional(),
        ending_before: z
          .string()
          .meta({
            description: 'A cursor to indicate the reference point that the results should precede',
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
          })
          .exactOptional(),
        order_by: z
          .enum(['created_at', 'seconds_to_resolve'])
          .meta({
            description: "The column to use for ordering the results. Defaults to 'created_at'.",
          })
          .exactOptional(),
        limit: z
          .int()
          .positive()
          .max(1000)
          .meta({
            description:
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            examples: [20],
          })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'The time zone to use for the results.', examples: ['Etc/UTC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/raw/incidents/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/raw/incidents/:id/responses',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        limit: z
          .int()
          .positive()
          .max(1000)
          .meta({
            description:
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            examples: [20],
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
          })
          .exactOptional(),
        order_by: z
          .literal('requested_at')
          .meta({ description: 'The column to use for ordering the results.' })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'The time zone to use for the results.', examples: ['Etc/UTC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/responders/:responder_id/incidents',
    sValidator('param', z.object({ responder_id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        filters: z
          .object({
            created_at_start: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
                examples: ['2023-05-01T00:00:00-04:00'],
              })
              .exactOptional(),
            created_at_end: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                examples: ['2023-06-01T00:00:00-04:00'],
              })
              .exactOptional(),
            urgency: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where urgency matches the filter value.',
                examples: ['high'],
              })
              .exactOptional(),
            major: z
              .boolean()
              .meta({
                description:
                  'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                examples: [true],
              })
              .exactOptional(),
            team_ids: z
              .array(z.string())
              .meta({
                description:
                  'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
              })
              .exactOptional(),
            service_ids: z
              .array(z.string())
              .meta({
                description:
                  'An array of service IDs. Only results related to these services will be returned.',
                examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
              })
              .exactOptional(),
            priority_ids: z
              .array(z.string())
              .meta({
                description: 'The priority_ids filter applied to the results.',
                examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
              })
              .exactOptional(),
            priority_names: z
              .array(z.string())
              .meta({
                description: 'The priority_names filter applied to the results.',
                examples: [['P1', 'P2', 'P3']],
              })
              .exactOptional(),
            incident_type_ids: z
              .array(z.string())
              .meta({
                description:
                  'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                examples: [['PIJ90N7', 'PKL73Z2']],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Filters the result, only show incidents that match the conditions passed in the filter.',
          })
          .exactOptional(),
        starting_after: z
          .string()
          .meta({
            description: 'A cursor to indicate the reference point that the results should follow',
          })
          .exactOptional(),
        ending_before: z
          .string()
          .meta({
            description: 'A cursor to indicate the reference point that the results should precede',
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
          })
          .exactOptional(),
        order_by: z
          .literal('incident_created_at')
          .meta({
            description:
              'The column to use for ordering the results. Defaults to `incident_created_at`.',
          })
          .exactOptional(),
        limit: z
          .int()
          .positive()
          .max(1000)
          .meta({
            description:
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            examples: [20],
          })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'The time zone to use for the results.', examples: ['Etc/UTC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/users',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', AnalyticsUserFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
