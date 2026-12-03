import { Hono } from 'hono'
import {
  getFulfillmentPolicyHandler,
  postFulfillmentPolicyIndexHandler,
  getFulfillmentPolicyGetByPolicyNameHandler,
  getFulfillmentPolicyFulfillmentPolicyIdHandler,
  putFulfillmentPolicyFulfillmentPolicyIdHandler,
  deleteFulfillmentPolicyFulfillmentPolicyIdHandler,
} from '../routes'

export const fulfillmentPolicyHandler = new Hono()
  .get(
    '/fulfillment_policy',
    getFulfillmentPolicyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fulfillment_policy/',
    postFulfillmentPolicyIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fulfillment_policy/get_by_policy_name',
    getFulfillmentPolicyGetByPolicyNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fulfillment_policy/:fulfillmentPolicyId',
    getFulfillmentPolicyFulfillmentPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/fulfillment_policy/:fulfillmentPolicyId',
    putFulfillmentPolicyFulfillmentPolicyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fulfillment_policy/:fulfillmentPolicyId',
    deleteFulfillmentPolicyFulfillmentPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
