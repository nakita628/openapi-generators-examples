import { Elysia, t } from 'elysia'
import { ContentModel } from './model'

export const content = new Elysia()
  .get('/Content/GetContentById/:id/:locale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentGetContentByIdParams,
    query: ContentModel.ContentGetContentByIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Content'],
      description: 'Returns a content item referenced by id',
      operationId: 'Content.GetContentById',
    },
  })
  .get('/Content/GetContentByTagAndType/:tag/:type/:locale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentGetContentByTagAndTypeParams,
    query: ContentModel.ContentGetContentByTagAndTypeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Content'],
      description: 'Returns the newest item that matches a given tag and Content Type.',
      operationId: 'Content.GetContentByTagAndType',
    },
  })
  .get('/Content/GetContentType/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentGetContentTypeParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Content'],
      description: 'Gets an object describing a particular variant of content.',
      operationId: 'Content.GetContentType',
    },
  })
  .get('/Content/Rss/NewsArticles/:pageToken', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentRssNewsArticlesParams,
    query: ContentModel.ContentRssNewsArticlesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Content'],
      description: 'Returns a JSON string response that is the RSS feed for news articles.',
      operationId: 'Content.RssNewsArticles',
    },
  })
  .get('/Content/Search/:locale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentSearchContentWithTextParams,
    query: ContentModel.ContentSearchContentWithTextQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Content'],
      description:
        'Gets content based on querystring information passed in. Provides basic search and text search capabilities.',
      operationId: 'Content.SearchContentWithText',
    },
  })
  .get('/Content/SearchContentByTagAndType/:tag/:type/:locale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentSearchContentByTagAndTypeParams,
    query: ContentModel.ContentSearchContentByTagAndTypeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Content'],
      description: 'Searches for Content Items that match the given Tag and Content Type.',
      operationId: 'Content.SearchContentByTagAndType',
    },
  })
  .get('/Content/SearchHelpArticles/:searchtext/:size', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentSearchHelpArticlesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Content'],
      description: 'Search for Help Articles.',
      operationId: 'Content.SearchHelpArticles',
    },
  })
