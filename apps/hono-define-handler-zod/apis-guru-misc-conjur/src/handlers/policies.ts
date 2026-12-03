import { Hono } from 'hono'
import {
  putPoliciesAccountPolicyIdentifierHandler,
  postPoliciesAccountPolicyIdentifierHandler,
  patchPoliciesAccountPolicyIdentifierHandler,
} from '../routes'

export const policiesHandler = new Hono()
  .put(
    '/policies/:account/policy/:identifier',
    putPoliciesAccountPolicyIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies/:account/policy/:identifier',
    postPoliciesAccountPolicyIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/:account/policy/:identifier',
    patchPoliciesAccountPolicyIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
