import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getRestKey() {
  return ['rest'] as const
}

export function getRestV1FeedQueryKey(options?: Parameters<typeof client.rest.v1.feed.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/v1/feed', keyArgs] as const
}

export function getRestV1FeedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rest.v1.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.feed.get>>['error'], null>,
>(options?: Parameters<typeof client.rest.v1.feed.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rest.v1.feed.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRestV1FeedQueryKey>
  >({
    queryKey: getRestV1FeedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.v1.feed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRestV1Feed<
  TData = Extract<Awaited<ReturnType<typeof client.rest.v1.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.feed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rest.v1.feed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1FeedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.feed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRestV1FeedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRestV1Feed<
  TData = Extract<Awaited<ReturnType<typeof client.rest.v1.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.feed.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rest.v1.feed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1FeedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.feed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRestV1FeedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRestV1FeedTodayQueryKey(
  options?: Parameters<typeof client.rest.v1.feed.today.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/v1/feed/today', keyArgs] as const
}

export function getRestV1FeedTodayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.v1.feed.today.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.feed.today.get>>['error'], null>,
>(options?: Parameters<typeof client.rest.v1.feed.today.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rest.v1.feed.today.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRestV1FeedTodayQueryKey>
  >({
    queryKey: getRestV1FeedTodayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.v1.feed.today.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rest.v1.feed.today.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1FeedTodayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.feed.today.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRestV1FeedTodayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRestV1FeedToday<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.v1.feed.today.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.feed.today.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rest.v1.feed.today.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1FeedTodayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.feed.today.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRestV1FeedTodayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRestV1NeoBrowseQueryKey(
  options?: Parameters<typeof client.rest.v1.neo.browse.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/v1/neo/browse', keyArgs] as const
}

export function getRestV1NeoBrowseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.v1.neo.browse.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.neo.browse.get>>['error'], null>,
>(options?: Parameters<typeof client.rest.v1.neo.browse.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rest.v1.neo.browse.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRestV1NeoBrowseQueryKey>
  >({
    queryKey: getRestV1NeoBrowseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.v1.neo.browse.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rest.v1.neo.browse.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1NeoBrowseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.neo.browse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRestV1NeoBrowseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRestV1NeoBrowse<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.v1.neo.browse.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.neo.browse.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rest.v1.neo.browse.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1NeoBrowseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.neo.browse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRestV1NeoBrowseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRestV1NeoSentryQueryKey(
  options?: Parameters<typeof client.rest.v1.neo.sentry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/v1/neo/sentry', keyArgs] as const
}

export function getRestV1NeoSentryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.v1.neo.sentry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.neo.sentry.get>>['error'], null>,
>(options?: Parameters<typeof client.rest.v1.neo.sentry.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rest.v1.neo.sentry.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRestV1NeoSentryQueryKey>
  >({
    queryKey: getRestV1NeoSentryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.v1.neo.sentry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rest.v1.neo.sentry.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1NeoSentryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.neo.sentry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRestV1NeoSentryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRestV1NeoSentry<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.v1.neo.sentry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.neo.sentry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rest.v1.neo.sentry.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1NeoSentryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.neo.sentry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRestV1NeoSentryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRestV1NeoSentryAsteroidIdQueryKey(
  params: Parameters<typeof client.rest.v1.neo.sentry>[0],
) {
  return ['rest', '/rest/v1/neo/sentry/{asteroid_id}', params] as const
}

export function getRestV1NeoSentryAsteroidIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo.sentry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo.sentry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.v1.neo.sentry>[0],
  options?: Parameters<ReturnType<typeof client.rest.v1.neo.sentry>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo.sentry>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestV1NeoSentryAsteroidIdQueryKey>
  >({
    queryKey: getRestV1NeoSentryAsteroidIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.v1.neo
        .sentry(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.v1.neo.sentry>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo.sentry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1NeoSentryAsteroidIdQueryKey>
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
      ...getRestV1NeoSentryAsteroidIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestV1NeoSentryAsteroidId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo.sentry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo.sentry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.v1.neo.sentry>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo.sentry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1NeoSentryAsteroidIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.v1.neo.sentry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestV1NeoSentryAsteroidIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestV1NeoAsteroidIdQueryKey(params: Parameters<typeof client.rest.v1.neo>[0]) {
  return ['rest', '/rest/v1/neo/{asteroid_id}', params] as const
}

export function getRestV1NeoAsteroidIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.v1.neo>[0],
  options?: Parameters<ReturnType<typeof client.rest.v1.neo>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestV1NeoAsteroidIdQueryKey>
  >({
    queryKey: getRestV1NeoAsteroidIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.v1
        .neo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.v1.neo>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1NeoAsteroidIdQueryKey>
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
      ...getRestV1NeoAsteroidIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestV1NeoAsteroidId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.v1.neo>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.v1.neo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1NeoAsteroidIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.v1.neo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestV1NeoAsteroidIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestV1StatsQueryKey() {
  return ['rest', '/rest/v1/stats'] as const
}

export function getRestV1StatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rest.v1.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.rest.v1.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rest.v1.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRestV1StatsQueryKey>
  >({
    queryKey: getRestV1StatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.v1.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRestV1Stats<
  TData = Extract<Awaited<ReturnType<typeof client.rest.v1.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rest.v1.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1StatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRestV1StatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRestV1Stats<
  TData = Extract<Awaited<ReturnType<typeof client.rest.v1.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.v1.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rest.v1.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRestV1StatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.v1.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRestV1StatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
