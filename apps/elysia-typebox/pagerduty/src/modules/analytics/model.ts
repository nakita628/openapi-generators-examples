import { t, type UnwrapSchema } from 'elysia'
import {
  AnalyticsIncidentMetricsSchema,
  AnalyticsIncidentMetricsEscalationPolicySchema,
  AnalyticsModelSchema,
  AnalyticsPdAdvanceUsageFilterSchema,
  AnalyticsRawIncidentSchema,
  AnalyticsRawIncidentResponsesSchema,
  AnalyticsRawResponderIncidentsSchema,
  AnalyticsRawUserSchema,
  AnalyticsResponderFilterSchema,
  AnalyticsResponderMetricsSchema,
  AnalyticsUserMetricsSchema,
} from '../../components/schemas'

export const AnalyticsModel = {
  getAnalyticsMetricsIncidentsAllHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsMetricsIncidentsAllResponse200: t.Intersect([
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object(
            {
              mean_assignment_count: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
                }),
              ),
              mean_engaged_seconds: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
                }),
              ),
              mean_engaged_user_count: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
                }),
              ),
              mean_seconds_to_engage: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
                }),
              ),
              mean_seconds_to_first_ack: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Mean time between the start of an incident, and the first responder to acknowledge.',
                }),
              ),
              mean_seconds_to_mobilize: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
                }),
              ),
              mean_seconds_to_resolve: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Mean time from when an incident was triggered until it was resolved.',
                }),
              ),
              mean_user_defined_engaged_seconds: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                }),
              ),
              p50_seconds_to_first_ack: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Median time between the start of an incident, and the first responder to acknowledge.',
                }),
              ),
              p50_seconds_to_resolve: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Median time from when an incident was triggered until it was resolved.',
                }),
              ),
              p75_seconds_to_first_ack: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    '75th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                }),
              ),
              p75_seconds_to_resolve: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    '75th percentile for the time when an incident was triggered until it was resolved.',
                }),
              ),
              p90_seconds_to_first_ack: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    '90th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                }),
              ),
              p90_seconds_to_resolve: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    '90th percentile for the time when an incident was triggered until it was resolved.',
                }),
              ),
              p95_seconds_to_first_ack: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    '95th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                }),
              ),
              p95_seconds_to_resolve: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    '95th percentile for the time when an incident was triggered until it was resolved.',
                }),
              ),
              range_start: t.Optional(
                t.String({
                  description:
                    'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
                }),
              ),
              service_id: t.Optional(
                t.String({
                  description:
                    'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
                }),
              ),
              service_name: t.Optional(
                t.String({
                  description:
                    'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
                }),
              ),
              team_id: t.Optional(
                t.String({
                  description:
                    'ID of the team to which the incident was assigned. Not included when aggregating by all.',
                }),
              ),
              team_name: t.Optional(
                t.String({
                  description:
                    'Name of the team to which the incident was assigned. Not included when aggregating by all.',
                }),
              ),
              total_business_hour_interruptions: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
                }),
              ),
              total_engaged_seconds: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
                }),
              ),
              total_escalation_count: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
                }),
              ),
              total_incident_count: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The total number of incidents that were created.',
                }),
              ),
              total_incidents_acknowledged: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
                }),
              ),
              total_incidents_auto_resolved: t.Optional(t.Unknown()),
              total_incidents_manual_escalated: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The total count of incidents that were manually escalated.',
                }),
              ),
              total_incidents_reassigned: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The total count of incidents that were reassigned.',
                }),
              ),
              total_incidents_timeout_escalated: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The total count of incidents that were escalated due to timeouts.',
                }),
              ),
              total_interruptions: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Total number of unique interruptions.',
                }),
              ),
              total_notifications: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The total count of incident notifications sent via email, SMS, phone call and push.',
                }),
              ),
              total_off_hour_interruptions: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
                }),
              ),
              total_sleep_hour_interruptions: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
                }),
              ),
              total_snoozed_seconds: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Total number of seconds incidents were snoozed.',
                }),
              ),
              total_user_defined_engaged_seconds: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                }),
              ),
              up_time_pct: t.Optional(
                t.Number({
                  description:
                    'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
                }),
              ),
            },
            { title: 'Analytics Incident Metrics' },
          ),
        ),
      ),
    }),
    AnalyticsModelSchema,
  ]),
  getAnalyticsMetricsIncidentsAllResponse400: t.Unknown(),
  getAnalyticsMetricsIncidentsAllResponse429: t.Unknown(),
  getAnalyticsMetricsIncidentsEscalationPolicyHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsMetricsIncidentsEscalationPolicyResponse200: t.Intersect([
    t.Object({ data: t.Optional(t.Array(AnalyticsIncidentMetricsEscalationPolicySchema)) }),
    AnalyticsModelSchema,
  ]),
  getAnalyticsMetricsIncidentsEscalationPolicyResponse400: t.Unknown(),
  getAnalyticsMetricsIncidentsEscalationPolicyResponse429: t.Unknown(),
  getAnalyticsMetricsIncidentsEscalationPolicyAllHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsMetricsIncidentsEscalationPolicyAllResponse200: t.Intersect([
    t.Object({ data: t.Optional(t.Array(AnalyticsIncidentMetricsEscalationPolicySchema)) }),
    AnalyticsModelSchema,
  ]),
  getAnalyticsMetricsIncidentsEscalationPolicyAllResponse400: t.Unknown(),
  getAnalyticsMetricsIncidentsEscalationPolicyAllResponse429: t.Unknown(),
  getAnalyticsMetricsIncidentsServiceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsMetricsIncidentsServiceResponse200: t.Intersect([
    t.Object({ data: t.Optional(t.Array(AnalyticsIncidentMetricsSchema)) }),
    AnalyticsModelSchema,
  ]),
  getAnalyticsMetricsIncidentsServiceResponse400: t.Unknown(),
  getAnalyticsMetricsIncidentsServiceResponse429: t.Unknown(),
  getAnalyticsMetricsIncidentsServiceAllHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsMetricsIncidentsServiceAllResponse200: t.Intersect([
    t.Object({ data: t.Optional(t.Array(AnalyticsIncidentMetricsSchema)) }),
    AnalyticsModelSchema,
  ]),
  getAnalyticsMetricsIncidentsServiceAllResponse400: t.Unknown(),
  getAnalyticsMetricsIncidentsServiceAllResponse429: t.Unknown(),
  getAnalyticsMetricsIncidentsTeamHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsMetricsIncidentsTeamResponse200: t.Intersect([
    t.Object({ data: t.Optional(t.Array(AnalyticsIncidentMetricsSchema)) }),
    AnalyticsModelSchema,
  ]),
  getAnalyticsMetricsIncidentsTeamResponse400: t.Unknown(),
  getAnalyticsMetricsIncidentsTeamResponse429: t.Unknown(),
  getAnalyticsMetricsIncidentsTeamAllHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsMetricsIncidentsTeamAllResponse200: t.Intersect([
    t.Object({ data: t.Optional(t.Array(AnalyticsIncidentMetricsSchema)) }),
    AnalyticsModelSchema,
  ]),
  getAnalyticsMetricsIncidentsTeamAllResponse400: t.Unknown(),
  getAnalyticsMetricsIncidentsTeamAllResponse429: t.Unknown(),
  getAnalyticsMetricsPdAdvanceUsageFeaturesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsMetricsPdAdvanceUsageFeaturesResponse200: t.Intersect([
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object(
            {
              feature_id: t.Optional(
                t.String({ description: 'Which feature of PD Advance was used.' }),
              ),
              total_credits_used: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'How many credits were used by this feature.',
                }),
              ),
              total_use_count: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'How many times this feature was used.',
                }),
              ),
              total_proactive_credits_used: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'How many of the credits used were initiated by PD Advance rather than a user.',
                }),
              ),
              total_proactive_use_count: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'How many times this feature was initiated by PD Advance rather than a user.',
                }),
              ),
            },
            { title: 'Analytics PD Advance Usage by Feature' },
          ),
        ),
      ),
    }),
    AnalyticsPdAdvanceUsageFilterSchema,
  ]),
  getAnalyticsMetricsPdAdvanceUsageFeaturesResponse400: t.Unknown(),
  getAnalyticsMetricsPdAdvanceUsageFeaturesResponse429: t.Unknown(),
  getAnalyticsMetricsRespondersAllHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsMetricsRespondersAllResponse200: t.Intersect([
    t.Object({ data: t.Optional(t.Array(AnalyticsResponderMetricsSchema)) }),
    AnalyticsResponderFilterSchema,
  ]),
  getAnalyticsMetricsRespondersAllResponse400: t.Unknown(),
  getAnalyticsMetricsRespondersAllResponse429: t.Unknown(),
  getAnalyticsMetricsRespondersTeamHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsMetricsRespondersTeamResponse200: t.Intersect([
    t.Object({ data: t.Optional(t.Array(AnalyticsResponderMetricsSchema)) }),
    AnalyticsResponderFilterSchema,
  ]),
  getAnalyticsMetricsRespondersTeamResponse400: t.Unknown(),
  getAnalyticsMetricsRespondersTeamResponse429: t.Unknown(),
  getAnalyticsMetricsUsersAllHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsMetricsUsersAllResponse200: t.Object({
    data: t.Optional(t.Array(AnalyticsUserMetricsSchema)),
    filters: t.Optional(
      t.Object({
        created_at_start: t.Optional(
          t.Date({ description: 'The start of the date range used for filtering' }),
        ),
        created_at_end: t.Optional(
          t.Date({ description: 'The end of the date range used for filtering' }),
        ),
        team_ids: t.Optional(
          t.Array(t.String(), { description: 'The team IDs used for filtering' }),
        ),
      }),
    ),
    time_zone: t.Optional(t.String({ description: 'The time zone used for the results' })),
  }),
  getAnalyticsMetricsUsersAllResponse400: t.Unknown(),
  getAnalyticsMetricsUsersAllResponse429: t.Unknown(),
  getAnalyticsIncidentsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsIncidentsBody: t.Object({
    filters: t.Optional(
      t.Object(
        {
          created_at_start: t.Optional(
            t.String({
              example: '2023-05-01T00:00:00-04:00',
              description:
                'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
            }),
          ),
          created_at_end: t.Optional(
            t.String({
              example: '2023-06-01T00:00:00-04:00',
              description:
                'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
            }),
          ),
          updated_after: t.Optional(
            t.String({
              description:
                'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
            }),
          ),
          urgency: t.Optional(
            t.String({
              example: 'high',
              description:
                'Filters the result, showing only the incidents where urgency matches the filter value.',
            }),
          ),
          major: t.Optional(
            t.Boolean({
              example: true,
              description:
                'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
            }),
          ),
          team_ids: t.Optional(
            t.Array(t.String(), {
              example: ['P373JQQ', 'PAECHJV', 'P7SYGW6'],
              description:
                'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
            }),
          ),
          service_ids: t.Optional(
            t.Array(t.String(), {
              example: ['PC8O0L3', 'PX01HJD', 'P5FK83M'],
              description:
                'An array of service IDs. Only results related to these services will be returned.',
            }),
          ),
          priority_ids: t.Optional(
            t.Array(t.String(), {
              example: ['PITMC5Y', 'PEHBBT8', 'PB8QADI'],
              description: 'The priority_ids filter applied to the results.',
            }),
          ),
          priority_names: t.Optional(
            t.Array(t.String(), {
              example: ['P1', 'P2', 'P3'],
              description: 'The priority_names filter applied to the results.',
            }),
          ),
          incident_type_ids: t.Optional(
            t.Array(t.String(), {
              example: ['PIJ90N7', 'PKL73Z2'],
              description:
                'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
            }),
          ),
        },
        {
          description:
            'Filters the result, only show incidents that match the conditions passed in the filter.',
        },
      ),
    ),
    starting_after: t.Optional(
      t.String({
        description: 'A cursor to indicate the reference point that the results should follow',
      }),
    ),
    ending_before: t.Optional(
      t.String({
        description: 'A cursor to indicate the reference point that the results should precede',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description:
          "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
        default: undefined,
      }),
    ),
    order_by: t.Optional(
      t.UnionEnum(['created_at', 'seconds_to_resolve'], {
        description: "The column to use for ordering the results. Defaults to 'created_at'.",
        default: undefined,
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 1000,
        exclusiveMinimum: 0,
        example: 20,
        description:
          'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
      }),
    ),
    time_zone: t.Optional(
      t.String({ example: 'Etc/UTC', description: 'The time zone to use for the results.' }),
    ),
  }),
  getAnalyticsIncidentsResponse200: t.Object({
    first: t.String({ description: 'Cursor to identify the first object in the response.' }),
    last: t.String({ description: 'Cursor to identify the last object in the response.' }),
    limit: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of results to include in the batch.',
    }),
    more: t.Boolean({
      description: 'Indicates if there are more resources available than were returned.',
    }),
    order: t.UnionEnum(['asc', 'desc'], {
      description:
        'The order in which the results were sorted;  asc for ascending, desc for descending.',
      default: undefined,
    }),
    order_by: t.UnionEnum(['created_at', 'seconds_to_resolve', 'updated_at'], {
      description: 'The column that was used for ordering the results.',
      default: undefined,
    }),
    filters: t.Optional(
      t.Object(
        {
          created_at_start: t.Optional(
            t.String({
              description:
                'The lower boundary for the created_at range filter applied to the results.',
            }),
          ),
          created_at_end: t.Optional(
            t.String({
              description:
                'The upper boundary for the created_at range filter applied to the results.',
            }),
          ),
          urgency: t.Optional(
            t.UnionEnum(['high', 'low'], {
              description: 'The urgency filter applied to the results.',
              default: undefined,
            }),
          ),
          major: t.Optional(
            t.Boolean({
              description:
                'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
            }),
          ),
          team_ids: t.Optional(
            t.Array(t.String(), { description: 'The team_ids filter applied to the results.' }),
          ),
          service_ids: t.Optional(
            t.Array(t.String(), { description: 'The service_ids filter applied to the results.' }),
          ),
          priority_ids: t.Optional(
            t.Array(t.String(), {
              maxItems: 5,
              description: 'The priority_ids filter applied to the results.',
            }),
          ),
          priority_names: t.Optional(
            t.Array(t.String(), {
              maxItems: 5,
              description: 'The priority_names filter applied to the results.',
            }),
          ),
          incident_type_ids: t.Optional(
            t.Array(t.String(), {
              description: 'The incident_type_ids filter applied to the results.',
            }),
          ),
        },
        { description: 'A collection of filters that were applied to the results.' },
      ),
    ),
    time_zone: t.String({ description: 'The time zone that the results are in.' }),
    data: t.Array(AnalyticsRawIncidentSchema),
  }),
  getAnalyticsIncidentsResponse400: t.Unknown(),
  getAnalyticsIncidentsResponse429: t.Unknown(),
  getAnalyticsIncidentsByIdParams: t.Object({ id: t.String() }),
  getAnalyticsIncidentsByIdHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsIncidentsByIdResponse404: t.Unknown(),
  getAnalyticsIncidentsByIdResponse429: t.Unknown(),
  getAnalyticsIncidentResponsesByIdParams: t.Object({ id: t.String() }),
  getAnalyticsIncidentResponsesByIdHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsIncidentResponsesByIdBody: t.Object({
    limit: t.Optional(
      t.Integer({
        maximum: 1000,
        exclusiveMinimum: 0,
        example: 20,
        description:
          'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description:
          'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
        default: undefined,
      }),
    ),
    order_by: t.Optional(
      t.Literal('requested_at', { description: 'The column to use for ordering the results.' }),
    ),
    time_zone: t.Optional(
      t.String({ example: 'Etc/UTC', description: 'The time zone to use for the results.' }),
    ),
  }),
  getAnalyticsIncidentResponsesByIdResponse200: t.Object({
    incident_id: t.Optional(t.String({ description: 'The Incident ID passed into the request.' })),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of results to include in the batch.',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description:
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        default: undefined,
      }),
    ),
    order_by: t.Optional(
      t.Literal('requested_at', {
        description: 'The column that was used for ordering the results.',
      }),
    ),
    time_zone: t.Optional(t.String({ description: 'The time zone that the results are in.' })),
    responses: t.Optional(t.Array(AnalyticsRawIncidentResponsesSchema)),
  }),
  getAnalyticsIncidentResponsesByIdResponse404: t.Unknown(),
  getAnalyticsIncidentResponsesByIdResponse429: t.Unknown(),
  getAnalyticsResponderIncidentsParams: t.Object({ responder_id: t.String() }),
  getAnalyticsResponderIncidentsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsResponderIncidentsBody: t.Object({
    filters: t.Optional(
      t.Object(
        {
          created_at_start: t.Optional(
            t.String({
              example: '2023-05-01T00:00:00-04:00',
              description:
                'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
            }),
          ),
          created_at_end: t.Optional(
            t.String({
              example: '2023-06-01T00:00:00-04:00',
              description:
                'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
            }),
          ),
          urgency: t.Optional(
            t.String({
              example: 'high',
              description:
                'Filters the result, showing only the incidents where urgency matches the filter value.',
            }),
          ),
          major: t.Optional(
            t.Boolean({
              example: true,
              description:
                'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
            }),
          ),
          team_ids: t.Optional(
            t.Array(t.String(), {
              example: ['P373JQQ', 'PAECHJV', 'P7SYGW6'],
              description:
                'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
            }),
          ),
          service_ids: t.Optional(
            t.Array(t.String(), {
              example: ['PC8O0L3', 'PX01HJD', 'P5FK83M'],
              description:
                'An array of service IDs. Only results related to these services will be returned.',
            }),
          ),
          priority_ids: t.Optional(
            t.Array(t.String(), {
              example: ['PITMC5Y', 'PEHBBT8', 'PB8QADI'],
              description: 'The priority_ids filter applied to the results.',
            }),
          ),
          priority_names: t.Optional(
            t.Array(t.String(), {
              example: ['P1', 'P2', 'P3'],
              description: 'The priority_names filter applied to the results.',
            }),
          ),
          incident_type_ids: t.Optional(
            t.Array(t.String(), {
              example: ['PIJ90N7', 'PKL73Z2'],
              description:
                'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
            }),
          ),
        },
        {
          description:
            'Filters the result, only show incidents that match the conditions passed in the filter.',
        },
      ),
    ),
    starting_after: t.Optional(
      t.String({
        description: 'A cursor to indicate the reference point that the results should follow',
      }),
    ),
    ending_before: t.Optional(
      t.String({
        description: 'A cursor to indicate the reference point that the results should precede',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description:
          'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
        default: undefined,
      }),
    ),
    order_by: t.Optional(
      t.Literal('incident_created_at', {
        description:
          'The column to use for ordering the results. Defaults to `incident_created_at`.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 1000,
        exclusiveMinimum: 0,
        example: 20,
        description:
          'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
      }),
    ),
    time_zone: t.Optional(
      t.String({ example: 'Etc/UTC', description: 'The time zone to use for the results.' }),
    ),
  }),
  getAnalyticsResponderIncidentsResponse200: t.Object({
    first: t.Optional(
      t.String({ description: 'Cursor to identify the first object in the response.' }),
    ),
    last: t.Optional(
      t.String({ description: 'Cursor to identify the last object in the response.' }),
    ),
    responder_id: t.Optional(
      t.String({ description: 'The Responder ID passed into the request.' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of results to include in the batch.',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description:
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        default: undefined,
      }),
    ),
    order_by: t.Optional(
      t.Literal('incident_created_at', {
        description: 'The column that was used for ordering the results.',
      }),
    ),
    time_zone: t.Optional(t.String({ description: 'The time zone that the results are in.' })),
    filters: t.Optional(
      t.Object(
        {
          created_at_start: t.Optional(
            t.String({
              description:
                'The lower boundary for the created_at range filter applied to the results.',
            }),
          ),
          created_at_end: t.Optional(
            t.String({
              description:
                'The upper boundary for the created_at range filter applied to the results.',
            }),
          ),
          urgency: t.Optional(
            t.UnionEnum(['high', 'low'], {
              description: 'The urgency filter applied to the results.',
              default: undefined,
            }),
          ),
          major: t.Optional(
            t.Boolean({
              description:
                'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
            }),
          ),
          team_ids: t.Optional(
            t.Array(t.String(), { description: 'The team_ids filter applied to the results.' }),
          ),
          service_ids: t.Optional(
            t.Array(t.String(), { description: 'The service_ids filter applied to the results.' }),
          ),
          priority_ids: t.Optional(
            t.Array(t.String(), {
              maxItems: 5,
              description: 'The priority_ids filter applied to the results.',
            }),
          ),
          priority_names: t.Optional(
            t.Array(t.String(), {
              maxItems: 5,
              description: 'The priority_names filter applied to the results.',
            }),
          ),
          incident_type_ids: t.Optional(
            t.Array(t.String(), {
              description: 'The incident_type_ids filter applied to the results.',
            }),
          ),
        },
        { description: 'A collection of filters that were applied to the results.' },
      ),
    ),
    data: t.Optional(t.Array(AnalyticsRawResponderIncidentsSchema)),
  }),
  getAnalyticsResponderIncidentsResponse404: t.Unknown(),
  getAnalyticsResponderIncidentsResponse429: t.Unknown(),
  getAnalyticsUsersHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAnalyticsUsersResponse200: t.Object({
    first: t.Optional(
      t.String({ description: 'Cursor to identify the first object in the response.' }),
    ),
    last: t.Optional(
      t.String({ description: 'Cursor to identify the last object in the response.' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of results to include in the batch.',
      }),
    ),
    more: t.Optional(
      t.Boolean({
        description: 'Indicates if there are more resources available than were returned.',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description:
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        default: undefined,
      }),
    ),
    order_by: t.Optional(
      t.String({
        description: 'The column that was used for ordering the results.',
        default: 'name',
      }),
    ),
    filters: t.Optional(
      t.Object(
        {
          created_at_start: t.Optional(
            t.String({
              description:
                'The lower boundary for the created_at range filter applied to the results.',
            }),
          ),
          created_at_end: t.Optional(
            t.String({
              description:
                'The upper boundary for the created_at range filter applied to the results.',
            }),
          ),
          team_ids: t.Optional(
            t.Array(t.String(), { description: 'The team_ids filter applied to the results.' }),
          ),
          roles: t.Optional(
            t.Array(t.String(), { description: 'The roles filter applied to the results.' }),
          ),
        },
        { description: 'A collection of filters that were applied to the results.' },
      ),
    ),
    time_zone: t.Optional(t.String({ description: 'The time zone that the results are in.' })),
    data: t.Optional(t.Array(AnalyticsRawUserSchema)),
  }),
  getAnalyticsUsersResponse400: t.Unknown(),
  getAnalyticsUsersResponse429: t.Unknown(),
} as const

export type AnalyticsModel = {
  [k in keyof typeof AnalyticsModel]: UnwrapSchema<(typeof AnalyticsModel)[k]>
}
