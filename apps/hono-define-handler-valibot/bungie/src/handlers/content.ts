import { Hono } from 'hono'
import {
  getContentGetContentTypeTypeIndexHandler,
  getContentGetContentByIdIdLocaleIndexHandler,
  getContentGetContentByTagAndTypeTagTypeLocaleIndexHandler,
  getContentSearchLocaleIndexHandler,
  getContentSearchContentByTagAndTypeTagTypeLocaleIndexHandler,
  getContentSearchHelpArticlesSearchtextSizeIndexHandler,
  getContentRssNewsArticlesPageTokenIndexHandler,
} from '../routes'

export const contentHandler = new Hono()
  .get(
    '/Content/GetContentType/:type/',
    getContentGetContentTypeTypeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Content/GetContentById/:id/:locale/',
    getContentGetContentByIdIdLocaleIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Content/GetContentByTagAndType/:tag/:type/:locale/',
    getContentGetContentByTagAndTypeTagTypeLocaleIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Content/Search/:locale/',
    getContentSearchLocaleIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Content/SearchContentByTagAndType/:tag/:type/:locale/',
    getContentSearchContentByTagAndTypeTagTypeLocaleIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Content/SearchHelpArticles/:searchtext/:size/',
    getContentSearchHelpArticlesSearchtextSizeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Content/Rss/NewsArticles/:pageToken/',
    getContentRssNewsArticlesPageTokenIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
