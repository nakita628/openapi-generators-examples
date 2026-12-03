import { Hono } from 'hono'
import {
  getRulesInstanceIdHandler,
  postRulesInstanceIdHandler,
  getRulesInstanceIdRuleIdHandler,
  putRulesInstanceIdRuleIdHandler,
  deleteRulesInstanceIdRuleIdHandler,
} from '../routes'

export const rulesHandler = new Hono()
  .get(
    '/rules/:InstanceId',
    getRulesInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rules/:InstanceId',
    postRulesInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rules/:InstanceId/:RuleId',
    getRulesInstanceIdRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rules/:InstanceId/:RuleId',
    putRulesInstanceIdRuleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rules/:InstanceId/:RuleId',
    deleteRulesInstanceIdRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
