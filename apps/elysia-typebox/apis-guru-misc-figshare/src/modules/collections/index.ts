import { Elysia, t } from 'elysia'
import {
  ArticleSchema,
  AuthorSchema,
  CategorySchema,
  CollectionSchema,
  CollectionCompleteSchema,
  CollectionSearchSchema,
  CollectionVersionsSchema,
  CommonSearchSchema,
  CustomArticleFieldSchema,
  FundingInformationSchema,
  TimelineSchema,
  TimelineUpdateSchema,
} from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({
    Article: ArticleSchema,
    Author: AuthorSchema,
    Category: CategorySchema,
    Collection: CollectionSchema,
    CollectionComplete: CollectionCompleteSchema,
    CollectionSearch: CollectionSearchSchema,
    CollectionVersions: CollectionVersionsSchema,
    CommonSearch: CommonSearchSchema,
    CustomArticleField: CustomArticleFieldSchema,
    FundingInformation: FundingInformationSchema,
    Timeline: TimelineSchema,
    TimelineUpdate: TimelineUpdateSchema,
  })
  .get('/collections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.collections_listQuery,
    headers: CollectionsModel.collections_listHeaders,
    response: {
      200: CollectionsModel.collections_listResponse200,
      400: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'Public Collections',
      description: 'Returns a list of public collections',
      operationId: 'collections_list',
    },
  })
  .post('/collections/search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CollectionsModel.collections_searchHeaders,
    body: 'CollectionSearch',
    response: {
      200: CollectionsModel.collections_searchResponse200,
      400: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'Public Collections Search',
      description: 'Returns a list of public collections',
      operationId: 'collections_search',
    },
  })
  .get('/collections/:collection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collection_detailsParams,
    response: { 200: 'CollectionComplete', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Collection details',
      description: 'View a collection',
      operationId: 'collection_details',
    },
  })
  .get('/collections/:collection_id/articles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collection_articlesParams,
    query: CollectionsModel.collection_articlesQuery,
    response: {
      200: CollectionsModel.collection_articlesResponse200,
      400: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'Public Collection Articles',
      description: 'Returns a list of public collection articles',
      operationId: 'collection_articles',
    },
  })
  .get('/collections/:collection_id/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collection_versionsParams,
    response: {
      200: CollectionsModel.collection_versionsResponse200,
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['collections'],
      summary: 'Collection Versions list',
      description: 'Returns a list of public collection Versions',
      operationId: 'collection_versions',
    },
  })
  .get('/collections/:collection_id/versions/:version_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collection_version_detailsParams,
    response: { 200: 'CollectionComplete', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['collections'],
      summary: 'Collection Version details',
      description: 'View details for a certain version of a collection',
      operationId: 'collection_version_details',
    },
  })
