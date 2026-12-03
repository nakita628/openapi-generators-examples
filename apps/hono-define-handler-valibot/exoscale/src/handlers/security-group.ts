import { Hono } from 'hono'
import {
  deleteSecurityGroupIdRulesRuleIdHandler,
  getSecurityGroupHandler,
  postSecurityGroupHandler,
  getSecurityGroupIdHandler,
  deleteSecurityGroupIdHandler,
  putSecurityGroupIdAttachHandler,
  postSecurityGroupIdRulesHandler,
  putSecurityGroupIdRemoveSourceHandler,
  putSecurityGroupIdDetachHandler,
  putSecurityGroupIdAddSourceHandler,
} from '../routes'

export const securityGroupHandler = new Hono()
  .delete(
    '/security-group/:id/rules/:rule-id',
    deleteSecurityGroupIdRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/security-group',
    getSecurityGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/security-group',
    postSecurityGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/security-group/:id',
    getSecurityGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/security-group/:id',
    deleteSecurityGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/security-group/:id:attach',
    putSecurityGroupIdAttachHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/security-group/:id/rules',
    postSecurityGroupIdRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/security-group/:id:remove-source',
    putSecurityGroupIdRemoveSourceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/security-group/:id:detach',
    putSecurityGroupIdDetachHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/security-group/:id:add-source',
    putSecurityGroupIdAddSourceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
