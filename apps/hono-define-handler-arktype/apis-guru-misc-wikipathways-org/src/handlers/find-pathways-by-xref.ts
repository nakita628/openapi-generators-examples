import { Hono } from 'hono'
import { getFindPathwaysByXrefHandler } from '../routes'

export const findPathwaysByXrefHandler = new Hono().get(
  '/findPathwaysByXref',
  getFindPathwaysByXrefHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
