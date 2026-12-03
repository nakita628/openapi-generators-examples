import { Hono } from 'hono'
import {
  getRequestsGrantRequestsIndexHandler,
  postRequestsGrantRequestsIndexHandler,
  getRequestsGrantRequestsUuidIndexHandler,
  deleteRequestsGrantRequestsUuidIndexHandler,
  patchRequestsGrantRequestsUuidFulfillIndexHandler,
  deleteRequestsGrantRequestsUuidRevokeIndexHandler,
  postRequestsGrantRequestsAgentIndexHandler,
  getRequestsGrantRequestsPendingReviewIndexHandler,
  getRequestsRuleBindingsIndexHandler,
  postRequestsRuleBindingsIndexHandler,
  getRequestsRuleBindingsUuidIndexHandler,
  putRequestsRuleBindingsUuidIndexHandler,
  deleteRequestsRuleBindingsUuidIndexHandler,
  patchRequestsRuleBindingsUuidIndexHandler,
  getRequestsRuleBindingsUuidUsedByIndexHandler,
  getRequestsRuleChildBindingsIndexHandler,
  postRequestsRuleChildBindingsIndexHandler,
  getRequestsRuleChildBindingsUuidIndexHandler,
  putRequestsRuleChildBindingsUuidIndexHandler,
  deleteRequestsRuleChildBindingsUuidIndexHandler,
  patchRequestsRuleChildBindingsUuidIndexHandler,
  getRequestsRuleChildBindingsUuidUsedByIndexHandler,
  getRequestsRulesIndexHandler,
  postRequestsRulesIndexHandler,
  getRequestsRulesUuidIndexHandler,
  putRequestsRulesUuidIndexHandler,
  deleteRequestsRulesUuidIndexHandler,
  patchRequestsRulesUuidIndexHandler,
  getRequestsRulesUuidUsedByIndexHandler,
} from '../routes'

export const requestsHandler = new Hono()
  .get(
    '/requests/grant-requests/',
    getRequestsGrantRequestsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/requests/grant-requests/',
    postRequestsGrantRequestsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/grant-requests/:uuid/',
    getRequestsGrantRequestsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/requests/grant-requests/:uuid/',
    deleteRequestsGrantRequestsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/requests/grant-requests/:uuid/fulfill/',
    patchRequestsGrantRequestsUuidFulfillIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/requests/grant-requests/:uuid/revoke/',
    deleteRequestsGrantRequestsUuidRevokeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/requests/grant-requests/agent/',
    postRequestsGrantRequestsAgentIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/grant-requests/pending_review/',
    getRequestsGrantRequestsPendingReviewIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/rule-bindings/',
    getRequestsRuleBindingsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/requests/rule-bindings/',
    postRequestsRuleBindingsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/rule-bindings/:uuid/',
    getRequestsRuleBindingsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/requests/rule-bindings/:uuid/',
    putRequestsRuleBindingsUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/requests/rule-bindings/:uuid/',
    deleteRequestsRuleBindingsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/requests/rule-bindings/:uuid/',
    patchRequestsRuleBindingsUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/rule-bindings/:uuid/used_by/',
    getRequestsRuleBindingsUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/rule-child-bindings/',
    getRequestsRuleChildBindingsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/requests/rule-child-bindings/',
    postRequestsRuleChildBindingsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/rule-child-bindings/:uuid/',
    getRequestsRuleChildBindingsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/requests/rule-child-bindings/:uuid/',
    putRequestsRuleChildBindingsUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/requests/rule-child-bindings/:uuid/',
    deleteRequestsRuleChildBindingsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/requests/rule-child-bindings/:uuid/',
    patchRequestsRuleChildBindingsUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/rule-child-bindings/:uuid/used_by/',
    getRequestsRuleChildBindingsUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/rules/',
    getRequestsRulesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/requests/rules/',
    postRequestsRulesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/rules/:uuid/',
    getRequestsRulesUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/requests/rules/:uuid/',
    putRequestsRulesUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/requests/rules/:uuid/',
    deleteRequestsRulesUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/requests/rules/:uuid/',
    patchRequestsRulesUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/rules/:uuid/used_by/',
    getRequestsRulesUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
