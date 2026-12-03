import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getDealItemKey() {
  return ['deal_item'] as const
}

export function getEventKey() {
  return ['event'] as const
}

export function getEventItemKey() {
  return ['event_item'] as const
}

export function getDealItemQueryKey(options: Parameters<typeof client.deal_item.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deal_item', '/deal_item', keyArgs] as const
}

export function getDealItemQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.deal_item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deal_item.get>>['error'], null>,
>(options: Parameters<typeof client.deal_item.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deal_item.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDealItemQueryKey>
  >({
    queryKey: getDealItemQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deal_item.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDealItem<
  TData = Extract<Awaited<ReturnType<typeof client.deal_item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deal_item.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deal_item.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDealItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.deal_item.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDealItemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDealItem<
  TData = Extract<Awaited<ReturnType<typeof client.deal_item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deal_item.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deal_item.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDealItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.deal_item.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDealItemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventQueryKey(options: Parameters<typeof client.event.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['event', '/event', keyArgs] as const
}

export function getEventQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event.get>>['error'], null>,
>(options: Parameters<typeof client.event.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventQueryKey>
  >({
    queryKey: getEventQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.event.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvent<
  TData = Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEventQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvent<
  TData = Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEventQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventEventIdQueryKey(params: Parameters<typeof client.event>[0]) {
  return ['event', '/event/{event_id}', params] as const
}

export function getEventEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.event>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.event>[0],
  options: Parameters<ReturnType<typeof client.event>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.event>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventEventIdQueryKey>
  >({
    queryKey: getEventEventIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .event(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.event>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.event>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.event>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEventEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.event>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.event>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.event>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEventEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventItemQueryKey(options: Parameters<typeof client.event_item.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['event_item', '/event_item', keyArgs] as const
}

export function getEventItemQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.event_item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_item.get>>['error'], null>,
>(options: Parameters<typeof client.event_item.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.event_item.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventItemQueryKey>
  >({
    queryKey: getEventItemQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.event_item.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEventItem<
  TData = Extract<Awaited<ReturnType<typeof client.event_item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_item.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.event_item.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.event_item.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEventItemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventItem<
  TData = Extract<Awaited<ReturnType<typeof client.event_item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_item.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.event_item.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.event_item.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEventItemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
