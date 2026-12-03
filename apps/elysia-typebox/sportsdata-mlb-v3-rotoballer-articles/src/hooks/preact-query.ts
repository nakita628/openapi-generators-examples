import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatRotoBallerArticlesQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/RotoBallerArticles', params] as const
}

export function getFormatRotoBallerArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['RotoBallerArticles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRotoBallerArticlesQueryKey>
  >({
    queryKey: getFormatRotoBallerArticlesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).RotoBallerArticles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFormatRotoBallerArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['RotoBallerArticles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatRotoBallerArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatRotoBallerArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['RotoBallerArticles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatRotoBallerArticlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatRotoBallerArticlesByDateDateQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByDate']>[0],
) {
  return ['{format}', '/{format}/RotoBallerArticlesByDate/{date}', params, params2] as const
}

export function getFormatRotoBallerArticlesByDateDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByDate']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRotoBallerArticlesByDateDateQueryKey>
  >({
    queryKey: getFormatRotoBallerArticlesByDateDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .RotoBallerArticlesByDate(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatRotoBallerArticlesByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByDate']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerArticlesByDateDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatRotoBallerArticlesByDateDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatRotoBallerArticlesByDateDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByDate']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerArticlesByDateDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatRotoBallerArticlesByDateDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatRotoBallerArticlesByPlayerIDPlayeridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>[0],
) {
  return ['{format}', '/{format}/RotoBallerArticlesByPlayerID/{playerid}', params, params2] as const
}

export function getFormatRotoBallerArticlesByPlayerIDPlayeridQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRotoBallerArticlesByPlayerIDPlayeridQueryKey>
  >({
    queryKey: getFormatRotoBallerArticlesByPlayerIDPlayeridQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .RotoBallerArticlesByPlayerID(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatRotoBallerArticlesByPlayerIDPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerArticlesByPlayerIDPlayeridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatRotoBallerArticlesByPlayerIDPlayeridQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatRotoBallerArticlesByPlayerIDPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRotoBallerArticlesByPlayerIDPlayeridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatRotoBallerArticlesByPlayerIDPlayeridQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
