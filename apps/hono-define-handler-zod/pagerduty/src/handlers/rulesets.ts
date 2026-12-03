import { Hono } from 'hono'
import {
  getRulesetsHandler,
  postRulesetsHandler,
  getRulesetsIdHandler,
  putRulesetsIdHandler,
  deleteRulesetsIdHandler,
  getRulesetsIdRulesHandler,
  postRulesetsIdRulesHandler,
  getRulesetsIdRulesRuleIdHandler,
  putRulesetsIdRulesRuleIdHandler,
  deleteRulesetsIdRulesRuleIdHandler,
} from '../routes'

export const rulesetsHandler = new Hono()
  .get(
    '/rulesets',
    getRulesetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rulesets',
    postRulesetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rulesets/:id',
    getRulesetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rulesets/:id',
    putRulesetsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rulesets/:id',
    deleteRulesetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rulesets/:id/rules',
    getRulesetsIdRulesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rulesets/:id/rules',
    postRulesetsIdRulesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rulesets/:id/rules/:rule_id',
    getRulesetsIdRulesRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rulesets/:id/rules/:rule_id',
    putRulesetsIdRulesRuleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rulesets/:id/rules/:rule_id',
    deleteRulesetsIdRulesRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
