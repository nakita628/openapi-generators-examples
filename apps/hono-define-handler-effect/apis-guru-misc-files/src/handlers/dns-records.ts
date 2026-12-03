import { Hono } from 'hono'
import { getDnsRecordsHandler } from '../routes'

export const dnsRecordsHandler = new Hono().get(
  '/dns_records',
  getDnsRecordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
