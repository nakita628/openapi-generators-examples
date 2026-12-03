import { Hono } from 'hono'
import { getWikisWikiIdIndexHandler, getWikisWikiIdContentIndexHandler } from '../routes'

export const wikisHandler = new Hono()
  .get(
    '/wikis/:wiki_id/',
    getWikisWikiIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wikis/:wiki_id/content/',
    getWikisWikiIdContentIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
