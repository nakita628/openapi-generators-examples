import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getFacetsKey() {
  return ['Facets'] as const
}

export function getOpenSearchKey() {
  return ['OpenSearch'] as const
}

export function getOpenSearchDescriptionKey() {
  return ['OpenSearchDescription'] as const
}

export function getSuggestKey() {
  return ['suggest'] as const
}

export function getFacetsQueryKey(options?: Parameters<typeof client.Facets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Facets', '/Facets', keyArgs] as const
}

export function getFacetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Facets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Facets.get>>['error'], null>,
>(options?: Parameters<typeof client.Facets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Facets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFacetsQueryKey>
  >({
    queryKey: getFacetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Facets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFacets<
  TData = Extract<Awaited<ReturnType<typeof client.Facets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Facets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Facets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFacetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Facets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFacetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFacets<
  TData = Extract<Awaited<ReturnType<typeof client.Facets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Facets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Facets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFacetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Facets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFacetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOpenSearchQueryKey(options?: Parameters<typeof client.OpenSearch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['OpenSearch', '/OpenSearch', keyArgs] as const
}

export function getOpenSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.OpenSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.OpenSearch.get>>['error'], null>,
>(options?: Parameters<typeof client.OpenSearch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.OpenSearch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenSearchQueryKey>
  >({
    queryKey: getOpenSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.OpenSearch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOpenSearch<
  TData = Extract<Awaited<ReturnType<typeof client.OpenSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.OpenSearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.OpenSearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOpenSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.OpenSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOpenSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOpenSearch<
  TData = Extract<Awaited<ReturnType<typeof client.OpenSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.OpenSearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.OpenSearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOpenSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.OpenSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOpenSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOpenSearchDescriptionQueryKey() {
  return ['OpenSearchDescription', '/OpenSearchDescription'] as const
}

export function getOpenSearchDescriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.OpenSearchDescription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.OpenSearchDescription.get>>['error'], null>,
>(options?: Parameters<typeof client.OpenSearchDescription.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.OpenSearchDescription.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenSearchDescriptionQueryKey>
  >({
    queryKey: getOpenSearchDescriptionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.OpenSearchDescription.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOpenSearchDescription<
  TData = Extract<
    Awaited<ReturnType<typeof client.OpenSearchDescription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.OpenSearchDescription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.OpenSearchDescription.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOpenSearchDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.OpenSearchDescription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOpenSearchDescriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOpenSearchDescription<
  TData = Extract<
    Awaited<ReturnType<typeof client.OpenSearchDescription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.OpenSearchDescription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.OpenSearchDescription.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOpenSearchDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.OpenSearchDescription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOpenSearchDescriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSuggestQueryKey(options: Parameters<typeof client.suggest.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suggest', '/suggest', keyArgs] as const
}

export function getSuggestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.suggest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suggest.get>>['error'], null>,
>(options: Parameters<typeof client.suggest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.suggest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuggestQueryKey>
  >({
    queryKey: getSuggestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.suggest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuggest<
  TData = Extract<Awaited<ReturnType<typeof client.suggest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suggest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suggest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuggest<
  TData = Extract<Awaited<ReturnType<typeof client.suggest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.suggest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.suggest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
