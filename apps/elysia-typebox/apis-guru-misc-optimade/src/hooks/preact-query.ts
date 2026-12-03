import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getInfoKey() {
  return ['info'] as const
}

export function getLinksKey() {
  return ['links'] as const
}

export function getReferencesKey() {
  return ['references'] as const
}

export function getStructuresKey() {
  return ['structures'] as const
}

export function getVersionsKey() {
  return ['versions'] as const
}

export function getInfoQueryKey() {
  return ['info', '/info'] as const
}

export function getInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options?: Parameters<typeof client.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoQueryKey>
  >({
    queryKey: getInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoEntryQueryKey(params: Parameters<typeof client.info>[0]) {
  return ['info', '/info/{entry}', params] as const
}

export function getInfoEntryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info>[0],
  options?: Parameters<ReturnType<typeof client.info>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoEntryQueryKey>
  >({
    queryKey: getInfoEntryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .info(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInfoEntry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoEntryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoEntryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoEntry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoEntryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoEntryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLinksQueryKey(options?: Parameters<typeof client.links.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['links', '/links', keyArgs] as const
}

export function getLinksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.links.get>>['error'], null>,
>(options?: Parameters<typeof client.links.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinksQueryKey>
  >({
    queryKey: getLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.links.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLinks<
  TData = Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.links.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.links.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLinks<
  TData = Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.links.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.links.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReferencesQueryKey(options?: Parameters<typeof client.references.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references', keyArgs] as const
}

export function getReferencesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.references.get>>['error'], null>,
>(options?: Parameters<typeof client.references.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReferencesQueryKey>
  >({
    queryKey: getReferencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.references.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReferences<
  TData = Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.references.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.references.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReferencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReferences<
  TData = Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.references.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.references.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReferencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReferencesEntryIdQueryKey(
  params: Parameters<typeof client.references>[0],
  options?: Parameters<ReturnType<typeof client.references>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/{entry_id}', params, keyArgs] as const
}

export function getReferencesEntryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.references>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.references>[0],
  options?: Parameters<ReturnType<typeof client.references>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReferencesEntryIdQueryKey>
  >({
    queryKey: getReferencesEntryIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .references(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReferencesEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.references>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.references>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReferencesEntryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.references>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReferencesEntryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReferencesEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.references>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.references>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReferencesEntryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.references>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReferencesEntryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStructuresQueryKey(options?: Parameters<typeof client.structures.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['structures', '/structures', keyArgs] as const
}

export function getStructuresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.structures.get>>['error'], null>,
>(options?: Parameters<typeof client.structures.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStructuresQueryKey>
  >({
    queryKey: getStructuresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.structures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStructures<
  TData = Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.structures.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStructuresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.structures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStructuresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStructures<
  TData = Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.structures.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStructuresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.structures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStructuresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStructuresEntryIdQueryKey(
  params: Parameters<typeof client.structures>[0],
  options?: Parameters<ReturnType<typeof client.structures>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['structures', '/structures/{entry_id}', params, keyArgs] as const
}

export function getStructuresEntryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.structures>[0],
  options?: Parameters<ReturnType<typeof client.structures>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStructuresEntryIdQueryKey>
  >({
    queryKey: getStructuresEntryIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .structures(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStructuresEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.structures>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStructuresEntryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.structures>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStructuresEntryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStructuresEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.structures>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStructuresEntryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.structures>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStructuresEntryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVersionsQueryKey() {
  return ['versions', '/versions'] as const
}

export function getVersionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.versions.get>>['error'], null>,
>(options?: Parameters<typeof client.versions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionsQueryKey>
  >({
    queryKey: getVersionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersions<
  TData = Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersions<
  TData = Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
