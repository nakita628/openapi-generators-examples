import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getDomainsKey() {
  return ['domains'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getDomainsSearchQueryKey(
  options?: Parameters<typeof client.domains.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/search', keyArgs] as const
}

export function getDomainsSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.search.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsSearchQueryKey>
  >({
    queryKey: getDomainsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.domains.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.domains.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDomainsTldZoneIdQueryKey(
  params: Parameters<typeof client.domains.tld>[0],
  options?: Parameters<ReturnType<typeof client.domains.tld>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/tld/{zone_id}', params, keyArgs] as const
}

export function getDomainsTldZoneIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains.tld>[0],
  options?: Parameters<ReturnType<typeof client.domains.tld>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains.tld>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsTldZoneIdQueryKey>
  >({
    queryKey: getDomainsTldZoneIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains
        .tld(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsTldZoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains.tld>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains.tld>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTldZoneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains.tld>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsTldZoneIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainsTldZoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains.tld>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains.tld>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTldZoneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains.tld>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsTldZoneIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDomainsTldZoneIdDownloadQueryKey(
  params: Parameters<typeof client.domains.tld>[0],
  options?: Parameters<ReturnType<typeof client.domains.tld>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/tld/{zone_id}/download', params, keyArgs] as const
}

export function getDomainsTldZoneIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains.tld>[0],
  options?: Parameters<ReturnType<typeof client.domains.tld>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains.tld>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsTldZoneIdDownloadQueryKey>
  >({
    queryKey: getDomainsTldZoneIdDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains
        .tld(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsTldZoneIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains.tld>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains.tld>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTldZoneIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains.tld>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDomainsTldZoneIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomainsTldZoneIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains.tld>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains.tld>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTldZoneIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains.tld>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDomainsTldZoneIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDomainsTldZoneIdSearchQueryKey(
  params: Parameters<typeof client.domains.tld>[0],
  options?: Parameters<ReturnType<typeof client.domains.tld>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/tld/{zone_id}/search', params, keyArgs] as const
}

export function getDomainsTldZoneIdSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains.tld>[0],
  options?: Parameters<ReturnType<typeof client.domains.tld>['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains.tld>['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsTldZoneIdSearchQueryKey>
  >({
    queryKey: getDomainsTldZoneIdSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains
        .tld(params)
        .search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsTldZoneIdSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains.tld>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains.tld>['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTldZoneIdSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains.tld>['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDomainsTldZoneIdSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomainsTldZoneIdSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains.tld>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains.tld>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains.tld>['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsTldZoneIdSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains.tld>['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDomainsTldZoneIdSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDomainsUpdatesAddedQueryKey(
  options?: Parameters<typeof client.domains.updates.added.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/updates/added', keyArgs] as const
}

export function getDomainsUpdatesAddedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.added.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.updates.added.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.updates.added.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.updates.added.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsUpdatesAddedQueryKey>
  >({
    queryKey: getDomainsUpdatesAddedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.updates.added.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsUpdatesAdded<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.added.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.updates.added.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domains.updates.added.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsUpdatesAddedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.added.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsUpdatesAddedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainsUpdatesAdded<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.added.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.updates.added.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domains.updates.added.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsUpdatesAddedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.added.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsUpdatesAddedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDomainsUpdatesAddedDownloadQueryKey(
  options?: Parameters<typeof client.domains.updates.added.download.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/updates/added/download', keyArgs] as const
}

export function getDomainsUpdatesAddedDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.added.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.domains.updates.added.download.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.domains.updates.added.download.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.domains.updates.added.download.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsUpdatesAddedDownloadQueryKey>
  >({
    queryKey: getDomainsUpdatesAddedDownloadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.updates.added.download.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsUpdatesAddedDownload<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.added.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.domains.updates.added.download.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domains.updates.added.download.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsUpdatesAddedDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.added.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDomainsUpdatesAddedDownloadQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomainsUpdatesAddedDownload<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.added.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.domains.updates.added.download.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domains.updates.added.download.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsUpdatesAddedDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.added.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDomainsUpdatesAddedDownloadQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDomainsUpdatesDeletedQueryKey(
  options?: Parameters<typeof client.domains.updates.deleted.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/updates/deleted', keyArgs] as const
}

export function getDomainsUpdatesDeletedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.deleted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.updates.deleted.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.updates.deleted.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.domains.updates.deleted.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsUpdatesDeletedQueryKey>
  >({
    queryKey: getDomainsUpdatesDeletedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.updates.deleted.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsUpdatesDeleted<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.deleted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.updates.deleted.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domains.updates.deleted.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsUpdatesDeletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.deleted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsUpdatesDeletedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainsUpdatesDeleted<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.deleted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.updates.deleted.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domains.updates.deleted.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsUpdatesDeletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.deleted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsUpdatesDeletedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDomainsUpdatesDeletedDownloadQueryKey(
  options?: Parameters<typeof client.domains.updates.deleted.download.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/updates/deleted/download', keyArgs] as const
}

export function getDomainsUpdatesDeletedDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.deleted.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.domains.updates.deleted.download.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.domains.updates.deleted.download.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.domains.updates.deleted.download.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsUpdatesDeletedDownloadQueryKey>
  >({
    queryKey: getDomainsUpdatesDeletedDownloadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.updates.deleted.download.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsUpdatesDeletedDownload<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.deleted.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.domains.updates.deleted.download.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domains.updates.deleted.download.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsUpdatesDeletedDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.deleted.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDomainsUpdatesDeletedDownloadQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomainsUpdatesDeletedDownload<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.deleted.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.domains.updates.deleted.download.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domains.updates.deleted.download.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsUpdatesDeletedDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.deleted.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDomainsUpdatesDeletedDownloadQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDomainsUpdatesListQueryKey(
  options?: Parameters<typeof client.domains.updates.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/updates/list', keyArgs] as const
}

export function getDomainsUpdatesListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.updates.list.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.updates.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.updates.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsUpdatesListQueryKey>
  >({
    queryKey: getDomainsUpdatesListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.updates.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsUpdatesList<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.updates.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domains.updates.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsUpdatesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsUpdatesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainsUpdatesList<
  TData = Extract<
    Awaited<ReturnType<typeof client.domains.updates.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.updates.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domains.updates.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsUpdatesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsUpdatesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoApiQueryKey(options?: Parameters<typeof client.info.api.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['info', '/info/api', keyArgs] as const
}

export function getInfoApiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.api.get>>['error'], null>,
>(options?: Parameters<typeof client.info.api.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.api.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoApiQueryKey>
  >({
    queryKey: getInfoApiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoApi<
  TData = Extract<Awaited<ReturnType<typeof client.info.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoApi<
  TData = Extract<Awaited<ReturnType<typeof client.info.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoStatIndexQueryKey(options?: Parameters<typeof client.info.stat.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['info', '/info/stat/', keyArgs] as const
}

export function getInfoStatIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.stat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.stat.get>>['error'], null>,
>(options?: Parameters<typeof client.info.stat.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.stat.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoStatIndexQueryKey>
  >({
    queryKey: getInfoStatIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.stat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoStatIndex<
  TData = Extract<Awaited<ReturnType<typeof client.info.stat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.stat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.stat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoStatIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.stat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoStatIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoStatIndex<
  TData = Extract<Awaited<ReturnType<typeof client.info.stat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.stat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.stat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoStatIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.stat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoStatIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoStatZoneQueryKey(
  params: Parameters<typeof client.info.stat>[0],
  options?: Parameters<ReturnType<typeof client.info.stat>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['info', '/info/stat/{zone}', params, keyArgs] as const
}

export function getInfoStatZoneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info.stat>[0],
  options?: Parameters<ReturnType<typeof client.info.stat>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInfoStatZoneQueryKey>
  >({
    queryKey: getInfoStatZoneQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info
        .stat(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInfoStatZone<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info.stat>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoStatZoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info.stat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoStatZoneQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoStatZone<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info.stat>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoStatZoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info.stat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoStatZoneQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoTldIndexQueryKey() {
  return ['info', '/info/tld/'] as const
}

export function getInfoTldIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.tld.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.tld.get>>['error'], null>,
>(options?: Parameters<typeof client.info.tld.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.tld.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoTldIndexQueryKey>
  >({
    queryKey: getInfoTldIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.tld.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfoTldIndex<
  TData = Extract<Awaited<ReturnType<typeof client.info.tld.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.tld.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.tld.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoTldIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.tld.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoTldIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoTldIndex<
  TData = Extract<Awaited<ReturnType<typeof client.info.tld.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.tld.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.tld.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoTldIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.tld.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoTldIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoTldZoneQueryKey(
  params: Parameters<typeof client.info.tld>[0],
  options?: Parameters<ReturnType<typeof client.info.tld>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['info', '/info/tld/{zone}', params, keyArgs] as const
}

export function getInfoTldZoneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info.tld>[0],
  options?: Parameters<ReturnType<typeof client.info.tld>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInfoTldZoneQueryKey>
  >({
    queryKey: getInfoTldZoneQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info
        .tld(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInfoTldZone<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info.tld>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoTldZoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info.tld>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoTldZoneQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoTldZone<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info.tld>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoTldZoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info.tld>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoTldZoneQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
