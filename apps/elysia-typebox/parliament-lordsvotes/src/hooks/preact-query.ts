import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getDataKey() {
  return ['data'] as const
}

export function getDataDivisionsGroupedbypartyQueryKey(
  options?: Parameters<typeof client.data.Divisions.groupedbyparty.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/Divisions/groupedbyparty', keyArgs] as const
}

export function getDataDivisionsGroupedbypartyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.data.Divisions.groupedbyparty.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataDivisionsGroupedbypartyQueryKey>
  >({
    queryKey: getDataDivisionsGroupedbypartyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.Divisions.groupedbyparty.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataDivisionsGroupedbyparty<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataDivisionsGroupedbypartyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.groupedbyparty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataDivisionsGroupedbypartyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataDivisionsGroupedbyparty<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataDivisionsGroupedbypartyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.groupedbyparty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataDivisionsGroupedbypartyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataDivisionsMembervotingQueryKey(
  options: Parameters<typeof client.data.Divisions.membervoting.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/Divisions/membervoting', keyArgs] as const
}

export function getDataDivisionsMembervotingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.data.Divisions.membervoting.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataDivisionsMembervotingQueryKey>
  >({
    queryKey: getDataDivisionsMembervotingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.Divisions.membervoting.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataDivisionsMembervoting<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataDivisionsMembervotingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.Divisions.membervoting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDataDivisionsMembervotingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataDivisionsMembervoting<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataDivisionsMembervotingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.Divisions.membervoting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDataDivisionsMembervotingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDataDivisionsSearchQueryKey(
  options?: Parameters<typeof client.data.Divisions.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/Divisions/search', keyArgs] as const
}

export function getDataDivisionsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.Divisions.search.get>>['error'], null>,
>(options?: Parameters<typeof client.data.Divisions.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.data.Divisions.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataDivisionsSearchQueryKey>
  >({
    queryKey: getDataDivisionsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.Divisions.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataDivisionsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.Divisions.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.Divisions.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataDivisionsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDataDivisionsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataDivisionsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.Divisions.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.Divisions.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataDivisionsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDataDivisionsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDataDivisionsSearchTotalResultsQueryKey(
  options?: Parameters<typeof client.data.Divisions.searchTotalResults.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/Divisions/searchTotalResults', keyArgs] as const
}

export function getDataDivisionsSearchTotalResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.data.Divisions.searchTotalResults.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataDivisionsSearchTotalResultsQueryKey>
  >({
    queryKey: getDataDivisionsSearchTotalResultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.Divisions.searchTotalResults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataDivisionsSearchTotalResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataDivisionsSearchTotalResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.searchTotalResults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataDivisionsSearchTotalResultsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataDivisionsSearchTotalResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataDivisionsSearchTotalResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.searchTotalResults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataDivisionsSearchTotalResultsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDataDivisionsDivisionIdQueryKey(
  params: Parameters<typeof client.data.Divisions>[0],
) {
  return ['data', '/data/Divisions/{divisionId}', params] as const
}

export function getDataDivisionsDivisionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.Divisions>[0],
  options?: Parameters<ReturnType<typeof client.data.Divisions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataDivisionsDivisionIdQueryKey>
  >({
    queryKey: getDataDivisionsDivisionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .Divisions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataDivisionsDivisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.Divisions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataDivisionsDivisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data.Divisions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataDivisionsDivisionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataDivisionsDivisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.Divisions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataDivisionsDivisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data.Divisions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataDivisionsDivisionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
