import { Hono } from 'hono'
import {
  getActionCheckDNSAvailabilityHandler,
  postActionCheckDNSAvailabilityHandler,
} from '../routes'

export const actionCheckDnsAvailabilityHandler = new Hono()
  .get(
    '/#Action=CheckDNSAvailability',
    getActionCheckDNSAvailabilityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CheckDNSAvailability',
    postActionCheckDNSAvailabilityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
