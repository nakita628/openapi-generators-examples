import { Hono } from 'hono'
import { getCaseTracksHandler } from '../routes'

export const caseTracksHandler = new Hono().get(
  '/caseTracks',
  getCaseTracksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
