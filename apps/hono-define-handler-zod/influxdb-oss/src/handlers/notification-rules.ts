import { Hono } from 'hono'
import {
  getNotificationRulesHandler,
  postNotificationRulesHandler,
  getNotificationRulesRuleIDHandler,
  putNotificationRulesRuleIDHandler,
  deleteNotificationRulesRuleIDHandler,
  patchNotificationRulesRuleIDHandler,
  getNotificationRulesRuleIDLabelsHandler,
  postNotificationRulesRuleIDLabelsHandler,
  deleteNotificationRulesRuleIDLabelsLabelIDHandler,
  getNotificationRulesRuleIDQueryHandler,
} from '../routes'

export const notificationRulesHandler = new Hono()
  .get(
    '/notificationRules',
    getNotificationRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notificationRules',
    postNotificationRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notificationRules/:ruleID',
    getNotificationRulesRuleIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notificationRules/:ruleID',
    putNotificationRulesRuleIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notificationRules/:ruleID',
    deleteNotificationRulesRuleIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/notificationRules/:ruleID',
    patchNotificationRulesRuleIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notificationRules/:ruleID/labels',
    getNotificationRulesRuleIDLabelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notificationRules/:ruleID/labels',
    postNotificationRulesRuleIDLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notificationRules/:ruleID/labels/:labelID',
    deleteNotificationRulesRuleIDLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notificationRules/:ruleID/query',
    getNotificationRulesRuleIDQueryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
