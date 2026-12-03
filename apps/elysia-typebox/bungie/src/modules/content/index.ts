import { Elysia } from 'elysia'
import {
  ContentCommentSummarySchema,
  ContentContentItemPublicContractSchema,
  ContentContentRepresentationSchema,
  ContentModelsContentPreviewSchema,
  ContentModelsContentTypeDefaultValueSchema,
  ContentModelsContentTypeDescriptionSchema,
  ContentModelsContentTypePropertySchema,
  ContentModelsContentTypePropertySectionSchema,
  ContentModelsTagMetadataDefinitionSchema,
  ContentModelsTagMetadataItemSchema,
  ContentNewsArticleRssItemSchema,
  ContentNewsArticleRssResponseSchema,
  IgnoresIgnoreResponseSchema,
  QueriesPagedQuerySchema,
  SearchResultOfContentItemPublicContractSchema,
  UserGeneralUserSchema,
  UserUserToUserContextSchema,
} from '../../components/schemas'
import { ContentModel } from './model'

export const content = new Elysia()
  .model({
    ContentCommentSummary: ContentCommentSummarySchema,
    ContentContentItemPublicContract: ContentContentItemPublicContractSchema,
    ContentContentRepresentation: ContentContentRepresentationSchema,
    ContentModelsContentPreview: ContentModelsContentPreviewSchema,
    ContentModelsContentTypeDefaultValue: ContentModelsContentTypeDefaultValueSchema,
    ContentModelsContentTypeDescription: ContentModelsContentTypeDescriptionSchema,
    ContentModelsContentTypeProperty: ContentModelsContentTypePropertySchema,
    ContentModelsContentTypePropertySection: ContentModelsContentTypePropertySectionSchema,
    ContentModelsTagMetadataDefinition: ContentModelsTagMetadataDefinitionSchema,
    ContentModelsTagMetadataItem: ContentModelsTagMetadataItemSchema,
    ContentNewsArticleRssItem: ContentNewsArticleRssItemSchema,
    ContentNewsArticleRssResponse: ContentNewsArticleRssResponseSchema,
    IgnoresIgnoreResponse: IgnoresIgnoreResponseSchema,
    QueriesPagedQuery: QueriesPagedQuerySchema,
    SearchResultOfContentItemPublicContract: SearchResultOfContentItemPublicContractSchema,
    UserGeneralUser: UserGeneralUserSchema,
    UserUserToUserContext: UserUserToUserContextSchema,
  })
  .get('/Content/GetContentType/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentGetContentTypeParams,
    response: { 200: ContentModel.ContentGetContentTypeResponse200 },
    detail: {
      tags: ['Content'],
      description: 'Gets an object describing a particular variant of content.',
      operationId: 'Content.GetContentType',
    },
  })
  .get('/Content/GetContentById/:id/:locale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentGetContentByIdParams,
    query: ContentModel.ContentGetContentByIdQuery,
    response: { 200: ContentModel.ContentGetContentByIdResponse200 },
    detail: {
      tags: ['Content'],
      description: 'Returns a content item referenced by id',
      operationId: 'Content.GetContentById',
    },
  })
  .get('/Content/GetContentByTagAndType/:tag/:type/:locale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentGetContentByTagAndTypeParams,
    query: ContentModel.ContentGetContentByTagAndTypeQuery,
    response: { 200: ContentModel.ContentGetContentByTagAndTypeResponse200 },
    detail: {
      tags: ['Content'],
      description: 'Returns the newest item that matches a given tag and Content Type.',
      operationId: 'Content.GetContentByTagAndType',
    },
  })
  .get('/Content/Search/:locale', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentSearchContentWithTextParams,
    query: ContentModel.ContentSearchContentWithTextQuery,
    response: { 200: ContentModel.ContentSearchContentWithTextResponse200 },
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
    response: { 200: ContentModel.ContentSearchContentByTagAndTypeResponse200 },
    detail: {
      tags: ['Content'],
      description: 'Searches for Content Items that match the given Tag and Content Type.',
      operationId: 'Content.SearchContentByTagAndType',
    },
  })
  .get('/Content/SearchHelpArticles/:searchtext/:size', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentSearchHelpArticlesParams,
    response: { 200: ContentModel.ContentSearchHelpArticlesResponse200 },
    detail: {
      tags: ['Content'],
      description: 'Search for Help Articles.',
      operationId: 'Content.SearchHelpArticles',
    },
  })
  .get('/Content/Rss/NewsArticles/:pageToken', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContentModel.ContentRssNewsArticlesParams,
    query: ContentModel.ContentRssNewsArticlesQuery,
    response: { 200: ContentModel.ContentRssNewsArticlesResponse200 },
    detail: {
      tags: ['Content'],
      description: 'Returns a JSON string response that is the RSS feed for news articles.',
      operationId: 'Content.RssNewsArticles',
    },
  })
