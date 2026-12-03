import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useArticleArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.article>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.article>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArticleArticleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArticleArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.article>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.article>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArticleArticleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useArticleArticleIdContent<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticleArticleIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticleArticleIdContent<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticleArticleIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useArticleArticleIdFans<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['fans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdFansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['fans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticleArticleIdFansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticleArticleIdFans<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['fans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdFansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['fans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticleArticleIdFansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useArticleArticleIdMarkdown<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['markdown']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdMarkdownQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['markdown']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticleArticleIdMarkdownQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticleArticleIdMarkdown<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['markdown']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdMarkdownQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['markdown']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticleArticleIdMarkdownQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useArticleArticleIdRelated<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticleArticleIdRelatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticleArticleIdRelated<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticleArticleIdRelatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useArticleArticleIdResponses<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['responses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['responses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getArticleArticleIdResponsesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseArticleArticleIdResponses<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.article>['responses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticleArticleIdResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['responses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getArticleArticleIdResponsesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useLatestpostsTopicSlug<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.latestposts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLatestpostsTopicSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.latestposts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLatestpostsTopicSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLatestpostsTopicSlug<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.latestposts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLatestpostsTopicSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.latestposts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLatestpostsTopicSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useListListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.list>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.list>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListListIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.list>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.list>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListListIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useListListIdArticles<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.list>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListListIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.list>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListListIdArticlesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListListIdArticles<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.list>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListListIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.list>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListListIdArticlesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useListListIdResponses<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.list>['responses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListListIdResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.list>['responses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getListListIdResponsesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListListIdResponses<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.list>['responses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListListIdResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.list>['responses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getListListIdResponsesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePublicationIdForPublicationSlug<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.publication.id_for>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicationIdForPublicationSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication.id_for>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicationIdForPublicationSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicationIdForPublicationSlug<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.publication.id_for>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicationIdForPublicationSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication.id_for>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicationIdForPublicationSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePublicationPublicationId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.publication>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicationPublicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicationPublicationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicationPublicationId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.publication>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicationPublicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicationPublicationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePublicationPublicationIdArticles<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.publication>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicationPublicationIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicationPublicationIdArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicationPublicationIdArticles<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.publication>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicationPublicationIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicationPublicationIdArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePublicationPublicationIdNewsletter<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.publication>['newsletter']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicationPublicationIdNewsletterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication>['newsletter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicationPublicationIdNewsletterQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicationPublicationIdNewsletter<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.publication>['newsletter']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicationPublicationIdNewsletterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.publication>['newsletter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicationPublicationIdNewsletterQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useRelatedTagsTag<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.related_tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRelatedTagsTagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.related_tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRelatedTagsTagQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRelatedTagsTag<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.related_tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRelatedTagsTagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.related_tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRelatedTagsTagQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTopWriterTopicSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.top_writer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopWriterTopicSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.top_writer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTopWriterTopicSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTopWriterTopicSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.top_writer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopWriterTopicSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.top_writer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTopWriterTopicSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTopfeedsTagMode<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.topfeeds>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopfeedsTagModeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.topfeeds>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTopfeedsTagModeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTopfeedsTagMode<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.topfeeds>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopfeedsTagModeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.topfeeds>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTopfeedsTagModeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useUserIdForUsername<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.id_for>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdForUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.id_for>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdForUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserIdForUsername<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.id_for>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdForUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.id_for>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdForUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useUserUserIdArticles<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserUserIdArticlesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserUserIdArticles<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserUserIdArticlesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useUserUserIdFollowers<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdFollowersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdFollowers<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdFollowersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useUserUserIdFollowing<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdFollowingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdFollowing<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdFollowingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useUserUserIdInterests<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['interests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdInterestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['interests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdInterestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdInterests<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['interests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdInterestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['interests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdInterestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useUserUserIdLists<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserUserIdListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserUserIdLists<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserUserIdListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useUserUserIdPublications<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['publications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdPublicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdPublicationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdPublications<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['publications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdPublicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdPublicationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useUserUserIdTopArticles<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['top_articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdTopArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['top_articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUserIdTopArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdTopArticles<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['top_articles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdTopArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['top_articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUserIdTopArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
