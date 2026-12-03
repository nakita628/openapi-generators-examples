import { Hono } from 'hono'
import {
  getRulesHandler,
  putRulesHandler,
  putRulesCategoriesHandler,
  getRulesCategoriesRuleCategoryIdHandler,
  postRulesCategoriesRuleCategoryIdHandler,
  deleteRulesCategoriesRuleCategoryIdHandler,
  getRulesTreeHandler,
  getRulesRuleIdHandler,
  postRulesRuleIdHandler,
  deleteRulesRuleIdHandler,
} from '../routes'

export const rulesHandler = new Hono()
  .get(
    '/rules',
    getRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rules',
    putRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rules/categories',
    putRulesCategoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rules/categories/:ruleCategoryId',
    getRulesCategoriesRuleCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rules/categories/:ruleCategoryId',
    postRulesCategoriesRuleCategoryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rules/categories/:ruleCategoryId',
    deleteRulesCategoriesRuleCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rules/tree',
    getRulesTreeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rules/:ruleId',
    getRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rules/:ruleId',
    postRulesRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rules/:ruleId',
    deleteRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
