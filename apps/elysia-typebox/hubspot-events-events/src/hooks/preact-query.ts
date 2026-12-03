import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getEventsKey() {
  return ['events'] as const
}

export function getEventsEventOccurrences202609QueryKey(
  options?: Parameters<(typeof client.events)['event-occurrences']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/event-occurrences/2026-09', keyArgs] as const
}

export function getEventsEventOccurrences202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['event-occurrences']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-occurrences']['2026-09']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.events)['event-occurrences']['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['event-occurrences']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventOccurrences202609QueryKey>
  >({
    queryKey: getEventsEventOccurrences202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events['event-occurrences']['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEventsEventOccurrences202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['event-occurrences']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-occurrences']['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.events)['event-occurrences']['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventOccurrences202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.events)['event-occurrences']['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEventsEventOccurrences202609QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventsEventOccurrences202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['event-occurrences']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-occurrences']['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.events)['event-occurrences']['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventOccurrences202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.events)['event-occurrences']['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventsEventOccurrences202609QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventsEventOccurrences202609EventTypesQueryKey() {
  return ['events', '/events/event-occurrences/2026-09/event-types'] as const
}

export function getEventsEventOccurrences202609EventTypesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.events)['event-occurrences']['2026-09']['event-types']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.events)['event-occurrences']['2026-09']['event-types']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.events)['event-occurrences']['2026-09']['event-types']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.events)['event-occurrences']['2026-09']['event-types']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventOccurrences202609EventTypesQueryKey>
  >({
    queryKey: getEventsEventOccurrences202609EventTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events['event-occurrences']['2026-09'][
        'event-types'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsEventOccurrences202609EventTypes<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.events)['event-occurrences']['2026-09']['event-types']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.events)['event-occurrences']['2026-09']['event-types']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.events)['event-occurrences']['2026-09']['event-types']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventOccurrences202609EventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.events)['event-occurrences']['2026-09']['event-types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEventsEventOccurrences202609EventTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventsEventOccurrences202609EventTypes<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.events)['event-occurrences']['2026-09']['event-types']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.events)['event-occurrences']['2026-09']['event-types']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.events)['event-occurrences']['2026-09']['event-types']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventOccurrences202609EventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.events)['event-occurrences']['2026-09']['event-types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventsEventOccurrences202609EventTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
