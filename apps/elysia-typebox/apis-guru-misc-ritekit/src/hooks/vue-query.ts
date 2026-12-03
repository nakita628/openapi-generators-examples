import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV1EmojiAutoEmojifyQueryKey(
  options: Parameters<(typeof client.v1.emoji)['auto-emojify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/emoji/auto-emojify', keyArgs] as const
}

export function getV1EmojiAutoEmojifyQueryOptions(
  options: Parameters<(typeof client.v1.emoji)['auto-emojify']['get']>[0],
) {
  return {
    queryKey: getV1EmojiAutoEmojifyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.emoji['auto-emojify'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmojiAutoEmojify<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.emoji)['auto-emojify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.emoji)['auto-emojify']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.emoji)['auto-emojify']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.emoji)['auto-emojify']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmojiAutoEmojifyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.emoji)['auto-emojify']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmojiAutoEmojifyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.emoji['auto-emojify'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1EmojiSuggestionsQueryKey(
  options: Parameters<typeof client.v1.emoji.suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/emoji/suggestions', keyArgs] as const
}

export function getV1EmojiSuggestionsQueryOptions(
  options: Parameters<typeof client.v1.emoji.suggestions.get>[0],
) {
  return {
    queryKey: getV1EmojiSuggestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.emoji.suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmojiSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.emoji.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.emoji.suggestions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.emoji.suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.emoji.suggestions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmojiSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.emoji.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmojiSuggestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.emoji.suggestions.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ImagesAnimateQueryKey(
  options: Parameters<typeof client.v1.images.animate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/images/animate', keyArgs] as const
}

export function getV1ImagesAnimateQueryOptions(
  options: Parameters<typeof client.v1.images.animate.get>[0],
) {
  return {
    queryKey: getV1ImagesAnimateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.images.animate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ImagesAnimate<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.images.animate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.images.animate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.images.animate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.images.animate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ImagesAnimateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.images.animate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ImagesAnimateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.images.animate.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ImagesLogoQueryKey(options: Parameters<typeof client.v1.images.logo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/images/logo', keyArgs] as const
}

export function getV1ImagesLogoQueryOptions(
  options: Parameters<typeof client.v1.images.logo.get>[0],
) {
  return {
    queryKey: getV1ImagesLogoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.images.logo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ImagesLogo<
  TData = Extract<Awaited<ReturnType<typeof client.v1.images.logo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.images.logo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.images.logo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.images.logo.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ImagesLogoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.images.logo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ImagesLogoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.images.logo.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ImagesQuoteQueryKey(
  options: Parameters<typeof client.v1.images.quote.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/images/quote', keyArgs] as const
}

export function getV1ImagesQuoteQueryOptions(
  options: Parameters<typeof client.v1.images.quote.get>[0],
) {
  return {
    queryKey: getV1ImagesQuoteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.images.quote.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ImagesQuote<
  TData = Extract<Awaited<ReturnType<typeof client.v1.images.quote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.images.quote.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.images.quote.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.images.quote.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ImagesQuoteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.images.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ImagesQuoteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.images.quote.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1LinkCtaQueryKey() {
  return ['v1', '/v1/link/cta'] as const
}

export function getV1LinkCtaQueryOptions(options?: Parameters<typeof client.v1.link.cta.get>[0]) {
  return {
    queryKey: getV1LinkCtaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.link.cta.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1LinkCta<
  TData = Extract<Awaited<ReturnType<typeof client.v1.link.cta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.link.cta.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.link.cta.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.link.cta.get>>, { error: null }>['data'],
          ReturnType<typeof getV1LinkCtaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.link.cta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1LinkCtaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.link.cta.get({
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

export function getV1LinkShortLinkQueryKey(
  options: Parameters<(typeof client.v1.link)['short-link']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/link/short-link', keyArgs] as const
}

export function getV1LinkShortLinkQueryOptions(
  options: Parameters<(typeof client.v1.link)['short-link']['get']>[0],
) {
  return {
    queryKey: getV1LinkShortLinkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.link['short-link'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1LinkShortLink<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.link)['short-link']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.link)['short-link']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.link)['short-link']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.link)['short-link']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LinkShortLinkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.link)['short-link']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1LinkShortLinkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.link['short-link'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1SearchTrendingQueryKey(
  options?: Parameters<typeof client.v1.search.trending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/search/trending', keyArgs] as const
}

export function getV1SearchTrendingQueryOptions(
  options?: Parameters<typeof client.v1.search.trending.get>[0],
) {
  return {
    queryKey: getV1SearchTrendingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.search.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SearchTrending<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.search.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.search.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.search.trending.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.search.trending.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SearchTrendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.search.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SearchTrendingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.search.trending.get({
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

export function getV1StatsAutoHashtagQueryKey(
  options: Parameters<(typeof client.v1.stats)['auto-hashtag']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/auto-hashtag', keyArgs] as const
}

export function getV1StatsAutoHashtagQueryOptions(
  options: Parameters<(typeof client.v1.stats)['auto-hashtag']['get']>[0],
) {
  return {
    queryKey: getV1StatsAutoHashtagQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats['auto-hashtag'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsAutoHashtag<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.stats)['auto-hashtag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.stats)['auto-hashtag']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.stats)['auto-hashtag']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.stats)['auto-hashtag']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StatsAutoHashtagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.stats)['auto-hashtag']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1StatsAutoHashtagQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats['auto-hashtag'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1StatsHashtagSuggestionsQueryKey(
  options: Parameters<(typeof client.v1.stats)['hashtag-suggestions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/hashtag-suggestions', keyArgs] as const
}

export function getV1StatsHashtagSuggestionsQueryOptions(
  options: Parameters<(typeof client.v1.stats)['hashtag-suggestions']['get']>[0],
) {
  return {
    queryKey: getV1StatsHashtagSuggestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats['hashtag-suggestions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsHashtagSuggestions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.stats)['hashtag-suggestions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.stats)['hashtag-suggestions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.stats)['hashtag-suggestions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.stats)['hashtag-suggestions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StatsHashtagSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.stats)['hashtag-suggestions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1StatsHashtagSuggestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats['hashtag-suggestions'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1StatsHistoryHashtagQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.history>[0]>,
) {
  return ['v1', '/v1/stats/history/{hashtag}', toValue(params)] as const
}

export function getV1StatsHistoryHashtagQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.history>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stats.history>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1StatsHistoryHashtagQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats
        .history(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsHistoryHashtag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.history>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.history>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.history>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stats.history>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stats.history>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StatsHistoryHashtagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stats.history>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1StatsHistoryHashtagQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats
          .history(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1StatsMultipleHashtagsQueryKey(
  options: Parameters<(typeof client.v1.stats)['multiple-hashtags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/multiple-hashtags', keyArgs] as const
}

export function getV1StatsMultipleHashtagsQueryOptions(
  options: Parameters<(typeof client.v1.stats)['multiple-hashtags']['get']>[0],
) {
  return {
    queryKey: getV1StatsMultipleHashtagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats['multiple-hashtags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsMultipleHashtags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.stats)['multiple-hashtags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.stats)['multiple-hashtags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.stats)['multiple-hashtags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.stats)['multiple-hashtags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StatsMultipleHashtagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.stats)['multiple-hashtags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1StatsMultipleHashtagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats['multiple-hashtags'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2InstagramHashtagsCleanerQueryKey(
  options: Parameters<(typeof client.v2.instagram)['hashtags-cleaner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/instagram/hashtags-cleaner', keyArgs] as const
}

export function getV2InstagramHashtagsCleanerQueryOptions(
  options: Parameters<(typeof client.v2.instagram)['hashtags-cleaner']['get']>[0],
) {
  return {
    queryKey: getV2InstagramHashtagsCleanerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.instagram['hashtags-cleaner'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2InstagramHashtagsCleaner<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.instagram)['hashtags-cleaner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.instagram)['hashtags-cleaner']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.instagram)['hashtags-cleaner']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.instagram)['hashtags-cleaner']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InstagramHashtagsCleanerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.instagram)['hashtags-cleaner']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2InstagramHashtagsCleanerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.instagram['hashtags-cleaner'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
