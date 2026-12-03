import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  getSearchArticlesQueryByQueryQuery: t.Object({ query: t.String({ example: 'startup' }) }),
  getSearchArticlesQueryByQueryResponse200: t.Object({
    articles: t.Optional(t.Array(t.String({ example: '6556feb21311' }))),
    search_query: t.Optional(t.String({ example: 'startup' })),
  }),
  getSearchListsQueryByQueryQuery: t.Object({
    query: t.String({ example: 'artificial intelligence' }),
  }),
  getSearchListsQueryByQueryResponse200: t.Object({
    lists: t.Optional(t.Array(t.String({ example: 'a8266c175cda' }))),
    search_query: t.Optional(t.String({ example: 'artificial intelligence' })),
  }),
  getSearchPublicationsQueryByQueryQuery: t.Object({
    query: t.String({ example: 'mental health' }),
  }),
  getSearchPublicationsQueryByQueryResponse200: t.Object({
    publications: t.Optional(t.Array(t.String({ example: '8d6b8a439e32' }))),
    search_query: t.Optional(t.String({ example: 'mental health' })),
  }),
  getSearchTagsQueryByQueryQuery: t.Object({ query: t.String({ example: 'blockchain' }) }),
  getSearchTagsQueryByQueryResponse200: t.Object({
    search_query: t.Optional(t.String({ example: 'blockchain' })),
    tags: t.Optional(t.Array(t.String({ example: 'blockchain-technology' }))),
  }),
  getSearchUsersQueryByQueryQuery: t.Object({ query: t.String({ example: 'data engineer' }) }),
  getSearchUsersQueryByQueryResponse200: t.Object({
    search_query: t.Optional(t.String({ example: 'data engineer' })),
    users: t.Optional(t.Array(t.String({ example: '1985b61817c3' }))),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
