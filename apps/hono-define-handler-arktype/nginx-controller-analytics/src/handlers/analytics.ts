import { Hono } from 'hono'
import {
  getAnalyticsAlertsRulesHandler,
  postAnalyticsAlertsRulesHandler,
  getAnalyticsAlertsRulesAlertRuleNameHandler,
  putAnalyticsAlertsRulesAlertRuleNameHandler,
  deleteAnalyticsAlertsRulesAlertRuleNameHandler,
  getAnalyticsAlertsRulesAlertRuleNameAlertsHandler,
  getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdHandler,
  getAnalyticsCatalogsMetricsHandler,
  getAnalyticsCatalogsMetricsMetricNameHandler,
  getAnalyticsCatalogsDimensionsHandler,
  getAnalyticsCatalogsDimensionsDimensionNameHandler,
  getAnalyticsEventsHandler,
  getAnalyticsEventsIdHandler,
  getAnalyticsForwardersHandler,
  postAnalyticsForwardersHandler,
  getAnalyticsForwardersForwarderNameHandler,
  putAnalyticsForwardersForwarderNameHandler,
  deleteAnalyticsForwardersForwarderNameHandler,
  getAnalyticsMetricsHandler,
} from '../routes'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/alerts/rules',
    getAnalyticsAlertsRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/alerts/rules',
    postAnalyticsAlertsRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName',
    getAnalyticsAlertsRulesAlertRuleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/analytics/alerts/rules/:alertRuleName',
    putAnalyticsAlertsRulesAlertRuleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/analytics/alerts/rules/:alertRuleName',
    deleteAnalyticsAlertsRulesAlertRuleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts',
    getAnalyticsAlertsRulesAlertRuleNameAlertsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts/:alertId',
    getAnalyticsAlertsRulesAlertRuleNameAlertsAlertIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/catalogs/metrics',
    getAnalyticsCatalogsMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/catalogs/metrics/:metricName',
    getAnalyticsCatalogsMetricsMetricNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/catalogs/dimensions',
    getAnalyticsCatalogsDimensionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/catalogs/dimensions/:dimensionName',
    getAnalyticsCatalogsDimensionsDimensionNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/events',
    getAnalyticsEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/events/:id',
    getAnalyticsEventsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/forwarders',
    getAnalyticsForwardersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/forwarders',
    postAnalyticsForwardersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/forwarders/:forwarderName',
    getAnalyticsForwardersForwarderNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/analytics/forwarders/:forwarderName',
    putAnalyticsForwardersForwarderNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/analytics/forwarders/:forwarderName',
    deleteAnalyticsForwardersForwarderNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/metrics',
    getAnalyticsMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
