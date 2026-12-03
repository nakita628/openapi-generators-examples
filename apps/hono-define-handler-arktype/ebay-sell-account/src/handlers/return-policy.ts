import { Hono } from 'hono'
import {
  getReturnPolicyHandler,
  postReturnPolicyHandler,
  getReturnPolicyGetByPolicyNameHandler,
  getReturnPolicyReturnPolicyIdHandler,
  putReturnPolicyReturnPolicyIdHandler,
  deleteReturnPolicyReturnPolicyIdHandler,
} from '../routes'

export const returnPolicyHandler = new Hono()
  .get(
    '/return_policy',
    getReturnPolicyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/return_policy',
    postReturnPolicyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/return_policy/get_by_policy_name',
    getReturnPolicyGetByPolicyNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/return_policy/:return_policy_id',
    getReturnPolicyReturnPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/return_policy/:return_policy_id',
    putReturnPolicyReturnPolicyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/return_policy/:return_policy_id',
    deleteReturnPolicyReturnPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
