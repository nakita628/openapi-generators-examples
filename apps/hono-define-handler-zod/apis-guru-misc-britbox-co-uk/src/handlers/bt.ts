import { Hono } from 'hono'
import {
  getBtPlanTokenHandler,
  getBtPlansHandler,
  postBtTokenAssignHandler,
  getBtTokenValidateHandler,
} from '../routes'

export const btHandler = new Hono()
  .get(
    '/bt/plan/:token',
    getBtPlanTokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bt/plans',
    getBtPlansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bt/token/assign',
    postBtTokenAssignHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bt/token/validate',
    getBtTokenValidateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
