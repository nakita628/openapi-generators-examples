import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmObjectLibrary202609EnablementQueryKey() {
  return ['crm', '/crm/object-library/2026-09/enablement'] as const
}

export function getCrmObjectLibrary202609EnablementQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjectLibrary202609EnablementQueryKey>
  >({
    queryKey: getCrmObjectLibrary202609EnablementQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm['object-library']['2026-09'].enablement.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmObjectLibrary202609Enablement<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjectLibrary202609EnablementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmObjectLibrary202609EnablementQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmObjectLibrary202609Enablement<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjectLibrary202609EnablementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmObjectLibrary202609EnablementQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmObjectLibrary202609EnablementObjectTypeIdQueryKey(
  params: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']>[0],
) {
  return ['crm', '/crm/object-library/2026-09/enablement/{objectTypeId}', params] as const
}

export function getCrmObjectLibrary202609EnablementObjectTypeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjectLibrary202609EnablementObjectTypeIdQueryKey>
  >({
    queryKey: getCrmObjectLibrary202609EnablementObjectTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm['object-library']['2026-09']
        .enablement(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmObjectLibrary202609EnablementObjectTypeId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjectLibrary202609EnablementObjectTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmObjectLibrary202609EnablementObjectTypeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmObjectLibrary202609EnablementObjectTypeId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-library']['2026-09']['enablement']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjectLibrary202609EnablementObjectTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm)['object-library']['2026-09']['enablement']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmObjectLibrary202609EnablementObjectTypeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
