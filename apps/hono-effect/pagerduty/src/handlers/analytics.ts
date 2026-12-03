import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies/all',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services/all',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams/all',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/pd_advance_usage/features',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsPdAdvanceUsageFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/all',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsResponderFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/teams',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsResponderFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/users/all',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsUserFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/incidents',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              created_at_start: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
                  jsonSchemaExamples: ['2023-05-01T00:00:00-04:00'],
                }),
              ),
              created_at_end: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                  jsonSchemaExamples: ['2023-06-01T00:00:00-04:00'],
                }),
              ),
              updated_after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
                }),
              ),
              urgency: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where urgency matches the filter value.',
                  jsonSchemaExamples: ['high'],
                }),
              ),
              major: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                  jsonSchemaExamples: [true],
                }),
              ),
              team_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                  jsonSchemaExamples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
                }),
              ),
              service_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'An array of service IDs. Only results related to these services will be returned.',
                  jsonSchemaExamples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
                }),
              ),
              priority_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The priority_ids filter applied to the results.',
                  jsonSchemaExamples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
                }),
              ),
              priority_names: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The priority_names filter applied to the results.',
                  jsonSchemaExamples: [['P1', 'P2', 'P3']],
                }),
              ),
              incident_type_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                  jsonSchemaExamples: [['PIJ90N7', 'PKL73Z2']],
                }),
              ),
            }).annotate({
              description:
                'Filters the result, only show incidents that match the conditions passed in the filter.',
            }),
          ),
          starting_after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor to indicate the reference point that the results should follow',
            }),
          ),
          ending_before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor to indicate the reference point that the results should precede',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              description:
                "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Literals(['created_at', 'seconds_to_resolve']).annotate({
              description: "The column to use for ordering the results. Defaults to 'created_at'.",
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThan(0),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({
              description:
                'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
              jsonSchemaExamples: [20],
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time zone to use for the results.',
              jsonSchemaExamples: ['Etc/UTC'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/raw/incidents/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/raw/incidents/:id/responses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThan(0),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({
              description:
                'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
              jsonSchemaExamples: [20],
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              description:
                'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Literal('requested_at').annotate({
              description: 'The column to use for ordering the results.',
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time zone to use for the results.',
              jsonSchemaExamples: ['Etc/UTC'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/responders/:responder_id/incidents',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ responder_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              created_at_start: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
                  jsonSchemaExamples: ['2023-05-01T00:00:00-04:00'],
                }),
              ),
              created_at_end: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                  jsonSchemaExamples: ['2023-06-01T00:00:00-04:00'],
                }),
              ),
              urgency: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filters the result, showing only the incidents where urgency matches the filter value.',
                  jsonSchemaExamples: ['high'],
                }),
              ),
              major: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                  jsonSchemaExamples: [true],
                }),
              ),
              team_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                  jsonSchemaExamples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
                }),
              ),
              service_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'An array of service IDs. Only results related to these services will be returned.',
                  jsonSchemaExamples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
                }),
              ),
              priority_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The priority_ids filter applied to the results.',
                  jsonSchemaExamples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
                }),
              ),
              priority_names: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The priority_names filter applied to the results.',
                  jsonSchemaExamples: [['P1', 'P2', 'P3']],
                }),
              ),
              incident_type_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                  jsonSchemaExamples: [['PIJ90N7', 'PKL73Z2']],
                }),
              ),
            }).annotate({
              description:
                'Filters the result, only show incidents that match the conditions passed in the filter.',
            }),
          ),
          starting_after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor to indicate the reference point that the results should follow',
            }),
          ),
          ending_before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor to indicate the reference point that the results should precede',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              description:
                'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Literal('incident_created_at').annotate({
              description:
                'The column to use for ordering the results. Defaults to `incident_created_at`.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThan(0),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({
              description:
                'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
              jsonSchemaExamples: [20],
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time zone to use for the results.',
              jsonSchemaExamples: ['Etc/UTC'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsUserFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
