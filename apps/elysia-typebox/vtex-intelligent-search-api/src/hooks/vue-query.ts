import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getAutocompleteSuggestionsQueryOptions(
  options?: Parameters<typeof client.autocomplete_suggestions.get>[0],
) {
  return {
    queryKey: getAutocompleteSuggestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.autocomplete_suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutocompleteSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.autocomplete_suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.autocomplete_suggestions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.autocomplete_suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.autocomplete_suggestions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutocompleteSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.autocomplete_suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutocompleteSuggestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.autocomplete_suggestions.get({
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

export function getBannersFacetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.banners>[0]>,
  options?: Parameters<ReturnType<typeof client.banners>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['banners', '/banners/{facets}', toValue(params), keyArgs] as const
}

export function getBannersFacetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.banners>[0]>,
  options?: Parameters<ReturnType<typeof client.banners>['get']>[0],
) {
  return {
    queryKey: computed(() => getBannersFacetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .banners(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBannersFacets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.banners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.banners>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.banners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.banners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.banners>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBannersFacetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.banners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBannersFacetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .banners(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCorrectionSearchQueryKey(
  options?: Parameters<typeof client.correction_search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['correction_search', '/correction_search', keyArgs] as const
}

export function getCorrectionSearchQueryOptions(
  options?: Parameters<typeof client.correction_search.get>[0],
) {
  return {
    queryKey: getCorrectionSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.correction_search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCorrectionSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.correction_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.correction_search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.correction_search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.correction_search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorrectionSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.correction_search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorrectionSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.correction_search.get({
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

export function getFacetsFacetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.facets>[0]>,
  options?: Parameters<ReturnType<typeof client.facets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['facets', '/facets/{facets}', toValue(params), keyArgs] as const
}

export function getFacetsFacetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.facets>[0]>,
  options?: Parameters<ReturnType<typeof client.facets>['get']>[0],
) {
  return {
    queryKey: computed(() => getFacetsFacetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .facets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFacetsFacets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.facets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.facets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.facets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.facets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.facets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFacetsFacetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.facets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFacetsFacetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .facets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProductSearchFacetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.product_search>[0]>,
  options?: Parameters<ReturnType<typeof client.product_search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product_search', '/product_search/{facets}', toValue(params), keyArgs] as const
}

export function getProductSearchFacetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.product_search>[0]>,
  options?: Parameters<ReturnType<typeof client.product_search>['get']>[0],
) {
  return {
    queryKey: computed(() => getProductSearchFacetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .product_search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductSearchFacets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.product_search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.product_search>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.product_search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.product_search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.product_search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductSearchFacetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.product_search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductSearchFacetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .product_search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchSuggestionsQueryKey(
  options?: Parameters<typeof client.search_suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search_suggestions', '/search_suggestions', keyArgs] as const
}

export function getSearchSuggestionsQueryOptions(
  options?: Parameters<typeof client.search_suggestions.get>[0],
) {
  return {
    queryKey: getSearchSuggestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search_suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search_suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search_suggestions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search_suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search_suggestions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search_suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchSuggestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search_suggestions.get({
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

export function getTopSearchesQueryKey(options?: Parameters<typeof client.top_searches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top_searches', '/top_searches', keyArgs] as const
}

export function getTopSearchesQueryOptions(
  options?: Parameters<typeof client.top_searches.get>[0],
) {
  return {
    queryKey: getTopSearchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.top_searches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTopSearches<
  TData = Extract<Awaited<ReturnType<typeof client.top_searches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.top_searches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.top_searches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.top_searches.get>>, { error: null }>['data'],
          ReturnType<typeof getTopSearchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.top_searches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTopSearchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.top_searches.get({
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
