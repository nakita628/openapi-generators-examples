import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1DomainsQueryKey(
  options?: Parameters<typeof client.v1beta1.domains.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/domains', keyArgs] as const
}

export function getV1beta1DomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.v1beta1.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1DomainsQueryKey>
  >({
    queryKey: getV1beta1DomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1Domains<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1DomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1DomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1Domains<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1DomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1DomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1beta1NameQueryKey(params: Parameters<typeof client.v1beta1>[0]) {
  return ['v1beta1', '/v1beta1/{name}', params] as const
}

export function getV1beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameQueryKey>
  >({
    queryKey: getV1beta1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1beta1ParentTrafficStatsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['trafficStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/trafficStats', params, keyArgs] as const
}

export function getV1beta1ParentTrafficStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['trafficStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['trafficStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['trafficStats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['trafficStats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentTrafficStatsQueryKey>
  >({
    queryKey: getV1beta1ParentTrafficStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .trafficStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentTrafficStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['trafficStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['trafficStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['trafficStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentTrafficStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['trafficStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentTrafficStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentTrafficStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['trafficStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['trafficStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['trafficStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentTrafficStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['trafficStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentTrafficStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
