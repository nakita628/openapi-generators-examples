import { Hono } from 'hono'
import {
  getPoliciesIdHandler,
  putPoliciesIdHandler,
  deletePoliciesIdHandler,
  patchPoliciesIdHandler,
  getPoliciesHandler,
  postPoliciesHandler,
} from '../routes'

export const policiesHandler = new Hono()
  .get(
    '/policies/:id',
    getPoliciesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/policies/:id',
    putPoliciesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/policies/:id',
    deletePoliciesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/policies/:id',
    patchPoliciesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/policies',
    getPoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/policies',
    postPoliciesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
