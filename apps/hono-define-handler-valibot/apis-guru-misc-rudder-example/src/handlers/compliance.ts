import { Hono } from 'hono'
import {
  getComplianceHandler,
  getComplianceNodesHandler,
  getComplianceNodesNodeIdHandler,
  getComplianceRulesHandler,
  getComplianceRulesRuleIdHandler,
} from '../routes'

export const complianceHandler = new Hono()
  .get(
    '/compliance',
    getComplianceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/compliance/nodes',
    getComplianceNodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/compliance/nodes/:nodeId',
    getComplianceNodesNodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/compliance/rules',
    getComplianceRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/compliance/rules/:ruleId',
    getComplianceRulesRuleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
