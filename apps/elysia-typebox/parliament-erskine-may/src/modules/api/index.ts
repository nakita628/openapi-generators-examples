import { Elysia, t } from 'elysia'
import {
  ErskineMayChapterOverviewSchema,
  ErskineMayFootnoteSchema,
  ErskineMayIndexTermSchema,
  ErskineMayIndexTermSearchResultSchema,
  ErskineMayIndexTermSearchResultErskineMaySearchSchema,
  ErskineMayIndexTermSeeLinkSchema,
  ErskineMayParagraphSearchResultSchema,
  ErskineMayParagraphSearchResultErskineMaySearchSchema,
  ErskineMayPartSchema,
  ErskineMaySectionDetailSchema,
  ErskineMaySectionOverviewSchema,
  ErskineMaySectionSearchResultSchema,
  ErskineMaySectionSearchResultErskineMaySearchSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ErskineMayChapterOverview: ErskineMayChapterOverviewSchema,
    ErskineMayFootnote: ErskineMayFootnoteSchema,
    ErskineMayIndexTerm: ErskineMayIndexTermSchema,
    ErskineMayIndexTermSearchResult: ErskineMayIndexTermSearchResultSchema,
    ErskineMayIndexTermSearchResultErskineMaySearch:
      ErskineMayIndexTermSearchResultErskineMaySearchSchema,
    ErskineMayIndexTermSeeLink: ErskineMayIndexTermSeeLinkSchema,
    ErskineMayParagraphSearchResult: ErskineMayParagraphSearchResultSchema,
    ErskineMayParagraphSearchResultErskineMaySearch:
      ErskineMayParagraphSearchResultErskineMaySearchSchema,
    ErskineMayPart: ErskineMayPartSchema,
    ErskineMaySectionDetail: ErskineMaySectionDetailSchema,
    ErskineMaySectionOverview: ErskineMaySectionOverviewSchema,
    ErskineMaySectionSearchResult: ErskineMaySectionSearchResultSchema,
    ErskineMaySectionSearchResultErskineMaySearch:
      ErskineMaySectionSearchResultErskineMaySearchSchema,
  })
  .get('/api/Chapter/:chapterNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiChapterByChapterNumberParams,
    response: { 200: 'ErskineMayChapterOverview', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Chapter'],
      summary: 'Returns a single chapter overview by chapter number.',
      operationId: 'getApiChapterByChapterNumber',
    },
  })
  .get('/api/IndexTerm/browse', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiIndexTermBrowseQuery,
    response: { 200: 'ErskineMayIndexTermSearchResultErskineMaySearch' },
    detail: {
      tags: ['IndexTerm'],
      summary: 'Returns a list of index terms by start letter.',
      operationId: 'getApiIndexTermBrowse',
    },
  })
  .get('/api/IndexTerm/:indexTermId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiIndexTermByIndexTermIdParams,
    response: { 200: 'ErskineMayIndexTerm', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['IndexTerm'],
      summary: 'Returns an index term by id.',
      operationId: 'getApiIndexTermByIndexTermId',
    },
  })
  .get('/api/Part', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiPartResponse200 },
    detail: { tags: ['Part'], summary: 'Returns a list of all parts.', operationId: 'getApiPart' },
  })
  .get('/api/Part/:partNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPartByPartNumberParams,
    response: { 200: 'ErskineMayPart', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Part'],
      summary: 'Returns a part by part number.',
      operationId: 'getApiPartByPartNumber',
    },
  })
  .get('/api/Search/IndexTermSearchResults/:searchTerm', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSearchIndexTermSearchResultsBySearchTermParams,
    query: ApiModel.getApiSearchIndexTermSearchResultsBySearchTermQuery,
    response: { 200: 'ErskineMayIndexTermSearchResultErskineMaySearch' },
    detail: {
      tags: ['Search'],
      summary: 'Returns a list of index terms which contain the search term.',
      operationId: 'getApiSearchIndexTermSearchResultsBySearchTerm',
    },
  })
  .get('/api/Search/Paragraph/:reference', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSearchParagraphByReferenceParams,
    response: { 200: 'ErskineMaySectionOverview', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Returns a section overview by reference.',
      operationId: 'getApiSearchParagraphByReference',
    },
  })
  .get('/api/Search/ParagraphSearchResults/:searchTerm', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSearchParagraphSearchResultsBySearchTermParams,
    query: ApiModel.getApiSearchParagraphSearchResultsBySearchTermQuery,
    response: { 200: 'ErskineMayParagraphSearchResultErskineMaySearch' },
    detail: {
      tags: ['Search'],
      summary: 'Returns a list of paragraphs which contain the search term.',
      operationId: 'getApiSearchParagraphSearchResultsBySearchTerm',
    },
  })
  .get('/api/Search/SectionSearchResults/:searchTerm', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSearchSectionSearchResultsBySearchTermParams,
    query: ApiModel.getApiSearchSectionSearchResultsBySearchTermQuery,
    response: { 200: 'ErskineMaySectionSearchResultErskineMaySearch' },
    detail: {
      tags: ['Search'],
      summary: 'Returns a list of sections which contain the search term.',
      operationId: 'getApiSearchSectionSearchResultsBySearchTerm',
    },
  })
  .get('/api/Section/:sectionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSectionBySectionIdParams,
    response: { 200: 'ErskineMaySectionDetail', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Section'],
      summary: 'Returns a section by section id.',
      operationId: 'getApiSectionBySectionId',
    },
  })
