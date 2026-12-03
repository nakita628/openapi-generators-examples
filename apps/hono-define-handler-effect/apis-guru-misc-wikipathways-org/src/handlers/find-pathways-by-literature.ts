import { Hono } from 'hono'
import { getFindPathwaysByLiteratureHandler } from '../routes'

export const findPathwaysByLiteratureHandler = new Hono().get(
  '/findPathwaysByLiterature',
  getFindPathwaysByLiteratureHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
