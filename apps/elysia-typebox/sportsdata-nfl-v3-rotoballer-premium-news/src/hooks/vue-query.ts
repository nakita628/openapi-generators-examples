import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatRotoBallerPremiumNewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{format}', '/{format}/RotoBallerPremiumNews', toValue(params)] as const
}

export function getFormatRotoBallerPremiumNewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatRotoBallerPremiumNewsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).RotoBallerPremiumNews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatRotoBallerPremiumNews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatRotoBallerPremiumNewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatRotoBallerPremiumNewsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).RotoBallerPremiumNews.get({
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

export function getFormatRotoBallerPremiumNewsByDateDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/RotoBallerPremiumNewsByDate/{date}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatRotoBallerPremiumNewsByDateDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFormatRotoBallerPremiumNewsByDateDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .RotoBallerPremiumNewsByDate(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatRotoBallerPremiumNewsByDateDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatRotoBallerPremiumNewsByDateDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatRotoBallerPremiumNewsByDateDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .RotoBallerPremiumNewsByDate(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/RotoBallerPremiumNewsByPlayerID/{playerid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .RotoBallerPremiumNewsByPlayerID(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatRotoBallerPremiumNewsByPlayerIDPlayerid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFormatRotoBallerPremiumNewsByPlayerIDPlayeridQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .RotoBallerPremiumNewsByPlayerID(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatRotoBallerPremiumNewsByTeamTeamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>[0]
  >,
) {
  return [
    '{format}',
    '/{format}/RotoBallerPremiumNewsByTeam/{team}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFormatRotoBallerPremiumNewsByTeamTeamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFormatRotoBallerPremiumNewsByTeamTeamQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .RotoBallerPremiumNewsByTeam(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatRotoBallerPremiumNewsByTeamTeam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatRotoBallerPremiumNewsByTeamTeamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatRotoBallerPremiumNewsByTeamTeamQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .RotoBallerPremiumNewsByTeam(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
