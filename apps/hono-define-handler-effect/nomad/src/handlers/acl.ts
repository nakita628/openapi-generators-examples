import { Hono } from 'hono'
import {
  postAclBootstrapHandler,
  getAclPoliciesHandler,
  getAclPolicyPolicyNameHandler,
  postAclPolicyPolicyNameHandler,
  deleteAclPolicyPolicyNameHandler,
  getAclTokenHandler,
  getAclTokenTokenAccessorHandler,
  postAclTokenTokenAccessorHandler,
  deleteAclTokenTokenAccessorHandler,
  postAclTokenOnetimeHandler,
  postAclTokenOnetimeExchangeHandler,
  getAclTokensHandler,
} from '../routes'

export const aclHandler = new Hono()
  .post(
    '/acl/bootstrap',
    postAclBootstrapHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/acl/policies',
    getAclPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/acl/policy/:policyName',
    getAclPolicyPolicyNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/acl/policy/:policyName',
    postAclPolicyPolicyNameHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/acl/policy/:policyName',
    deleteAclPolicyPolicyNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/acl/token',
    getAclTokenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/acl/token/:tokenAccessor',
    getAclTokenTokenAccessorHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/acl/token/:tokenAccessor',
    postAclTokenTokenAccessorHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/acl/token/:tokenAccessor',
    deleteAclTokenTokenAccessorHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/acl/token/onetime',
    postAclTokenOnetimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/acl/token/onetime/exchange',
    postAclTokenOnetimeExchangeHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/acl/tokens',
    getAclTokensHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
