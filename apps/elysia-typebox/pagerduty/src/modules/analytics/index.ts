import { Elysia } from 'elysia'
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
  AnalyticsUserFilterSchema,
  AnalyticsUserFilterConditionsSchema,
  AnalyticsUserMetricsSchema,
} from '../../components/schemas'
import { AnalyticsModel } from './model'

export const analytics = new Elysia()
  .model({
    AnalyticsIncidentMetrics: AnalyticsIncidentMetricsSchema,
    AnalyticsIncidentMetricsEscalationPolicy: AnalyticsIncidentMetricsEscalationPolicySchema,
    AnalyticsModel: AnalyticsModelSchema,
    AnalyticsPdAdvanceUsageFilter: AnalyticsPdAdvanceUsageFilterSchema,
    AnalyticsRawIncident: AnalyticsRawIncidentSchema,
    AnalyticsRawIncidentResponses: AnalyticsRawIncidentResponsesSchema,
    AnalyticsRawResponderIncidents: AnalyticsRawResponderIncidentsSchema,
    AnalyticsRawUser: AnalyticsRawUserSchema,
    AnalyticsResponderFilter: AnalyticsResponderFilterSchema,
    AnalyticsResponderMetrics: AnalyticsResponderMetricsSchema,
    AnalyticsUserFilter: AnalyticsUserFilterSchema,
    AnalyticsUserFilterConditions: AnalyticsUserFilterConditionsSchema,
    AnalyticsUserMetrics: AnalyticsUserMetricsSchema,
  })
  .post('/analytics/metrics/incidents/all', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsMetricsIncidentsAllHeaders,
    body: 'AnalyticsModel',
    response: {
      200: AnalyticsModel.getAnalyticsMetricsIncidentsAllResponse200,
      400: AnalyticsModel.getAnalyticsMetricsIncidentsAllResponse400,
      429: AnalyticsModel.getAnalyticsMetricsIncidentsAllResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get aggregated incident data',
      description:
        'Provides aggregated enriched metrics for incidents.\n\nThe provided metrics are aggregated by day, week, month using the aggregate_unit parameter, or for the entire period if no aggregate_unit is provided.\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsMetricsIncidentsAll',
    },
  })
  .post('/analytics/metrics/incidents/escalation_policies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsMetricsIncidentsEscalationPolicyHeaders,
    body: 'AnalyticsModel',
    response: {
      200: AnalyticsModel.getAnalyticsMetricsIncidentsEscalationPolicyResponse200,
      400: AnalyticsModel.getAnalyticsMetricsIncidentsEscalationPolicyResponse400,
      429: AnalyticsModel.getAnalyticsMetricsIncidentsEscalationPolicyResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get aggregated escalation policy data',
      description:
        'Provides aggregated metrics for incidents aggregated into units of time by escalation policy.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#escalation-policy-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsMetricsIncidentsEscalationPolicy',
    },
  })
  .post('/analytics/metrics/incidents/escalation_policies/all', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsMetricsIncidentsEscalationPolicyAllHeaders,
    body: 'AnalyticsModel',
    response: {
      200: AnalyticsModel.getAnalyticsMetricsIncidentsEscalationPolicyAllResponse200,
      400: AnalyticsModel.getAnalyticsMetricsIncidentsEscalationPolicyAllResponse400,
      429: AnalyticsModel.getAnalyticsMetricsIncidentsEscalationPolicyAllResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get aggregated metrics for all escalation policies',
      description:
        'Provides aggregated metrics across all escalation policies.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#escalation-policy-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsMetricsIncidentsEscalationPolicyAll',
    },
  })
  .post('/analytics/metrics/incidents/services', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsMetricsIncidentsServiceHeaders,
    body: 'AnalyticsModel',
    response: {
      200: AnalyticsModel.getAnalyticsMetricsIncidentsServiceResponse200,
      400: AnalyticsModel.getAnalyticsMetricsIncidentsServiceResponse400,
      429: AnalyticsModel.getAnalyticsMetricsIncidentsServiceResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get aggregated service data',
      description:
        "Provides aggregated metrics for incidents aggregated into units of time by service.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#services-list).\nData can be aggregated by day, week or month in addition to by service, or provided just as a collection of aggregates for each service in the dataset for the entire period.  If a unit is provided, each row in the returned dataset will include a 'range_start' timestamp.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n",
      operationId: 'getAnalyticsMetricsIncidentsService',
    },
  })
  .post('/analytics/metrics/incidents/services/all', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsMetricsIncidentsServiceAllHeaders,
    body: 'AnalyticsModel',
    response: {
      200: AnalyticsModel.getAnalyticsMetricsIncidentsServiceAllResponse200,
      400: AnalyticsModel.getAnalyticsMetricsIncidentsServiceAllResponse400,
      429: AnalyticsModel.getAnalyticsMetricsIncidentsServiceAllResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get aggregated metrics for all services',
      description:
        'Provides aggregated metrics across all services.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#services-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsMetricsIncidentsServiceAll',
    },
  })
  .post('/analytics/metrics/incidents/teams', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsMetricsIncidentsTeamHeaders,
    body: 'AnalyticsModel',
    response: {
      200: AnalyticsModel.getAnalyticsMetricsIncidentsTeamResponse200,
      400: AnalyticsModel.getAnalyticsMetricsIncidentsTeamResponse400,
      429: AnalyticsModel.getAnalyticsMetricsIncidentsTeamResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get aggregated team data',
      description:
        "Provides aggregated metrics for incidents aggregated into units of time by team.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#teams-list).\nData can be aggregated by day, week or month in addition to by team, or provided just as a collection of aggregates for each team in the dataset for the entire period.  If a unit is provided, each row in the returned dataset will include a 'range_start' timestamp.\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n",
      operationId: 'getAnalyticsMetricsIncidentsTeam',
    },
  })
  .post('/analytics/metrics/incidents/teams/all', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsMetricsIncidentsTeamAllHeaders,
    body: 'AnalyticsModel',
    response: {
      200: AnalyticsModel.getAnalyticsMetricsIncidentsTeamAllResponse200,
      400: AnalyticsModel.getAnalyticsMetricsIncidentsTeamAllResponse400,
      429: AnalyticsModel.getAnalyticsMetricsIncidentsTeamAllResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get aggregated metrics for all teams',
      description:
        'Provides aggregated metrics across all teams.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#teams-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsMetricsIncidentsTeamAll',
    },
  })
  .post('/analytics/metrics/pd_advance_usage/features', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsMetricsPdAdvanceUsageFeaturesHeaders,
    body: 'AnalyticsPdAdvanceUsageFilter',
    response: {
      200: AnalyticsModel.getAnalyticsMetricsPdAdvanceUsageFeaturesResponse200,
      400: AnalyticsModel.getAnalyticsMetricsPdAdvanceUsageFeaturesResponse400,
      429: AnalyticsModel.getAnalyticsMetricsPdAdvanceUsageFeaturesResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get aggregated PD Advance usage data',
      description:
        'Provides aggregated metrics for the usage of PD Advance.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsMetricsPdAdvanceUsageFeatures',
    },
  })
  .post('/analytics/metrics/responders/all', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsMetricsRespondersAllHeaders,
    body: 'AnalyticsResponderFilter',
    response: {
      200: AnalyticsModel.getAnalyticsMetricsRespondersAllResponse200,
      400: AnalyticsModel.getAnalyticsMetricsRespondersAllResponse400,
      429: AnalyticsModel.getAnalyticsMetricsRespondersAllResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get aggregated metrics for all responders',
      description:
        'Provides aggregated incident metrics for all selected responders.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#responders-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsMetricsRespondersAll',
    },
  })
  .post('/analytics/metrics/responders/teams', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsMetricsRespondersTeamHeaders,
    body: 'AnalyticsResponderFilter',
    response: {
      200: AnalyticsModel.getAnalyticsMetricsRespondersTeamResponse200,
      400: AnalyticsModel.getAnalyticsMetricsRespondersTeamResponse400,
      429: AnalyticsModel.getAnalyticsMetricsRespondersTeamResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get responder data aggregated by team',
      description:
        'Provides incident metrics aggregated by responder.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#responders-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsMetricsRespondersTeam',
    },
  })
  .post('/analytics/metrics/users/all', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsMetricsUsersAllHeaders,
    body: 'AnalyticsUserFilter',
    response: {
      200: AnalyticsModel.getAnalyticsMetricsUsersAllResponse200,
      400: AnalyticsModel.getAnalyticsMetricsUsersAllResponse400,
      429: AnalyticsModel.getAnalyticsMetricsUsersAllResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get aggregated metrics for all users',
      description:
        'Provides aggregated metrics across all users within their account. This endpoint provides summary statistics about user activity and performance.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsMetricsUsersAll',
    },
  })
  .post('/analytics/raw/incidents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsIncidentsHeaders,
    body: AnalyticsModel.getAnalyticsIncidentsBody,
    response: {
      200: AnalyticsModel.getAnalyticsIncidentsResponse200,
      400: AnalyticsModel.getAnalyticsIncidentsResponse400,
      429: AnalyticsModel.getAnalyticsIncidentsResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get raw data - multiple incidents',
      description:
        'Provides enriched incident data and metrics for multiple incidents.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsIncidents',
    },
  })
  .get('/analytics/raw/incidents/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.getAnalyticsIncidentsByIdParams,
    headers: AnalyticsModel.getAnalyticsIncidentsByIdHeaders,
    response: {
      200: 'AnalyticsRawIncident',
      404: AnalyticsModel.getAnalyticsIncidentsByIdResponse404,
      429: AnalyticsModel.getAnalyticsIncidentsByIdResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get raw data - single incident',
      description:
        'Provides enriched incident data and metrics for a single incident.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.read`\n',
      operationId: 'getAnalyticsIncidentsById',
    },
  })
  .get('/analytics/raw/incidents/:id/responses', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.getAnalyticsIncidentResponsesByIdParams,
    headers: AnalyticsModel.getAnalyticsIncidentResponsesByIdHeaders,
    body: AnalyticsModel.getAnalyticsIncidentResponsesByIdBody,
    response: {
      200: AnalyticsModel.getAnalyticsIncidentResponsesByIdResponse200,
      404: AnalyticsModel.getAnalyticsIncidentResponsesByIdResponse404,
      429: AnalyticsModel.getAnalyticsIncidentResponsesByIdResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get raw responses from a single incident',
      description:
        'Provides enriched responder data for a single incident.\n\nExample metrics include Time to Respond, Responder Type, and Response Status. See metric definitions below.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\nScoped OAuth requires: `analytics.read`\n',
      operationId: 'getAnalyticsIncidentResponsesById',
    },
  })
  .post('/analytics/raw/responders/:responder_id/incidents', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.getAnalyticsResponderIncidentsParams,
    headers: AnalyticsModel.getAnalyticsResponderIncidentsHeaders,
    body: AnalyticsModel.getAnalyticsResponderIncidentsBody,
    response: {
      200: AnalyticsModel.getAnalyticsResponderIncidentsResponse200,
      404: AnalyticsModel.getAnalyticsResponderIncidentsResponse404,
      429: AnalyticsModel.getAnalyticsResponderIncidentsResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get raw incidents for a single responder_id',
      description:
        'Provides enriched incident data and metrics for a specific responder.\n\nExample metrics include Mean Seconds to Resolve, Mean Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsResponderIncidents',
    },
  })
  .post('/analytics/raw/users', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyticsModel.getAnalyticsUsersHeaders,
    body: 'AnalyticsUserFilter',
    response: {
      200: AnalyticsModel.getAnalyticsUsersResponse200,
      400: AnalyticsModel.getAnalyticsUsersResponse400,
      429: AnalyticsModel.getAnalyticsUsersResponse429,
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get raw user analytics data',
      description:
        'Allows users to retrieve a raw list of user analytics data within their account. This endpoint provides detailed data about user activity and account configuration.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      operationId: 'getAnalyticsUsers',
    },
  })
