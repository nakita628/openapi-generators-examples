import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getEventsEventOccurrences202609QueryOptions(
  options?: Parameters<(typeof client.events)['event-occurrences']['2026-09']['get']>[0],
) {
  return {
    queryKey: getEventsEventOccurrences202609QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events['event-occurrences']['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.events)['event-occurrences']['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.events)['event-occurrences']['2026-09']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsEventOccurrences202609QueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEventsEventOccurrences202609QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events['event-occurrences']['2026-09'].get({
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

export function getEventsEventOccurrences202609EventTypesQueryKey() {
  return ['events', '/events/event-occurrences/2026-09/event-types'] as const
}

export function getEventsEventOccurrences202609EventTypesQueryOptions(
  options?: Parameters<
    (typeof client.events)['event-occurrences']['2026-09']['event-types']['get']
  >[0],
) {
  return {
    queryKey: getEventsEventOccurrences202609EventTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events['event-occurrences']['2026-09'][
        'event-types'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.events)['event-occurrences']['2026-09']['event-types']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.events)['event-occurrences']['2026-09']['event-types']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsEventOccurrences202609EventTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEventsEventOccurrences202609EventTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events['event-occurrences']['2026-09'][
          'event-types'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
