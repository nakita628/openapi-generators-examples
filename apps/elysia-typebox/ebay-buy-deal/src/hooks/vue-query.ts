import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getDealItemQueryOptions(options: Parameters<typeof client.deal_item.get>[0]) {
  return {
    queryKey: getDealItemQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deal_item.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDealItem<
  TData = Extract<Awaited<ReturnType<typeof client.deal_item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deal_item.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.deal_item.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.deal_item.get>>, { error: null }>['data'],
          ReturnType<typeof getDealItemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.deal_item.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDealItemQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deal_item.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventQueryKey(options: Parameters<typeof client.event.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['event', '/event', keyArgs] as const
}

export function getEventQueryOptions(options: Parameters<typeof client.event.get>[0]) {
  return {
    queryKey: getEventQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.event.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEvent<
  TData = Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.event.get>>, { error: null }>['data'],
          ReturnType<typeof getEventQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.event.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
) {
  return ['event', '/event/{event_id}', toValue(params)] as const
}

export function getEventEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options: Parameters<ReturnType<typeof client.event>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventEventIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .event(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.event>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.event>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.event>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.event>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventEventIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .event(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventItemQueryKey(options: Parameters<typeof client.event_item.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['event_item', '/event_item', keyArgs] as const
}

export function getEventItemQueryOptions(options: Parameters<typeof client.event_item.get>[0]) {
  return {
    queryKey: getEventItemQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.event_item.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventItem<
  TData = Extract<Awaited<ReturnType<typeof client.event_item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_item.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.event_item.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.event_item.get>>, { error: null }>['data'],
          ReturnType<typeof getEventItemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.event_item.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventItemQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.event_item.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
