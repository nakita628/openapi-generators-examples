import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getDomainsSearchQueryOptions(
  options?: Parameters<typeof client.domains.search.get>[0],
) {
  return {
    queryKey: getDomainsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.domains.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.domains.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.domains.search.get>>, { error: null }>['data'],
          ReturnType<typeof getDomainsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.search.get({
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

export function getDomainsTldZoneIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains.tld>[0]>,
  options?: Parameters<ReturnType<typeof client.domains.tld>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/tld/{zone_id}', toValue(params), keyArgs] as const
}

export function getDomainsTldZoneIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains.tld>[0]>,
  options?: Parameters<ReturnType<typeof client.domains.tld>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsTldZoneIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains
        .tld(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains.tld>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains.tld>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains.tld>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsTldZoneIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains.tld>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsTldZoneIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains
          .tld(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomainsTldZoneIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains.tld>[0]>,
  options?: Parameters<ReturnType<typeof client.domains.tld>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/tld/{zone_id}/download', toValue(params), keyArgs] as const
}

export function getDomainsTldZoneIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains.tld>[0]>,
  options?: Parameters<ReturnType<typeof client.domains.tld>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsTldZoneIdDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains
        .tld(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains.tld>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains.tld>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains.tld>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsTldZoneIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomainsTldZoneIdDownloadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains
          .tld(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomainsTldZoneIdSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains.tld>[0]>,
  options?: Parameters<ReturnType<typeof client.domains.tld>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/tld/{zone_id}/search', toValue(params), keyArgs] as const
}

export function getDomainsTldZoneIdSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains.tld>[0]>,
  options?: Parameters<ReturnType<typeof client.domains.tld>['search']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsTldZoneIdSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains
        .tld(toValue(params))
        .search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.domains.tld>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains.tld>['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains.tld>['search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsTldZoneIdSearchQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomainsTldZoneIdSearchQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains
          .tld(toValue(params))
          .search.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getDomainsUpdatesAddedQueryOptions(
  options?: Parameters<typeof client.domains.updates.added.get>[0],
) {
  return {
    queryKey: getDomainsUpdatesAddedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.updates.added.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.domains.updates.added.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.domains.updates.added.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsUpdatesAddedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.added.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainsUpdatesAddedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.updates.added.get({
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

export function getDomainsUpdatesAddedDownloadQueryKey(
  options?: Parameters<typeof client.domains.updates.added.download.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/updates/added/download', keyArgs] as const
}

export function getDomainsUpdatesAddedDownloadQueryOptions(
  options?: Parameters<typeof client.domains.updates.added.download.get>[0],
) {
  return {
    queryKey: getDomainsUpdatesAddedDownloadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.updates.added.download.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.domains.updates.added.download.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.domains.updates.added.download.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsUpdatesAddedDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDomainsUpdatesAddedDownloadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.updates.added.download.get({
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

export function getDomainsUpdatesDeletedQueryKey(
  options?: Parameters<typeof client.domains.updates.deleted.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/updates/deleted', keyArgs] as const
}

export function getDomainsUpdatesDeletedQueryOptions(
  options?: Parameters<typeof client.domains.updates.deleted.get>[0],
) {
  return {
    queryKey: getDomainsUpdatesDeletedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.updates.deleted.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.domains.updates.deleted.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.domains.updates.deleted.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsUpdatesDeletedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.deleted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainsUpdatesDeletedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.updates.deleted.get({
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

export function getDomainsUpdatesDeletedDownloadQueryKey(
  options?: Parameters<typeof client.domains.updates.deleted.download.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/updates/deleted/download', keyArgs] as const
}

export function getDomainsUpdatesDeletedDownloadQueryOptions(
  options?: Parameters<typeof client.domains.updates.deleted.download.get>[0],
) {
  return {
    queryKey: getDomainsUpdatesDeletedDownloadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.updates.deleted.download.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.domains.updates.deleted.download.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.domains.updates.deleted.download.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsUpdatesDeletedDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDomainsUpdatesDeletedDownloadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.updates.deleted.download.get({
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

export function getDomainsUpdatesListQueryKey(
  options?: Parameters<typeof client.domains.updates.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/updates/list', keyArgs] as const
}

export function getDomainsUpdatesListQueryOptions(
  options?: Parameters<typeof client.domains.updates.list.get>[0],
) {
  return {
    queryKey: getDomainsUpdatesListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.updates.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.domains.updates.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.domains.updates.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsUpdatesListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.updates.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainsUpdatesListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.updates.list.get({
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

export function getInfoApiQueryKey(options?: Parameters<typeof client.info.api.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['info', '/info/api', keyArgs] as const
}

export function getInfoApiQueryOptions(options?: Parameters<typeof client.info.api.get>[0]) {
  return {
    queryKey: getInfoApiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoApi<
  TData = Extract<Awaited<ReturnType<typeof client.info.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.api.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.api.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoApiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.api.get({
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

export function getInfoStatIndexQueryKey(options?: Parameters<typeof client.info.stat.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['info', '/info/stat/', keyArgs] as const
}

export function getInfoStatIndexQueryOptions(options?: Parameters<typeof client.info.stat.get>[0]) {
  return {
    queryKey: getInfoStatIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.stat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoStatIndex<
  TData = Extract<Awaited<ReturnType<typeof client.info.stat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.stat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.stat.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.stat.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoStatIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.stat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoStatIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.stat.get({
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

export function getInfoStatZoneQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.info.stat>[0]>,
  options?: Parameters<ReturnType<typeof client.info.stat>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['info', '/info/stat/{zone}', toValue(params), keyArgs] as const
}

export function getInfoStatZoneQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.info.stat>[0]>,
  options?: Parameters<ReturnType<typeof client.info.stat>['get']>[0],
) {
  return {
    queryKey: computed(() => getInfoStatZoneQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info
        .stat(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInfoStatZone<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.info.stat>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.info.stat>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInfoStatZoneQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info.stat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInfoStatZoneQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info
          .stat(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInfoTldIndexQueryKey() {
  return ['info', '/info/tld/'] as const
}

export function getInfoTldIndexQueryOptions(options?: Parameters<typeof client.info.tld.get>[0]) {
  return {
    queryKey: getInfoTldIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.tld.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfoTldIndex<
  TData = Extract<Awaited<ReturnType<typeof client.info.tld.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.tld.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.tld.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.tld.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoTldIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.tld.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoTldIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.tld.get({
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

export function getInfoTldZoneQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.info.tld>[0]>,
  options?: Parameters<ReturnType<typeof client.info.tld>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['info', '/info/tld/{zone}', toValue(params), keyArgs] as const
}

export function getInfoTldZoneQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.info.tld>[0]>,
  options?: Parameters<ReturnType<typeof client.info.tld>['get']>[0],
) {
  return {
    queryKey: computed(() => getInfoTldZoneQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info
        .tld(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInfoTldZone<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.info.tld>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.info.tld>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInfoTldZoneQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info.tld>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInfoTldZoneQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info
          .tld(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
