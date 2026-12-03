import { Hono } from 'hono'
import {
  getSipRulesHandler,
  postSipRulesHandler,
  getSipRulesSipRuleIdHandler,
  putSipRulesSipRuleIdHandler,
  deleteSipRulesSipRuleIdHandler,
} from '../routes'

export const sipRulesHandler = new Hono()
  .get(
    '/sip-rules',
    getSipRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sip-rules',
    postSipRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sip-rules/:sipRuleId',
    getSipRulesSipRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sip-rules/:sipRuleId',
    putSipRulesSipRuleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sip-rules/:sipRuleId',
    deleteSipRulesSipRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
