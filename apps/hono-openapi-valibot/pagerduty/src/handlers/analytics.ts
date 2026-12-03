import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AnalyticsModelSchema,
  AnalyticsIncidentMetricsSchema,
  AnalyticsIncidentMetricsEscalationPolicySchema,
  AnalyticsPdAdvanceUsageFilterSchema,
  AnalyticsResponderFilterSchema,
  AnalyticsResponderMetricsSchema,
  AnalyticsRawIncidentSchema,
  AnalyticsRawIncidentResponsesSchema,
  AnalyticsRawResponderIncidentsSchema,
  AnalyticsRawUserSchema,
  AnalyticsUserFilterSchema,
  AnalyticsUserMetricsSchema,
  ArgumentErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
} from '../components'

export const analyticsHandler = new Hono()
  .post(
    '/analytics/metrics/incidents/all',
    describeRoute({
      summary: 'Get aggregated incident data',
      operationId: 'getAnalyticsMetricsIncidentsAll',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.partial(
                    v.object({
                      data: v.array(
                        v.partial(
                          v.object({
                            mean_assignment_count: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
                              ),
                            ),
                            mean_engaged_seconds: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
                              ),
                            ),
                            mean_engaged_user_count: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
                              ),
                            ),
                            mean_seconds_to_engage: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
                              ),
                            ),
                            mean_seconds_to_first_ack: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Mean time between the start of an incident, and the first responder to acknowledge.',
                              ),
                            ),
                            mean_seconds_to_mobilize: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
                              ),
                            ),
                            mean_seconds_to_resolve: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Mean time from when an incident was triggered until it was resolved.',
                              ),
                            ),
                            mean_user_defined_engaged_seconds: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                              ),
                            ),
                            p50_seconds_to_first_ack: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Median time between the start of an incident, and the first responder to acknowledge.',
                              ),
                            ),
                            p50_seconds_to_resolve: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Median time from when an incident was triggered until it was resolved.',
                              ),
                            ),
                            p75_seconds_to_first_ack: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '75th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                              ),
                            ),
                            p75_seconds_to_resolve: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '75th percentile for the time when an incident was triggered until it was resolved.',
                              ),
                            ),
                            p90_seconds_to_first_ack: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '90th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                              ),
                            ),
                            p90_seconds_to_resolve: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '90th percentile for the time when an incident was triggered until it was resolved.',
                              ),
                            ),
                            p95_seconds_to_first_ack: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '95th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                              ),
                            ),
                            p95_seconds_to_resolve: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '95th percentile for the time when an incident was triggered until it was resolved.',
                              ),
                            ),
                            range_start: v.pipe(
                              v.string(),
                              v.description(
                                'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
                              ),
                            ),
                            service_id: v.pipe(
                              v.string(),
                              v.description(
                                'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
                              ),
                            ),
                            service_name: v.pipe(
                              v.string(),
                              v.description(
                                'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
                              ),
                            ),
                            team_id: v.pipe(
                              v.string(),
                              v.description(
                                'ID of the team to which the incident was assigned. Not included when aggregating by all.',
                              ),
                            ),
                            team_name: v.pipe(
                              v.string(),
                              v.description(
                                'Name of the team to which the incident was assigned. Not included when aggregating by all.',
                              ),
                            ),
                            total_business_hour_interruptions: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
                              ),
                            ),
                            total_engaged_seconds: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
                              ),
                            ),
                            total_escalation_count: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
                              ),
                            ),
                            total_incident_count: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The total number of incidents that were created.'),
                            ),
                            total_incidents_acknowledged: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
                              ),
                            ),
                            total_incidents_auto_resolved: v.pipe(
                              v.any(),
                              v.description(
                                'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
                              ),
                            ),
                            total_incidents_manual_escalated: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The total count of incidents that were manually escalated.',
                              ),
                            ),
                            total_incidents_reassigned: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The total count of incidents that were reassigned.'),
                            ),
                            total_incidents_timeout_escalated: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The total count of incidents that were escalated due to timeouts.',
                              ),
                            ),
                            total_interruptions: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Total number of unique interruptions.'),
                            ),
                            total_notifications: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The total count of incident notifications sent via email, SMS, phone call and push.',
                              ),
                            ),
                            total_off_hour_interruptions: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
                              ),
                            ),
                            total_sleep_hour_interruptions: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
                              ),
                            ),
                            total_snoozed_seconds: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Total number of seconds incidents were snoozed.'),
                            ),
                            total_user_defined_engaged_seconds: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                              ),
                            ),
                            up_time_pct: v.pipe(
                              v.number(),
                              v.description(
                                'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
                              ),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  AnalyticsModelSchema,
                ]),
              ),
              examples: {
                'Example Response': {
                  value: {
                    aggregate_unit: 'day',
                    data: [
                      {
                        mean_assignment_count: 1,
                        mean_engaged_seconds: 366,
                        mean_engaged_user_count: 1,
                        mean_seconds_to_engage: 81,
                        mean_seconds_to_first_ack: 63,
                        mean_seconds_to_mobilize: 41,
                        mean_seconds_to_resolve: 380,
                        mean_user_defined_engaged_seconds: 366,
                        range_start: '2024-01-01T00:00:00',
                        total_business_hour_interruptions: 81,
                        total_engaged_seconds: 3591,
                        total_escalation_count: 5,
                        total_incident_count: 124,
                        total_incidents_acknowledged: 0,
                        total_incidents_auto_resolved: 0,
                        total_incidents_manual_escalated: 0,
                        total_incidents_reassigned: 0,
                        total_incidents_timeout_escalated: 0,
                        total_interruptions: 2,
                        total_notifications: 2,
                        total_off_hour_interruptions: 20,
                        total_sleep_hour_interruptions: 21,
                        total_snoozed_seconds: 78,
                        total_user_defined_engaged_seconds: 3591,
                      },
                    ],
                    filters: {
                      create_range_start: '2024-01-01T00:00:00Z',
                      create_range_end: '2024-02-01T00:00:00Z',
                      urgency: 'high',
                      major: true,
                      team_ids: ['PGVXG6U', 'PNVU4U4'],
                      service_ids: ['PQVUB8D', 'PU2D9X3'],
                    },
                    time_zone: 'Etc/UTC',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        'Provides aggregated enriched metrics for incidents.\n\nThe provided metrics are aggregated by day, week, month using the aggregate_unit parameter, or for the entire period if no aggregate_unit is provided.\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies',
    describeRoute({
      summary: 'Get aggregated escalation policy data',
      operationId: 'getAnalyticsMetricsIncidentsEscalationPolicy',
      responses: {
        '200': {
          description:
            'Only returns data for escalation policies that match the filters and have data.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.partial(
                    v.object({ data: v.array(AnalyticsIncidentMetricsEscalationPolicySchema) }),
                  ),
                  AnalyticsModelSchema,
                ]),
              ),
              examples: {
                'Example Response': {
                  value: {
                    data: [
                      {
                        distinct_responder_count: 1,
                        escalation_policy_id: 'PDESCP1',
                        escalation_policy_name: 'Escalation Policy 1',
                        mean_assignment_count: 1,
                        mean_engaged_seconds: 81,
                        mean_engaged_user_count: 63,
                        mean_seconds_to_engage: 41,
                        mean_seconds_to_first_ack: 380,
                        mean_seconds_to_mobilize: 81,
                        mean_seconds_to_resolve: 3591,
                        mean_user_defined_engaged_seconds: 81,
                        team_id: 'PDTEAM1',
                        team_name: 'Team 1',
                        total_business_hour_interruptions: 5,
                        total_engaged_seconds: 124,
                        total_escalation_count: 20,
                        total_incident_count: 21,
                        total_incidents_acknowledged: 78,
                        total_incidents_auto_resolved: 3,
                        total_incidents_manual_escalated: 3,
                        total_incidents_reassigned: 4,
                        total_incidents_timeout_escalated: 1,
                        total_interruptions: 1,
                        total_notifications: 23,
                        total_off_hour_interruptions: 3,
                        total_sleep_hour_interruptions: 1,
                        total_snoozed_seconds: 341,
                        total_user_defined_engaged_seconds: 124,
                        up_time_pct: 9.124123,
                      },
                      {
                        distinct_responder_count: 1,
                        escalation_policy_id: 'PDESCP2',
                        escalation_policy_name: 'Escalation Policy 2',
                        mean_assignment_count: 1,
                        mean_engaged_seconds: 81,
                        mean_engaged_user_count: 63,
                        mean_seconds_to_engage: 41,
                        mean_seconds_to_first_ack: 380,
                        mean_seconds_to_mobilize: 81,
                        mean_seconds_to_resolve: 3591,
                        mean_user_defined_engaged_seconds: 81,
                        team_id: 'PDTEAM1',
                        team_name: 'Team 1',
                        total_business_hour_interruptions: 5,
                        total_engaged_seconds: 124,
                        total_escalation_count: 20,
                        total_incident_count: 21,
                        total_incidents_acknowledged: 78,
                        total_incidents_auto_resolved: 3,
                        total_incidents_manual_escalated: 3,
                        total_incidents_reassigned: 4,
                        total_incidents_timeout_escalated: 1,
                        total_interruptions: 1,
                        total_notifications: 23,
                        total_off_hour_interruptions: 3,
                        total_sleep_hour_interruptions: 1,
                        total_snoozed_seconds: 341,
                        total_user_defined_engaged_seconds: 124,
                        up_time_pct: 9.124123,
                      },
                    ],
                    filters: {
                      created_at_start: '2023-06-10T00:00:00Z',
                      created_at_end: '2023-06-12T00:00:00Z',
                      urgency: 'high',
                      major: true,
                      escalation_policy_ids: ['PDESCP1', 'PDESCP2'],
                    },
                    time_zone: 'Etc/UTC',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        'Provides aggregated metrics for incidents aggregated into units of time by escalation policy.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#escalation-policy-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies/all',
    describeRoute({
      summary: 'Get aggregated metrics for all escalation policies',
      operationId: 'getAnalyticsMetricsIncidentsEscalationPolicyAll',
      responses: {
        '200': {
          description:
            'Only returns data for escalation policies that match the filters and have data.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.partial(
                    v.object({ data: v.array(AnalyticsIncidentMetricsEscalationPolicySchema) }),
                  ),
                  AnalyticsModelSchema,
                ]),
              ),
              examples: {
                'Example Response': {
                  value: {
                    data: [
                      {
                        distinct_responder_count: 1,
                        mean_assignment_count: 1,
                        mean_engaged_seconds: 81,
                        mean_engaged_user_count: 63,
                        mean_seconds_to_engage: 41,
                        mean_seconds_to_first_ack: 380,
                        mean_seconds_to_mobilize: 81,
                        mean_seconds_to_resolve: 3591,
                        mean_user_defined_engaged_seconds: 81,
                        total_business_hour_interruptions: 5,
                        total_engaged_seconds: 124,
                        total_escalation_count: 20,
                        total_incident_count: 21,
                        total_incidents_acknowledged: 78,
                        total_incidents_auto_resolved: 3,
                        total_incidents_manual_escalated: 3,
                        total_incidents_reassigned: 4,
                        total_incidents_timeout_escalated: 1,
                        total_interruptions: 1,
                        total_notifications: 23,
                        total_off_hour_interruptions: 3,
                        total_sleep_hour_interruptions: 1,
                        total_snoozed_seconds: 341,
                        total_user_defined_engaged_seconds: 124,
                        up_time_pct: 9.124123,
                      },
                    ],
                    filters: {
                      created_at_start: '2023-06-17T07:00:00Z',
                      created_at_end: '2023-07-02T06:59:59Z',
                      escalation_policy_ids: ['PDESCP1', 'PDESCP2'],
                    },
                    time_zone: 'Etc/UTC',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        'Provides aggregated metrics across all escalation policies.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#escalation-policy-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services',
    describeRoute({
      summary: 'Get aggregated service data',
      operationId: 'getAnalyticsMetricsIncidentsService',
      responses: {
        '200': {
          description: 'Only returns data for services that match the filters and have data.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
                  AnalyticsModelSchema,
                ]),
              ),
              examples: {
                'Example Response': {
                  value: {
                    aggregate_unit: 'day',
                    data: [
                      {
                        mean_assignment_count: 1,
                        mean_engaged_seconds: 366,
                        mean_engaged_user_count: 1,
                        mean_seconds_to_engage: 81,
                        mean_seconds_to_first_ack: 63,
                        mean_seconds_to_mobilize: 41,
                        mean_seconds_to_resolve: 380,
                        mean_user_defined_engaged_seconds: 366,
                        range_start: '2023-06-11T00:00:00',
                        service_id: 'PPSCXAN',
                        service_name: 'Critical Prod Service 1',
                        team_id: 'P3XUQ75',
                        team_name: 'Engineering',
                        total_business_hour_interruptions: 81,
                        total_engaged_seconds: 3591,
                        total_escalation_count: 5,
                        total_incident_count: 124,
                        total_incidents_acknowledged: 1,
                        total_incidents_auto_resolved: 12,
                        total_incidents_manual_escalated: 9,
                        total_incidents_reassigned: 1,
                        total_incidents_timeout_escalated: 4,
                        total_interruptions: 1,
                        total_notifications: 342,
                        total_off_hour_interruptions: 20,
                        total_sleep_hour_interruptions: 21,
                        total_snoozed_seconds: 78,
                        total_user_defined_engaged_seconds: 3591,
                        up_time_pct: 99.92677595628416,
                      },
                      {
                        mean_assignment_count: 12,
                        mean_engaged_seconds: 432,
                        mean_engaged_user_count: 1,
                        mean_seconds_to_engage: 77,
                        mean_seconds_to_first_ack: 32,
                        mean_seconds_to_mobilize: 32,
                        mean_seconds_to_resolve: 87,
                        mean_user_defined_engaged_seconds: 432,
                        range_start: '2023-06-10T00:00:00',
                        service_id: 'PPSCXAN',
                        service_name: 'Critical Prod Service 1',
                        team_id: 'P3XUQ75',
                        team_name: 'Engineering',
                        total_business_hour_interruptions: 12,
                        total_engaged_seconds: 3645,
                        total_escalation_count: 5,
                        total_incident_count: 124,
                        total_incidents_acknowledged: 1,
                        total_incidents_auto_resolved: 12,
                        total_incidents_manual_escalated: 9,
                        total_incidents_reassigned: 1,
                        total_incidents_timeout_escalated: 4,
                        total_interruptions: 1,
                        total_notifications: 32,
                        total_off_hour_interruptions: 42,
                        total_sleep_hour_interruptions: 3,
                        total_snoozed_seconds: 123,
                        total_user_defined_engaged_seconds: 3645,
                        up_time_pct: 99.234416,
                      },
                    ],
                    filters: {
                      created_at_start: '2023-06-10T00:00:00Z',
                      created_at_end: '2023-06-12T00:00:00Z',
                      team_ids: ['P3XUQ75'],
                      service_ids: ['PPSCXAN'],
                    },
                    time_zone: 'Etc/UTC',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        "Provides aggregated metrics for incidents aggregated into units of time by service.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#services-list).\nData can be aggregated by day, week or month in addition to by service, or provided just as a collection of aggregates for each service in the dataset for the entire period.  If a unit is provided, each row in the returned dataset will include a 'range_start' timestamp.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n",
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/services/all',
    describeRoute({
      summary: 'Get aggregated metrics for all services',
      operationId: 'getAnalyticsMetricsIncidentsServiceAll',
      responses: {
        '200': {
          description: 'Only returns data for services that match the filters and have data.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
                  AnalyticsModelSchema,
                ]),
              ),
              examples: {
                'Example Response': {
                  value: {
                    data: [
                      {
                        mean_assignment_count: 1,
                        mean_engaged_seconds: 366,
                        mean_engaged_user_count: 1,
                        mean_seconds_to_engage: 81,
                        mean_seconds_to_first_ack: 63,
                        mean_seconds_to_mobilize: 41,
                        mean_seconds_to_resolve: 380,
                        mean_user_defined_engaged_seconds: 366,
                        total_business_hour_interruptions: 81,
                        total_engaged_seconds: 3591,
                        total_escalation_count: 5,
                        total_incident_count: 124,
                        total_incidents_acknowledged: 1,
                        total_incidents_auto_resolved: 12,
                        total_incidents_manual_escalated: 9,
                        total_incidents_reassigned: 1,
                        total_incidents_timeout_escalated: 4,
                        total_interruptions: 1,
                        total_notifications: 342,
                        total_off_hour_interruptions: 20,
                        total_sleep_hour_interruptions: 21,
                        total_snoozed_seconds: 78,
                        total_user_defined_engaged_seconds: 3591,
                        up_time_pct: 99.92677595628416,
                      },
                    ],
                    filters: {
                      created_at_start: '2023-06-17T07:00:00Z',
                      created_at_end: '2023-07-02T06:59:59Z',
                      service_ids: ['PQVUB8D', 'PU2D9X3'],
                    },
                    time_zone: 'Etc/UTC',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        'Provides aggregated metrics across all services.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#services-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams',
    describeRoute({
      summary: 'Get aggregated team data',
      operationId: 'getAnalyticsMetricsIncidentsTeam',
      responses: {
        '200': {
          description: 'Only returns data for teams that match the filters and have data.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
                  AnalyticsModelSchema,
                ]),
              ),
              examples: {
                'Example Response': {
                  value: {
                    aggregate_unit: 'day',
                    data: [
                      {
                        mean_assignment_count: 1,
                        mean_engaged_seconds: 366,
                        mean_engaged_user_count: 1,
                        mean_seconds_to_engage: 81,
                        mean_seconds_to_first_ack: 63,
                        mean_seconds_to_mobilize: 41,
                        mean_seconds_to_resolve: 380,
                        mean_user_defined_engaged_seconds: 366,
                        range_start: '2023-06-11T00:00:00',
                        team_id: 'P3XUQ75',
                        team_name: 'Engineering',
                        total_business_hour_interruptions: 81,
                        total_engaged_seconds: 3591,
                        total_escalation_count: 5,
                        total_incident_count: 124,
                        total_incidents_acknowledged: 1,
                        total_incidents_auto_resolved: 12,
                        total_incidents_manual_escalated: 9,
                        total_incidents_reassigned: 1,
                        total_incidents_timeout_escalated: 4,
                        total_interruptions: 1,
                        total_notifications: 342,
                        total_off_hour_interruptions: 20,
                        total_sleep_hour_interruptions: 21,
                        total_snoozed_seconds: 78,
                        total_user_defined_engaged_seconds: 3591,
                        up_time_pct: 99.92677595628416,
                      },
                      {
                        mean_assignment_count: 12,
                        mean_engaged_seconds: 432,
                        mean_engaged_user_count: 1,
                        mean_seconds_to_engage: 77,
                        mean_seconds_to_first_ack: 32,
                        mean_seconds_to_mobilize: 32,
                        mean_seconds_to_resolve: 87,
                        mean_user_defined_engaged_seconds: 432,
                        range_start: '2023-06-10T00:00:00',
                        team_id: 'P3XUQ75',
                        team_name: 'Engineering',
                        total_business_hour_interruptions: 12,
                        total_engaged_seconds: 3645,
                        total_escalation_count: 5,
                        total_incident_count: 124,
                        total_incidents_acknowledged: 1,
                        total_incidents_auto_resolved: 12,
                        total_incidents_manual_escalated: 9,
                        total_incidents_reassigned: 1,
                        total_incidents_timeout_escalated: 4,
                        total_interruptions: 1,
                        total_notifications: 32,
                        total_off_hour_interruptions: 42,
                        total_sleep_hour_interruptions: 3,
                        total_snoozed_seconds: 123,
                        total_user_defined_engaged_seconds: 3645,
                        up_time_pct: 99.234416,
                      },
                    ],
                    filters: {
                      created_at_start: '2023-06-10T00:00:00Z',
                      created_at_end: '2023-06-12T00:00:00Z',
                      urgency: 'high',
                      major: true,
                      team_ids: ['P3XUQ75'],
                    },
                    time_zone: 'Etc/UTC',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        "Provides aggregated metrics for incidents aggregated into units of time by team.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#teams-list).\nData can be aggregated by day, week or month in addition to by team, or provided just as a collection of aggregates for each team in the dataset for the entire period.  If a unit is provided, each row in the returned dataset will include a 'range_start' timestamp.\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n",
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/incidents/teams/all',
    describeRoute({
      summary: 'Get aggregated metrics for all teams',
      operationId: 'getAnalyticsMetricsIncidentsTeamAll',
      responses: {
        '200': {
          description: 'Only returns data for teams that match the filters and have data.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
                  AnalyticsModelSchema,
                ]),
              ),
              examples: {
                'Example Response': {
                  value: {
                    data: [
                      {
                        mean_assignment_count: 1,
                        mean_engaged_seconds: 366,
                        mean_engaged_user_count: 1,
                        mean_seconds_to_engage: 81,
                        mean_seconds_to_first_ack: 63,
                        mean_seconds_to_mobilize: 41,
                        mean_seconds_to_resolve: 380,
                        mean_user_defined_engaged_seconds: 366,
                        total_business_hour_interruptions: 81,
                        total_engaged_seconds: 3591,
                        total_escalation_count: 5,
                        total_incident_count: 124,
                        total_incidents_acknowledged: 1,
                        total_incidents_auto_resolved: 12,
                        total_incidents_manual_escalated: 9,
                        total_incidents_reassigned: 1,
                        total_incidents_timeout_escalated: 4,
                        total_interruptions: 1,
                        total_notifications: 342,
                        total_off_hour_interruptions: 20,
                        total_sleep_hour_interruptions: 21,
                        total_snoozed_seconds: 78,
                        total_user_defined_engaged_seconds: 3591,
                      },
                    ],
                    filters: {
                      created_at_start: '2023-06-10T00:00:00Z',
                      created_at_end: '2023-06-12T00:00:00Z',
                      urgency: 'high',
                      major: true,
                      team_ids: ['P3XUQ75'],
                    },
                    time_zone: 'Etc/UTC',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        'Provides aggregated metrics across all teams.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#teams-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/pd_advance_usage/features',
    describeRoute({
      summary: 'Get aggregated PD Advance usage data',
      operationId: 'getAnalyticsMetricsPdAdvanceUsageFeatures',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.partial(
                    v.object({
                      data: v.array(
                        v.partial(
                          v.object({
                            feature_id: v.pipe(
                              v.string(),
                              v.description('Which feature of PD Advance was used.'),
                            ),
                            total_credits_used: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('How many credits were used by this feature.'),
                            ),
                            total_use_count: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('How many times this feature was used.'),
                            ),
                            total_proactive_credits_used: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'How many of the credits used were initiated by PD Advance rather than a user.',
                              ),
                            ),
                            total_proactive_use_count: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'How many times this feature was initiated by PD Advance rather than a user.',
                              ),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  AnalyticsPdAdvanceUsageFilterSchema,
                ]),
              ),
              examples: {
                'Example Response': {
                  value: {
                    data: [
                      {
                        feature_id: 'genai_incident_summarization',
                        total_credits_used: 16,
                        total_use_count: 8,
                        total_proactive_credits_used: 0,
                        total_proactive_use_count: 0,
                      },
                      {
                        feature_id: 'genai_assist_bot',
                        total_credits_used: 1,
                        total_use_count: 1,
                        total_proactive_credits_used: 0,
                        total_proactive_use_count: 0,
                      },
                      {
                        feature_id: 'genai_status_updates',
                        total_credits_used: 48,
                        total_use_count: 16,
                        total_proactive_credits_used: 0,
                        total_proactive_use_count: 0,
                      },
                      {
                        feature_id: 'genai_knowledge_base',
                        total_credits_used: 18,
                        total_use_count: 9,
                        total_proactive_credits_used: 0,
                        total_proactive_use_count: 0,
                      },
                      {
                        feature_id: 'genai_incident_insight',
                        total_credits_used: 96,
                        total_use_count: 84,
                        total_proactive_credits_used: 0,
                        total_proactive_use_count: 36,
                      },
                    ],
                    filters: {
                      incident_created_at_end: '2024-10-31T00:00:00Z',
                      incident_created_at_start: '2024-10-01T00:00:00Z',
                    },
                    time_zone: 'Etc/UTC',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        'Provides aggregated metrics for the usage of PD Advance.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsPdAdvanceUsageFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/all',
    describeRoute({
      summary: 'Get aggregated metrics for all responders',
      operationId: 'getAnalyticsMetricsRespondersAll',
      responses: {
        '200': {
          description: 'Only returns data for responders that match the filters and have data.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.partial(v.object({ data: v.array(AnalyticsResponderMetricsSchema) })),
                  AnalyticsResponderFilterSchema,
                ]),
              ),
              examples: {
                'Example Response': {
                  value: {
                    data: [
                      {
                        mean_engaged_seconds: 366,
                        mean_time_to_acknowledge_seconds: 1,
                        total_business_hour_interruptions: 81,
                        total_engaged_seconds: 63,
                        total_incident_count: 41,
                        total_incidents_acknowledged: 380,
                        total_incidents_manual_escalated_from: 81,
                        total_incidents_manual_escalated_to: 3591,
                        total_incidents_reassigned_from: 5,
                        total_incidents_reassigned_to: 124,
                        total_incidents_timeout_escalated_from: 20,
                        total_incidents_timeout_escalated_to: 21,
                        total_interruptions: 4,
                        total_notifications: 78,
                        total_off_hour_interruptions: 23,
                        total_seconds_on_call: 604799,
                        total_seconds_on_call_level_1: 126000,
                        total_seconds_on_call_level_2_plus: 604799,
                        total_sleep_hour_interruptions: 0,
                      },
                    ],
                    filters: {
                      date_range_start: '2023-06-10T00:00:00Z',
                      date_range_end: '2023-06-12T00:00:00Z',
                      responder_ids: ['PDUSER1', 'PDUSER2'],
                      urgency: 'high',
                    },
                    time_zone: 'Etc/UTC',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        'Provides aggregated incident metrics for all selected responders.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#responders-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsResponderFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/responders/teams',
    describeRoute({
      summary: 'Get responder data aggregated by team',
      operationId: 'getAnalyticsMetricsRespondersTeam',
      responses: {
        '200': {
          description:
            'Only returns data for responders and teams that match the filters and have data.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.partial(v.object({ data: v.array(AnalyticsResponderMetricsSchema) })),
                  AnalyticsResponderFilterSchema,
                ]),
              ),
              examples: {
                'Example Response': {
                  value: {
                    data: [
                      {
                        mean_engaged_seconds: 366,
                        mean_time_to_acknowledge_seconds: 1,
                        responder_id: 'PDUSER1',
                        responder_name: 'User 1',
                        team_id: 'PPSCXAN',
                        team_name: 'Best Team A #1',
                        total_business_hour_interruptions: 81,
                        total_engaged_seconds: 63,
                        total_incident_count: 41,
                        total_incidents_acknowledged: 380,
                        total_incidents_manual_escalated_from: 81,
                        total_incidents_manual_escalated_to: 3591,
                        total_incidents_reassigned_from: 5,
                        total_incidents_reassigned_to: 124,
                        total_incidents_timeout_escalated_from: 20,
                        total_incidents_timeout_escalated_to: 21,
                        total_interruptions: 4,
                        total_notifications: 78,
                        total_off_hour_interruptions: 23,
                        total_seconds_on_call: 604799,
                        total_seconds_on_call_level_1: 126000,
                        total_seconds_on_call_level_2_plus: 604799,
                        total_sleep_hour_interruptions: 0,
                      },
                      {
                        mean_engaged_seconds: 366,
                        mean_time_to_acknowledge_seconds: 1,
                        responder_id: 'PDUSER2',
                        responder_name: 'User 2',
                        team_id: 'PPSCXAN',
                        team_name: 'Best Team A #1',
                        total_business_hour_interruptions: 81,
                        total_engaged_seconds: 63,
                        total_incident_count: 41,
                        total_incidents_acknowledged: 380,
                        total_incidents_manual_escalated_from: 81,
                        total_incidents_manual_escalated_to: 3591,
                        total_incidents_reassigned_from: 5,
                        total_incidents_reassigned_to: 124,
                        total_incidents_timeout_escalated_from: 20,
                        total_incidents_timeout_escalated_to: 21,
                        total_interruptions: 6,
                        total_notifications: 78,
                        total_off_hour_interruptions: 23,
                        total_seconds_on_call: 120000,
                        total_seconds_on_call_level_1: 120000,
                        total_seconds_on_call_level_2_plus: 0,
                        total_sleep_hour_interruptions: 0,
                      },
                    ],
                    filters: {
                      date_range_start: '2023-06-10T00:00:00Z',
                      date_range_end: '2023-06-12T00:00:00Z',
                      responder_ids: ['PDUSER1', 'PDUSER2'],
                      urgency: 'high',
                    },
                    time_zone: 'Etc/UTC',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        'Provides incident metrics aggregated by responder.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#responders-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsResponderFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/metrics/users/all',
    describeRoute({
      summary: 'Get aggregated metrics for all users',
      operationId: 'getAnalyticsMetricsUsersAll',
      responses: {
        '200': {
          description: 'Returns user metrics aggregated across the account',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    data: v.array(AnalyticsUserMetricsSchema),
                    filters: v.partial(
                      v.object({
                        created_at_start: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('The start of the date range used for filtering'),
                        ),
                        created_at_end: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('The end of the date range used for filtering'),
                        ),
                        team_ids: v.pipe(
                          v.array(v.string()),
                          v.description('The team IDs used for filtering'),
                        ),
                      }),
                    ),
                    time_zone: v.pipe(
                      v.string(),
                      v.description('The time zone used for the results'),
                    ),
                  }),
                ),
              ),
              examples: {
                'Example Response': {
                  value: {
                    data: [
                      {
                        total_downloaded_mobile_app_count: 0,
                        total_downloaded_mobile_app_percentage: 0,
                        total_on_escalation_policy_count: 0,
                        total_on_escalation_policy_percentage: 0,
                        total_signed_up_count: 14,
                        total_signed_up_percentage: 70,
                        total_user_count: 20,
                        total_with_notification_methods_count: 5,
                        total_with_notification_methods_percentage: 25,
                      },
                    ],
                    filters: {
                      created_at_start: '2024-08-07T07:00:00Z',
                      created_at_end: '2025-08-06T06:59:59Z',
                    },
                    time_zone: 'America/Chicago',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        'Provides aggregated metrics across all users within their account. This endpoint provides summary statistics about user activity and performance.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsUserFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/raw/incidents',
    describeRoute({
      summary: 'Get raw data - multiple incidents',
      operationId: 'getAnalyticsIncidents',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  first: v.pipe(
                    v.string(),
                    v.description('Cursor to identify the first object in the response.'),
                  ),
                  last: v.pipe(
                    v.string(),
                    v.description('Cursor to identify the last object in the response.'),
                  ),
                  limit: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of results to include in the batch.'),
                  ),
                  more: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates if there are more resources available than were returned.',
                    ),
                  ),
                  order: v.pipe(
                    v.picklist(['asc', 'desc']),
                    v.description(
                      'The order in which the results were sorted;  asc for ascending, desc for descending.',
                    ),
                  ),
                  order_by: v.pipe(
                    v.picklist(['created_at', 'seconds_to_resolve', 'updated_at']),
                    v.description('The column that was used for ordering the results.'),
                  ),
                  filters: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          created_at_start: v.pipe(
                            v.string(),
                            v.description(
                              'The lower boundary for the created_at range filter applied to the results.',
                            ),
                          ),
                          created_at_end: v.pipe(
                            v.string(),
                            v.description(
                              'The upper boundary for the created_at range filter applied to the results.',
                            ),
                          ),
                          urgency: v.pipe(
                            v.picklist(['high', 'low']),
                            v.description('The urgency filter applied to the results.'),
                          ),
                          major: v.pipe(
                            v.boolean(),
                            v.description(
                              'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
                            ),
                          ),
                          team_ids: v.pipe(
                            v.array(v.string()),
                            v.description('The team_ids filter applied to the results.'),
                          ),
                          service_ids: v.pipe(
                            v.array(v.string()),
                            v.description('The service_ids filter applied to the results.'),
                          ),
                          priority_ids: v.pipe(
                            v.pipe(v.array(v.string()), v.maxLength(5)),
                            v.description('The priority_ids filter applied to the results.'),
                          ),
                          priority_names: v.pipe(
                            v.pipe(v.array(v.string()), v.maxLength(5)),
                            v.description('The priority_names filter applied to the results.'),
                          ),
                          incident_type_ids: v.pipe(
                            v.array(v.string()),
                            v.description('The incident_type_ids filter applied to the results.'),
                          ),
                        }),
                      ),
                      v.description('A collection of filters that were applied to the results.'),
                    ),
                  ),
                  time_zone: v.pipe(
                    v.string(),
                    v.description('The time zone that the results are in.'),
                  ),
                  data: v.array(AnalyticsRawIncidentSchema),
                }),
              ),
              examples: {
                'Example Response': {
                  value: {
                    data: [
                      {
                        acknowledged_user_ids: ['PRJ4208'],
                        acknowledged_user_names: ['John Smith'],
                        acknowledgement_count: 1,
                        active_user_count: 3,
                        assigned_user_ids: ['PRJ4208', 'PA02301'],
                        assigned_user_names: ['John Smith', 'Jane Doe'],
                        assignment_count: 2,
                        auto_resolved: false,
                        business_hour_interruptions: 5,
                        created_at: '2023-05-31T10:05:00',
                        updated_at: '2023-06-04T00:00:00',
                        description: 'The server is on fire!',
                        engaged_seconds: 3510,
                        engaged_user_count: 10,
                        escalation_count: 1,
                        escalation_policy_id: 'PDESCP1',
                        escalation_policy_name: 'Escalation Policy 1',
                        id: 'PYC0H08',
                        incident_number: 928,
                        incident_type_id: 'PIJ90N7',
                        incident_type_name: 'incident_default',
                        joined_user_ids: ['PRJ4208', 'PA02301', 'P40D0J1'],
                        joined_user_names: ['John Smith', 'Jane Doe', 'Wanda Evans'],
                        major: false,
                        manual_escalation_count: 0,
                        off_hour_interruptions: 4,
                        priority_id: null,
                        priority_name: null,
                        priority_order: null,
                        reassignment_count: 0,
                        resolved_at: '2023-05-31T10:15:00',
                        resolved_by_user_id: 'PRJ4208',
                        resolved_by_user_name: 'John Smith',
                        seconds_to_engage: 70,
                        seconds_to_first_ack: 5,
                        seconds_to_mobilize: 19,
                        seconds_to_resolve: 3305,
                        service_id: 'PPSCXAN',
                        service_name: 'Engineering',
                        sleep_hour_interruptions: 3,
                        snoozed_seconds: 604,
                        status: 'resolved',
                        team_id: null,
                        team_name: null,
                        timeout_escalation_count: 0,
                        'total_interruptions"': null,
                        total_notifications: 2,
                        urgency: 'low',
                        user_defined_effort_seconds: null,
                      },
                      {
                        acknowledged_user_ids: ['PMT4102'],
                        acknowledged_user_names: ['Sally Styles'],
                        acknowledgement_count: 1,
                        active_user_count: 1,
                        assigned_user_ids: ['PMT4102'],
                        assigned_user_names: ['Sally Styles'],
                        assignment_count: 1,
                        business_hour_interruptions: 2,
                        created_at: '2023-05-31T10:00:00',
                        updated_at: '2023-06-04T00:00:00',
                        description: 'Reply on social media',
                        engaged_seconds: 521,
                        engaged_user_count: 6,
                        escalation_count: 1,
                        escalation_policy_id: 'PDESCP1',
                        escalation_policy_name: 'Escalation Policy 1',
                        id: 'PCOOHCY',
                        incident_number: 929,
                        incident_type_id: 'PIJ90N7',
                        incident_type_name: 'incident_default',
                        joined_user_ids: ['PMT4102'],
                        joined_user_names: ['Sally Styles'],
                        major: false,
                        manual_escalation_count: 0,
                        off_hour_interruptions: 3,
                        priority_id: 'POTCOTX',
                        priority_name: 'SEV-2',
                        priority_order: null,
                        reassignment_count: 0,
                        resolved_at: '2023-05-30T10:00:05',
                        resolved_by_user_id: 'PMT4102',
                        resolved_by_user_name: 'Sally Styles',
                        seconds_to_engage: 24,
                        seconds_to_first_ack: 48,
                        seconds_to_mobilize: 122,
                        seconds_to_resolve: 2029,
                        service_id: 'PPSCXAN',
                        service_name: 'Social media tracking',
                        sleep_hour_interruptions: 1,
                        snoozed_seconds: 698,
                        status: 'resolved',
                        team_id: null,
                        team_name: 'Marketing',
                        timeout_escalation_count: 0,
                        'total_interruptions"': null,
                        total_notifications: 2,
                        urgency: 'low',
                        user_defined_effort_seconds: null,
                      },
                    ],
                    ending_before: null,
                    filters: {},
                    first: 'PYC0H08',
                    last: 'PCOOHCY',
                    limit: 10,
                    more: true,
                    order: 'desc',
                    order_by: 'created_at',
                    starting_after: null,
                    time_zone: 'Etc/UTC',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        'Provides enriched incident data and metrics for multiple incidents.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator(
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
    describeRoute({
      summary: 'Get raw data - single incident',
      tags: ['Analytics'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(AnalyticsRawIncidentSchema),
              examples: {
                'Example Response': {
                  value: {
                    time_zone: 'Etc/UTC',
                    data: {
                      acknowledged_user_ids: ['PRJ4208'],
                      acknowledged_user_names: ['Santos Dicera'],
                      acknowledgement_count: 1,
                      active_user_count: 2,
                      assigned_user_ids: ['PRJ4208', 'PA02301'],
                      assigned_user_names: ['Santos Dicera', 'Jane Doe'],
                      assignment_count: 2,
                      auto_resolved: false,
                      business_hour_interruptions: 0,
                      created_at: '2024-01-01T21:00:00Z',
                      updated_at: '2024-06-01T00:00:00Z',
                      description: 'The server is on fire!',
                      engaged_seconds: 75,
                      engaged_user_count: 2,
                      escalation_count: 0,
                      escalation_policy_id: 'PCI3U5T',
                      escalation_policy_name: 'Sputnik',
                      id: 'PJASD33',
                      incident_number: 924,
                      incident_type_id: 'PIJ90N7',
                      incident_type_name: 'incident_default',
                      joined_user_ids: ['PRJ4208', 'PA02301'],
                      joined_user_names: ['Santos Dicera', 'Jane Doe'],
                      major: true,
                      manual_escalation_count: 0,
                      off_hour_interruptions: 2,
                      priority_id: 'PZOZQXA',
                      priority_name: 'SEV-1',
                      priority_order: 67108864,
                      reassignment_count: 0,
                      resolved_at: '2024-01-02T21:01:00Z',
                      resolved_by_user_id: 'PRJ4208',
                      resolved_by_user_name: 'Santos Dicera',
                      seconds_to_engage: 30,
                      seconds_to_first_ack: 15,
                      seconds_to_mobilize: 15,
                      seconds_to_resolve: 60,
                      service_id: 'PAQTPI2',
                      service_name: 'Engineering',
                      sleep_hour_interruptions: 0,
                      snoozed_seconds: 0,
                      status: 'resolved',
                      team_id: 'PNVU4UR',
                      team_name: 'Engineering team 7',
                      timeout_escalation_count: 0,
                      total_interruptions: null,
                      total_notifications: 2,
                      urgency: 'high',
                      user_defined_effort_seconds: null,
                    },
                  },
                },
              },
            },
          },
        },
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      operationId: 'getAnalyticsIncidentsById',
      description:
        'Provides enriched incident data and metrics for a single incident.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.read`\n',
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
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
    describeRoute({
      summary: 'Get raw responses from a single incident',
      tags: ['Analytics'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    incident_id: v.pipe(
                      v.string(),
                      v.description('The Incident ID passed into the request.'),
                    ),
                    limit: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of results to include in the batch.'),
                    ),
                    order: v.pipe(
                      v.picklist(['asc', 'desc']),
                      v.description(
                        'The order in which the results were sorted; asc for ascending, desc for descending.',
                      ),
                    ),
                    order_by: v.pipe(
                      v.literal('requested_at'),
                      v.description('The column that was used for ordering the results.'),
                    ),
                    time_zone: v.pipe(
                      v.string(),
                      v.description('The time zone that the results are in.'),
                    ),
                    responses: v.array(AnalyticsRawIncidentResponsesSchema),
                  }),
                ),
              ),
              examples: {
                'Example Response': {
                  value: {
                    incident_id: 'PJASD33',
                    limit: 100,
                    order: 'asc',
                    order_by: 'requested_at',
                    time_zone: 'Etc/UTC',
                    responses: {
                      requested_at: '2024-01-05T10:15:00',
                      responded_at: '2024-01-05T10:18:00',
                      responder_id: 'PXPGF42',
                      responder_name: 'Earline Greenholt',
                      responder_type: 'added_responder',
                      response_status: 'accepted',
                      time_to_respond_seconds: 180,
                    },
                  },
                },
              },
            },
          },
        },
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      operationId: 'getAnalyticsIncidentResponsesById',
      description:
        'Provides enriched responder data for a single incident.\n\nExample metrics include Time to Respond, Responder Type, and Response Status. See metric definitions below.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\nScoped OAuth requires: `analytics.read`\n',
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator(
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
    describeRoute({
      summary: 'Get raw incidents for a single responder_id',
      operationId: 'getAnalyticsResponderIncidents',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    first: v.pipe(
                      v.string(),
                      v.description('Cursor to identify the first object in the response.'),
                    ),
                    last: v.pipe(
                      v.string(),
                      v.description('Cursor to identify the last object in the response.'),
                    ),
                    responder_id: v.pipe(
                      v.string(),
                      v.description('The Responder ID passed into the request.'),
                    ),
                    limit: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of results to include in the batch.'),
                    ),
                    order: v.pipe(
                      v.picklist(['asc', 'desc']),
                      v.description(
                        'The order in which the results were sorted; asc for ascending, desc for descending.',
                      ),
                    ),
                    order_by: v.pipe(
                      v.literal('incident_created_at'),
                      v.description('The column that was used for ordering the results.'),
                    ),
                    time_zone: v.pipe(
                      v.string(),
                      v.description('The time zone that the results are in.'),
                    ),
                    filters: v.pipe(
                      v.partial(
                        v.object({
                          created_at_start: v.pipe(
                            v.string(),
                            v.description(
                              'The lower boundary for the created_at range filter applied to the results.',
                            ),
                          ),
                          created_at_end: v.pipe(
                            v.string(),
                            v.description(
                              'The upper boundary for the created_at range filter applied to the results.',
                            ),
                          ),
                          urgency: v.pipe(
                            v.picklist(['high', 'low']),
                            v.description('The urgency filter applied to the results.'),
                          ),
                          major: v.pipe(
                            v.boolean(),
                            v.description(
                              'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
                            ),
                          ),
                          team_ids: v.pipe(
                            v.array(v.string()),
                            v.description('The team_ids filter applied to the results.'),
                          ),
                          service_ids: v.pipe(
                            v.array(v.string()),
                            v.description('The service_ids filter applied to the results.'),
                          ),
                          priority_ids: v.pipe(
                            v.pipe(v.array(v.string()), v.maxLength(5)),
                            v.description('The priority_ids filter applied to the results.'),
                          ),
                          priority_names: v.pipe(
                            v.pipe(v.array(v.string()), v.maxLength(5)),
                            v.description('The priority_names filter applied to the results.'),
                          ),
                          incident_type_ids: v.pipe(
                            v.array(v.string()),
                            v.description('The incident_type_ids filter applied to the results.'),
                          ),
                        }),
                      ),
                      v.description('A collection of filters that were applied to the results.'),
                    ),
                    data: v.array(AnalyticsRawResponderIncidentsSchema),
                  }),
                ),
              ),
              examples: {
                'Example Response': {
                  value: {
                    responder_id: 'PDUSER1',
                    limit: 100,
                    order: 'asc',
                    order_by: 'incident_created_at',
                    time_zone: 'Etc/UTC',
                    data: [
                      {
                        incident_created_at: '2023-06-10T22:08:35',
                        incident_description: 30,
                        incident_id: 'QPDINCIDENT1',
                        incident_number: 123456,
                        incident_priority_id: 'PZOZQXA',
                        incident_priority_name: 'P1',
                        incident_priority_order: 67108864,
                        incident_urgency: 75,
                        mean_time_to_acknowledge_seconds: 2,
                        responder_id: 'PDUSER1',
                        responder_name: 'User 1',
                        service_id: 'PDSERV1',
                        service_name: 'Service 1',
                        service_team_id: 'PDTEAM1',
                        service_team_name: 'Team 1',
                        total_acknowledgements: 12,
                        total_business_hour_interruptions: 3,
                        total_engaged_seconds: 244,
                        total_interruptions: 2,
                        total_manual_escalations_from: 5,
                        total_manual_escalations_to: 1,
                        total_off_hour_interruptions: 0,
                        total_reassignments_from: 0,
                        total_reassignments_to: 0,
                        total_sleep_hour_interruptions: 0,
                        total_timeout_escalations_from: 0,
                        total_timeout_escalations_to: 0,
                      },
                      {
                        incident_created_at: '2023-06-11T22:08:35',
                        incident_description: 30,
                        incident_id: 'QPDINCIDENT2',
                        incident_number: 123456,
                        incident_priority_id: 'PZOZQXA',
                        incident_priority_name: 'P1',
                        incident_priority_order: 67108864,
                        incident_urgency: 75,
                        mean_time_to_acknowledge_seconds: 2,
                        responder_id: 'PDUSER1',
                        responder_name: 'User 1',
                        service_id: 'PDSERV2',
                        service_name: 'Service 2',
                        service_team_id: 'PDTEAM1',
                        service_team_name: 'Team 1',
                        total_acknowledgements: 12,
                        total_business_hour_interruptions: 3,
                        total_engaged_seconds: 945,
                        total_interruptions: 2,
                        total_manual_escalations_from: 5,
                        total_manual_escalations_to: 1,
                        total_off_hour_interruptions: 0,
                        total_reassignments_from: 0,
                        total_reassignments_to: 0,
                        total_sleep_hour_interruptions: 0,
                        total_timeout_escalations_from: 0,
                        total_timeout_escalations_to: 0,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      tags: ['Analytics'],
      description:
        'Provides enriched incident data and metrics for a specific responder.\n\nExample metrics include Mean Seconds to Resolve, Mean Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    }),
    validator('param', v.object({ responder_id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator(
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
    describeRoute({
      summary: 'Get raw user analytics data',
      operationId: 'getAnalyticsUsers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  first: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Cursor to identify the first object in the response.'),
                    ),
                  ),
                  last: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Cursor to identify the last object in the response.'),
                    ),
                  ),
                  limit: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of results to include in the batch.'),
                    ),
                  ),
                  more: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates if there are more resources available than were returned.',
                      ),
                    ),
                  ),
                  order: v.optional(
                    v.pipe(
                      v.picklist(['asc', 'desc']),
                      v.description(
                        'The order in which the results were sorted; asc for ascending, desc for descending.',
                      ),
                    ),
                  ),
                  order_by: v.pipe(
                    v.optional(v.string(), 'name'),
                    v.description('The column that was used for ordering the results.'),
                  ),
                  filters: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          created_at_start: v.pipe(
                            v.string(),
                            v.description(
                              'The lower boundary for the created_at range filter applied to the results.',
                            ),
                          ),
                          created_at_end: v.pipe(
                            v.string(),
                            v.description(
                              'The upper boundary for the created_at range filter applied to the results.',
                            ),
                          ),
                          team_ids: v.pipe(
                            v.array(v.string()),
                            v.description('The team_ids filter applied to the results.'),
                          ),
                          roles: v.pipe(
                            v.array(v.string()),
                            v.description('The roles filter applied to the results.'),
                          ),
                        }),
                      ),
                      v.description('A collection of filters that were applied to the results.'),
                    ),
                  ),
                  time_zone: v.optional(
                    v.pipe(v.string(), v.description('The time zone that the results are in.')),
                  ),
                  data: v.optional(v.array(AnalyticsRawUserSchema)),
                }),
              ),
              examples: {
                'Example Response': {
                  value: {
                    data: [
                      {
                        id: 'PAQ8IMO',
                        description: null,
                        time_zone: null,
                        role: 'user',
                        account_id: 1454,
                        team_id: null,
                        team_name: null,
                        created_at: '2025-02-21T16:56:08',
                        email: 'atest@pagerduty.com',
                        user_name: 'Adam Test',
                        last_sign_in_at: '2025-03-04T09:30:51',
                        default_notification_channel_count: 0,
                        escalation_policies_count: 0,
                        schedules_count: 0,
                        channel_types_configured: ['SlackChannel', 'EmailChannel'],
                        team_count: 0,
                        downloaded_mobile_app: false,
                        notification_methods: false,
                        on_escalation_policy: false,
                        on_schedule: false,
                        signed_up: true,
                      },
                      {
                        id: 'PLNOYYJ',
                        description: null,
                        time_zone: 'Europe/Lisbon',
                        role: 'user',
                        account_id: 1454,
                        team_id: null,
                        team_name: null,
                        created_at: '2025-08-12T17:16:12',
                        email: 'btest@pagerduty.com',
                        user_name: 'B Test',
                        last_sign_in_at: '2025-09-03T12:05:29',
                        default_notification_channel_count: 1,
                        escalation_policies_count: 0,
                        schedules_count: 0,
                        channel_types_configured: [
                          'EmailChannel',
                          'PushNotificationChannel',
                          'SlackChannel',
                          'SmsChannel',
                          'PhoneChannel',
                        ],
                        team_count: 0,
                        downloaded_mobile_app: true,
                        notification_methods: true,
                        on_escalation_policy: false,
                        on_schedule: false,
                        signed_up: true,
                      },
                    ],
                    first:
                      'eyJpZCI6IlBBUThJTU8iLCJ2YWx1ZSI6IkFkYW0gRGlvcCIsIm9yZGVyX2J5IjoibmFtZSJ9',
                    last: 'eyJpZCI6IlBQNTlSRTAiLCJ2YWx1ZSI6IkFsbGlzb24gQ29ybGV5Iiwib3JkZXJfYnkiOiJuYW1lIn0=',
                    more: true,
                    limit: 10,
                    filters: {
                      created_at_start: '2025-01-01T00:00:00Z',
                      created_at_end: '2025-09-01T00:00:00Z',
                    },
                    time_zone: 'Etc/UTC',
                    order: 'asc',
                    order_by: 'name',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
      description:
        'Allows users to retrieve a raw list of user analytics data within their account. This endpoint provides detailed data about user activity and account configuration.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      tags: ['Analytics'],
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', AnalyticsUserFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
