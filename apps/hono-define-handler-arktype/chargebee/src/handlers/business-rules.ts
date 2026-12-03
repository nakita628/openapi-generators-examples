import { Hono } from 'hono'
import {
  postBusinessRulesApplyRulesHandler,
  postBusinessRulesBusinessRuleIdDeleteDraftHandler,
  postBusinessRulesBusinessRuleIdReleaseHandler,
  postBusinessRulesBusinessRuleIdActivateHandler,
  getBusinessRulesBusinessRuleIdDraftHandler,
  postBusinessRulesBusinessRuleIdDraftHandler,
  postBusinessRulesBusinessRuleIdDeleteHandler,
  postBusinessRulesBusinessRuleIdDeactivateHandler,
  getBusinessRulesBusinessRuleIdHandler,
  getBusinessRulesHandler,
  postBusinessRulesHandler,
} from '../routes'

export const businessRulesHandler = new Hono()
  .post(
    '/business_rules/apply_rules',
    postBusinessRulesApplyRulesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rules/:business-rule-id/delete_draft',
    postBusinessRulesBusinessRuleIdDeleteDraftHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rules/:business-rule-id/release',
    postBusinessRulesBusinessRuleIdReleaseHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rules/:business-rule-id/activate',
    postBusinessRulesBusinessRuleIdActivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_rules/:business-rule-id/draft',
    getBusinessRulesBusinessRuleIdDraftHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rules/:business-rule-id/draft',
    postBusinessRulesBusinessRuleIdDraftHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rules/:business-rule-id/delete',
    postBusinessRulesBusinessRuleIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rules/:business-rule-id/deactivate',
    postBusinessRulesBusinessRuleIdDeactivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_rules/:business-rule-id',
    getBusinessRulesBusinessRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_rules',
    getBusinessRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_rules',
    postBusinessRulesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
