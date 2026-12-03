import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAmzKey() {
  return ['amz'] as const
}

export function getAmzAmazonLookupBuyRecommendationsQueryKey(
  options: Parameters<(typeof client.amz)['amazon-lookup-buy-recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['amz', '/amz/amazon-lookup-buy-recommendations', keyArgs] as const
}

export function getAmzAmazonLookupBuyRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.amz)['amazon-lookup-buy-recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.amz)['amazon-lookup-buy-recommendations']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.amz)['amazon-lookup-buy-recommendations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.amz)['amazon-lookup-buy-recommendations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAmzAmazonLookupBuyRecommendationsQueryKey>
  >({
    queryKey: getAmzAmazonLookupBuyRecommendationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.amz['amazon-lookup-buy-recommendations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAmzAmazonLookupBuyRecommendations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.amz)['amazon-lookup-buy-recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.amz)['amazon-lookup-buy-recommendations']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.amz)['amazon-lookup-buy-recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAmzAmazonLookupBuyRecommendationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.amz)['amazon-lookup-buy-recommendations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAmzAmazonLookupBuyRecommendationsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAmzAmazonLookupProductQueryKey(
  options: Parameters<(typeof client.amz)['amazon-lookup-product']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['amz', '/amz/amazon-lookup-product', keyArgs] as const
}

export function getAmzAmazonLookupProductQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.amz)['amazon-lookup-product']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.amz)['amazon-lookup-product']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.amz)['amazon-lookup-product']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.amz)['amazon-lookup-product']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAmzAmazonLookupProductQueryKey>
  >({
    queryKey: getAmzAmazonLookupProductQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.amz['amazon-lookup-product'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAmzAmazonLookupProduct<
  TData = Extract<
    Awaited<ReturnType<(typeof client.amz)['amazon-lookup-product']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.amz)['amazon-lookup-product']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.amz)['amazon-lookup-product']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAmzAmazonLookupProductQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.amz)['amazon-lookup-product']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAmzAmazonLookupProductQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAmzAmazonSearchByKeywordQueryKey(
  options: Parameters<(typeof client.amz)['amazon-search-by-keyword']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['amz', '/amz/amazon-search-by-keyword', keyArgs] as const
}

export function getAmzAmazonSearchByKeywordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.amz)['amazon-search-by-keyword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.amz)['amazon-search-by-keyword']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.amz)['amazon-search-by-keyword']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.amz)['amazon-search-by-keyword']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAmzAmazonSearchByKeywordQueryKey>
  >({
    queryKey: getAmzAmazonSearchByKeywordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.amz['amazon-search-by-keyword'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAmzAmazonSearchByKeyword<
  TData = Extract<
    Awaited<ReturnType<(typeof client.amz)['amazon-search-by-keyword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.amz)['amazon-search-by-keyword']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.amz)['amazon-search-by-keyword']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAmzAmazonSearchByKeywordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.amz)['amazon-search-by-keyword']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAmzAmazonSearchByKeywordQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAmzSortOptionsQueryKey() {
  return ['amz', '/amz/sort-options'] as const
}

export function getAmzSortOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.amz)['sort-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.amz)['sort-options']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.amz)['sort-options']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.amz)['sort-options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAmzSortOptionsQueryKey>
  >({
    queryKey: getAmzSortOptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.amz['sort-options'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAmzSortOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.amz)['sort-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.amz)['sort-options']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.amz)['sort-options']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAmzSortOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.amz)['sort-options']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAmzSortOptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
