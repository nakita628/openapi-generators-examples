import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnalyticsIncidentMetricsEscalationPolicySchema,
  AnalyticsIncidentMetricsSchema,
  AnalyticsModelSchema,
  AnalyticsPdAdvanceUsageFilterSchema,
  AnalyticsRawIncidentResponsesSchema,
  AnalyticsRawIncidentSchema,
  AnalyticsRawResponderIncidentsSchema,
  AnalyticsRawUserSchema,
  AnalyticsResponderFilterSchema,
  AnalyticsResponderMetricsSchema,
  AnalyticsUserFilterSchema,
  AnalyticsUserMetricsSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  postAnalyticsMetricsIncidentsAll: t.procedure
    .input(AnalyticsModelSchema)
    .output(
      type(
        type({
          'data?': type(
            type({
              'mean_assignment_count?': type('number.integer').describe(
                'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
              ),
              'mean_engaged_seconds?': type('number.integer').describe(
                'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
              ),
              'mean_engaged_user_count?': type('number.integer').describe(
                'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
              ),
              'mean_seconds_to_engage?': type('number.integer').describe(
                'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
              ),
              'mean_seconds_to_first_ack?': type('number.integer').describe(
                'Mean time between the start of an incident, and the first responder to acknowledge.',
              ),
              'mean_seconds_to_mobilize?': type('number.integer').describe(
                'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
              ),
              'mean_seconds_to_resolve?': type('number.integer').describe(
                'Mean time from when an incident was triggered until it was resolved.',
              ),
              'mean_user_defined_engaged_seconds?': type('number.integer').describe(
                'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
              ),
              'p50_seconds_to_first_ack?': type('number.integer').describe(
                'Median time between the start of an incident, and the first responder to acknowledge.',
              ),
              'p50_seconds_to_resolve?': type('number.integer').describe(
                'Median time from when an incident was triggered until it was resolved.',
              ),
              'p75_seconds_to_first_ack?': type('number.integer').describe(
                '75th percentile for the time between the start of an incident, and the first responder to acknowledge.',
              ),
              'p75_seconds_to_resolve?': type('number.integer').describe(
                '75th percentile for the time when an incident was triggered until it was resolved.',
              ),
              'p90_seconds_to_first_ack?': type('number.integer').describe(
                '90th percentile for the time between the start of an incident, and the first responder to acknowledge.',
              ),
              'p90_seconds_to_resolve?': type('number.integer').describe(
                '90th percentile for the time when an incident was triggered until it was resolved.',
              ),
              'p95_seconds_to_first_ack?': type('number.integer').describe(
                '95th percentile for the time between the start of an incident, and the first responder to acknowledge.',
              ),
              'p95_seconds_to_resolve?': type('number.integer').describe(
                '95th percentile for the time when an incident was triggered until it was resolved.',
              ),
              'range_start?': type('string').describe(
                'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
              ),
              'service_id?': type('string').describe(
                'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
              ),
              'service_name?': type('string').describe(
                'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
              ),
              'team_id?': type('string').describe(
                'ID of the team to which the incident was assigned. Not included when aggregating by all.',
              ),
              'team_name?': type('string').describe(
                'Name of the team to which the incident was assigned. Not included when aggregating by all.',
              ),
              'total_business_hour_interruptions?': type('number.integer').describe(
                'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
              ),
              'total_engaged_seconds?': type('number.integer').describe(
                'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
              ),
              'total_escalation_count?': type('number.integer').describe(
                'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
              ),
              'total_incident_count?': type('number.integer').describe(
                'The total number of incidents that were created.',
              ),
              'total_incidents_acknowledged?': type('number.integer').describe(
                'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
              ),
              'total_incidents_auto_resolved?': type('unknown').describe(
                'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
              ),
              'total_incidents_manual_escalated?': type('number.integer').describe(
                'The total count of incidents that were manually escalated.',
              ),
              'total_incidents_reassigned?': type('number.integer').describe(
                'The total count of incidents that were reassigned.',
              ),
              'total_incidents_timeout_escalated?': type('number.integer').describe(
                'The total count of incidents that were escalated due to timeouts.',
              ),
              'total_interruptions?': type('number.integer').describe(
                'Total number of unique interruptions.',
              ),
              'total_notifications?': type('number.integer').describe(
                'The total count of incident notifications sent via email, SMS, phone call and push.',
              ),
              'total_off_hour_interruptions?': type('number.integer').describe(
                'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
              ),
              'total_sleep_hour_interruptions?': type('number.integer').describe(
                'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
              ),
              'total_snoozed_seconds?': type('number.integer').describe(
                'Total number of seconds incidents were snoozed.',
              ),
              'total_user_defined_engaged_seconds?': type('number.integer').describe(
                'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
              ),
              'up_time_pct?': type('number').describe(
                'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
              ),
            }),
          ).array(),
        }),
      ).and(AnalyticsModelSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsEscalationPolicies: t.procedure
    .input(AnalyticsModelSchema)
    .output(
      type(type({ 'data?': type(AnalyticsIncidentMetricsEscalationPolicySchema).array() })).and(
        AnalyticsModelSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsEscalationPoliciesAll: t.procedure
    .input(AnalyticsModelSchema)
    .output(
      type(type({ 'data?': type(AnalyticsIncidentMetricsEscalationPolicySchema).array() })).and(
        AnalyticsModelSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsServices: t.procedure
    .input(AnalyticsModelSchema)
    .output(
      type(type({ 'data?': type(AnalyticsIncidentMetricsSchema).array() })).and(
        AnalyticsModelSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsServicesAll: t.procedure
    .input(AnalyticsModelSchema)
    .output(
      type(type({ 'data?': type(AnalyticsIncidentMetricsSchema).array() })).and(
        AnalyticsModelSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsTeams: t.procedure
    .input(AnalyticsModelSchema)
    .output(
      type(type({ 'data?': type(AnalyticsIncidentMetricsSchema).array() })).and(
        AnalyticsModelSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsIncidentsTeamsAll: t.procedure
    .input(AnalyticsModelSchema)
    .output(
      type(type({ 'data?': type(AnalyticsIncidentMetricsSchema).array() })).and(
        AnalyticsModelSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsPdAdvanceUsageFeatures: t.procedure
    .input(AnalyticsPdAdvanceUsageFilterSchema)
    .output(
      type(
        type({
          'data?': type(
            type({
              'feature_id?': type('string').describe('Which feature of PD Advance was used.'),
              'total_credits_used?': type('number.integer').describe(
                'How many credits were used by this feature.',
              ),
              'total_use_count?': type('number.integer').describe(
                'How many times this feature was used.',
              ),
              'total_proactive_credits_used?': type('number.integer').describe(
                'How many of the credits used were initiated by PD Advance rather than a user.',
              ),
              'total_proactive_use_count?': type('number.integer').describe(
                'How many times this feature was initiated by PD Advance rather than a user.',
              ),
            }),
          ).array(),
        }),
      ).and(AnalyticsPdAdvanceUsageFilterSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsRespondersAll: t.procedure
    .input(AnalyticsResponderFilterSchema)
    .output(
      type(type({ 'data?': type(AnalyticsResponderMetricsSchema).array() })).and(
        AnalyticsResponderFilterSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsRespondersTeams: t.procedure
    .input(AnalyticsResponderFilterSchema)
    .output(
      type(type({ 'data?': type(AnalyticsResponderMetricsSchema).array() })).and(
        AnalyticsResponderFilterSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsMetricsUsersAll: t.procedure
    .input(AnalyticsUserFilterSchema)
    .output(
      type({
        'data?': type(AnalyticsUserMetricsSchema).array(),
        'filters?': type({
          'created_at_start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The start of the date range used for filtering'),
          'created_at_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The end of the date range used for filtering'),
          'team_ids?': type('string[]').describe('The team IDs used for filtering'),
        }),
        'time_zone?': type('string').describe('The time zone used for the results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsRawIncidents: t.procedure
    .input(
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
    )
    .output(
      type({
        first: type('string').describe('Cursor to identify the first object in the response.'),
        last: type('string').describe('Cursor to identify the last object in the response.'),
        limit: type('number.integer').describe('Number of results to include in the batch.'),
        more: type('boolean').describe(
          'Indicates if there are more resources available than were returned.',
        ),
        order: type("'asc' | 'desc'").describe(
          'The order in which the results were sorted;  asc for ascending, desc for descending.',
        ),
        order_by: type("'created_at' | 'seconds_to_resolve' | 'updated_at'").describe(
          'The column that was used for ordering the results.',
        ),
        'filters?': type({
          'created_at_start?': type('string').describe(
            'The lower boundary for the created_at range filter applied to the results.',
          ),
          'created_at_end?': type('string').describe(
            'The upper boundary for the created_at range filter applied to the results.',
          ),
          'urgency?': type("'high' | 'low'").describe('The urgency filter applied to the results.'),
          'major?': type('boolean').describe(
            'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
          ),
          'team_ids?': type('string[]').describe('The team_ids filter applied to the results.'),
          'service_ids?': type('string[]').describe(
            'The service_ids filter applied to the results.',
          ),
          'priority_ids?': type('string[]')
            .and(type('unknown[] <= 5'))
            .describe('The priority_ids filter applied to the results.'),
          'priority_names?': type('string[]')
            .and(type('unknown[] <= 5'))
            .describe('The priority_names filter applied to the results.'),
          'incident_type_ids?': type('string[]').describe(
            'The incident_type_ids filter applied to the results.',
          ),
        }).describe('A collection of filters that were applied to the results.'),
        time_zone: type('string').describe('The time zone that the results are in.'),
        data: type(AnalyticsRawIncidentSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsRawIncidentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AnalyticsRawIncidentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsRawIncidentsIdResponses: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': type('number.integer > 0 & number.integer <= 1000').describe(
          'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
        ),
        'order?': type("'asc' | 'desc'").describe(
          'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
        ),
        'order_by?': type("'requested_at'").describe('The column to use for ordering the results.'),
        'time_zone?': type('string').describe('The time zone to use for the results.'),
      }),
    )
    .output(
      type({
        'incident_id?': type('string').describe('The Incident ID passed into the request.'),
        'limit?': type('number.integer').describe('Number of results to include in the batch.'),
        'order?': type("'asc' | 'desc'").describe(
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        ),
        'order_by?': type("'requested_at'").describe(
          'The column that was used for ordering the results.',
        ),
        'time_zone?': type('string').describe('The time zone that the results are in.'),
        'responses?': type(AnalyticsRawIncidentResponsesSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsRawRespondersResponderIdIncidents: t.procedure
    .input(
      type({
        responder_id: 'string',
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
    )
    .output(
      type({
        'first?': type('string').describe('Cursor to identify the first object in the response.'),
        'last?': type('string').describe('Cursor to identify the last object in the response.'),
        'responder_id?': type('string').describe('The Responder ID passed into the request.'),
        'limit?': type('number.integer').describe('Number of results to include in the batch.'),
        'order?': type("'asc' | 'desc'").describe(
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        ),
        'order_by?': type("'incident_created_at'").describe(
          'The column that was used for ordering the results.',
        ),
        'time_zone?': type('string').describe('The time zone that the results are in.'),
        'filters?': type({
          'created_at_start?': type('string').describe(
            'The lower boundary for the created_at range filter applied to the results.',
          ),
          'created_at_end?': type('string').describe(
            'The upper boundary for the created_at range filter applied to the results.',
          ),
          'urgency?': type("'high' | 'low'").describe('The urgency filter applied to the results.'),
          'major?': type('boolean').describe(
            'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
          ),
          'team_ids?': type('string[]').describe('The team_ids filter applied to the results.'),
          'service_ids?': type('string[]').describe(
            'The service_ids filter applied to the results.',
          ),
          'priority_ids?': type('string[]')
            .and(type('unknown[] <= 5'))
            .describe('The priority_ids filter applied to the results.'),
          'priority_names?': type('string[]')
            .and(type('unknown[] <= 5'))
            .describe('The priority_names filter applied to the results.'),
          'incident_type_ids?': type('string[]').describe(
            'The incident_type_ids filter applied to the results.',
          ),
        }).describe('A collection of filters that were applied to the results.'),
        'data?': type(AnalyticsRawResponderIncidentsSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsRawUsers: t.procedure
    .input(AnalyticsUserFilterSchema)
    .output(
      type({
        'first?': type('string').describe('Cursor to identify the first object in the response.'),
        'last?': type('string').describe('Cursor to identify the last object in the response.'),
        'limit?': type('number.integer').describe('Number of results to include in the batch.'),
        'more?': type('boolean').describe(
          'Indicates if there are more resources available than were returned.',
        ),
        'order?': type("'asc' | 'desc'").describe(
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        ),
        'order_by?': type('string').describe('The column that was used for ordering the results.'),
        'filters?': type({
          'created_at_start?': type('string').describe(
            'The lower boundary for the created_at range filter applied to the results.',
          ),
          'created_at_end?': type('string').describe(
            'The upper boundary for the created_at range filter applied to the results.',
          ),
          'team_ids?': type('string[]').describe('The team_ids filter applied to the results.'),
          'roles?': type('string[]').describe('The roles filter applied to the results.'),
        }).describe('A collection of filters that were applied to the results.'),
        'time_zone?': type('string').describe('The time zone that the results are in.'),
        'data?': type(AnalyticsRawUserSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
