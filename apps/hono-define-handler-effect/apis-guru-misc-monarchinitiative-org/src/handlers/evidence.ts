import { Hono } from 'hono'
import { getEvidenceGraphIdHandler, getEvidenceGraphIdTableHandler } from '../routes'

export const evidenceHandler = new Hono()
  .get(
    '/evidence/graph/:id',
    getEvidenceGraphIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/evidence/graph/:id/table',
    getEvidenceGraphIdTableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
