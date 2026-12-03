import { Elysia } from 'elysia'
import { SearchModel } from './model'

export const search = new Elysia()
  .get('/search/articles?query=:query', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchArticlesQueryByQueryQuery,
    response: { 200: SearchModel.getSearchArticlesQueryByQueryResponse200 },
    detail: {
      tags: ['Search'],
      summary: 'Search Articles',
      description:
        'Returns the list of `articles_ids` for the given search query results. (Max Length = 1000)\n',
      operationId: 'getSearchArticles?query=ByQuery',
    },
  })
  .get('/search/lists?query=:query', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchListsQueryByQueryQuery,
    response: { 200: SearchModel.getSearchListsQueryByQueryResponse200 },
    detail: {
      tags: ['Search'],
      summary: 'Search Lists',
      description:
        'Returns an array of `list_ids` for the given search query results. (Max Length = 1000)\n',
      operationId: 'getSearchLists?query=ByQuery',
    },
  })
  .get('/search/publications?query=:query', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchPublicationsQueryByQueryQuery,
    response: { 200: SearchModel.getSearchPublicationsQueryByQueryResponse200 },
    detail: {
      tags: ['Search'],
      summary: 'Search Publications',
      description:
        'Returns the list of `publication_ids` for the given search query results. (Max Length = 1000)\n',
      operationId: 'getSearchPublications?query=ByQuery',
    },
  })
  .get('/search/tags?query=:query', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchTagsQueryByQueryQuery,
    response: { 200: SearchModel.getSearchTagsQueryByQueryResponse200 },
    detail: {
      tags: ['Search'],
      summary: 'Search Tags',
      description:
        'Returns a list of `tags` for the given search query results. (Max Length = 1000)\n',
      operationId: 'getSearchTags?query=ByQuery',
    },
  })
  .get('/search/users?query=:query', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchUsersQueryByQueryQuery,
    response: { 200: SearchModel.getSearchUsersQueryByQueryResponse200 },
    detail: {
      tags: ['Search'],
      summary: 'Search Users',
      description:
        'Returns a list of `user_ids` for the given search query results. (Max Length = 1000)\n',
      operationId: 'getSearchUsers?query=ByQuery',
    },
  })
