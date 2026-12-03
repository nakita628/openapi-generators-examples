import { Hono } from 'hono'
import {
  getQueryRulesRulesetIdRuleRuleIdHandler,
  putQueryRulesRulesetIdRuleRuleIdHandler,
  deleteQueryRulesRulesetIdRuleRuleIdHandler,
  getQueryRulesRulesetIdHandler,
  putQueryRulesRulesetIdHandler,
  deleteQueryRulesRulesetIdHandler,
  getQueryRulesHandler,
  postQueryRulesRulesetIdTestHandler,
} from '../routes'

export const queryRulesHandler = new Hono()
  .get(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    getQueryRulesRulesetIdRuleRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    putQueryRulesRulesetIdRuleRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    deleteQueryRulesRulesetIdRuleRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_query_rules/:ruleset_id',
    getQueryRulesRulesetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_query_rules/:ruleset_id',
    putQueryRulesRulesetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_query_rules/:ruleset_id',
    deleteQueryRulesRulesetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_query_rules',
    getQueryRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_query_rules/:ruleset_id/_test',
    postQueryRulesRulesetIdTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
