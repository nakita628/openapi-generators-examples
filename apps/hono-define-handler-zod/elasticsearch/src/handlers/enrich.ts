import { Hono } from 'hono'
import {
  getEnrichPolicyNameHandler,
  putEnrichPolicyNameHandler,
  deleteEnrichPolicyNameHandler,
  putEnrichPolicyNameExecuteHandler,
  getEnrichPolicyHandler,
  getEnrichStatsHandler,
} from '../routes'

export const enrichHandler = new Hono()
  .get(
    '/_enrich/policy/:name',
    getEnrichPolicyNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_enrich/policy/:name',
    putEnrichPolicyNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_enrich/policy/:name',
    deleteEnrichPolicyNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_enrich/policy/:name/_execute',
    putEnrichPolicyNameExecuteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_enrich/policy',
    getEnrichPolicyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_enrich/_stats',
    getEnrichStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
