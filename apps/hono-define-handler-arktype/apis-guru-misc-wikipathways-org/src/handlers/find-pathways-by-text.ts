import { Hono } from 'hono'
import { getFindPathwaysByTextHandler } from '../routes'

export const findPathwaysByTextHandler = new Hono().get(
  '/findPathwaysByText',
  getFindPathwaysByTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
