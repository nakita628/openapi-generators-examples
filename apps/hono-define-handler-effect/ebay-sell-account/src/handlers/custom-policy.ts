import { Hono } from 'hono'
import {
  getCustomPolicyIndexHandler,
  postCustomPolicyIndexHandler,
  getCustomPolicyCustomPolicyIdHandler,
  putCustomPolicyCustomPolicyIdHandler,
} from '../routes'

export const customPolicyHandler = new Hono()
  .get(
    '/custom_policy/',
    getCustomPolicyIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custom_policy/',
    postCustomPolicyIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/custom_policy/:custom_policy_id',
    getCustomPolicyCustomPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/custom_policy/:custom_policy_id',
    putCustomPolicyCustomPolicyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
