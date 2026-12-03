import { Hono } from 'hono'
import {
  getV2NameHandler,
  deleteV2NameHandler,
  patchV2NameHandler,
  getV2NameGetEffectivePolicyHandler,
  getV2ParentConstraintsHandler,
  getV2ParentCustomConstraintsHandler,
  postV2ParentCustomConstraintsHandler,
  getV2ParentPoliciesHandler,
  postV2ParentPoliciesHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:name',
    deleteV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:name',
    patchV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name:getEffectivePolicy',
    getV2NameGetEffectivePolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/constraints',
    getV2ParentConstraintsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/customConstraints',
    getV2ParentCustomConstraintsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/customConstraints',
    postV2ParentCustomConstraintsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/policies',
    getV2ParentPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/policies',
    postV2ParentPoliciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
