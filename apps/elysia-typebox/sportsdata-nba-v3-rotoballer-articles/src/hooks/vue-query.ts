import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatRotoBallerArticlesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{format}', '/{format}/RotoBallerArticles', toValue(params)] as const
}

export function getFormatRotoBallerArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['RotoBallerArticles']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatRotoBallerArticlesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).RotoBallerArticles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatRotoBallerArticlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFormatRotoBallerArticlesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).RotoBallerArticles.get({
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

export function getFormatRotoBallerArticlesByDateDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['RotoBallerArticlesByDate']>[0]>,
) {
  return [
    '{format}',
    '/{format}/RotoBallerArticlesByDate/{date}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatRotoBallerArticlesByDateDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['RotoBallerArticlesByDate']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatRotoBallerArticlesByDateDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .RotoBallerArticlesByDate(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['RotoBallerArticlesByDate']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatRotoBallerArticlesByDateDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFormatRotoBallerArticlesByDateDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .RotoBallerArticlesByDate(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatRotoBallerArticlesByPlayerIDPlayeridQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/RotoBallerArticlesByPlayerID/{playerid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatRotoBallerArticlesByPlayerIDPlayeridQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatRotoBallerArticlesByPlayerIDPlayeridQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .RotoBallerArticlesByPlayerID(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatRotoBallerArticlesByPlayerIDPlayeridQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFormatRotoBallerArticlesByPlayerIDPlayeridQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .RotoBallerArticlesByPlayerID(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
