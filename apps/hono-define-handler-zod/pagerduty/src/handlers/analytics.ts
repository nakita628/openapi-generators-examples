import { Hono } from 'hono'
import {
  postAnalyticsMetricsIncidentsAllHandler,
  postAnalyticsMetricsIncidentsEscalationPoliciesHandler,
  postAnalyticsMetricsIncidentsEscalationPoliciesAllHandler,
  postAnalyticsMetricsIncidentsServicesHandler,
  postAnalyticsMetricsIncidentsServicesAllHandler,
  postAnalyticsMetricsIncidentsTeamsHandler,
  postAnalyticsMetricsIncidentsTeamsAllHandler,
  postAnalyticsMetricsPdAdvanceUsageFeaturesHandler,
  postAnalyticsMetricsRespondersAllHandler,
  postAnalyticsMetricsRespondersTeamsHandler,
  postAnalyticsMetricsUsersAllHandler,
  postAnalyticsRawIncidentsHandler,
  getAnalyticsRawIncidentsIdHandler,
  getAnalyticsRawIncidentsIdResponsesHandler,
  postAnalyticsRawRespondersResponderIdIncidentsHandler,
  postAnalyticsRawUsersHandler,
} from '../routes'

export const analyticsHandler = new Hono()
  .post(
    '/analytics/metrics/incidents/all',
    postAnalyticsMetricsIncidentsAllHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies',
    postAnalyticsMetricsIncidentsEscalationPoliciesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/metrics/incidents/escalation_policies/all',
    postAnalyticsMetricsIncidentsEscalationPoliciesAllHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/metrics/incidents/services',
    postAnalyticsMetricsIncidentsServicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/metrics/incidents/services/all',
    postAnalyticsMetricsIncidentsServicesAllHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/metrics/incidents/teams',
    postAnalyticsMetricsIncidentsTeamsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/metrics/incidents/teams/all',
    postAnalyticsMetricsIncidentsTeamsAllHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/metrics/pd_advance_usage/features',
    postAnalyticsMetricsPdAdvanceUsageFeaturesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/metrics/responders/all',
    postAnalyticsMetricsRespondersAllHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/metrics/responders/teams',
    postAnalyticsMetricsRespondersTeamsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/metrics/users/all',
    postAnalyticsMetricsUsersAllHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/raw/incidents',
    postAnalyticsRawIncidentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/raw/incidents/:id',
    getAnalyticsRawIncidentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/raw/incidents/:id/responses',
    getAnalyticsRawIncidentsIdResponsesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/raw/responders/:responder_id/incidents',
    postAnalyticsRawRespondersResponderIdIncidentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/raw/users',
    postAnalyticsRawUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
