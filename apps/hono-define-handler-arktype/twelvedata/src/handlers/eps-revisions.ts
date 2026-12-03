import { Hono } from 'hono'
import { getEpsRevisionsHandler } from '../routes'

export const epsRevisionsHandler = new Hono().get(
  '/eps_revisions',
  getEpsRevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
