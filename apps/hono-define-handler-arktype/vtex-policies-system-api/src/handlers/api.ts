import { Hono } from 'hono'
import {
  postApiPolicyEngineEvaluateHandler,
  getApiPolicyEnginePoliciesHandler,
  getApiPolicyEnginePoliciesIdHandler,
  putApiPolicyEnginePoliciesIdHandler,
  postApiPolicyEnginePoliciesIdHandler,
  deleteApiPolicyEnginePoliciesIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/policy-engine/evaluate',
    postApiPolicyEngineEvaluateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/policy-engine/policies',
    getApiPolicyEnginePoliciesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/policy-engine/policies/:id',
    getApiPolicyEnginePoliciesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/policy-engine/policies/:id',
    putApiPolicyEnginePoliciesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/policy-engine/policies/:id',
    postApiPolicyEnginePoliciesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/policy-engine/policies/:id',
    deleteApiPolicyEnginePoliciesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
