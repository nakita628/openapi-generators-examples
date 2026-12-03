import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getAreasKey() {
  return ['areas'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getJurisdictionKey() {
  return ['jurisdiction'] as const
}

export function getJurisdictiongeographyKey() {
  return ['jurisdictiongeography'] as const
}

export function getAreasQueryKey(options?: Parameters<typeof client.areas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['areas', '/areas', keyArgs] as const
}

export function getAreasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.areas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.areas.get>>['error'], null>,
>(options?: Parameters<typeof client.areas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.areas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAreasQueryKey>
  >({
    queryKey: getAreasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.areas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAreas<
  TData = Extract<Awaited<ReturnType<typeof client.areas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.areas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.areas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAreasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.areas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAreasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAreas<
  TData = Extract<Awaited<ReturnType<typeof client.areas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.areas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.areas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAreasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.areas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAreasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJurisdictionQueryKey(options?: Parameters<typeof client.jurisdiction.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jurisdiction', '/jurisdiction', keyArgs] as const
}

export function getJurisdictionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jurisdiction.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jurisdiction.get>>['error'], null>,
>(options?: Parameters<typeof client.jurisdiction.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jurisdiction.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJurisdictionQueryKey>
  >({
    queryKey: getJurisdictionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jurisdiction.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJurisdiction<
  TData = Extract<Awaited<ReturnType<typeof client.jurisdiction.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jurisdiction.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jurisdiction.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJurisdictionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jurisdiction.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJurisdictionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJurisdiction<
  TData = Extract<Awaited<ReturnType<typeof client.jurisdiction.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jurisdiction.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jurisdiction.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJurisdictionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jurisdiction.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJurisdictionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJurisdictiongeographyQueryKey(
  options?: Parameters<typeof client.jurisdictiongeography.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jurisdictiongeography', '/jurisdictiongeography', keyArgs] as const
}

export function getJurisdictiongeographyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.jurisdictiongeography.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jurisdictiongeography.get>>['error'], null>,
>(options?: Parameters<typeof client.jurisdictiongeography.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jurisdictiongeography.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJurisdictiongeographyQueryKey>
  >({
    queryKey: getJurisdictiongeographyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jurisdictiongeography.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJurisdictiongeography<
  TData = Extract<
    Awaited<ReturnType<typeof client.jurisdictiongeography.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jurisdictiongeography.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.jurisdictiongeography.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJurisdictiongeographyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jurisdictiongeography.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJurisdictiongeographyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJurisdictiongeography<
  TData = Extract<
    Awaited<ReturnType<typeof client.jurisdictiongeography.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jurisdictiongeography.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.jurisdictiongeography.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJurisdictiongeographyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jurisdictiongeography.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJurisdictiongeographyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
