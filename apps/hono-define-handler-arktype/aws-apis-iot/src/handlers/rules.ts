import { Hono } from 'hono'
import {
  getRulesRuleNameHandler,
  postRulesRuleNameHandler,
  deleteRulesRuleNameHandler,
  patchRulesRuleNameHandler,
  postRulesRuleNameDisableHandler,
  postRulesRuleNameEnableHandler,
  getRulesHandler,
} from '../routes'

export const rulesHandler = new Hono()
  .get(
    '/rules/:ruleName',
    getRulesRuleNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rules/:ruleName',
    postRulesRuleNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rules/:ruleName',
    deleteRulesRuleNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rules/:ruleName',
    patchRulesRuleNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rules/:ruleName/disable',
    postRulesRuleNameDisableHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rules/:ruleName/enable',
    postRulesRuleNameEnableHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rules',
    getRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
