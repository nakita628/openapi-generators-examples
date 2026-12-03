import { Hono } from 'hono'
import {
  getApiChapterChapterNumberHandler,
  getApiIndexTermBrowseHandler,
  getApiIndexTermIndexTermIdHandler,
  getApiPartHandler,
  getApiPartPartNumberHandler,
  getApiSearchIndexTermSearchResultsSearchTermHandler,
  getApiSearchParagraphReferenceHandler,
  getApiSearchParagraphSearchResultsSearchTermHandler,
  getApiSearchSectionSearchResultsSearchTermHandler,
  getApiSectionSectionIdHandler,
  getApiSectionSectionIdStepHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/Chapter/:chapterNumber',
    getApiChapterChapterNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/IndexTerm/browse',
    getApiIndexTermBrowseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/IndexTerm/:indexTermId',
    getApiIndexTermIndexTermIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Part',
    getApiPartHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Part/:partNumber',
    getApiPartPartNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Search/IndexTermSearchResults/:searchTerm',
    getApiSearchIndexTermSearchResultsSearchTermHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Search/Paragraph/:reference',
    getApiSearchParagraphReferenceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Search/ParagraphSearchResults/:searchTerm',
    getApiSearchParagraphSearchResultsSearchTermHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Search/SectionSearchResults/:searchTerm',
    getApiSearchSectionSearchResultsSearchTermHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Section/:sectionId',
    getApiSectionSectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Section/:sectionId,:step',
    getApiSectionSectionIdStepHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
