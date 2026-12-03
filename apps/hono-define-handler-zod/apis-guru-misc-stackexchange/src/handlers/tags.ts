import { Hono } from 'hono'
import {
  getTagsHandler,
  getTagsModeratorOnlyHandler,
  getTagsRequiredHandler,
  getTagsSynonymsHandler,
  getTagsTagsFaqHandler,
  getTagsTagsInfoHandler,
  getTagsTagsRelatedHandler,
  getTagsTagsSynonymsHandler,
  getTagsTagsWikisHandler,
  getTagsTagTopAnswerersPeriodHandler,
  getTagsTagTopAskersPeriodHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    getTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/moderator-only',
    getTagsModeratorOnlyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/required',
    getTagsRequiredHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/synonyms',
    getTagsSynonymsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tags/faq',
    getTagsTagsFaqHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tags/info',
    getTagsTagsInfoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tags/related',
    getTagsTagsRelatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tags/synonyms',
    getTagsTagsSynonymsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tags/wikis',
    getTagsTagsWikisHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tag/top-answerers/:period',
    getTagsTagTopAnswerersPeriodHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tag/top-askers/:period',
    getTagsTagTopAskersPeriodHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
