import { Hono } from 'hono'
import {
  getRuleConfigHandler,
  postRuleConfigRuleEntityIndexHandler,
  postRuleConfigRuleEntityDocumentIdHandler,
  postRuleConfigWhereToSearchDocumentIdHandler,
  getRuleConfigScopeHandler,
  deleteRuleConfigScopeHandler,
  patchRuleConfigScopeHandler,
} from '../routes'

export const ruleConfigHandler = new Hono()
  .get(
    '/rule_config',
    getRuleConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rule_config/rule_entity/',
    postRuleConfigRuleEntityIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rule_config/rule_entity/:document_id',
    postRuleConfigRuleEntityDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rule_config/where_to_search/:document_id',
    postRuleConfigWhereToSearchDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rule_config/:scope',
    getRuleConfigScopeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rule_config/:scope',
    deleteRuleConfigScopeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/rule_config/:scope',
    patchRuleConfigScopeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
