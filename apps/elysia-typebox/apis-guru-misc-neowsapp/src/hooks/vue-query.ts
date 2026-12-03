import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getRestKey() {
  return ['rest'] as const
}

export function getRestV1FeedQueryKey(options?: Parameters<typeof client.rest.v1.feed.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/v1/feed', keyArgs] as const
}

export function getRestV1FeedQueryOptions(options?: Parameters<typeof client.rest.v1.feed.get>[0]) {
  return {
    queryKey: getRestV1FeedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.v1.feed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestV1Feed<
  TData = Extract<Awaited<ReturnType<typeof client.rest.v1.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.feed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rest.v1.feed.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rest.v1.feed.get>>, { error: null }>['data'],
          ReturnType<typeof getRestV1FeedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.feed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestV1FeedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.v1.feed.get({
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

export function getRestV1FeedTodayQueryKey(
  options?: Parameters<typeof client.rest.v1.feed.today.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/v1/feed/today', keyArgs] as const
}

export function getRestV1FeedTodayQueryOptions(
  options?: Parameters<typeof client.rest.v1.feed.today.get>[0],
) {
  return {
    queryKey: getRestV1FeedTodayQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.v1.feed.today.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestV1FeedToday<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.v1.feed.today.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.feed.today.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.v1.feed.today.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rest.v1.feed.today.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestV1FeedTodayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.feed.today.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestV1FeedTodayQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.v1.feed.today.get({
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

export function getRestV1NeoBrowseQueryKey(
  options?: Parameters<typeof client.rest.v1.neo.browse.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/v1/neo/browse', keyArgs] as const
}

export function getRestV1NeoBrowseQueryOptions(
  options?: Parameters<typeof client.rest.v1.neo.browse.get>[0],
) {
  return {
    queryKey: getRestV1NeoBrowseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.v1.neo.browse.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestV1NeoBrowse<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.v1.neo.browse.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.neo.browse.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.v1.neo.browse.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rest.v1.neo.browse.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestV1NeoBrowseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.neo.browse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestV1NeoBrowseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.v1.neo.browse.get({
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

export function getRestV1NeoSentryQueryKey(
  options?: Parameters<typeof client.rest.v1.neo.sentry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/v1/neo/sentry', keyArgs] as const
}

export function getRestV1NeoSentryQueryOptions(
  options?: Parameters<typeof client.rest.v1.neo.sentry.get>[0],
) {
  return {
    queryKey: getRestV1NeoSentryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.v1.neo.sentry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestV1NeoSentry<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.v1.neo.sentry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.neo.sentry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.v1.neo.sentry.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rest.v1.neo.sentry.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestV1NeoSentryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.neo.sentry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestV1NeoSentryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.v1.neo.sentry.get({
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

export function getRestV1NeoSentryAsteroidIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.v1.neo.sentry>[0]>,
) {
  return ['rest', '/rest/v1/neo/sentry/{asteroid_id}', toValue(params)] as const
}

export function getRestV1NeoSentryAsteroidIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.v1.neo.sentry>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.v1.neo.sentry>['get']>[0],
) {
  return {
    queryKey: computed(() => getRestV1NeoSentryAsteroidIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.v1.neo
        .sentry(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestV1NeoSentryAsteroidId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo.sentry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo.sentry>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.v1.neo.sentry>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo.sentry>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo.sentry>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestV1NeoSentryAsteroidIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.v1.neo.sentry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestV1NeoSentryAsteroidIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.v1.neo
          .sentry(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestV1NeoAsteroidIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.v1.neo>[0]>,
) {
  return ['rest', '/rest/v1/neo/{asteroid_id}', toValue(params)] as const
}

export function getRestV1NeoAsteroidIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.v1.neo>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.v1.neo>['get']>[0],
) {
  return {
    queryKey: computed(() => getRestV1NeoAsteroidIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.v1
        .neo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestV1NeoAsteroidId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.v1.neo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestV1NeoAsteroidIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.v1.neo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestV1NeoAsteroidIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.v1
          .neo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestV1StatsQueryKey() {
  return ['rest', '/rest/v1/stats'] as const
}

export function getRestV1StatsQueryOptions(
  options?: Parameters<typeof client.rest.v1.stats.get>[0],
) {
  return {
    queryKey: getRestV1StatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.v1.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestV1Stats<
  TData = Extract<Awaited<ReturnType<typeof client.rest.v1.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rest.v1.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rest.v1.stats.get>>, { error: null }>['data'],
          ReturnType<typeof getRestV1StatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestV1StatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.v1.stats.get({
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
