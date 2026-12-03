import { Hono } from 'hono'
import {
  getRulesV4Handler,
  postRulesV4Handler,
  deleteRulesV4Handler,
  getRulesV4HealthHandler,
  getRulesV4VersionHandler,
  getRulesV4RuleIdHandler,
  putRulesV4RuleIdHandler,
  deleteRulesV4RuleIdHandler,
} from '../routes'

export const rulesHandler = new Hono()
  .get(
    '/rules/v4',
    getRulesV4Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rules/v4',
    postRulesV4Handler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rules/v4',
    deleteRulesV4Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rules/v4/health',
    getRulesV4HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rules/v4/version',
    getRulesV4VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rules/v4/:ruleId',
    getRulesV4RuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rules/v4/:ruleId',
    putRulesV4RuleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rules/v4/:ruleId',
    deleteRulesV4RuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
