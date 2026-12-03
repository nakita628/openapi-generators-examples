import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<(typeof client.riot.account.v1.accounts)['by-puuid']>[0]>,
) {
  return ['riot', '/riot/account/v1/accounts/by-puuid/{puuid}', toValue(params)] as const
}

export function getRiotAccountV1AccountsByPuuidPuuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.riot.account.v1.accounts)['by-puuid']>[0]>,
  options?: Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRiotAccountV1AccountsByPuuidPuuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.riot.account.v1.accounts['by-puuid'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.riot.account.v1.accounts)['by-puuid']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRiotAccountV1AccountsByPuuidPuuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRiotAccountV1AccountsByPuuidPuuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.riot.account.v1.accounts['by-puuid'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.riot.account.v1.accounts)['by-riot-id']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>[0]
  >,
) {
  return [
    'riot',
    '/riot/account/v1/accounts/by-riot-id/{gameName}/{tagLine}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.riot.account.v1.accounts)['by-riot-id']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.riot.account.v1.accounts['by-riot-id'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.riot.account.v1.accounts)['by-riot-id']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRiotAccountV1AccountsByRiotIdGameNameTagLineQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.riot.account.v1.accounts['by-riot-id'](
          toValue(params),
        )(toValue(params2)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRiotAccountV1AccountsMeQueryKey() {
  return ['riot', '/riot/account/v1/accounts/me'] as const
}

export function getRiotAccountV1AccountsMeQueryOptions(
  options?: Parameters<typeof client.riot.account.v1.accounts.me.get>[0],
) {
  return {
    queryKey: getRiotAccountV1AccountsMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.riot.account.v1.accounts.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRiotAccountV1AccountsMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riot.account.v1.accounts.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRiotAccountV1AccountsMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.riot.account.v1.accounts.me.get({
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

export function getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.riot.account.v1)['active-shards']['by-game']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
    >[0]
  >,
) {
  return [
    'riot',
    '/riot/account/v1/active-shards/by-game/{game}/by-puuid/{puuid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.riot.account.v1)['active-shards']['by-game']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.riot.account.v1['active-shards']
        ['by-game'](toValue(params))
        ['by-puuid'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.riot.account.v1)['active-shards']['by-game']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.riot.account.v1)['active-shards']['by-game']
                  >['by-puuid']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.riot.account.v1)['active-shards']['by-game']
                  >['by-puuid']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.riot.account.v1['active-shards']
          ['by-game'](toValue(params))
          ['by-puuid'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRiotAccountV1RegionByGameGameByPuuidPuuidQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.riot.account.v1.region)['by-game']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>[0]
  >,
) {
  return [
    'riot',
    '/riot/account/v1/region/by-game/{game}/by-puuid/{puuid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRiotAccountV1RegionByGameGameByPuuidPuuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.riot.account.v1.region)['by-game']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRiotAccountV1RegionByGameGameByPuuidPuuidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.riot.account.v1.region['by-game'](toValue(params))
        ['by-puuid'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.riot.account.v1.region)['by-game']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getRiotAccountV1RegionByGameGameByPuuidPuuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRiotAccountV1RegionByGameGameByPuuidPuuidQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.riot.account.v1.region['by-game'](toValue(params))
          ['by-puuid'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']>[0]
  >,
) {
  return [
    'lol',
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}',
    toValue(params),
  ] as const
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
        ['by-puuid'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
          ['by-puuid'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['by-champion']
    >[0]
  >,
) {
  return [
    'lol',
    '/lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}/by-champion/{championId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['by-champion']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['by-champion']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
        ['by-puuid'](toValue(params))
        ['by-champion'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['by-champion']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
          ['by-puuid'](toValue(params))
          ['by-champion'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']>[0]
  >,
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
    toValue(params),
    keyArgs,
  ] as const
}

export function getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
    >['top']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
        ['by-puuid'](toValue(params))
        .top.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
          ['by-puuid'](toValue(params))
          .top.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>[0]
  >,
) {
  return [
    'lol',
    '/lol/champion-mastery/v4/scores/by-puuid/{encryptedPUUID}',
    toValue(params),
  ] as const
}

export function getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol['champion-mastery'].v4.scores['by-puuid'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol['champion-mastery'].v4.scores['by-puuid'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolPlatformV3ChampionRotationsQueryKey() {
  return ['lol', '/lol/platform/v3/champion-rotations'] as const
}

export function getLolPlatformV3ChampionRotationsQueryOptions(
  options?: Parameters<(typeof client.lol.platform.v3)['champion-rotations']['get']>[0],
) {
  return {
    queryKey: getLolPlatformV3ChampionRotationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.platform.v3['champion-rotations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolPlatformV3ChampionRotationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getLolPlatformV3ChampionRotationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.platform.v3['champion-rotations'].get({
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

export function getLolClashV1PlayersByPuuidPuuidQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.clash.v1.players)['by-puuid']>[0]>,
) {
  return ['lol', '/lol/clash/v1/players/by-puuid/{puuid}', toValue(params)] as const
}

export function getLolClashV1PlayersByPuuidPuuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.clash.v1.players)['by-puuid']>[0]>,
  options?: Parameters<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolClashV1PlayersByPuuidPuuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.clash.v1.players['by-puuid'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.clash.v1.players)['by-puuid']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolClashV1PlayersByPuuidPuuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolClashV1PlayersByPuuidPuuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.clash.v1.players['by-puuid'](toValue(params)).get({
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

export function getLolClashV1TeamsTeamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.clash.v1.teams>[0]>,
) {
  return ['lol', '/lol/clash/v1/teams/{teamId}', toValue(params)] as const
}

export function getLolClashV1TeamsTeamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.clash.v1.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.lol.clash.v1.teams>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolClashV1TeamsTeamIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.clash.v1
        .teams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lol.clash.v1.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolClashV1TeamsTeamIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolClashV1TeamsTeamIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.clash.v1
          .teams(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolClashV1TournamentsQueryKey() {
  return ['lol', '/lol/clash/v1/tournaments'] as const
}

export function getLolClashV1TournamentsQueryOptions(
  options?: Parameters<typeof client.lol.clash.v1.tournaments.get>[0],
) {
  return {
    queryKey: getLolClashV1TournamentsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.clash.v1.tournaments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolClashV1TournamentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.clash.v1.tournaments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLolClashV1TournamentsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.clash.v1.tournaments.get({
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

export function getLolClashV1TournamentsByTeamTeamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.clash.v1.tournaments)['by-team']>[0]>,
) {
  return ['lol', '/lol/clash/v1/tournaments/by-team/{teamId}', toValue(params)] as const
}

export function getLolClashV1TournamentsByTeamTeamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.clash.v1.tournaments)['by-team']>[0]>,
  options?: Parameters<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolClashV1TournamentsByTeamTeamIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.clash.v1.tournaments['by-team'](toValue(params)).get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.clash.v1.tournaments)['by-team']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolClashV1TournamentsByTeamTeamIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolClashV1TournamentsByTeamTeamIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.clash.v1.tournaments['by-team'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolClashV1TournamentsTournamentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.clash.v1.tournaments>[0]>,
) {
  return ['lol', '/lol/clash/v1/tournaments/{tournamentId}', toValue(params)] as const
}

export function getLolClashV1TournamentsTournamentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.clash.v1.tournaments>[0]>,
  options?: Parameters<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolClashV1TournamentsTournamentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.clash.v1
        .tournaments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lol.clash.v1.tournaments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolClashV1TournamentsTournamentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolClashV1TournamentsTournamentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.clash.v1
          .tournaments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolLeagueExpV4EntriesQueueTierDivisionQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['league-exp']['v4']['entries']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'lol',
    '/lol/league-exp/v4/entries/{queue}/{tier}/{division}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getLolLeagueExpV4EntriesQueueTierDivisionQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['league-exp']['v4']['entries']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLolLeagueExpV4EntriesQueueTierDivisionQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol['league-exp'].v4
        .entries(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['league-exp']['v4']['entries']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getLolLeagueExpV4EntriesQueueTierDivisionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLolLeagueExpV4EntriesQueueTierDivisionQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol['league-exp'].v4
          .entries(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolLeagueV4ChallengerleaguesByQueueQueueQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.league.v4.challengerleagues)['by-queue']>[0]
  >,
) {
  return ['lol', '/lol/league/v4/challengerleagues/by-queue/{queue}', toValue(params)] as const
}

export function getLolLeagueV4ChallengerleaguesByQueueQueueQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.league.v4.challengerleagues)['by-queue']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLolLeagueV4ChallengerleaguesByQueueQueueQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.league.v4.challengerleagues['by-queue'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.league.v4.challengerleagues)['by-queue']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolLeagueV4ChallengerleaguesByQueueQueueQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolLeagueV4ChallengerleaguesByQueueQueueQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.league.v4.challengerleagues['by-queue'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.league.v4.entries)['by-puuid']>[0]>,
) {
  return ['lol', '/lol/league/v4/entries/by-puuid/{encryptedPUUID}', toValue(params)] as const
}

export function getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.league.v4.entries)['by-puuid']>[0]>,
  options?: Parameters<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.league.v4.entries['by-puuid'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.league.v4.entries)['by-puuid']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolLeagueV4EntriesByPuuidEncryptedPUUIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.league.v4.entries['by-puuid'](toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolLeagueV4EntriesQueueTierDivisionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.league.v4.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lol.league.v4.entries>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'lol',
    '/lol/league/v4/entries/{queue}/{tier}/{division}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getLolLeagueV4EntriesQueueTierDivisionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.league.v4.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lol.league.v4.entries>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLolLeagueV4EntriesQueueTierDivisionQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.league.v4
        .entries(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lol.league.v4.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lol.league.v4.entries>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolLeagueV4EntriesQueueTierDivisionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLolLeagueV4EntriesQueueTierDivisionQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.league.v4
          .entries(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolLeagueV4GrandmasterleaguesByQueueQueueQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>[0]
  >,
) {
  return ['lol', '/lol/league/v4/grandmasterleagues/by-queue/{queue}', toValue(params)] as const
}

export function getLolLeagueV4GrandmasterleaguesByQueueQueueQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLolLeagueV4GrandmasterleaguesByQueueQueueQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.league.v4.grandmasterleagues['by-queue'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolLeagueV4GrandmasterleaguesByQueueQueueQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolLeagueV4GrandmasterleaguesByQueueQueueQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.league.v4.grandmasterleagues['by-queue'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolLeagueV4MasterleaguesByQueueQueueQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.league.v4.masterleagues)['by-queue']>[0]>,
) {
  return ['lol', '/lol/league/v4/masterleagues/by-queue/{queue}', toValue(params)] as const
}

export function getLolLeagueV4MasterleaguesByQueueQueueQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.league.v4.masterleagues)['by-queue']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLolLeagueV4MasterleaguesByQueueQueueQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.league.v4.masterleagues['by-queue'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.league.v4.masterleagues)['by-queue']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolLeagueV4MasterleaguesByQueueQueueQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolLeagueV4MasterleaguesByQueueQueueQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.league.v4.masterleagues['by-queue'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolChallengesV1ChallengesConfigQueryKey() {
  return ['lol', '/lol/challenges/v1/challenges/config'] as const
}

export function getLolChallengesV1ChallengesConfigQueryOptions(
  options?: Parameters<typeof client.lol.challenges.v1.challenges.config.get>[0],
) {
  return {
    queryKey: getLolChallengesV1ChallengesConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.challenges.v1.challenges.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolChallengesV1ChallengesConfigQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getLolChallengesV1ChallengesConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.challenges.v1.challenges.config.get({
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

export function getLolChallengesV1ChallengesPercentilesQueryKey() {
  return ['lol', '/lol/challenges/v1/challenges/percentiles'] as const
}

export function getLolChallengesV1ChallengesPercentilesQueryOptions(
  options?: Parameters<typeof client.lol.challenges.v1.challenges.percentiles.get>[0],
) {
  return {
    queryKey: getLolChallengesV1ChallengesPercentilesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.challenges.v1.challenges.percentiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolChallengesV1ChallengesPercentilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getLolChallengesV1ChallengesPercentilesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.challenges.v1.challenges.percentiles.get({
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

export function getLolChallengesV1ChallengesChallengeIdConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.challenges.v1.challenges>[0]>,
) {
  return ['lol', '/lol/challenges/v1/challenges/{challengeId}/config', toValue(params)] as const
}

export function getLolChallengesV1ChallengesChallengeIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.challenges.v1.challenges>[0]>,
  options?: Parameters<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>[0],
) {
  return {
    queryKey: computed(() => getLolChallengesV1ChallengesChallengeIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.challenges.v1
        .challenges(toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lol.challenges.v1.challenges>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolChallengesV1ChallengesChallengeIdConfigQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolChallengesV1ChallengesChallengeIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.challenges.v1
          .challenges(toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.challenges.v1.challenges>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.challenges.v1.challenges>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.challenges.v1
        .challenges(toValue(params))
        .leaderboards['by-level'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lol.challenges.v1.challenges>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.challenges.v1
          .challenges(toValue(params))
          .leaderboards['by-level'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolChallengesV1ChallengesChallengeIdPercentilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.challenges.v1.challenges>[0]>,
) {
  return [
    'lol',
    '/lol/challenges/v1/challenges/{challengeId}/percentiles',
    toValue(params),
  ] as const
}

export function getLolChallengesV1ChallengesChallengeIdPercentilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.challenges.v1.challenges>[0]>,
  options?: Parameters<
    ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLolChallengesV1ChallengesChallengeIdPercentilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.challenges.v1
        .challenges(toValue(params))
        .percentiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lol.challenges.v1.challenges>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolChallengesV1ChallengesChallengeIdPercentilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolChallengesV1ChallengesChallengeIdPercentilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.challenges.v1
          .challenges(toValue(params))
          .percentiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolChallengesV1PlayerDataPuuidQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.challenges.v1)['player-data']>[0]>,
) {
  return ['lol', '/lol/challenges/v1/player-data/{puuid}', toValue(params)] as const
}

export function getLolChallengesV1PlayerDataPuuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.challenges.v1)['player-data']>[0]>,
  options?: Parameters<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolChallengesV1PlayerDataPuuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.challenges.v1['player-data'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.challenges.v1)['player-data']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolChallengesV1PlayerDataPuuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolChallengesV1PlayerDataPuuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.challenges.v1['player-data'](toValue(params)).get({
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

export function getLolRsoMatchV1MatchesIdsQueryKey(
  options?: Parameters<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lol', '/lol/rso-match/v1/matches/ids', keyArgs] as const
}

export function getLolRsoMatchV1MatchesIdsQueryOptions(
  options?: Parameters<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>[0],
) {
  return {
    queryKey: getLolRsoMatchV1MatchesIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol['rso-match'].v1.matches.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolRsoMatchV1MatchesIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLolRsoMatchV1MatchesIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol['rso-match'].v1.matches.ids.get({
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

export function getLolRsoMatchV1MatchesMatchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0]>,
) {
  return ['lol', '/lol/rso-match/v1/matches/{matchId}', toValue(params)] as const
}

export function getLolRsoMatchV1MatchesMatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0]>,
  options?: Parameters<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolRsoMatchV1MatchesMatchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol['rso-match'].v1
        .matches(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolRsoMatchV1MatchesMatchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolRsoMatchV1MatchesMatchIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol['rso-match'].v1
          .matches(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolRsoMatchV1MatchesMatchIdTimelineQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0]>,
) {
  return ['lol', '/lol/rso-match/v1/matches/{matchId}/timeline', toValue(params)] as const
}

export function getLolRsoMatchV1MatchesMatchIdTimelineQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLolRsoMatchV1MatchesMatchIdTimelineQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol['rso-match'].v1
        .matches(toValue(params))
        .timeline.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolRsoMatchV1MatchesMatchIdTimelineQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolRsoMatchV1MatchesMatchIdTimelineQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol['rso-match'].v1
          .matches(toValue(params))
          .timeline.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolStatusV4PlatformDataQueryKey() {
  return ['lol', '/lol/status/v4/platform-data'] as const
}

export function getLolStatusV4PlatformDataQueryOptions(
  options?: Parameters<(typeof client.lol.status.v4)['platform-data']['get']>[0],
) {
  return {
    queryKey: getLolStatusV4PlatformDataQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.status.v4['platform-data'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolStatusV4PlatformDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lol.status.v4)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLolStatusV4PlatformDataQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.status.v4['platform-data'].get({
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

export function getLorDeckV1DecksMeQueryKey() {
  return ['lor', '/lor/deck/v1/decks/me'] as const
}

export function getLorDeckV1DecksMeQueryOptions(
  options?: Parameters<typeof client.lor.deck.v1.decks.me.get>[0],
) {
  return {
    queryKey: getLorDeckV1DecksMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lor.deck.v1.decks.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLorDeckV1DecksMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lor.deck.v1.decks.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLorDeckV1DecksMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lor.deck.v1.decks.me.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getLorInventoryV1CardsMeQueryOptions(
  options?: Parameters<typeof client.lor.inventory.v1.cards.me.get>[0],
) {
  return {
    queryKey: getLorInventoryV1CardsMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lor.inventory.v1.cards.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLorInventoryV1CardsMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lor.inventory.v1.cards.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLorInventoryV1CardsMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lor.inventory.v1.cards.me.get({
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

export function getLorMatchV1MatchesByPuuidPuuidIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.lor.match.v1.matches)['by-puuid']>[0]>,
) {
  return ['lor', '/lor/match/v1/matches/by-puuid/{puuid}/ids', toValue(params)] as const
}

export function getLorMatchV1MatchesByPuuidPuuidIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lor.match.v1.matches)['by-puuid']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLorMatchV1MatchesByPuuidPuuidIdsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lor.match.v1.matches['by-puuid'](
        toValue(params),
      ).ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lor.match.v1.matches)['by-puuid']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLorMatchV1MatchesByPuuidPuuidIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLorMatchV1MatchesByPuuidPuuidIdsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lor.match.v1.matches['by-puuid'](
          toValue(params),
        ).ids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLorMatchV1MatchesMatchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lor.match.v1.matches>[0]>,
) {
  return ['lor', '/lor/match/v1/matches/{matchId}', toValue(params)] as const
}

export function getLorMatchV1MatchesMatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lor.match.v1.matches>[0]>,
  options?: Parameters<ReturnType<typeof client.lor.match.v1.matches>['get']>[0],
) {
  return {
    queryKey: computed(() => getLorMatchV1MatchesMatchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lor.match.v1
        .matches(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lor.match.v1.matches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLorMatchV1MatchesMatchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLorMatchV1MatchesMatchIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lor.match.v1
          .matches(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLorRankedV1LeaderboardsQueryKey() {
  return ['lor', '/lor/ranked/v1/leaderboards'] as const
}

export function getLorRankedV1LeaderboardsQueryOptions(
  options?: Parameters<typeof client.lor.ranked.v1.leaderboards.get>[0],
) {
  return {
    queryKey: getLorRankedV1LeaderboardsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lor.ranked.v1.leaderboards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLorRankedV1LeaderboardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lor.ranked.v1.leaderboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLorRankedV1LeaderboardsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lor.ranked.v1.leaderboards.get({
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

export function getLorStatusV1PlatformDataQueryKey() {
  return ['lor', '/lor/status/v1/platform-data'] as const
}

export function getLorStatusV1PlatformDataQueryOptions(
  options?: Parameters<(typeof client.lor.status.v1)['platform-data']['get']>[0],
) {
  return {
    queryKey: getLorStatusV1PlatformDataQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lor.status.v1['platform-data'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLorStatusV1PlatformDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lor.status.v1)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLorStatusV1PlatformDataQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lor.status.v1['platform-data'].get({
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

export function getLolMatchV5MatchesByPuuidPuuidIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.match.v5.matches)['by-puuid']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lol', '/lol/match/v5/matches/by-puuid/{puuid}/ids', toValue(params), keyArgs] as const
}

export function getLolMatchV5MatchesByPuuidPuuidIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.match.v5.matches)['by-puuid']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLolMatchV5MatchesByPuuidPuuidIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.match.v5.matches['by-puuid'](
        toValue(params),
      ).ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.match.v5.matches)['by-puuid']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolMatchV5MatchesByPuuidPuuidIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolMatchV5MatchesByPuuidPuuidIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.match.v5.matches['by-puuid'](
          toValue(params),
        ).ids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolMatchV5MatchesReplaysQueryKey() {
  return ['lol', '/lol/match/v5/matches/replays'] as const
}

export function getLolMatchV5MatchesReplaysQueryOptions(
  options?: Parameters<typeof client.lol.match.v5.matches.replays.get>[0],
) {
  return {
    queryKey: getLolMatchV5MatchesReplaysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.match.v5.matches.replays.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolMatchV5MatchesReplaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.match.v5.matches.replays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLolMatchV5MatchesReplaysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.match.v5.matches.replays.get({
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

export function getLolMatchV5MatchesMatchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.match.v5.matches>[0]>,
) {
  return ['lol', '/lol/match/v5/matches/{matchId}', toValue(params)] as const
}

export function getLolMatchV5MatchesMatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.match.v5.matches>[0]>,
  options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolMatchV5MatchesMatchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.match.v5
        .matches(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lol.match.v5.matches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolMatchV5MatchesMatchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolMatchV5MatchesMatchIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.match.v5
          .matches(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolMatchV5MatchesMatchIdTimelineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.match.v5.matches>[0]>,
) {
  return ['lol', '/lol/match/v5/matches/{matchId}/timeline', toValue(params)] as const
}

export function getLolMatchV5MatchesMatchIdTimelineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.match.v5.matches>[0]>,
  options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>[0],
) {
  return {
    queryKey: computed(() => getLolMatchV5MatchesMatchIdTimelineQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.match.v5
        .matches(toValue(params))
        .timeline.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lol.match.v5.matches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolMatchV5MatchesMatchIdTimelineQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolMatchV5MatchesMatchIdTimelineQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.match.v5
          .matches(toValue(params))
          .timeline.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getRiftboundContentV1ContentsQueryOptions(
  options?: Parameters<typeof client.riftbound.content.v1.contents.get>[0],
) {
  return {
    queryKey: getRiftboundContentV1ContentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.riftbound.content.v1.contents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRiftboundContentV1ContentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riftbound.content.v1.contents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRiftboundContentV1ContentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.riftbound.content.v1.contents.get({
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

export function getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>[0]
  >,
) {
  return [
    'lol',
    '/lol/spectator/tft/v5/active-games/by-puuid/{encryptedPUUID}',
    toValue(params),
  ] as const
}

export function getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.spectator.tft.v5['active-games']
        ['by-puuid'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.spectator.tft.v5['active-games']
          ['by-puuid'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>[0]
  >,
) {
  return [
    'lol',
    '/lol/spectator/v5/active-games/by-summoner/{encryptedPUUID}',
    toValue(params),
  ] as const
}

export function getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.spectator.v5['active-games']
        ['by-summoner'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.spectator.v5['active-games']
          ['by-summoner'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.summoner.v4.summoners)['by-puuid']>[0]>,
) {
  return ['lol', '/lol/summoner/v4/summoners/by-puuid/{encryptedPUUID}', toValue(params)] as const
}

export function getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.summoner.v4.summoners)['by-puuid']>[0]>,
  options?: Parameters<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.summoner.v4.summoners['by-puuid'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.summoner.v4.summoners)['by-puuid']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolSummonerV4SummonersByPuuidEncryptedPUUIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.summoner.v4.summoners['by-puuid'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolSummonerV4SummonersMeQueryKey() {
  return ['lol', '/lol/summoner/v4/summoners/me'] as const
}

export function getLolSummonerV4SummonersMeQueryOptions(
  options?: Parameters<typeof client.lol.summoner.v4.summoners.me.get>[0],
) {
  return {
    queryKey: getLolSummonerV4SummonersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.summoner.v4.summoners.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolSummonerV4SummonersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lol.summoner.v4.summoners.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLolSummonerV4SummonersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.summoner.v4.summoners.me.get({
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

export function getTftLeagueV1ByPuuidPuuidQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.league.v1)['by-puuid']>[0]>,
) {
  return ['tft', '/tft/league/v1/by-puuid/{puuid}', toValue(params)] as const
}

export function getTftLeagueV1ByPuuidPuuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.league.v1)['by-puuid']>[0]>,
  options?: Parameters<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTftLeagueV1ByPuuidPuuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tft.league.v1['by-puuid'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.league.v1)['by-puuid']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTftLeagueV1ByPuuidPuuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTftLeagueV1ByPuuidPuuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tft.league.v1['by-puuid'](toValue(params)).get({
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

export function getTftLeagueV1ChallengerQueryKey(
  options?: Parameters<typeof client.tft.league.v1.challenger.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/league/v1/challenger', keyArgs] as const
}

export function getTftLeagueV1ChallengerQueryOptions(
  options?: Parameters<typeof client.tft.league.v1.challenger.get>[0],
) {
  return {
    queryKey: getTftLeagueV1ChallengerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tft.league.v1.challenger.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTftLeagueV1ChallengerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.league.v1.challenger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTftLeagueV1ChallengerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tft.league.v1.challenger.get({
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

export function getTftLeagueV1EntriesTierDivisionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tft.league.v1.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tft.league.v1.entries>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tft',
    '/tft/league/v1/entries/{tier}/{division}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTftLeagueV1EntriesTierDivisionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tft.league.v1.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tft.league.v1.entries>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTftLeagueV1EntriesTierDivisionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tft.league.v1
        .entries(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tft.league.v1.entries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tft.league.v1.entries>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTftLeagueV1EntriesTierDivisionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTftLeagueV1EntriesTierDivisionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tft.league.v1
          .entries(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getTftLeagueV1GrandmasterQueryOptions(
  options?: Parameters<typeof client.tft.league.v1.grandmaster.get>[0],
) {
  return {
    queryKey: getTftLeagueV1GrandmasterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tft.league.v1.grandmaster.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTftLeagueV1GrandmasterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.league.v1.grandmaster.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTftLeagueV1GrandmasterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tft.league.v1.grandmaster.get({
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

export function getTftLeagueV1MasterQueryKey(
  options?: Parameters<typeof client.tft.league.v1.master.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/league/v1/master', keyArgs] as const
}

export function getTftLeagueV1MasterQueryOptions(
  options?: Parameters<typeof client.tft.league.v1.master.get>[0],
) {
  return {
    queryKey: getTftLeagueV1MasterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tft.league.v1.master.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tft.league.v1.master.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tft.league.v1.master.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTftLeagueV1MasterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.league.v1.master.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTftLeagueV1MasterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tft.league.v1.master.get({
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

export function getTftLeagueV1RatedLaddersQueueTopQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.league.v1)['rated-ladders']>[0]>,
) {
  return ['tft', '/tft/league/v1/rated-ladders/{queue}/top', toValue(params)] as const
}

export function getTftLeagueV1RatedLaddersQueueTopQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.league.v1)['rated-ladders']>[0]>,
  options?: Parameters<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>[0],
) {
  return {
    queryKey: computed(() => getTftLeagueV1RatedLaddersQueueTopQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tft.league.v1['rated-ladders'](toValue(params)).top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.league.v1)['rated-ladders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTftLeagueV1RatedLaddersQueueTopQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTftLeagueV1RatedLaddersQueueTopQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tft.league.v1['rated-ladders'](
          toValue(params),
        ).top.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTftMatchV1MatchesByPuuidPuuidIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.match.v1.matches)['by-puuid']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/match/v1/matches/by-puuid/{puuid}/ids', toValue(params), keyArgs] as const
}

export function getTftMatchV1MatchesByPuuidPuuidIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.match.v1.matches)['by-puuid']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getTftMatchV1MatchesByPuuidPuuidIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tft.match.v1.matches['by-puuid'](
        toValue(params),
      ).ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.match.v1.matches)['by-puuid']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTftMatchV1MatchesByPuuidPuuidIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTftMatchV1MatchesByPuuidPuuidIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tft.match.v1.matches['by-puuid'](
          toValue(params),
        ).ids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTftMatchV1MatchesMatchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tft.match.v1.matches>[0]>,
) {
  return ['tft', '/tft/match/v1/matches/{matchId}', toValue(params)] as const
}

export function getTftMatchV1MatchesMatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tft.match.v1.matches>[0]>,
  options?: Parameters<ReturnType<typeof client.tft.match.v1.matches>['get']>[0],
) {
  return {
    queryKey: computed(() => getTftMatchV1MatchesMatchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tft.match.v1
        .matches(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tft.match.v1.matches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTftMatchV1MatchesMatchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTftMatchV1MatchesMatchIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tft.match.v1
          .matches(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTftStatusV1PlatformDataQueryKey() {
  return ['tft', '/tft/status/v1/platform-data'] as const
}

export function getTftStatusV1PlatformDataQueryOptions(
  options?: Parameters<(typeof client.tft.status.v1)['platform-data']['get']>[0],
) {
  return {
    queryKey: getTftStatusV1PlatformDataQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tft.status.v1['platform-data'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTftStatusV1PlatformDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tft.status.v1)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTftStatusV1PlatformDataQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tft.status.v1['platform-data'].get({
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

export function getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.summoner.v1.summoners)['by-puuid']>[0]>,
) {
  return ['tft', '/tft/summoner/v1/summoners/by-puuid/{encryptedPUUID}', toValue(params)] as const
}

export function getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.summoner.v1.summoners)['by-puuid']>[0]>,
  options?: Parameters<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tft.summoner.v1.summoners['by-puuid'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.tft.summoner.v1.summoners)['by-puuid']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTftSummonerV1SummonersByPuuidEncryptedPUUIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tft.summoner.v1.summoners['by-puuid'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTftSummonerV1SummonersMeQueryKey() {
  return ['tft', '/tft/summoner/v1/summoners/me'] as const
}

export function getTftSummonerV1SummonersMeQueryOptions(
  options?: Parameters<typeof client.tft.summoner.v1.summoners.me.get>[0],
) {
  return {
    queryKey: getTftSummonerV1SummonersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tft.summoner.v1.summoners.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTftSummonerV1SummonersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tft.summoner.v1.summoners.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTftSummonerV1SummonersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tft.summoner.v1.summoners.me.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']>[0]>,
) {
  return ['lol', '/lol/tournament-stub/v5/codes/{tournamentCode}', toValue(params)] as const
}

export function getLolTournamentStubV5CodesTournamentCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']>[0]>,
  options?: Parameters<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolTournamentStubV5CodesTournamentCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol['tournament-stub'].v5
        .codes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolTournamentStubV5CodesTournamentCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolTournamentStubV5CodesTournamentCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol['tournament-stub'].v5
          .codes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>[0]
  >,
) {
  return [
    'lol',
    '/lol/tournament-stub/v5/lobby-events/by-code/{tournamentCode}',
    toValue(params),
  ] as const
}

export function getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol['tournament-stub'].v5['lobby-events']
        ['by-code'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLolTournamentStubV5LobbyEventsByCodeTournamentCodeQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol['tournament-stub'].v5['lobby-events']
          ['by-code'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>[0]
            options?: Parameters<
              (typeof client.lol)['tournament-stub']['v5']['providers']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>
            >,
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lol.tournament.v5.codes>[0]>,
) {
  return ['lol', '/lol/tournament/v5/codes/{tournamentCode}', toValue(params)] as const
}

export function getLolTournamentV5CodesTournamentCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lol.tournament.v5.codes>[0]>,
  options?: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolTournamentV5CodesTournamentCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.tournament.v5
        .codes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lol.tournament.v5.codes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLolTournamentV5CodesTournamentCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolTournamentV5CodesTournamentCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.tournament.v5
          .codes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.lol.tournament.v5.codes>[0]>) {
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
      const { data, error } = await client.lol.tournament.v5
        .codes(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.lol.tournament.v5.codes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.tournament.v5.games)['by-code']>[0]>,
) {
  return ['lol', '/lol/tournament/v5/games/by-code/{tournamentCode}', toValue(params)] as const
}

export function getLolTournamentV5GamesByCodeTournamentCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.tournament.v5.games)['by-code']>[0]>,
  options?: Parameters<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLolTournamentV5GamesByCodeTournamentCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.tournament.v5.games['by-code'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.lol.tournament.v5.games)['by-code']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolTournamentV5GamesByCodeTournamentCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolTournamentV5GamesByCodeTournamentCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.tournament.v5.games['by-code'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>[0]
  >,
) {
  return [
    'lol',
    '/lol/tournament/v5/lobby-events/by-code/{tournamentCode}',
    toValue(params),
  ] as const
}

export function getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lol.tournament.v5['lobby-events']
        ['by-code'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLolTournamentV5LobbyEventsByCodeTournamentCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lol.tournament.v5['lobby-events']
          ['by-code'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.val.match.console.v1.matches>[0]>,
) {
  return ['val', '/val/match/console/v1/matches/{matchId}', toValue(params)] as const
}

export function getValMatchConsoleV1MatchesMatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.val.match.console.v1.matches>[0]>,
  options?: Parameters<ReturnType<typeof client.val.match.console.v1.matches>['get']>[0],
) {
  return {
    queryKey: computed(() => getValMatchConsoleV1MatchesMatchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.val.match.console.v1
        .matches(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.val.match.console.v1.matches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getValMatchConsoleV1MatchesMatchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getValMatchConsoleV1MatchesMatchIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.val.match.console.v1
          .matches(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getValMatchConsoleV1MatchlistsByPuuidPuuidQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.match.console.v1.matchlists)['by-puuid']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'val',
    '/val/match/console/v1/matchlists/by-puuid/{puuid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getValMatchConsoleV1MatchlistsByPuuidPuuidQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.match.console.v1.matchlists)['by-puuid']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getValMatchConsoleV1MatchlistsByPuuidPuuidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.val.match.console.v1.matchlists['by-puuid'](
        toValue(params),
      ).get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.match.console.v1.matchlists)['by-puuid']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getValMatchConsoleV1MatchlistsByPuuidPuuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getValMatchConsoleV1MatchlistsByPuuidPuuidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.val.match.console.v1.matchlists['by-puuid'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getValMatchConsoleV1RecentMatchesByQueueQueueQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>[0]
  >,
) {
  return ['val', '/val/match/console/v1/recent-matches/by-queue/{queue}', toValue(params)] as const
}

export function getValMatchConsoleV1RecentMatchesByQueueQueueQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getValMatchConsoleV1RecentMatchesByQueueQueueQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.val.match.console.v1['recent-matches']
        ['by-queue'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.val.match.console.v1)['recent-matches']['by-queue']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.val.match.console.v1)['recent-matches']['by-queue']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getValMatchConsoleV1RecentMatchesByQueueQueueQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getValMatchConsoleV1RecentMatchesByQueueQueueQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.val.match.console.v1['recent-matches']
          ['by-queue'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getValConsoleRankedV1LeaderboardsByActActIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'val',
    '/val/console/ranked/v1/leaderboards/by-act/{actId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getValConsoleRankedV1LeaderboardsByActActIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getValConsoleRankedV1LeaderboardsByActActIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.val.console.ranked.v1.leaderboards['by-act'](
        toValue(params),
      ).get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getValConsoleRankedV1LeaderboardsByActActIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getValConsoleRankedV1LeaderboardsByActActIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.val.console.ranked.v1.leaderboards['by-act'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getValContentV1ContentsQueryOptions(
  options?: Parameters<typeof client.val.content.v1.contents.get>[0],
) {
  return {
    queryKey: getValContentV1ContentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.val.content.v1.contents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getValContentV1ContentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.val.content.v1.contents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getValContentV1ContentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.val.content.v1.contents.get({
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

export function getValMatchV1MatchesMatchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.val.match.v1.matches>[0]>,
) {
  return ['val', '/val/match/v1/matches/{matchId}', toValue(params)] as const
}

export function getValMatchV1MatchesMatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.val.match.v1.matches>[0]>,
  options?: Parameters<ReturnType<typeof client.val.match.v1.matches>['get']>[0],
) {
  return {
    queryKey: computed(() => getValMatchV1MatchesMatchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.val.match.v1
        .matches(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.val.match.v1.matches>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getValMatchV1MatchesMatchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getValMatchV1MatchesMatchIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.val.match.v1
          .matches(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getValMatchV1MatchlistsByPuuidPuuidQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.val.match.v1.matchlists)['by-puuid']>[0]>,
) {
  return ['val', '/val/match/v1/matchlists/by-puuid/{puuid}', toValue(params)] as const
}

export function getValMatchV1MatchlistsByPuuidPuuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.val.match.v1.matchlists)['by-puuid']>[0]>,
  options?: Parameters<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>[0],
) {
  return {
    queryKey: computed(() => getValMatchV1MatchlistsByPuuidPuuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.val.match.v1.matchlists['by-puuid'](toValue(params)).get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.val.match.v1.matchlists)['by-puuid']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getValMatchV1MatchlistsByPuuidPuuidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getValMatchV1MatchlistsByPuuidPuuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.val.match.v1.matchlists['by-puuid'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getValMatchV1RecentMatchesByQueueQueueQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.match.v1)['recent-matches']['by-queue']>[0]
  >,
) {
  return ['val', '/val/match/v1/recent-matches/by-queue/{queue}', toValue(params)] as const
}

export function getValMatchV1RecentMatchesByQueueQueueQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.match.v1)['recent-matches']['by-queue']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getValMatchV1RecentMatchesByQueueQueueQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.val.match.v1['recent-matches']
        ['by-queue'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.val.match.v1)['recent-matches']['by-queue']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getValMatchV1RecentMatchesByQueueQueueQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getValMatchV1RecentMatchesByQueueQueueQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.val.match.v1['recent-matches']
          ['by-queue'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getValRankedV1LeaderboardsByActActIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.val.ranked.v1.leaderboards)['by-act']>[0]>,
  options?: Parameters<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['val', '/val/ranked/v1/leaderboards/by-act/{actId}', toValue(params), keyArgs] as const
}

export function getValRankedV1LeaderboardsByActActIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.val.ranked.v1.leaderboards)['by-act']>[0]>,
  options?: Parameters<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>[0],
) {
  return {
    queryKey: computed(() => getValRankedV1LeaderboardsByActActIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.val.ranked.v1.leaderboards['by-act'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.val.ranked.v1.leaderboards)['by-act']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getValRankedV1LeaderboardsByActActIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getValRankedV1LeaderboardsByActActIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.val.ranked.v1.leaderboards['by-act'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getValStatusV1PlatformDataQueryKey() {
  return ['val', '/val/status/v1/platform-data'] as const
}

export function getValStatusV1PlatformDataQueryOptions(
  options?: Parameters<(typeof client.val.status.v1)['platform-data']['get']>[0],
) {
  return {
    queryKey: getValStatusV1PlatformDataQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.val.status.v1['platform-data'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getValStatusV1PlatformDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.val.status.v1)['platform-data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getValStatusV1PlatformDataQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.val.status.v1['platform-data'].get({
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
