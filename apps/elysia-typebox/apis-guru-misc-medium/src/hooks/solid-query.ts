import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getArticleKey() {
  return ['article'] as const
}

export function getLatestpostsKey() {
  return ['latestposts'] as const
}

export function getListKey() {
  return ['list'] as const
}

export function getPublicationKey() {
  return ['publication'] as const
}

export function getRelatedTagsKey() {
  return ['related_tags'] as const
}

export function getTopWriterKey() {
  return ['top_writer'] as const
}

export function getTopfeedsKey() {
  return ['topfeeds'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getArticleArticleIdQueryKey(params: Parameters<typeof client.article>[0]) {
  return ['article', '/article/{article_id}', params] as const
}

export function getArticleArticleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.article>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.article>[0],
  options?: Parameters<ReturnType<typeof client.article>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.article>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArticleArticleIdQueryKey>
  >({
    queryKey: getArticleArticleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .article(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArticleArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.article>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.article>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticleArticleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getArticleArticleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getArticleArticleIdContentQueryKey(params: Parameters<typeof client.article>[0]) {
  return ['article', '/article/{article_id}/content', params] as const
}

export function getArticleArticleIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.article>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.article>[0],
  options?: Parameters<ReturnType<typeof client.article>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.article>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticleArticleIdContentQueryKey>
  >({
    queryKey: getArticleArticleIdContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .article(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArticleArticleIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.article>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.article>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticleArticleIdContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticleArticleIdContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getArticleArticleIdFansQueryKey(params: Parameters<typeof client.article>[0]) {
  return ['article', '/article/{article_id}/fans', params] as const
}

export function getArticleArticleIdFansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['fans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.article>['fans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.article>[0],
  options?: Parameters<ReturnType<typeof client.article>['fans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.article>['fans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticleArticleIdFansQueryKey>
  >({
    queryKey: getArticleArticleIdFansQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .article(params)
        .fans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArticleArticleIdFans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['fans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.article>['fans']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.article>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['fans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticleArticleIdFansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['fans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticleArticleIdFansQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getArticleArticleIdMarkdownQueryKey(params: Parameters<typeof client.article>[0]) {
  return ['article', '/article/{article_id}/markdown', params] as const
}

export function getArticleArticleIdMarkdownQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['markdown']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.article>['markdown']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.article>[0],
  options?: Parameters<ReturnType<typeof client.article>['markdown']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.article>['markdown']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticleArticleIdMarkdownQueryKey>
  >({
    queryKey: getArticleArticleIdMarkdownQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .article(params)
        .markdown.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArticleArticleIdMarkdown<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['markdown']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.article>['markdown']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.article>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['markdown']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticleArticleIdMarkdownQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['markdown']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticleArticleIdMarkdownQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getArticleArticleIdRelatedQueryKey(params: Parameters<typeof client.article>[0]) {
  return ['article', '/article/{article_id}/related', params] as const
}

export function getArticleArticleIdRelatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.article>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.article>[0],
  options?: Parameters<ReturnType<typeof client.article>['related']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.article>['related']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticleArticleIdRelatedQueryKey>
  >({
    queryKey: getArticleArticleIdRelatedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .article(params)
        .related.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArticleArticleIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.article>['related']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.article>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticleArticleIdRelatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['related']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticleArticleIdRelatedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getArticleArticleIdResponsesQueryKey(params: Parameters<typeof client.article>[0]) {
  return ['article', '/article/{article_id}/responses', params] as const
}

export function getArticleArticleIdResponsesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.article>['responses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.article>[0],
  options?: Parameters<ReturnType<typeof client.article>['responses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.article>['responses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticleArticleIdResponsesQueryKey>
  >({
    queryKey: getArticleArticleIdResponsesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .article(params)
        .responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createArticleArticleIdResponses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.article>['responses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.article>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['responses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getArticleArticleIdResponsesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['responses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getArticleArticleIdResponsesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLatestpostsTopicSlugQueryKey(params: Parameters<typeof client.latestposts>[0]) {
  return ['latestposts', '/latestposts/{topic_slug}', params] as const
}

export function getLatestpostsTopicSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.latestposts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.latestposts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.latestposts>[0],
  options?: Parameters<ReturnType<typeof client.latestposts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.latestposts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLatestpostsTopicSlugQueryKey>
  >({
    queryKey: getLatestpostsTopicSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .latestposts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLatestpostsTopicSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.latestposts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.latestposts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.latestposts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.latestposts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLatestpostsTopicSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.latestposts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLatestpostsTopicSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListListIdQueryKey(params: Parameters<typeof client.list>[0]) {
  return ['list', '/list/{list_id}', params] as const
}

export function getListListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.list>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.list>[0],
  options?: Parameters<ReturnType<typeof client.list>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.list>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListListIdQueryKey>
  >({
    queryKey: getListListIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .list(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.list>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.list>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.list>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListListIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.list>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListListIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getListListIdArticlesQueryKey(params: Parameters<typeof client.list>[0]) {
  return ['list', '/list/{list_id}/articles', params] as const
}

export function getListListIdArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.list>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.list>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.list>[0],
  options?: Parameters<ReturnType<typeof client.list>['articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.list>['articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListListIdArticlesQueryKey>
  >({
    queryKey: getListListIdArticlesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .list(params)
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListListIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.list>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.list>['articles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.list>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.list>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListListIdArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.list>['articles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListListIdArticlesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListListIdResponsesQueryKey(params: Parameters<typeof client.list>[0]) {
  return ['list', '/list/{list_id}/responses', params] as const
}

export function getListListIdResponsesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.list>['responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.list>['responses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.list>[0],
  options?: Parameters<ReturnType<typeof client.list>['responses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.list>['responses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListListIdResponsesQueryKey>
  >({
    queryKey: getListListIdResponsesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .list(params)
        .responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListListIdResponses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.list>['responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.list>['responses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.list>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.list>['responses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListListIdResponsesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.list>['responses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListListIdResponsesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPublicationIdForPublicationSlugQueryKey(
  params: Parameters<typeof client.publication.id_for>[0],
) {
  return ['publication', '/publication/id_for/{publication_slug}', params] as const
}

export function getPublicationIdForPublicationSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publication.id_for>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publication.id_for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.publication.id_for>[0],
  options?: Parameters<ReturnType<typeof client.publication.id_for>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.publication.id_for>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublicationIdForPublicationSlugQueryKey>
  >({
    queryKey: getPublicationIdForPublicationSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.publication
        .id_for(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPublicationIdForPublicationSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publication.id_for>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publication.id_for>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.publication.id_for>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication.id_for>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPublicationIdForPublicationSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication.id_for>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPublicationIdForPublicationSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPublicationPublicationIdQueryKey(
  params: Parameters<typeof client.publication>[0],
) {
  return ['publication', '/publication/{publication_id}', params] as const
}

export function getPublicationPublicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publication>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publication>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.publication>[0],
  options?: Parameters<ReturnType<typeof client.publication>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.publication>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublicationPublicationIdQueryKey>
  >({
    queryKey: getPublicationPublicationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .publication(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPublicationPublicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publication>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publication>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.publication>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPublicationPublicationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPublicationPublicationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPublicationPublicationIdArticlesQueryKey(
  params: Parameters<typeof client.publication>[0],
  options?: Parameters<ReturnType<typeof client.publication>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['publication', '/publication/{publication_id}/articles', params, keyArgs] as const
}

export function getPublicationPublicationIdArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publication>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publication>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.publication>[0],
  options?: Parameters<ReturnType<typeof client.publication>['articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.publication>['articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublicationPublicationIdArticlesQueryKey>
  >({
    queryKey: getPublicationPublicationIdArticlesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .publication(params)
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPublicationPublicationIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publication>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publication>['articles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.publication>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPublicationPublicationIdArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication>['articles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPublicationPublicationIdArticlesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPublicationPublicationIdNewsletterQueryKey(
  params: Parameters<typeof client.publication>[0],
) {
  return ['publication', '/publication/{publication_id}/newsletter', params] as const
}

export function getPublicationPublicationIdNewsletterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publication>['newsletter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publication>['newsletter']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.publication>[0],
  options?: Parameters<ReturnType<typeof client.publication>['newsletter']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.publication>['newsletter']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublicationPublicationIdNewsletterQueryKey>
  >({
    queryKey: getPublicationPublicationIdNewsletterQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .publication(params)
        .newsletter.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPublicationPublicationIdNewsletter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.publication>['newsletter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publication>['newsletter']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.publication>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication>['newsletter']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPublicationPublicationIdNewsletterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication>['newsletter']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPublicationPublicationIdNewsletterQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRelatedTagsTagQueryKey(params: Parameters<typeof client.related_tags>[0]) {
  return ['related_tags', '/related_tags/{tag}', params] as const
}

export function getRelatedTagsTagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.related_tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.related_tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.related_tags>[0],
  options?: Parameters<ReturnType<typeof client.related_tags>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.related_tags>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRelatedTagsTagQueryKey>
  >({
    queryKey: getRelatedTagsTagQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .related_tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRelatedTagsTag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.related_tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.related_tags>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.related_tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.related_tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRelatedTagsTagQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.related_tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRelatedTagsTagQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getTopWriterTopicSlugQueryKey(
  params: Parameters<typeof client.top_writer>[0],
  options?: Parameters<ReturnType<typeof client.top_writer>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top_writer', '/top_writer/{topic_slug}', params, keyArgs] as const
}

export function getTopWriterTopicSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.top_writer>[0],
  options?: Parameters<ReturnType<typeof client.top_writer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTopWriterTopicSlugQueryKey>
  >({
    queryKey: getTopWriterTopicSlugQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .top_writer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTopWriterTopicSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.top_writer>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTopWriterTopicSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.top_writer>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTopWriterTopicSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTopfeedsTagModeQueryKey(
  params: Parameters<typeof client.topfeeds>[0],
  params2: Parameters<ReturnType<typeof client.topfeeds>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.topfeeds>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['topfeeds', '/topfeeds/{tag}/{mode}', params, params2, keyArgs] as const
}

export function getTopfeedsTagModeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.topfeeds>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.topfeeds>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.topfeeds>[0],
  params2: Parameters<ReturnType<typeof client.topfeeds>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.topfeeds>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.topfeeds>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTopfeedsTagModeQueryKey>
  >({
    queryKey: getTopfeedsTagModeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .topfeeds(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTopfeedsTagMode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.topfeeds>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.topfeeds>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.topfeeds>[0],
  params2: () => Parameters<ReturnType<typeof client.topfeeds>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.topfeeds>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTopfeedsTagModeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.topfeeds>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTopfeedsTagModeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUserIdForUsernameQueryKey(params: Parameters<typeof client.user.id_for>[0]) {
  return ['user', '/user/id_for/{username}', params] as const
}

export function getUserIdForUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.id_for>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.id_for>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.id_for>[0],
  options?: Parameters<ReturnType<typeof client.user.id_for>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.id_for>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdForUsernameQueryKey>
  >({
    queryKey: getUserIdForUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user
        .id_for(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserIdForUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.id_for>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.id_for>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user.id_for>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.id_for>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserIdForUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.id_for>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserIdForUsernameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUserUserIdQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{user_id}', params] as const
}

export function getUserUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdQueryKey>
  >({
    queryKey: getUserUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUserUserIdArticlesQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{user_id}/articles', params] as const
}

export function getUserUserIdArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdArticlesQueryKey>
  >({
    queryKey: getUserUserIdArticlesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['articles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['articles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdArticlesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUserUserIdFollowersQueryKey(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{user_id}/followers', params, keyArgs] as const
}

export function getUserUserIdFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['followers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdFollowersQueryKey>
  >({
    queryKey: getUserUserIdFollowersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['followers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['followers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdFollowersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['followers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdFollowersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUserUserIdFollowingQueryKey(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['following']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{user_id}/following', params, keyArgs] as const
}

export function getUserUserIdFollowingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['following']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['following']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdFollowingQueryKey>
  >({
    queryKey: getUserUserIdFollowingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .following.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdFollowing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['following']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['following']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdFollowingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['following']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdFollowingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUserUserIdInterestsQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{user_id}/interests', params] as const
}

export function getUserUserIdInterestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['interests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['interests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['interests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['interests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdInterestsQueryKey>
  >({
    queryKey: getUserUserIdInterestsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .interests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdInterests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['interests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['interests']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['interests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdInterestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['interests']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdInterestsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUserUserIdListsQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{user_id}/lists', params] as const
}

export function getUserUserIdListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdListsQueryKey>
  >({
    queryKey: getUserUserIdListsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['lists']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdListsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['lists']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserUserIdListsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUserUserIdPublicationsQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{user_id}/publications', params] as const
}

export function getUserUserIdPublicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['publications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['publications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['publications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdPublicationsQueryKey>
  >({
    queryKey: getUserUserIdPublicationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['publications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['publications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdPublicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['publications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdPublicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUserUserIdTopArticlesQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{user_id}/top_articles', params] as const
}

export function getUserUserIdTopArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['top_articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['top_articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['top_articles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['top_articles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdTopArticlesQueryKey>
  >({
    queryKey: getUserUserIdTopArticlesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .top_articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdTopArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['top_articles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['top_articles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['top_articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdTopArticlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['top_articles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdTopArticlesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
