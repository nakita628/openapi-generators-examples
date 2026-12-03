import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createDataDivisionsGroupedbyparty<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataDivisionsGroupedbypartyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.groupedbyparty.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataDivisionsGroupedbypartyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDataDivisionsMembervoting<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataDivisionsMembervotingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.Divisions.membervoting.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDataDivisionsMembervotingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDataDivisionsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.Divisions.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataDivisionsSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDataDivisionsSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDataDivisionsSearchTotalResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataDivisionsSearchTotalResultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.searchTotalResults.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataDivisionsSearchTotalResultsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDataDivisionsDivisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.data.Divisions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataDivisionsDivisionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data.Divisions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataDivisionsDivisionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
