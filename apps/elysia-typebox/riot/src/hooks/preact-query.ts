import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getLolKey() {
  return ['lol'] as const
}

export function getLorKey() {
  return ['lor'] as const
}

export function getRiftboundKey() {
  return ['riftbound'] as const
}

export function getRiotKey() {
  return ['riot'] as const
}

export function getTftKey() {
  return ['tft'] as const
}

export function getValKey() {
  return ['val'] as const
}

export function getRiotAccountV1AccountsByPuuidPuuidQueryKey(
  params: Parameters<(typeof client.riot.account.v1.accounts)['by-puuid']>[0],
) {
  return ['riot', '/riot/account/v1/accounts/by-puuid/{puuid}', params] as const
}

export function getRiotAccountV1AccountsByPuuidPuuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1.accounts)['by-puuid']>[0],
  options?: Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRiotAccountV1AccountsByPuuidPuuidQueryKey>
  >({
    queryKey: getRiotAccountV1AccountsByPuuidPuuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.riot.account.v1.accounts['by-puuid'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRiotAccountV1AccountsByPuuidPuuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1.accounts)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiotAccountV1AccountsByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRiotAccountV1AccountsByPuuidPuuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRiotAccountV1AccountsByPuuidPuuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1.accounts)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiotAccountV1AccountsByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRiotAccountV1AccountsByPuuidPuuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryKey(
  params: Parameters<(typeof client.riot.account.v1.accounts)['by-riot-id']>[0],
  params2: Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>[0],
) {
  return [
    'riot',
    '/riot/account/v1/accounts/by-riot-id/{gameName}/{tagLine}',
    params,
    params2,
  ] as const
}

export function getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1.accounts)['by-riot-id']>[0],
  params2: Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryKey>
  >({
    queryKey: getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.riot.account.v1.accounts['by-riot-id'](params)(
        params2,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRiotAccountV1AccountsByRiotIdGameNameTagLine<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1.accounts)['by-riot-id']>[0],
  params2: Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRiotAccountV1AccountsByRiotIdGameNameTagLine<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1.accounts)['by-riot-id']>[0],
  params2: Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRiotAccountV1AccountsMeQueryKey() {
  return ['riot', '/riot/account/v1/accounts/me'] as const
}

export function getRiotAccountV1AccountsMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.riot.account.v1.accounts.me.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRiotAccountV1AccountsMeQueryKey>
  >({
    queryKey: getRiotAccountV1AccountsMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.riot.account.v1.accounts.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRiotAccountV1AccountsMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiotAccountV1AccountsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riot.account.v1.accounts.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRiotAccountV1AccountsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRiotAccountV1AccountsMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiotAccountV1AccountsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riot.account.v1.accounts.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRiotAccountV1AccountsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryKey(
  params: Parameters<(typeof client.riot.account.v1)['active-shards']['by-game']>[0],
  params2: Parameters<
    ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
  >[0],
) {
  return [
    'riot',
    '/riot/account/v1/active-shards/by-game/{game}/by-puuid/{puuid}',
    params,
    params2,
  ] as const
}

export function getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1)['active-shards']['by-game']>[0],
  params2: Parameters<
    ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryKey>
  >({
    queryKey: getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.riot.account.v1['active-shards']
        ['by-game'](params)
        ['by-puuid'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRiotAccountV1ActiveShardsByGameGameByPuuidPuuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1)['active-shards']['by-game']>[0],
  params2: Parameters<
    ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRiotAccountV1ActiveShardsByGameGameByPuuidPuuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1)['active-shards']['by-game']>[0],
  params2: Parameters<
    ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRiotAccountV1RegionByGameGameByPuuidPuuidQueryKey(
  params: Parameters<(typeof client.riot.account.v1.region)['by-game']>[0],
  params2: Parameters<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>[0],
) {
  return [
    'riot',
    '/riot/account/v1/region/by-game/{game}/by-puuid/{puuid}',
    params,
    params2,
  ] as const
}

export function getRiotAccountV1RegionByGameGameByPuuidPuuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1.region)['by-game']>[0],
  params2: Parameters<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRiotAccountV1RegionByGameGameByPuuidPuuidQueryKey>
  >({
    queryKey: getRiotAccountV1RegionByGameGameByPuuidPuuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.riot.account.v1.region['by-game'](params)
        ['by-puuid'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRiotAccountV1RegionByGameGameByPuuidPuuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1.region)['by-game']>[0],
  params2: Parameters<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiotAccountV1RegionByGameGameByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRiotAccountV1RegionByGameGameByPuuidPuuidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRiotAccountV1RegionByGameGameByPuuidPuuid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1.region)['by-game']>[0],
  params2: Parameters<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiotAccountV1RegionByGameGameByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRiotAccountV1RegionByGameGameByPuuidPuuidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryKey(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
) {
  return [
    'lol',
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}',
    params,
  ] as const
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryKey>
  >({
    queryKey: getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
        ['by-puuid'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryKey(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
    >['by-champion']
  >[0],
) {
  return [
    'lol',
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}/by-champion/{championId}',
    params,
    params2,
  ] as const
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
          >['by-champion']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
          >['by-champion']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
    >['by-champion']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['by-champion']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
            >['by-champion']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryKey
    >
  >({
    queryKey:
      getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
        ['by-puuid'](params)
        ['by-champion'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
          >['by-champion']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
          >['by-champion']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
    >['by-champion']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
                >['by-champion']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['by-champion']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
          >['by-champion']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
          >['by-champion']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
    >['by-champion']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
                >['by-champion']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['by-champion']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryKey(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
    >['top']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'lol',
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}/top',
    params,
    keyArgs,
  ] as const
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['top']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['top']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
    >['top']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
          >['top']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryKey>
  >({
    queryKey: getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
        ['by-puuid'](params)
        .top.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTop<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['top']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['top']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
              >['top']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['top']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTop<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['top']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['top']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
              >['top']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['top']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryKey(
  params: Parameters<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>[0],
) {
  return ['lol', '/lol/champion-mastery/v4/scores/by-puuid/{encryptedPUUID}', params] as const
}

export function getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryKey>
  >({
    queryKey: getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol['champion-mastery'].v4.scores['by-puuid'](
        params,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolChampionMasteryV4ScoresByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolChampionMasteryV4ScoresByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolPlatformV3ChampionRotationsQueryKey() {
  return ['lol', '/lol/platform/v3/champion-rotations'] as const
}

export function getLolPlatformV3ChampionRotationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.lol.platform.v3)['champion-rotations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolPlatformV3ChampionRotationsQueryKey>
  >({
    queryKey: getLolPlatformV3ChampionRotationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.platform.v3['champion-rotations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolPlatformV3ChampionRotations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolPlatformV3ChampionRotationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lol.platform.v3)['champion-rotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolPlatformV3ChampionRotationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolPlatformV3ChampionRotations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolPlatformV3ChampionRotationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lol.platform.v3)['champion-rotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolPlatformV3ChampionRotationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolClashV1PlayersByPuuidPuuidQueryKey(
  params: Parameters<(typeof client.lol.clash.v1.players)['by-puuid']>[0],
) {
  return ['lol', '/lol/clash/v1/players/by-puuid/{puuid}', params] as const
}

export function getLolClashV1PlayersByPuuidPuuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.clash.v1.players)['by-puuid']>[0],
  options?: Parameters<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolClashV1PlayersByPuuidPuuidQueryKey>
  >({
    queryKey: getLolClashV1PlayersByPuuidPuuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.clash.v1.players['by-puuid'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolClashV1PlayersByPuuidPuuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.clash.v1.players)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolClashV1PlayersByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolClashV1PlayersByPuuidPuuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolClashV1PlayersByPuuidPuuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.clash.v1.players)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolClashV1PlayersByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolClashV1PlayersByPuuidPuuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolClashV1TeamsTeamIdQueryKey(
  params: Parameters<typeof client.lol.clash.v1.teams>[0],
) {
  return ['lol', '/lol/clash/v1/teams/{teamId}', params] as const
}

export function getLolClashV1TeamsTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.clash.v1.teams>[0],
  options?: Parameters<ReturnType<typeof client.lol.clash.v1.teams>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolClashV1TeamsTeamIdQueryKey>
  >({
    queryKey: getLolClashV1TeamsTeamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.clash.v1
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolClashV1TeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.clash.v1.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolClashV1TeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.clash.v1.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolClashV1TeamsTeamIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolClashV1TeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.clash.v1.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolClashV1TeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.clash.v1.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolClashV1TeamsTeamIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolClashV1TournamentsQueryKey() {
  return ['lol', '/lol/clash/v1/tournaments'] as const
}

export function getLolClashV1TournamentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>['error'], null>,
>(options?: Parameters<typeof client.lol.clash.v1.tournaments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolClashV1TournamentsQueryKey>
  >({
    queryKey: getLolClashV1TournamentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.clash.v1.tournaments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolClashV1Tournaments<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolClashV1TournamentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.clash.v1.tournaments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLolClashV1TournamentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLolClashV1Tournaments<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolClashV1TournamentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.clash.v1.tournaments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLolClashV1TournamentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLolClashV1TournamentsByTeamTeamIdQueryKey(
  params: Parameters<(typeof client.lol.clash.v1.tournaments)['by-team']>[0],
) {
  return ['lol', '/lol/clash/v1/tournaments/by-team/{teamId}', params] as const
}

export function getLolClashV1TournamentsByTeamTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.clash.v1.tournaments)['by-team']>[0],
  options?: Parameters<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolClashV1TournamentsByTeamTeamIdQueryKey>
  >({
    queryKey: getLolClashV1TournamentsByTeamTeamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.clash.v1.tournaments['by-team'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolClashV1TournamentsByTeamTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.clash.v1.tournaments)['by-team']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolClashV1TournamentsByTeamTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolClashV1TournamentsByTeamTeamIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolClashV1TournamentsByTeamTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.clash.v1.tournaments)['by-team']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolClashV1TournamentsByTeamTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolClashV1TournamentsByTeamTeamIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolClashV1TournamentsTournamentIdQueryKey(
  params: Parameters<typeof client.lol.clash.v1.tournaments>[0],
) {
  return ['lol', '/lol/clash/v1/tournaments/{tournamentId}', params] as const
}

export function getLolClashV1TournamentsTournamentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.clash.v1.tournaments>[0],
  options?: Parameters<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolClashV1TournamentsTournamentIdQueryKey>
  >({
    queryKey: getLolClashV1TournamentsTournamentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.clash.v1
        .tournaments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolClashV1TournamentsTournamentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.clash.v1.tournaments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolClashV1TournamentsTournamentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolClashV1TournamentsTournamentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolClashV1TournamentsTournamentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.clash.v1.tournaments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolClashV1TournamentsTournamentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolClashV1TournamentsTournamentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolLeagueExpV4EntriesQueueTierDivisionQueryKey(
  params: Parameters<(typeof client.lol)['league-exp']['v4']['entries']>[0],
  params2: Parameters<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'lol',
    '/lol/league-exp/v4/entries/{queue}/{tier}/{division}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getLolLeagueExpV4EntriesQueueTierDivisionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['league-exp']['v4']['entries']>[0],
  params2: Parameters<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolLeagueExpV4EntriesQueueTierDivisionQueryKey>
  >({
    queryKey: getLolLeagueExpV4EntriesQueueTierDivisionQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol['league-exp'].v4
        .entries(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolLeagueExpV4EntriesQueueTierDivision<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['league-exp']['v4']['entries']>[0],
  params2: Parameters<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueExpV4EntriesQueueTierDivisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolLeagueExpV4EntriesQueueTierDivisionQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolLeagueExpV4EntriesQueueTierDivision<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['league-exp']['v4']['entries']>[0],
  params2: Parameters<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueExpV4EntriesQueueTierDivisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolLeagueExpV4EntriesQueueTierDivisionQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolLeagueV4ChallengerleaguesByQueueQueueQueryKey(
  params: Parameters<(typeof client.lol.league.v4.challengerleagues)['by-queue']>[0],
) {
  return ['lol', '/lol/league/v4/challengerleagues/by-queue/{queue}', params] as const
}

export function getLolLeagueV4ChallengerleaguesByQueueQueueQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.challengerleagues)['by-queue']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolLeagueV4ChallengerleaguesByQueueQueueQueryKey>
  >({
    queryKey: getLolLeagueV4ChallengerleaguesByQueueQueueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.league.v4.challengerleagues['by-queue'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolLeagueV4ChallengerleaguesByQueueQueue<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.challengerleagues)['by-queue']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueV4ChallengerleaguesByQueueQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolLeagueV4ChallengerleaguesByQueueQueueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolLeagueV4ChallengerleaguesByQueueQueue<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.challengerleagues)['by-queue']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueV4ChallengerleaguesByQueueQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolLeagueV4ChallengerleaguesByQueueQueueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryKey(
  params: Parameters<(typeof client.lol.league.v4.entries)['by-puuid']>[0],
) {
  return ['lol', '/lol/league/v4/entries/by-puuid/{encryptedPUUID}', params] as const
}

export function getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.entries)['by-puuid']>[0],
  options?: Parameters<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryKey>
  >({
    queryKey: getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.league.v4.entries['by-puuid'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolLeagueV4EntriesByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.entries)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolLeagueV4EntriesByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.entries)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolLeagueV4EntriesQueueTierDivisionQueryKey(
  params: Parameters<typeof client.lol.league.v4.entries>[0],
  params2: Parameters<ReturnType<typeof client.lol.league.v4.entries>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'lol',
    '/lol/league/v4/entries/{queue}/{tier}/{division}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getLolLeagueV4EntriesQueueTierDivisionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.league.v4.entries>[0],
  params2: Parameters<ReturnType<typeof client.lol.league.v4.entries>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolLeagueV4EntriesQueueTierDivisionQueryKey>
  >({
    queryKey: getLolLeagueV4EntriesQueueTierDivisionQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.league.v4
        .entries(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolLeagueV4EntriesQueueTierDivision<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.league.v4.entries>[0],
  params2: Parameters<ReturnType<typeof client.lol.league.v4.entries>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueV4EntriesQueueTierDivisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolLeagueV4EntriesQueueTierDivisionQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolLeagueV4EntriesQueueTierDivision<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.league.v4.entries>[0],
  params2: Parameters<ReturnType<typeof client.lol.league.v4.entries>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueV4EntriesQueueTierDivisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolLeagueV4EntriesQueueTierDivisionQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolLeagueV4GrandmasterleaguesByQueueQueueQueryKey(
  params: Parameters<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>[0],
) {
  return ['lol', '/lol/league/v4/grandmasterleagues/by-queue/{queue}', params] as const
}

export function getLolLeagueV4GrandmasterleaguesByQueueQueueQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolLeagueV4GrandmasterleaguesByQueueQueueQueryKey>
  >({
    queryKey: getLolLeagueV4GrandmasterleaguesByQueueQueueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.league.v4.grandmasterleagues['by-queue'](params).get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useLolLeagueV4GrandmasterleaguesByQueueQueue<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueV4GrandmasterleaguesByQueueQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolLeagueV4GrandmasterleaguesByQueueQueueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolLeagueV4GrandmasterleaguesByQueueQueue<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueV4GrandmasterleaguesByQueueQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolLeagueV4GrandmasterleaguesByQueueQueueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolLeagueV4MasterleaguesByQueueQueueQueryKey(
  params: Parameters<(typeof client.lol.league.v4.masterleagues)['by-queue']>[0],
) {
  return ['lol', '/lol/league/v4/masterleagues/by-queue/{queue}', params] as const
}

export function getLolLeagueV4MasterleaguesByQueueQueueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.masterleagues)['by-queue']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolLeagueV4MasterleaguesByQueueQueueQueryKey>
  >({
    queryKey: getLolLeagueV4MasterleaguesByQueueQueueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.league.v4.masterleagues['by-queue'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolLeagueV4MasterleaguesByQueueQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.masterleagues)['by-queue']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueV4MasterleaguesByQueueQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolLeagueV4MasterleaguesByQueueQueueQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolLeagueV4MasterleaguesByQueueQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.masterleagues)['by-queue']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolLeagueV4MasterleaguesByQueueQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolLeagueV4MasterleaguesByQueueQueueQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolChallengesV1ChallengesConfigQueryKey() {
  return ['lol', '/lol/challenges/v1/challenges/config'] as const
}

export function getLolChallengesV1ChallengesConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.lol.challenges.v1.challenges.config.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolChallengesV1ChallengesConfigQueryKey>
  >({
    queryKey: getLolChallengesV1ChallengesConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.challenges.v1.challenges.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolChallengesV1ChallengesConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1ChallengesConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.challenges.v1.challenges.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolChallengesV1ChallengesConfigQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolChallengesV1ChallengesConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1ChallengesConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.challenges.v1.challenges.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolChallengesV1ChallengesConfigQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolChallengesV1ChallengesPercentilesQueryKey() {
  return ['lol', '/lol/challenges/v1/challenges/percentiles'] as const
}

export function getLolChallengesV1ChallengesPercentilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.lol.challenges.v1.challenges.percentiles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolChallengesV1ChallengesPercentilesQueryKey>
  >({
    queryKey: getLolChallengesV1ChallengesPercentilesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.challenges.v1.challenges.percentiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolChallengesV1ChallengesPercentiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1ChallengesPercentilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.challenges.v1.challenges.percentiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolChallengesV1ChallengesPercentilesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolChallengesV1ChallengesPercentiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1ChallengesPercentilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.challenges.v1.challenges.percentiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolChallengesV1ChallengesPercentilesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolChallengesV1ChallengesChallengeIdConfigQueryKey(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
) {
  return ['lol', '/lol/challenges/v1/challenges/{challengeId}/config', params] as const
}

export function getLolChallengesV1ChallengesChallengeIdConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  options?: Parameters<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolChallengesV1ChallengesChallengeIdConfigQueryKey>
  >({
    queryKey: getLolChallengesV1ChallengesChallengeIdConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.challenges.v1
        .challenges(params)
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolChallengesV1ChallengesChallengeIdConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1ChallengesChallengeIdConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolChallengesV1ChallengesChallengeIdConfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolChallengesV1ChallengesChallengeIdConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1ChallengesChallengeIdConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolChallengesV1ChallengesChallengeIdConfigQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryKey(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  params2: Parameters<
    ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'lol',
    '/lol/challenges/v1/challenges/{challengeId}/leaderboards/by-level/{level}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  params2: Parameters<
    ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryKey>
  >({
    queryKey: getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.challenges.v1
        .challenges(params)
        .leaderboards['by-level'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevel<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  params2: Parameters<
    ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevel<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  params2: Parameters<
    ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolChallengesV1ChallengesChallengeIdPercentilesQueryKey(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
) {
  return ['lol', '/lol/challenges/v1/challenges/{challengeId}/percentiles', params] as const
}

export function getLolChallengesV1ChallengesChallengeIdPercentilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  options?: Parameters<
    ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolChallengesV1ChallengesChallengeIdPercentilesQueryKey>
  >({
    queryKey: getLolChallengesV1ChallengesChallengeIdPercentilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.challenges.v1
        .challenges(params)
        .percentiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolChallengesV1ChallengesChallengeIdPercentiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1ChallengesChallengeIdPercentilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolChallengesV1ChallengesChallengeIdPercentilesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolChallengesV1ChallengesChallengeIdPercentiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1ChallengesChallengeIdPercentilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolChallengesV1ChallengesChallengeIdPercentilesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolChallengesV1PlayerDataPuuidQueryKey(
  params: Parameters<(typeof client.lol.challenges.v1)['player-data']>[0],
) {
  return ['lol', '/lol/challenges/v1/player-data/{puuid}', params] as const
}

export function getLolChallengesV1PlayerDataPuuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.challenges.v1)['player-data']>[0],
  options?: Parameters<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolChallengesV1PlayerDataPuuidQueryKey>
  >({
    queryKey: getLolChallengesV1PlayerDataPuuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.challenges.v1['player-data'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolChallengesV1PlayerDataPuuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.challenges.v1)['player-data']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1PlayerDataPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolChallengesV1PlayerDataPuuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolChallengesV1PlayerDataPuuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.challenges.v1)['player-data']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolChallengesV1PlayerDataPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolChallengesV1PlayerDataPuuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolRsoMatchV1MatchesIdsQueryKey(
  options?: Parameters<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lol', '/lol/rso-match/v1/matches/ids', keyArgs] as const
}

export function getLolRsoMatchV1MatchesIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolRsoMatchV1MatchesIdsQueryKey>
  >({
    queryKey: getLolRsoMatchV1MatchesIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol['rso-match'].v1.matches.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolRsoMatchV1MatchesIds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolRsoMatchV1MatchesIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLolRsoMatchV1MatchesIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLolRsoMatchV1MatchesIds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolRsoMatchV1MatchesIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLolRsoMatchV1MatchesIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLolRsoMatchV1MatchesMatchIdQueryKey(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
) {
  return ['lol', '/lol/rso-match/v1/matches/{matchId}', params] as const
}

export function getLolRsoMatchV1MatchesMatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
  options?: Parameters<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolRsoMatchV1MatchesMatchIdQueryKey>
  >({
    queryKey: getLolRsoMatchV1MatchesMatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol['rso-match'].v1
        .matches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolRsoMatchV1MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolRsoMatchV1MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolRsoMatchV1MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolRsoMatchV1MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolRsoMatchV1MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolRsoMatchV1MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolRsoMatchV1MatchesMatchIdTimelineQueryKey(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
) {
  return ['lol', '/lol/rso-match/v1/matches/{matchId}/timeline', params] as const
}

export function getLolRsoMatchV1MatchesMatchIdTimelineQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolRsoMatchV1MatchesMatchIdTimelineQueryKey>
  >({
    queryKey: getLolRsoMatchV1MatchesMatchIdTimelineQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol['rso-match'].v1
        .matches(params)
        .timeline.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolRsoMatchV1MatchesMatchIdTimeline<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolRsoMatchV1MatchesMatchIdTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolRsoMatchV1MatchesMatchIdTimelineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolRsoMatchV1MatchesMatchIdTimeline<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolRsoMatchV1MatchesMatchIdTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolRsoMatchV1MatchesMatchIdTimelineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolStatusV4PlatformDataQueryKey() {
  return ['lol', '/lol/status/v4/platform-data'] as const
}

export function getLolStatusV4PlatformDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.lol.status.v4)['platform-data']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolStatusV4PlatformDataQueryKey>
  >({
    queryKey: getLolStatusV4PlatformDataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.status.v4['platform-data'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolStatusV4PlatformData<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolStatusV4PlatformDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lol.status.v4)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLolStatusV4PlatformDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLolStatusV4PlatformData<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolStatusV4PlatformDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lol.status.v4)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLolStatusV4PlatformDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLorDeckV1DecksMeQueryKey() {
  return ['lor', '/lor/deck/v1/decks/me'] as const
}

export function getLorDeckV1DecksMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>['error'], null>,
>(options?: Parameters<typeof client.lor.deck.v1.decks.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLorDeckV1DecksMeQueryKey>
  >({
    queryKey: getLorDeckV1DecksMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lor.deck.v1.decks.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLorDeckV1DecksMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorDeckV1DecksMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lor.deck.v1.decks.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLorDeckV1DecksMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLorDeckV1DecksMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorDeckV1DecksMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lor.deck.v1.decks.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLorDeckV1DecksMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLorDeckV1DecksMeMutationKey() {
  return ['lor', '/lor/deck/v1/decks/me', 'POST'] as const
}

export function getPostLorDeckV1DecksMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lor.deck.v1.decks.me.post>[0]
      options?: Parameters<typeof client.lor.deck.v1.decks.me.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLorDeckV1DecksMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lor.deck.v1.decks.me.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLorDeckV1DecksMe<
  TError = Exclude<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lor.deck.v1.decks.me.post>[0]
          options?: Parameters<typeof client.lor.deck.v1.decks.me.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLorDeckV1DecksMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLorInventoryV1CardsMeQueryKey() {
  return ['lor', '/lor/inventory/v1/cards/me'] as const
}

export function getLorInventoryV1CardsMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>['error'], null>,
>(options?: Parameters<typeof client.lor.inventory.v1.cards.me.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLorInventoryV1CardsMeQueryKey>
  >({
    queryKey: getLorInventoryV1CardsMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lor.inventory.v1.cards.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLorInventoryV1CardsMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorInventoryV1CardsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lor.inventory.v1.cards.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLorInventoryV1CardsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLorInventoryV1CardsMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorInventoryV1CardsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lor.inventory.v1.cards.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLorInventoryV1CardsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLorMatchV1MatchesByPuuidPuuidIdsQueryKey(
  params: Parameters<(typeof client.lor.match.v1.matches)['by-puuid']>[0],
) {
  return ['lor', '/lor/match/v1/matches/by-puuid/{puuid}/ids', params] as const
}

export function getLorMatchV1MatchesByPuuidPuuidIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lor.match.v1.matches)['by-puuid']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLorMatchV1MatchesByPuuidPuuidIdsQueryKey>
  >({
    queryKey: getLorMatchV1MatchesByPuuidPuuidIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lor.match.v1.matches['by-puuid'](params).ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLorMatchV1MatchesByPuuidPuuidIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lor.match.v1.matches)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorMatchV1MatchesByPuuidPuuidIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLorMatchV1MatchesByPuuidPuuidIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLorMatchV1MatchesByPuuidPuuidIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lor.match.v1.matches)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorMatchV1MatchesByPuuidPuuidIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLorMatchV1MatchesByPuuidPuuidIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLorMatchV1MatchesMatchIdQueryKey(
  params: Parameters<typeof client.lor.match.v1.matches>[0],
) {
  return ['lor', '/lor/match/v1/matches/{matchId}', params] as const
}

export function getLorMatchV1MatchesMatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lor.match.v1.matches>[0],
  options?: Parameters<ReturnType<typeof client.lor.match.v1.matches>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLorMatchV1MatchesMatchIdQueryKey>
  >({
    queryKey: getLorMatchV1MatchesMatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lor.match.v1
        .matches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLorMatchV1MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lor.match.v1.matches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorMatchV1MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lor.match.v1.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLorMatchV1MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLorMatchV1MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lor.match.v1.matches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorMatchV1MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lor.match.v1.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLorMatchV1MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLorRankedV1LeaderboardsQueryKey() {
  return ['lor', '/lor/ranked/v1/leaderboards'] as const
}

export function getLorRankedV1LeaderboardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.lor.ranked.v1.leaderboards.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLorRankedV1LeaderboardsQueryKey>
  >({
    queryKey: getLorRankedV1LeaderboardsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lor.ranked.v1.leaderboards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLorRankedV1Leaderboards<
  TData = Extract<
    Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorRankedV1LeaderboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lor.ranked.v1.leaderboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLorRankedV1LeaderboardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLorRankedV1Leaderboards<
  TData = Extract<
    Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorRankedV1LeaderboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lor.ranked.v1.leaderboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLorRankedV1LeaderboardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLorStatusV1PlatformDataQueryKey() {
  return ['lor', '/lor/status/v1/platform-data'] as const
}

export function getLorStatusV1PlatformDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.lor.status.v1)['platform-data']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLorStatusV1PlatformDataQueryKey>
  >({
    queryKey: getLorStatusV1PlatformDataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lor.status.v1['platform-data'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLorStatusV1PlatformData<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorStatusV1PlatformDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lor.status.v1)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLorStatusV1PlatformDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLorStatusV1PlatformData<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLorStatusV1PlatformDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lor.status.v1)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLorStatusV1PlatformDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLolMatchV5MatchesByPuuidPuuidIdsQueryKey(
  params: Parameters<(typeof client.lol.match.v5.matches)['by-puuid']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lol', '/lol/match/v5/matches/by-puuid/{puuid}/ids', params, keyArgs] as const
}

export function getLolMatchV5MatchesByPuuidPuuidIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.match.v5.matches)['by-puuid']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolMatchV5MatchesByPuuidPuuidIdsQueryKey>
  >({
    queryKey: getLolMatchV5MatchesByPuuidPuuidIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.match.v5.matches['by-puuid'](params).ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolMatchV5MatchesByPuuidPuuidIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.match.v5.matches)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolMatchV5MatchesByPuuidPuuidIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolMatchV5MatchesByPuuidPuuidIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolMatchV5MatchesByPuuidPuuidIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.match.v5.matches)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolMatchV5MatchesByPuuidPuuidIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolMatchV5MatchesByPuuidPuuidIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolMatchV5MatchesReplaysQueryKey() {
  return ['lol', '/lol/match/v5/matches/replays'] as const
}

export function getLolMatchV5MatchesReplaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.lol.match.v5.matches.replays.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolMatchV5MatchesReplaysQueryKey>
  >({
    queryKey: getLolMatchV5MatchesReplaysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.match.v5.matches.replays.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolMatchV5MatchesReplays<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolMatchV5MatchesReplaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.match.v5.matches.replays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLolMatchV5MatchesReplaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLolMatchV5MatchesReplays<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolMatchV5MatchesReplaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.match.v5.matches.replays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLolMatchV5MatchesReplaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLolMatchV5MatchesMatchIdQueryKey(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
) {
  return ['lol', '/lol/match/v5/matches/{matchId}', params] as const
}

export function getLolMatchV5MatchesMatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
  options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolMatchV5MatchesMatchIdQueryKey>
  >({
    queryKey: getLolMatchV5MatchesMatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.match.v5
        .matches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolMatchV5MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolMatchV5MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolMatchV5MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolMatchV5MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolMatchV5MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolMatchV5MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolMatchV5MatchesMatchIdTimelineQueryKey(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
) {
  return ['lol', '/lol/match/v5/matches/{matchId}/timeline', params] as const
}

export function getLolMatchV5MatchesMatchIdTimelineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
  options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolMatchV5MatchesMatchIdTimelineQueryKey>
  >({
    queryKey: getLolMatchV5MatchesMatchIdTimelineQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.match.v5
        .matches(params)
        .timeline.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolMatchV5MatchesMatchIdTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolMatchV5MatchesMatchIdTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolMatchV5MatchesMatchIdTimelineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolMatchV5MatchesMatchIdTimeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolMatchV5MatchesMatchIdTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolMatchV5MatchesMatchIdTimelineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRiftboundContentV1ContentsQueryKey(
  options?: Parameters<typeof client.riftbound.content.v1.contents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['riftbound', '/riftbound/content/v1/contents', keyArgs] as const
}

export function getRiftboundContentV1ContentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.riftbound.content.v1.contents.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRiftboundContentV1ContentsQueryKey>
  >({
    queryKey: getRiftboundContentV1ContentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.riftbound.content.v1.contents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRiftboundContentV1Contents<
  TData = Extract<
    Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiftboundContentV1ContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riftbound.content.v1.contents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRiftboundContentV1ContentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRiftboundContentV1Contents<
  TData = Extract<
    Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRiftboundContentV1ContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riftbound.content.v1.contents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRiftboundContentV1ContentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryKey(
  params: Parameters<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>[0],
) {
  return ['lol', '/lol/spectator/tft/v5/active-games/by-puuid/{encryptedPUUID}', params] as const
}

export function getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryKey>
  >({
    queryKey: getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.spectator.tft.v5['active-games']
        ['by-puuid'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryKey(
  params: Parameters<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>[0],
) {
  return ['lol', '/lol/spectator/v5/active-games/by-summoner/{encryptedPUUID}', params] as const
}

export function getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryKey>
  >({
    queryKey: getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.spectator.v5['active-games']
        ['by-summoner'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolSpectatorV5ActiveGamesBySummonerEncryptedPUUID<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolSpectatorV5ActiveGamesBySummonerEncryptedPUUID<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryKey(
  params: Parameters<(typeof client.lol.summoner.v4.summoners)['by-puuid']>[0],
) {
  return ['lol', '/lol/summoner/v4/summoners/by-puuid/{encryptedPUUID}', params] as const
}

export function getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.summoner.v4.summoners)['by-puuid']>[0],
  options?: Parameters<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryKey>
  >({
    queryKey: getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.summoner.v4.summoners['by-puuid'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolSummonerV4SummonersByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.summoner.v4.summoners)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolSummonerV4SummonersByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.summoner.v4.summoners)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolSummonerV4SummonersMeQueryKey() {
  return ['lol', '/lol/summoner/v4/summoners/me'] as const
}

export function getLolSummonerV4SummonersMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.lol.summoner.v4.summoners.me.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolSummonerV4SummonersMeQueryKey>
  >({
    queryKey: getLolSummonerV4SummonersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.summoner.v4.summoners.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolSummonerV4SummonersMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolSummonerV4SummonersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.summoner.v4.summoners.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLolSummonerV4SummonersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLolSummonerV4SummonersMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolSummonerV4SummonersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.summoner.v4.summoners.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLolSummonerV4SummonersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTftLeagueV1ByPuuidPuuidQueryKey(
  params: Parameters<(typeof client.tft.league.v1)['by-puuid']>[0],
) {
  return ['tft', '/tft/league/v1/by-puuid/{puuid}', params] as const
}

export function getTftLeagueV1ByPuuidPuuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.league.v1)['by-puuid']>[0],
  options?: Parameters<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTftLeagueV1ByPuuidPuuidQueryKey>
  >({
    queryKey: getTftLeagueV1ByPuuidPuuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tft.league.v1['by-puuid'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTftLeagueV1ByPuuidPuuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.league.v1)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1ByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTftLeagueV1ByPuuidPuuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTftLeagueV1ByPuuidPuuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.league.v1)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1ByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTftLeagueV1ByPuuidPuuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTftLeagueV1ChallengerQueryKey(
  options?: Parameters<typeof client.tft.league.v1.challenger.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/league/v1/challenger', keyArgs] as const
}

export function getTftLeagueV1ChallengerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>['error'], null>,
>(options?: Parameters<typeof client.tft.league.v1.challenger.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTftLeagueV1ChallengerQueryKey>
  >({
    queryKey: getTftLeagueV1ChallengerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tft.league.v1.challenger.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTftLeagueV1Challenger<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1ChallengerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.league.v1.challenger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTftLeagueV1ChallengerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTftLeagueV1Challenger<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1ChallengerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.league.v1.challenger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTftLeagueV1ChallengerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTftLeagueV1EntriesTierDivisionQueryKey(
  params: Parameters<typeof client.tft.league.v1.entries>[0],
  params2: Parameters<ReturnType<typeof client.tft.league.v1.entries>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/league/v1/entries/{tier}/{division}', params, params2, keyArgs] as const
}

export function getTftLeagueV1EntriesTierDivisionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tft.league.v1.entries>[0],
  params2: Parameters<ReturnType<typeof client.tft.league.v1.entries>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTftLeagueV1EntriesTierDivisionQueryKey>
  >({
    queryKey: getTftLeagueV1EntriesTierDivisionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tft.league.v1
        .entries(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTftLeagueV1EntriesTierDivision<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tft.league.v1.entries>[0],
  params2: Parameters<ReturnType<typeof client.tft.league.v1.entries>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1EntriesTierDivisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTftLeagueV1EntriesTierDivisionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTftLeagueV1EntriesTierDivision<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tft.league.v1.entries>[0],
  params2: Parameters<ReturnType<typeof client.tft.league.v1.entries>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1EntriesTierDivisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTftLeagueV1EntriesTierDivisionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTftLeagueV1GrandmasterQueryKey(
  options?: Parameters<typeof client.tft.league.v1.grandmaster.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/league/v1/grandmaster', keyArgs] as const
}

export function getTftLeagueV1GrandmasterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>['error'], null>,
>(options?: Parameters<typeof client.tft.league.v1.grandmaster.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTftLeagueV1GrandmasterQueryKey>
  >({
    queryKey: getTftLeagueV1GrandmasterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tft.league.v1.grandmaster.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTftLeagueV1Grandmaster<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1GrandmasterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.league.v1.grandmaster.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTftLeagueV1GrandmasterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTftLeagueV1Grandmaster<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1GrandmasterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.league.v1.grandmaster.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTftLeagueV1GrandmasterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTftLeagueV1MasterQueryKey(
  options?: Parameters<typeof client.tft.league.v1.master.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/league/v1/master', keyArgs] as const
}

export function getTftLeagueV1MasterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.league.v1.master.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.master.get>>['error'], null>,
>(options?: Parameters<typeof client.tft.league.v1.master.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tft.league.v1.master.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTftLeagueV1MasterQueryKey>
  >({
    queryKey: getTftLeagueV1MasterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tft.league.v1.master.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTftLeagueV1Master<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.league.v1.master.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.master.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tft.league.v1.master.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1MasterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.league.v1.master.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTftLeagueV1MasterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTftLeagueV1Master<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.league.v1.master.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.master.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tft.league.v1.master.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1MasterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.league.v1.master.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTftLeagueV1MasterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTftLeagueV1RatedLaddersQueueTopQueryKey(
  params: Parameters<(typeof client.tft.league.v1)['rated-ladders']>[0],
) {
  return ['tft', '/tft/league/v1/rated-ladders/{queue}/top', params] as const
}

export function getTftLeagueV1RatedLaddersQueueTopQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.league.v1)['rated-ladders']>[0],
  options?: Parameters<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTftLeagueV1RatedLaddersQueueTopQueryKey>
  >({
    queryKey: getTftLeagueV1RatedLaddersQueueTopQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tft.league.v1['rated-ladders'](params).top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTftLeagueV1RatedLaddersQueueTop<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.league.v1)['rated-ladders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1RatedLaddersQueueTopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTftLeagueV1RatedLaddersQueueTopQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTftLeagueV1RatedLaddersQueueTop<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.league.v1)['rated-ladders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftLeagueV1RatedLaddersQueueTopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTftLeagueV1RatedLaddersQueueTopQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTftMatchV1MatchesByPuuidPuuidIdsQueryKey(
  params: Parameters<(typeof client.tft.match.v1.matches)['by-puuid']>[0],
  options?: Parameters<
    ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/match/v1/matches/by-puuid/{puuid}/ids', params, keyArgs] as const
}

export function getTftMatchV1MatchesByPuuidPuuidIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.match.v1.matches)['by-puuid']>[0],
  options?: Parameters<
    ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTftMatchV1MatchesByPuuidPuuidIdsQueryKey>
  >({
    queryKey: getTftMatchV1MatchesByPuuidPuuidIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tft.match.v1.matches['by-puuid'](params).ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTftMatchV1MatchesByPuuidPuuidIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.match.v1.matches)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftMatchV1MatchesByPuuidPuuidIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTftMatchV1MatchesByPuuidPuuidIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTftMatchV1MatchesByPuuidPuuidIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.match.v1.matches)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftMatchV1MatchesByPuuidPuuidIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTftMatchV1MatchesByPuuidPuuidIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTftMatchV1MatchesMatchIdQueryKey(
  params: Parameters<typeof client.tft.match.v1.matches>[0],
) {
  return ['tft', '/tft/match/v1/matches/{matchId}', params] as const
}

export function getTftMatchV1MatchesMatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tft.match.v1.matches>[0],
  options?: Parameters<ReturnType<typeof client.tft.match.v1.matches>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTftMatchV1MatchesMatchIdQueryKey>
  >({
    queryKey: getTftMatchV1MatchesMatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tft.match.v1
        .matches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTftMatchV1MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tft.match.v1.matches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftMatchV1MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tft.match.v1.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTftMatchV1MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTftMatchV1MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tft.match.v1.matches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftMatchV1MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tft.match.v1.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTftMatchV1MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTftStatusV1PlatformDataQueryKey() {
  return ['tft', '/tft/status/v1/platform-data'] as const
}

export function getTftStatusV1PlatformDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tft.status.v1)['platform-data']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTftStatusV1PlatformDataQueryKey>
  >({
    queryKey: getTftStatusV1PlatformDataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tft.status.v1['platform-data'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTftStatusV1PlatformData<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftStatusV1PlatformDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tft.status.v1)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTftStatusV1PlatformDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTftStatusV1PlatformData<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftStatusV1PlatformDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tft.status.v1)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTftStatusV1PlatformDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryKey(
  params: Parameters<(typeof client.tft.summoner.v1.summoners)['by-puuid']>[0],
) {
  return ['tft', '/tft/summoner/v1/summoners/by-puuid/{encryptedPUUID}', params] as const
}

export function getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.summoner.v1.summoners)['by-puuid']>[0],
  options?: Parameters<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryKey>
  >({
    queryKey: getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tft.summoner.v1.summoners['by-puuid'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTftSummonerV1SummonersByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.summoner.v1.summoners)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTftSummonerV1SummonersByPuuidEncryptedPUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.summoner.v1.summoners)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTftSummonerV1SummonersMeQueryKey() {
  return ['tft', '/tft/summoner/v1/summoners/me'] as const
}

export function getTftSummonerV1SummonersMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.tft.summoner.v1.summoners.me.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTftSummonerV1SummonersMeQueryKey>
  >({
    queryKey: getTftSummonerV1SummonersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tft.summoner.v1.summoners.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTftSummonerV1SummonersMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftSummonerV1SummonersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.summoner.v1.summoners.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTftSummonerV1SummonersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTftSummonerV1SummonersMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTftSummonerV1SummonersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.summoner.v1.summoners.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTftSummonerV1SummonersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLolTournamentStubV5CodesMutationKey() {
  return ['lol', '/lol/tournament-stub/v5/codes', 'POST'] as const
}

export function getPostLolTournamentStubV5CodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>[0]
      options: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLolTournamentStubV5CodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lol['tournament-stub'].v5.codes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLolTournamentStubV5Codes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>[0]
          options: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLolTournamentStubV5CodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLolTournamentStubV5CodesTournamentCodeQueryKey(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']>[0],
) {
  return ['lol', '/lol/tournament-stub/v5/codes/{tournamentCode}', params] as const
}

export function getLolTournamentStubV5CodesTournamentCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']>[0],
  options?: Parameters<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolTournamentStubV5CodesTournamentCodeQueryKey>
  >({
    queryKey: getLolTournamentStubV5CodesTournamentCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol['tournament-stub'].v5
        .codes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolTournamentStubV5CodesTournamentCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolTournamentStubV5CodesTournamentCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolTournamentStubV5CodesTournamentCodeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolTournamentStubV5CodesTournamentCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolTournamentStubV5CodesTournamentCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolTournamentStubV5CodesTournamentCodeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryKey(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>[0],
) {
  return ['lol', '/lol/tournament-stub/v5/lobby-events/by-code/{tournamentCode}', params] as const
}

export function getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryKey>
  >({
    queryKey: getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol['tournament-stub'].v5['lobby-events']
        ['by-code'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolTournamentStubV5LobbyEventsByCodeTournamentCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolTournamentStubV5LobbyEventsByCodeTournamentCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLolTournamentStubV5ProvidersMutationKey() {
  return ['lol', '/lol/tournament-stub/v5/providers', 'POST'] as const
}

export function getPostLolTournamentStubV5ProvidersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>[0]
      options?: Parameters<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLolTournamentStubV5ProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lol['tournament-stub'].v5.providers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLolTournamentStubV5Providers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>[0]
          options?: Parameters<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLolTournamentStubV5ProvidersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLolTournamentStubV5TournamentsMutationKey() {
  return ['lol', '/lol/tournament-stub/v5/tournaments', 'POST'] as const
}

export function getPostLolTournamentStubV5TournamentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>[0]
      options?: Parameters<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLolTournamentStubV5TournamentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lol['tournament-stub'].v5.tournaments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLolTournamentStubV5Tournaments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>[0]
          options?: Parameters<
            (typeof client.lol)['tournament-stub']['v5']['tournaments']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLolTournamentStubV5TournamentsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLolTournamentV5CodesMutationKey() {
  return ['lol', '/lol/tournament/v5/codes', 'POST'] as const
}

export function getPostLolTournamentV5CodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lol.tournament.v5.codes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.lol.tournament.v5.codes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.lol.tournament.v5.codes.post>[0]
      options: Parameters<typeof client.lol.tournament.v5.codes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLolTournamentV5CodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lol.tournament.v5.codes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLolTournamentV5Codes<
  TError = Exclude<Awaited<ReturnType<typeof client.lol.tournament.v5.codes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.tournament.v5.codes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lol.tournament.v5.codes.post>[0]
          options: Parameters<typeof client.lol.tournament.v5.codes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLolTournamentV5CodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLolTournamentV5CodesTournamentCodeQueryKey(
  params: Parameters<typeof client.lol.tournament.v5.codes>[0],
) {
  return ['lol', '/lol/tournament/v5/codes/{tournamentCode}', params] as const
}

export function getLolTournamentV5CodesTournamentCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.tournament.v5.codes>[0],
  options?: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolTournamentV5CodesTournamentCodeQueryKey>
  >({
    queryKey: getLolTournamentV5CodesTournamentCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.tournament.v5
        .codes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolTournamentV5CodesTournamentCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.tournament.v5.codes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolTournamentV5CodesTournamentCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolTournamentV5CodesTournamentCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolTournamentV5CodesTournamentCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.tournament.v5.codes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolTournamentV5CodesTournamentCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolTournamentV5CodesTournamentCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutLolTournamentV5CodesTournamentCodeMutationKey() {
  return ['lol', '/lol/tournament/v5/codes/{tournamentCode}', 'PUT'] as const
}

export function getPutLolTournamentV5CodesTournamentCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.lol.tournament.v5.codes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLolTournamentV5CodesTournamentCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lol.tournament.v5.codes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLolTournamentV5CodesTournamentCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.lol.tournament.v5.codes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLolTournamentV5CodesTournamentCodeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLolTournamentV5GamesByCodeTournamentCodeQueryKey(
  params: Parameters<(typeof client.lol.tournament.v5.games)['by-code']>[0],
) {
  return ['lol', '/lol/tournament/v5/games/by-code/{tournamentCode}', params] as const
}

export function getLolTournamentV5GamesByCodeTournamentCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.tournament.v5.games)['by-code']>[0],
  options?: Parameters<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolTournamentV5GamesByCodeTournamentCodeQueryKey>
  >({
    queryKey: getLolTournamentV5GamesByCodeTournamentCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.tournament.v5.games['by-code'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLolTournamentV5GamesByCodeTournamentCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.tournament.v5.games)['by-code']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolTournamentV5GamesByCodeTournamentCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolTournamentV5GamesByCodeTournamentCodeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolTournamentV5GamesByCodeTournamentCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.tournament.v5.games)['by-code']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolTournamentV5GamesByCodeTournamentCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolTournamentV5GamesByCodeTournamentCodeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryKey(
  params: Parameters<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>[0],
) {
  return ['lol', '/lol/tournament/v5/lobby-events/by-code/{tournamentCode}', params] as const
}

export function getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryKey>
  >({
    queryKey: getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lol.tournament.v5['lobby-events']
        ['by-code'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLolTournamentV5LobbyEventsByCodeTournamentCode<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLolTournamentV5LobbyEventsByCodeTournamentCode<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLolTournamentV5ProvidersMutationKey() {
  return ['lol', '/lol/tournament/v5/providers', 'POST'] as const
}

export function getPostLolTournamentV5ProvidersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.tournament.v5.providers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.lol.tournament.v5.providers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.lol.tournament.v5.providers.post>[0]
      options?: Parameters<typeof client.lol.tournament.v5.providers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLolTournamentV5ProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lol.tournament.v5.providers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLolTournamentV5Providers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.tournament.v5.providers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.tournament.v5.providers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lol.tournament.v5.providers.post>[0]
          options?: Parameters<typeof client.lol.tournament.v5.providers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLolTournamentV5ProvidersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLolTournamentV5TournamentsMutationKey() {
  return ['lol', '/lol/tournament/v5/tournaments', 'POST'] as const
}

export function getPostLolTournamentV5TournamentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.tournament.v5.tournaments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.lol.tournament.v5.tournaments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.lol.tournament.v5.tournaments.post>[0]
      options?: Parameters<typeof client.lol.tournament.v5.tournaments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLolTournamentV5TournamentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lol.tournament.v5.tournaments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLolTournamentV5Tournaments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.tournament.v5.tournaments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lol.tournament.v5.tournaments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lol.tournament.v5.tournaments.post>[0]
          options?: Parameters<typeof client.lol.tournament.v5.tournaments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLolTournamentV5TournamentsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getValMatchConsoleV1MatchesMatchIdQueryKey(
  params: Parameters<typeof client.val.match.console.v1.matches>[0],
) {
  return ['val', '/val/match/console/v1/matches/{matchId}', params] as const
}

export function getValMatchConsoleV1MatchesMatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.val.match.console.v1.matches>[0],
  options?: Parameters<ReturnType<typeof client.val.match.console.v1.matches>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValMatchConsoleV1MatchesMatchIdQueryKey>
  >({
    queryKey: getValMatchConsoleV1MatchesMatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.val.match.console.v1
        .matches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useValMatchConsoleV1MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.val.match.console.v1.matches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchConsoleV1MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.val.match.console.v1.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getValMatchConsoleV1MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseValMatchConsoleV1MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.val.match.console.v1.matches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchConsoleV1MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.val.match.console.v1.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getValMatchConsoleV1MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getValMatchConsoleV1MatchlistsByPuuidPuuidQueryKey(
  params: Parameters<(typeof client.val.match.console.v1.matchlists)['by-puuid']>[0],
  options: Parameters<
    ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['val', '/val/match/console/v1/matchlists/by-puuid/{puuid}', params, keyArgs] as const
}

export function getValMatchConsoleV1MatchlistsByPuuidPuuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.console.v1.matchlists)['by-puuid']>[0],
  options: Parameters<
    ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValMatchConsoleV1MatchlistsByPuuidPuuidQueryKey>
  >({
    queryKey: getValMatchConsoleV1MatchlistsByPuuidPuuidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.val.match.console.v1.matchlists['by-puuid'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useValMatchConsoleV1MatchlistsByPuuidPuuid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.console.v1.matchlists)['by-puuid']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchConsoleV1MatchlistsByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getValMatchConsoleV1MatchlistsByPuuidPuuidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseValMatchConsoleV1MatchlistsByPuuidPuuid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.console.v1.matchlists)['by-puuid']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchConsoleV1MatchlistsByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getValMatchConsoleV1MatchlistsByPuuidPuuidQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getValMatchConsoleV1RecentMatchesByQueueQueueQueryKey(
  params: Parameters<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>[0],
) {
  return ['val', '/val/match/console/v1/recent-matches/by-queue/{queue}', params] as const
}

export function getValMatchConsoleV1RecentMatchesByQueueQueueQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>[0],
  options?: Parameters<
    ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValMatchConsoleV1RecentMatchesByQueueQueueQueryKey>
  >({
    queryKey: getValMatchConsoleV1RecentMatchesByQueueQueueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.val.match.console.v1['recent-matches']
        ['by-queue'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useValMatchConsoleV1RecentMatchesByQueueQueue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchConsoleV1RecentMatchesByQueueQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getValMatchConsoleV1RecentMatchesByQueueQueueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseValMatchConsoleV1RecentMatchesByQueueQueue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchConsoleV1RecentMatchesByQueueQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getValMatchConsoleV1RecentMatchesByQueueQueueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getValConsoleRankedV1LeaderboardsByActActIdQueryKey(
  params: Parameters<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>[0],
  options: Parameters<
    ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['val', '/val/console/ranked/v1/leaderboards/by-act/{actId}', params, keyArgs] as const
}

export function getValConsoleRankedV1LeaderboardsByActActIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>[0],
  options: Parameters<
    ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValConsoleRankedV1LeaderboardsByActActIdQueryKey>
  >({
    queryKey: getValConsoleRankedV1LeaderboardsByActActIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.val.console.ranked.v1.leaderboards['by-act'](params).get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useValConsoleRankedV1LeaderboardsByActActId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValConsoleRankedV1LeaderboardsByActActIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getValConsoleRankedV1LeaderboardsByActActIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseValConsoleRankedV1LeaderboardsByActActId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValConsoleRankedV1LeaderboardsByActActIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getValConsoleRankedV1LeaderboardsByActActIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getValContentV1ContentsQueryKey(
  options?: Parameters<typeof client.val.content.v1.contents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['val', '/val/content/v1/contents', keyArgs] as const
}

export function getValContentV1ContentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.val.content.v1.contents.get>>['error'], null>,
>(options?: Parameters<typeof client.val.content.v1.contents.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValContentV1ContentsQueryKey>
  >({
    queryKey: getValContentV1ContentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.val.content.v1.contents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useValContentV1Contents<
  TData = Extract<
    Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.val.content.v1.contents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValContentV1ContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.val.content.v1.contents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getValContentV1ContentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseValContentV1Contents<
  TData = Extract<
    Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.val.content.v1.contents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValContentV1ContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.val.content.v1.contents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getValContentV1ContentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getValMatchV1MatchesMatchIdQueryKey(
  params: Parameters<typeof client.val.match.v1.matches>[0],
) {
  return ['val', '/val/match/v1/matches/{matchId}', params] as const
}

export function getValMatchV1MatchesMatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.val.match.v1.matches>[0],
  options?: Parameters<ReturnType<typeof client.val.match.v1.matches>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValMatchV1MatchesMatchIdQueryKey>
  >({
    queryKey: getValMatchV1MatchesMatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.val.match.v1
        .matches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useValMatchV1MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.val.match.v1.matches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchV1MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.val.match.v1.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getValMatchV1MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseValMatchV1MatchesMatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.val.match.v1.matches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchV1MatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.val.match.v1.matches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getValMatchV1MatchesMatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getValMatchV1MatchlistsByPuuidPuuidQueryKey(
  params: Parameters<(typeof client.val.match.v1.matchlists)['by-puuid']>[0],
) {
  return ['val', '/val/match/v1/matchlists/by-puuid/{puuid}', params] as const
}

export function getValMatchV1MatchlistsByPuuidPuuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.v1.matchlists)['by-puuid']>[0],
  options?: Parameters<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValMatchV1MatchlistsByPuuidPuuidQueryKey>
  >({
    queryKey: getValMatchV1MatchlistsByPuuidPuuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.val.match.v1.matchlists['by-puuid'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useValMatchV1MatchlistsByPuuidPuuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.v1.matchlists)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchV1MatchlistsByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getValMatchV1MatchlistsByPuuidPuuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseValMatchV1MatchlistsByPuuidPuuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.v1.matchlists)['by-puuid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchV1MatchlistsByPuuidPuuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getValMatchV1MatchlistsByPuuidPuuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getValMatchV1RecentMatchesByQueueQueueQueryKey(
  params: Parameters<(typeof client.val.match.v1)['recent-matches']['by-queue']>[0],
) {
  return ['val', '/val/match/v1/recent-matches/by-queue/{queue}', params] as const
}

export function getValMatchV1RecentMatchesByQueueQueueQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.v1)['recent-matches']['by-queue']>[0],
  options?: Parameters<
    ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValMatchV1RecentMatchesByQueueQueueQueryKey>
  >({
    queryKey: getValMatchV1RecentMatchesByQueueQueueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.val.match.v1['recent-matches']
        ['by-queue'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useValMatchV1RecentMatchesByQueueQueue<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.v1)['recent-matches']['by-queue']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchV1RecentMatchesByQueueQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getValMatchV1RecentMatchesByQueueQueueQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseValMatchV1RecentMatchesByQueueQueue<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.v1)['recent-matches']['by-queue']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValMatchV1RecentMatchesByQueueQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getValMatchV1RecentMatchesByQueueQueueQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getValRankedV1LeaderboardsByActActIdQueryKey(
  params: Parameters<(typeof client.val.ranked.v1.leaderboards)['by-act']>[0],
  options?: Parameters<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['val', '/val/ranked/v1/leaderboards/by-act/{actId}', params, keyArgs] as const
}

export function getValRankedV1LeaderboardsByActActIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.ranked.v1.leaderboards)['by-act']>[0],
  options?: Parameters<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValRankedV1LeaderboardsByActActIdQueryKey>
  >({
    queryKey: getValRankedV1LeaderboardsByActActIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.val.ranked.v1.leaderboards['by-act'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useValRankedV1LeaderboardsByActActId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.ranked.v1.leaderboards)['by-act']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValRankedV1LeaderboardsByActActIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getValRankedV1LeaderboardsByActActIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseValRankedV1LeaderboardsByActActId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.ranked.v1.leaderboards)['by-act']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValRankedV1LeaderboardsByActActIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getValRankedV1LeaderboardsByActActIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getValStatusV1PlatformDataQueryKey() {
  return ['val', '/val/status/v1/platform-data'] as const
}

export function getValStatusV1PlatformDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.val.status.v1)['platform-data']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValStatusV1PlatformDataQueryKey>
  >({
    queryKey: getValStatusV1PlatformDataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.val.status.v1['platform-data'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useValStatusV1PlatformData<
  TData = Extract<
    Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValStatusV1PlatformDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.val.status.v1)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getValStatusV1PlatformDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseValStatusV1PlatformData<
  TData = Extract<
    Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValStatusV1PlatformDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.val.status.v1)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getValStatusV1PlatformDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
