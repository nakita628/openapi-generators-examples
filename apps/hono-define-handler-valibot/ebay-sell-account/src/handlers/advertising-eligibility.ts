import { Hono } from 'hono'
import { getAdvertisingEligibilityHandler } from '../routes'

export const advertisingEligibilityHandler = new Hono().get(
  '/advertising_eligibility',
  getAdvertisingEligibilityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
