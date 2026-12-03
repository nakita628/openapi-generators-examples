import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getV1EmojiAutoEmojifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.emoji)['auto-emojify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.emoji)['auto-emojify']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.emoji)['auto-emojify']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.emoji)['auto-emojify']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EmojiAutoEmojifyQueryKey>
  >({
    queryKey: getV1EmojiAutoEmojifyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.emoji['auto-emojify'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.emoji)['auto-emojify']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EmojiAutoEmojifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.emoji)['auto-emojify']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1EmojiAutoEmojifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1EmojiAutoEmojify<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.emoji)['auto-emojify']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EmojiAutoEmojifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.emoji)['auto-emojify']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1EmojiAutoEmojifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1EmojiSuggestionsQueryKey(
  options: Parameters<typeof client.v1.emoji.suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/emoji/suggestions', keyArgs] as const
}

export function getV1EmojiSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.emoji.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.emoji.suggestions.get>>['error'], null>,
>(options: Parameters<typeof client.v1.emoji.suggestions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.emoji.suggestions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1EmojiSuggestionsQueryKey>
  >({
    queryKey: getV1EmojiSuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.emoji.suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.emoji.suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EmojiSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.emoji.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1EmojiSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1EmojiSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.emoji.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.emoji.suggestions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.emoji.suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EmojiSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.emoji.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1EmojiSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ImagesAnimateQueryKey(
  options: Parameters<typeof client.v1.images.animate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/images/animate', keyArgs] as const
}

export function getV1ImagesAnimateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.images.animate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.images.animate.get>>['error'], null>,
>(options: Parameters<typeof client.v1.images.animate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.images.animate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ImagesAnimateQueryKey>
  >({
    queryKey: getV1ImagesAnimateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.images.animate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.images.animate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImagesAnimateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.images.animate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1ImagesAnimateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ImagesAnimate<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.images.animate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.images.animate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.images.animate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImagesAnimateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.images.animate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1ImagesAnimateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ImagesLogoQueryKey(options: Parameters<typeof client.v1.images.logo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/images/logo', keyArgs] as const
}

export function getV1ImagesLogoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.images.logo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.images.logo.get>>['error'], null>,
>(options: Parameters<typeof client.v1.images.logo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.images.logo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ImagesLogoQueryKey>
  >({
    queryKey: getV1ImagesLogoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.images.logo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ImagesLogo<
  TData = Extract<Awaited<ReturnType<typeof client.v1.images.logo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.images.logo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.images.logo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImagesLogoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.images.logo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1ImagesLogoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ImagesLogo<
  TData = Extract<Awaited<ReturnType<typeof client.v1.images.logo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.images.logo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.images.logo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImagesLogoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.images.logo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1ImagesLogoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ImagesQuoteQueryKey(
  options: Parameters<typeof client.v1.images.quote.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/images/quote', keyArgs] as const
}

export function getV1ImagesQuoteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.images.quote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.images.quote.get>>['error'], null>,
>(options: Parameters<typeof client.v1.images.quote.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.images.quote.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ImagesQuoteQueryKey>
  >({
    queryKey: getV1ImagesQuoteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.images.quote.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ImagesQuote<
  TData = Extract<Awaited<ReturnType<typeof client.v1.images.quote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.images.quote.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.images.quote.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImagesQuoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.images.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1ImagesQuoteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ImagesQuote<
  TData = Extract<Awaited<ReturnType<typeof client.v1.images.quote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.images.quote.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.images.quote.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImagesQuoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.images.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1ImagesQuoteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1LinkCtaQueryKey() {
  return ['v1', '/v1/link/cta'] as const
}

export function getV1LinkCtaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.link.cta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.link.cta.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.link.cta.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.link.cta.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1LinkCtaQueryKey>
  >({
    queryKey: getV1LinkCtaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.link.cta.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1LinkCta<
  TData = Extract<Awaited<ReturnType<typeof client.v1.link.cta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.link.cta.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.link.cta.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LinkCtaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.link.cta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LinkCtaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1LinkCta<
  TData = Extract<Awaited<ReturnType<typeof client.v1.link.cta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.link.cta.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.link.cta.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LinkCtaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.link.cta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LinkCtaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1LinkShortLinkQueryKey(
  options: Parameters<(typeof client.v1.link)['short-link']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/link/short-link', keyArgs] as const
}

export function getV1LinkShortLinkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.link)['short-link']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.link)['short-link']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.link)['short-link']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.link)['short-link']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LinkShortLinkQueryKey>
  >({
    queryKey: getV1LinkShortLinkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.link['short-link'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.link)['short-link']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LinkShortLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.link)['short-link']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1LinkShortLinkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1LinkShortLink<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.link)['short-link']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LinkShortLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.link)['short-link']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1LinkShortLinkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1SearchTrendingQueryKey(
  options?: Parameters<typeof client.v1.search.trending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/search/trending', keyArgs] as const
}

export function getV1SearchTrendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.search.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.search.trending.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.search.trending.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.search.trending.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SearchTrendingQueryKey>
  >({
    queryKey: getV1SearchTrendingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.search.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.search.trending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SearchTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.search.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SearchTrendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SearchTrending<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.search.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.search.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.search.trending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SearchTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.search.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SearchTrendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1StatsAutoHashtagQueryKey(
  options: Parameters<(typeof client.v1.stats)['auto-hashtag']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/auto-hashtag', keyArgs] as const
}

export function getV1StatsAutoHashtagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.stats)['auto-hashtag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.stats)['auto-hashtag']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.stats)['auto-hashtag']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.stats)['auto-hashtag']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1StatsAutoHashtagQueryKey>
  >({
    queryKey: getV1StatsAutoHashtagQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.stats['auto-hashtag'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.stats)['auto-hashtag']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatsAutoHashtagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.stats)['auto-hashtag']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1StatsAutoHashtagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1StatsAutoHashtag<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.stats)['auto-hashtag']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatsAutoHashtagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.stats)['auto-hashtag']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1StatsAutoHashtagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1StatsHashtagSuggestionsQueryKey(
  options: Parameters<(typeof client.v1.stats)['hashtag-suggestions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/hashtag-suggestions', keyArgs] as const
}

export function getV1StatsHashtagSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.stats)['hashtag-suggestions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.stats)['hashtag-suggestions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.stats)['hashtag-suggestions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.stats)['hashtag-suggestions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1StatsHashtagSuggestionsQueryKey>
  >({
    queryKey: getV1StatsHashtagSuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.stats['hashtag-suggestions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.stats)['hashtag-suggestions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatsHashtagSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.stats)['hashtag-suggestions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1StatsHashtagSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1StatsHashtagSuggestions<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.stats)['hashtag-suggestions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatsHashtagSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.stats)['hashtag-suggestions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1StatsHashtagSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1StatsHistoryHashtagQueryKey(
  params: Parameters<typeof client.v1.stats.history>[0],
) {
  return ['v1', '/v1/stats/history/{hashtag}', params] as const
}

export function getV1StatsHistoryHashtagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.history>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.history>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.stats.history>[0],
  options?: Parameters<ReturnType<typeof client.v1.stats.history>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.stats.history>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1StatsHistoryHashtagQueryKey>
  >({
    queryKey: getV1StatsHistoryHashtagQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.stats
        .history(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.stats.history>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.stats.history>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatsHistoryHashtagQueryKey>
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
      ...getV1StatsHistoryHashtagQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1StatsHistoryHashtag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.history>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.history>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.stats.history>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.stats.history>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatsHistoryHashtagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stats.history>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1StatsHistoryHashtagQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getV1StatsMultipleHashtagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.stats)['multiple-hashtags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.stats)['multiple-hashtags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.stats)['multiple-hashtags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.stats)['multiple-hashtags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1StatsMultipleHashtagsQueryKey>
  >({
    queryKey: getV1StatsMultipleHashtagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.stats['multiple-hashtags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.stats)['multiple-hashtags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatsMultipleHashtagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.stats)['multiple-hashtags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1StatsMultipleHashtagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1StatsMultipleHashtags<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.stats)['multiple-hashtags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatsMultipleHashtagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.stats)['multiple-hashtags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1StatsMultipleHashtagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2InstagramHashtagsCleanerQueryKey(
  options: Parameters<(typeof client.v2.instagram)['hashtags-cleaner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/instagram/hashtags-cleaner', keyArgs] as const
}

export function getV2InstagramHashtagsCleanerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.instagram)['hashtags-cleaner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.instagram)['hashtags-cleaner']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v2.instagram)['hashtags-cleaner']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.instagram)['hashtags-cleaner']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InstagramHashtagsCleanerQueryKey>
  >({
    queryKey: getV2InstagramHashtagsCleanerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.instagram['hashtags-cleaner'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.instagram)['hashtags-cleaner']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InstagramHashtagsCleanerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.instagram)['hashtags-cleaner']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2InstagramHashtagsCleanerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2InstagramHashtagsCleaner<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.instagram)['hashtags-cleaner']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InstagramHashtagsCleanerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.instagram)['hashtags-cleaner']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2InstagramHashtagsCleanerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
