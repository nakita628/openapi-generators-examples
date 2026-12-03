import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAutocompleteSuggestionsKey() {
  return ['autocomplete_suggestions'] as const
}

export function getBannersKey() {
  return ['banners'] as const
}

export function getCorrectionSearchKey() {
  return ['correction_search'] as const
}

export function getFacetsKey() {
  return ['facets'] as const
}

export function getProductSearchKey() {
  return ['product_search'] as const
}

export function getSearchSuggestionsKey() {
  return ['search_suggestions'] as const
}

export function getTopSearchesKey() {
  return ['top_searches'] as const
}

export function getAutocompleteSuggestionsQueryKey(
  options?: Parameters<typeof client.autocomplete_suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['autocomplete_suggestions', '/autocomplete_suggestions', keyArgs] as const
}

export function getAutocompleteSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.autocomplete_suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete_suggestions.get>>['error'], null>,
>(options?: Parameters<typeof client.autocomplete_suggestions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.autocomplete_suggestions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutocompleteSuggestionsQueryKey>
  >({
    queryKey: getAutocompleteSuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.autocomplete_suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAutocompleteSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.autocomplete_suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete_suggestions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.autocomplete_suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutocompleteSuggestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.autocomplete_suggestions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAutocompleteSuggestionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBannersFacetsQueryKey(
  params: Parameters<typeof client.banners>[0],
  options?: Parameters<ReturnType<typeof client.banners>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['banners', '/banners/{facets}', params, keyArgs] as const
}

export function getBannersFacetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.banners>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.banners>[0],
  options?: Parameters<ReturnType<typeof client.banners>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.banners>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBannersFacetsQueryKey>
  >({
    queryKey: getBannersFacetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .banners(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBannersFacets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.banners>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.banners>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.banners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBannersFacetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banners>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBannersFacetsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCorrectionSearchQueryKey(
  options?: Parameters<typeof client.correction_search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['correction_search', '/correction_search', keyArgs] as const
}

export function getCorrectionSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.correction_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.correction_search.get>>['error'], null>,
>(options?: Parameters<typeof client.correction_search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.correction_search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCorrectionSearchQueryKey>
  >({
    queryKey: getCorrectionSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.correction_search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCorrectionSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.correction_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.correction_search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.correction_search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCorrectionSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.correction_search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCorrectionSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFacetsFacetsQueryKey(
  params: Parameters<typeof client.facets>[0],
  options?: Parameters<ReturnType<typeof client.facets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['facets', '/facets/{facets}', params, keyArgs] as const
}

export function getFacetsFacetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.facets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.facets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.facets>[0],
  options?: Parameters<ReturnType<typeof client.facets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.facets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFacetsFacetsQueryKey>
  >({
    queryKey: getFacetsFacetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .facets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFacetsFacets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.facets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.facets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.facets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.facets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFacetsFacetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.facets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFacetsFacetsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getProductSearchFacetsQueryKey(
  params: Parameters<typeof client.product_search>[0],
  options?: Parameters<ReturnType<typeof client.product_search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product_search', '/product_search/{facets}', params, keyArgs] as const
}

export function getProductSearchFacetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.product_search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.product_search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.product_search>[0],
  options?: Parameters<ReturnType<typeof client.product_search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.product_search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductSearchFacetsQueryKey>
  >({
    queryKey: getProductSearchFacetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .product_search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProductSearchFacets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.product_search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.product_search>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.product_search>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.product_search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductSearchFacetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.product_search>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProductSearchFacetsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSearchSuggestionsQueryKey(
  options?: Parameters<typeof client.search_suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search_suggestions', '/search_suggestions', keyArgs] as const
}

export function getSearchSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search_suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search_suggestions.get>>['error'], null>,
>(options?: Parameters<typeof client.search_suggestions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search_suggestions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchSuggestionsQueryKey>
  >({
    queryKey: getSearchSuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search_suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search_suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search_suggestions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search_suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchSuggestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search_suggestions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchSuggestionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTopSearchesQueryKey(options?: Parameters<typeof client.top_searches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top_searches', '/top_searches', keyArgs] as const
}

export function getTopSearchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.top_searches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top_searches.get>>['error'], null>,
>(options?: Parameters<typeof client.top_searches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.top_searches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopSearchesQueryKey>
  >({
    queryKey: getTopSearchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.top_searches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTopSearches<
  TData = Extract<Awaited<ReturnType<typeof client.top_searches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top_searches.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.top_searches.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTopSearchesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top_searches.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTopSearchesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
