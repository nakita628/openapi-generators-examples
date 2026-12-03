import { Hono } from 'hono'
import {
  getBusinessRulesetsBusinessRulesetIdHandler,
  postBusinessRulesetsBusinessRulesetIdHandler,
  postBusinessRulesetsBusinessRulesetIdRemoveRulesHandler,
  postBusinessRulesetsBusinessRulesetIdDeleteHandler,
  postBusinessRulesetsBusinessRulesetIdDeactivateHandler,
  getBusinessRulesetsBusinessRulesetIdRulesHandler,
  getBusinessRulesetsHandler,
  postBusinessRulesetsHandler,
  postBusinessRulesetsBusinessRulesetIdActivateHandler,
  postBusinessRulesetsBusinessRulesetIdAddRulesHandler,
} from '../routes'

export const businessRulesetsHandler = new Hono()
  .get(
    '/business_rulesets/:business-ruleset-id',
    getBusinessRulesetsBusinessRulesetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rulesets/:business-ruleset-id',
    postBusinessRulesetsBusinessRulesetIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rulesets/:business-ruleset-id/remove_rules',
    postBusinessRulesetsBusinessRulesetIdRemoveRulesHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/business_rulesets/:business-ruleset-id/delete',
    postBusinessRulesetsBusinessRulesetIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rulesets/:business-ruleset-id/deactivate',
    postBusinessRulesetsBusinessRulesetIdDeactivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_rulesets/:business-ruleset-id/rules',
    getBusinessRulesetsBusinessRulesetIdRulesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_rulesets',
    getBusinessRulesetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rulesets',
    postBusinessRulesetsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rulesets/:business-ruleset-id/activate',
    postBusinessRulesetsBusinessRulesetIdActivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rulesets/:business-ruleset-id/add_rules',
    postBusinessRulesetsBusinessRulesetIdAddRulesHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
