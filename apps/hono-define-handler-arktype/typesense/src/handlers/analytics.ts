import { Hono } from 'hono'
import {
  getAnalyticsEventsHandler,
  postAnalyticsEventsHandler,
  postAnalyticsFlushHandler,
  getAnalyticsStatusHandler,
  getAnalyticsRulesHandler,
  postAnalyticsRulesHandler,
  getAnalyticsRulesRuleNameHandler,
  putAnalyticsRulesRuleNameHandler,
  deleteAnalyticsRulesRuleNameHandler,
} from '../routes'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/events',
    getAnalyticsEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/events',
    postAnalyticsEventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/flush',
    postAnalyticsFlushHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/status',
    getAnalyticsStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/rules',
    getAnalyticsRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analytics/rules',
    postAnalyticsRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analytics/rules/:ruleName',
    getAnalyticsRulesRuleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/analytics/rules/:ruleName',
    putAnalyticsRulesRuleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/analytics/rules/:ruleName',
    deleteAnalyticsRulesRuleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
