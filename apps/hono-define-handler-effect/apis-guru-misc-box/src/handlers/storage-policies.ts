import { Hono } from 'hono'
import { getStoragePoliciesHandler, getStoragePoliciesStoragePolicyIdHandler } from '../routes'

export const storagePoliciesHandler = new Hono()
  .get(
    '/storage_policies',
    getStoragePoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/storage_policies/:storage_policy_id',
    getStoragePoliciesStoragePolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
