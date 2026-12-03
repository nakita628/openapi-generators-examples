import { Hono } from 'hono'
import { getCuratedSetsSlugHandler } from '../routes'

export const curatedSetsHandler = new Hono().get(
  '/curated_sets/:slug',
  getCuratedSetsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
