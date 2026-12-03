import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticleArticleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
) {
  return ['article', '/article/{article_id}', toValue(params)] as const
}

export function getArticleArticleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: Parameters<ReturnType<typeof client.article>['get']>[0],
) {
  return {
    queryKey: computed(() => getArticleArticleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .article(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useArticleArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.article>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.article>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticleArticleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.article>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getArticleArticleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .article(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticleArticleIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
) {
  return ['article', '/article/{article_id}/content', toValue(params)] as const
}

export function getArticleArticleIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: Parameters<ReturnType<typeof client.article>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getArticleArticleIdContentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .article(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticleArticleIdContentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getArticleArticleIdContentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .article(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticleArticleIdFansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
) {
  return ['article', '/article/{article_id}/fans', toValue(params)] as const
}

export function getArticleArticleIdFansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: Parameters<ReturnType<typeof client.article>['fans']['get']>[0],
) {
  return {
    queryKey: computed(() => getArticleArticleIdFansQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .article(toValue(params))
        .fans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['fans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['fans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticleArticleIdFansQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getArticleArticleIdFansQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .article(toValue(params))
          .fans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticleArticleIdMarkdownQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
) {
  return ['article', '/article/{article_id}/markdown', toValue(params)] as const
}

export function getArticleArticleIdMarkdownQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: Parameters<ReturnType<typeof client.article>['markdown']['get']>[0],
) {
  return {
    queryKey: computed(() => getArticleArticleIdMarkdownQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .article(toValue(params))
        .markdown.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['markdown']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['markdown']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticleArticleIdMarkdownQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getArticleArticleIdMarkdownQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .article(toValue(params))
          .markdown.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticleArticleIdRelatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
) {
  return ['article', '/article/{article_id}/related', toValue(params)] as const
}

export function getArticleArticleIdRelatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: Parameters<ReturnType<typeof client.article>['related']['get']>[0],
) {
  return {
    queryKey: computed(() => getArticleArticleIdRelatedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .article(toValue(params))
        .related.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['related']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticleArticleIdRelatedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getArticleArticleIdRelatedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .article(toValue(params))
          .related.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticleArticleIdResponsesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
) {
  return ['article', '/article/{article_id}/responses', toValue(params)] as const
}

export function getArticleArticleIdResponsesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: Parameters<ReturnType<typeof client.article>['responses']['get']>[0],
) {
  return {
    queryKey: computed(() => getArticleArticleIdResponsesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .article(toValue(params))
        .responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.article>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['responses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.article>['responses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticleArticleIdResponsesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getArticleArticleIdResponsesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .article(toValue(params))
          .responses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLatestpostsTopicSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.latestposts>[0]>,
) {
  return ['latestposts', '/latestposts/{topic_slug}', toValue(params)] as const
}

export function getLatestpostsTopicSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.latestposts>[0]>,
  options?: Parameters<ReturnType<typeof client.latestposts>['get']>[0],
) {
  return {
    queryKey: computed(() => getLatestpostsTopicSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .latestposts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.latestposts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.latestposts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.latestposts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLatestpostsTopicSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLatestpostsTopicSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .latestposts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListListIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.list>[0]>) {
  return ['list', '/list/{list_id}', toValue(params)] as const
}

export function getListListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.list>[0]>,
  options?: Parameters<ReturnType<typeof client.list>['get']>[0],
) {
  return {
    queryKey: computed(() => getListListIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .list(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.list>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.list>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.list>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.list>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListListIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .list(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListListIdArticlesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.list>[0]>,
) {
  return ['list', '/list/{list_id}/articles', toValue(params)] as const
}

export function getListListIdArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.list>[0]>,
  options?: Parameters<ReturnType<typeof client.list>['articles']['get']>[0],
) {
  return {
    queryKey: computed(() => getListListIdArticlesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .list(toValue(params))
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.list>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.list>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.list>['articles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListListIdArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.list>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListListIdArticlesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .list(toValue(params))
          .articles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListListIdResponsesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.list>[0]>,
) {
  return ['list', '/list/{list_id}/responses', toValue(params)] as const
}

export function getListListIdResponsesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.list>[0]>,
  options?: Parameters<ReturnType<typeof client.list>['responses']['get']>[0],
) {
  return {
    queryKey: computed(() => getListListIdResponsesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .list(toValue(params))
        .responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.list>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.list>['responses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.list>['responses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListListIdResponsesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListListIdResponsesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .list(toValue(params))
          .responses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPublicationIdForPublicationSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.publication.id_for>[0]>,
) {
  return ['publication', '/publication/id_for/{publication_slug}', toValue(params)] as const
}

export function getPublicationIdForPublicationSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.publication.id_for>[0]>,
  options?: Parameters<ReturnType<typeof client.publication.id_for>['get']>[0],
) {
  return {
    queryKey: computed(() => getPublicationIdForPublicationSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.publication
        .id_for(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.publication.id_for>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication.id_for>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication.id_for>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPublicationIdForPublicationSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPublicationIdForPublicationSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.publication
          .id_for(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPublicationPublicationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.publication>[0]>,
) {
  return ['publication', '/publication/{publication_id}', toValue(params)] as const
}

export function getPublicationPublicationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.publication>['get']>[0],
) {
  return {
    queryKey: computed(() => getPublicationPublicationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .publication(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.publication>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPublicationPublicationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPublicationPublicationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .publication(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPublicationPublicationIdArticlesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.publication>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'publication',
    '/publication/{publication_id}/articles',
    toValue(params),
    keyArgs,
  ] as const
}

export function getPublicationPublicationIdArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.publication>['articles']['get']>[0],
) {
  return {
    queryKey: computed(() => getPublicationPublicationIdArticlesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .publication(toValue(params))
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.publication>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication>['articles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPublicationPublicationIdArticlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPublicationPublicationIdArticlesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .publication(toValue(params))
          .articles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPublicationPublicationIdNewsletterQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.publication>[0]>,
) {
  return ['publication', '/publication/{publication_id}/newsletter', toValue(params)] as const
}

export function getPublicationPublicationIdNewsletterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.publication>['newsletter']['get']>[0],
) {
  return {
    queryKey: computed(() => getPublicationPublicationIdNewsletterQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .publication(toValue(params))
        .newsletter.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.publication>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication>['newsletter']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publication>['newsletter']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPublicationPublicationIdNewsletterQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPublicationPublicationIdNewsletterQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .publication(toValue(params))
          .newsletter.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRelatedTagsTagQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.related_tags>[0]>,
) {
  return ['related_tags', '/related_tags/{tag}', toValue(params)] as const
}

export function getRelatedTagsTagQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.related_tags>[0]>,
  options?: Parameters<ReturnType<typeof client.related_tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getRelatedTagsTagQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .related_tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.related_tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.related_tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.related_tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRelatedTagsTagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.related_tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRelatedTagsTagQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .related_tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTopWriterTopicSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.top_writer>[0]>,
  options?: Parameters<ReturnType<typeof client.top_writer>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top_writer', '/top_writer/{topic_slug}', toValue(params), keyArgs] as const
}

export function getTopWriterTopicSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.top_writer>[0]>,
  options?: Parameters<ReturnType<typeof client.top_writer>['get']>[0],
) {
  return {
    queryKey: computed(() => getTopWriterTopicSlugQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .top_writer(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTopWriterTopicSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.top_writer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.top_writer>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTopWriterTopicSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.top_writer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTopWriterTopicSlugQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .top_writer(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTopfeedsTagModeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.topfeeds>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.topfeeds>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.topfeeds>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['topfeeds', '/topfeeds/{tag}/{mode}', toValue(params), toValue(params2), keyArgs] as const
}

export function getTopfeedsTagModeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.topfeeds>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.topfeeds>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.topfeeds>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTopfeedsTagModeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .topfeeds(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.topfeeds>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.topfeeds>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.topfeeds>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.topfeeds>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTopfeedsTagModeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTopfeedsTagModeQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .topfeeds(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserIdForUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user.id_for>[0]>,
) {
  return ['user', '/user/id_for/{username}', toValue(params)] as const
}

export function getUserIdForUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user.id_for>[0]>,
  options?: Parameters<ReturnType<typeof client.user.id_for>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdForUsernameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user
        .id_for(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user.id_for>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.id_for>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.id_for>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdForUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.id_for>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdForUsernameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user
          .id_for(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>) {
  return ['user', '/user/{user_id}', toValue(params)] as const
}

export function getUserUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdArticlesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{user_id}/articles', toValue(params)] as const
}

export function getUserUserIdArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['articles']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdArticlesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['articles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['articles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUserIdArticlesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .articles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdFollowersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{user_id}/followers', toValue(params), keyArgs] as const
}

export function getUserUserIdFollowersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['followers']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdFollowersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['followers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['followers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdFollowersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdFollowersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .followers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdFollowingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['following']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{user_id}/following', toValue(params), keyArgs] as const
}

export function getUserUserIdFollowingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['following']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdFollowingQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .following.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['following']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['following']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdFollowingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdFollowingQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .following.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdInterestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{user_id}/interests', toValue(params)] as const
}

export function getUserUserIdInterestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['interests']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdInterestsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .interests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['interests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['interests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdInterestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdInterestsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .interests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdListsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{user_id}/lists', toValue(params)] as const
}

export function getUserUserIdListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['lists']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdListsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['lists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUserIdListsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .lists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdPublicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{user_id}/publications', toValue(params)] as const
}

export function getUserUserIdPublicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['publications']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdPublicationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['publications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['publications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdPublicationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdPublicationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .publications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdTopArticlesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{user_id}/top_articles', toValue(params)] as const
}

export function getUserUserIdTopArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['top_articles']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdTopArticlesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .top_articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['top_articles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['top_articles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdTopArticlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserUserIdTopArticlesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .top_articles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
