import { Elysia } from 'elysia'
import { DocsModel } from './model'

export const docs = new Elysia()
  .get('/docs/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocsModel.searchDocsQuery,
    response: { 200: DocsModel.searchDocsResponse200 },
    detail: {
      tags: ['documentation'],
      summary:
        'Full-text search across the entire Windmill documentation. Provide one or more keywords; returns the most relevant docs pages, each with its Source URL and short matching snippets. Use this FIRST to find relevant pages by their content (a flag, function, error message, config key or concept). If the snippets answer the question, answer directly; otherwise call readDocsPage with a returned Source URL to read more.',
      operationId: 'searchDocs',
    },
  })
  .get('/docs/page', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocsModel.readDocsPageQuery,
    response: { 200: DocsModel.readDocsPageResponse200 },
    detail: {
      tags: ['documentation'],
      summary:
        'Fetch the markdown of a single Windmill documentation page. Provide the `url` of a page found via searchDocs (its Source URL). If the page is large, this returns its list of section headings instead of the full content; call again with the `section` argument set to one of those headings to read that section.',
      operationId: 'readDocsPage',
    },
  })
