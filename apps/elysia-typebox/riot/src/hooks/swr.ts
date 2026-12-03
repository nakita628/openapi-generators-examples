import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetRiotAccountV1AccountsByPuuidPuuidKey(
  params: Parameters<(typeof client.riot.account.v1.accounts)['by-puuid']>[0],
) {
  return ['riot', '/riot/account/v1/accounts/by-puuid/{puuid}', params] as const
}

export function useGetRiotAccountV1AccountsByPuuidPuuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1.accounts)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiotAccountV1AccountsByPuuidPuuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.riot.account.v1.accounts['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRiotAccountV1AccountsByPuuidPuuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.riot.account.v1.accounts)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiotAccountV1AccountsByPuuidPuuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.riot.account.v1.accounts['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRiotAccountV1AccountsByRiotIdGameNameTagLineKey(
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

export function useGetRiotAccountV1AccountsByRiotIdGameNameTagLine<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiotAccountV1AccountsByRiotIdGameNameTagLineKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.riot.account.v1.accounts['by-riot-id'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRiotAccountV1AccountsByRiotIdGameNameTagLine<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiotAccountV1AccountsByRiotIdGameNameTagLineKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.riot.account.v1.accounts)['by-riot-id']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.riot.account.v1.accounts['by-riot-id'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRiotAccountV1AccountsMeKey() {
  return ['riot', '/riot/account/v1/accounts/me'] as const
}

export function useGetRiotAccountV1AccountsMe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.riot.account.v1.accounts.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiotAccountV1AccountsMeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.riot.account.v1.accounts.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRiotAccountV1AccountsMe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.riot.account.v1.accounts.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiotAccountV1AccountsMeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.riot.account.v1.accounts.me.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.riot.account.v1.accounts.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRiotAccountV1ActiveShardsByGameGameByPuuidPuuidKey(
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

export function useGetRiotAccountV1ActiveShardsByGameGameByPuuidPuuid<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiotAccountV1ActiveShardsByGameGameByPuuidPuuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.riot.account.v1['active-shards']
          ['by-game'](params)
          ['by-puuid'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRiotAccountV1ActiveShardsByGameGameByPuuidPuuid<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.riot.account.v1)['active-shards']['by-game']>['by-puuid']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiotAccountV1ActiveShardsByGameGameByPuuidPuuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.riot.account.v1['active-shards']
          ['by-game'](params)
          ['by-puuid'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRiotAccountV1RegionByGameGameByPuuidPuuidKey(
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

export function useGetRiotAccountV1RegionByGameGameByPuuidPuuid<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiotAccountV1RegionByGameGameByPuuidPuuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.riot.account.v1.region['by-game'](params)
          ['by-puuid'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRiotAccountV1RegionByGameGameByPuuidPuuid<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.riot.account.v1.region)['by-game']>['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiotAccountV1RegionByGameGameByPuuidPuuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.riot.account.v1.region['by-game'](params)
          ['by-puuid'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDKey(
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

export function useGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUID<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
          ['by-puuid'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUID<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
          ['by-puuid'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdKey(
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

export function useGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['by-champion']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
          ['by-puuid'](params)
          ['by-champion'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
        >['by-champion']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
          ['by-puuid'](params)
          ['by-champion'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopKey(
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

export function useGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTop<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['top']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
          ['by-puuid'](params)
          .top.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTop<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.lol)['champion-mastery']['v4']['champion-masteries']['by-puuid']
      >['top']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['champion-mastery'].v4['champion-masteries']
          ['by-puuid'](params)
          .top.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDKey(
  params: Parameters<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>[0],
) {
  return ['lol', '/lol/champion-mastery/v4/scores/by-puuid/{encryptedPUUID}', params] as const
}

export function useGetLolChampionMasteryV4ScoresByPuuidEncryptedPUUID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol['champion-mastery'].v4.scores['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolChampionMasteryV4ScoresByPuuidEncryptedPUUID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol)['champion-mastery']['v4']['scores']['by-puuid']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol['champion-mastery'].v4.scores['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolPlatformV3ChampionRotationsKey() {
  return ['lol', '/lol/platform/v3/champion-rotations'] as const
}

export function useGetLolPlatformV3ChampionRotations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.lol.platform.v3)['champion-rotations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolPlatformV3ChampionRotationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.platform.v3['champion-rotations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolPlatformV3ChampionRotations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.lol.platform.v3)['champion-rotations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolPlatformV3ChampionRotationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.lol.platform.v3)['champion-rotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.platform.v3['champion-rotations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolClashV1PlayersByPuuidPuuidKey(
  params: Parameters<(typeof client.lol.clash.v1.players)['by-puuid']>[0],
) {
  return ['lol', '/lol/clash/v1/players/by-puuid/{puuid}', params] as const
}

export function useGetLolClashV1PlayersByPuuidPuuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.clash.v1.players)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolClashV1PlayersByPuuidPuuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.clash.v1.players['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolClashV1PlayersByPuuidPuuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.clash.v1.players)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolClashV1PlayersByPuuidPuuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.players)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.clash.v1.players['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolClashV1TeamsTeamIdKey(
  params: Parameters<typeof client.lol.clash.v1.teams>[0],
) {
  return ['lol', '/lol/clash/v1/teams/{teamId}', params] as const
}

export function useGetLolClashV1TeamsTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.clash.v1.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.clash.v1.teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolClashV1TeamsTeamIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.clash.v1.teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolClashV1TeamsTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.clash.v1.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.clash.v1.teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolClashV1TeamsTeamIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.teams>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.clash.v1.teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolClashV1TournamentsKey() {
  return ['lol', '/lol/clash/v1/tournaments'] as const
}

export function useGetLolClashV1Tournaments<
  TError = Exclude<Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lol.clash.v1.tournaments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolClashV1TournamentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.clash.v1.tournaments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolClashV1Tournaments<
  TError = Exclude<Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lol.clash.v1.tournaments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolClashV1TournamentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.lol.clash.v1.tournaments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.clash.v1.tournaments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolClashV1TournamentsByTeamTeamIdKey(
  params: Parameters<(typeof client.lol.clash.v1.tournaments)['by-team']>[0],
) {
  return ['lol', '/lol/clash/v1/tournaments/by-team/{teamId}', params] as const
}

export function useGetLolClashV1TournamentsByTeamTeamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.clash.v1.tournaments)['by-team']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolClashV1TournamentsByTeamTeamIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.clash.v1.tournaments['by-team'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolClashV1TournamentsByTeamTeamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.clash.v1.tournaments)['by-team']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolClashV1TournamentsByTeamTeamIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.clash.v1.tournaments)['by-team']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.clash.v1.tournaments['by-team'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolClashV1TournamentsTournamentIdKey(
  params: Parameters<typeof client.lol.clash.v1.tournaments>[0],
) {
  return ['lol', '/lol/clash/v1/tournaments/{tournamentId}', params] as const
}

export function useGetLolClashV1TournamentsTournamentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.clash.v1.tournaments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolClashV1TournamentsTournamentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.clash.v1.tournaments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolClashV1TournamentsTournamentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.clash.v1.tournaments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolClashV1TournamentsTournamentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.clash.v1.tournaments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.clash.v1.tournaments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolLeagueExpV4EntriesQueueTierDivisionKey(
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

export function useGetLolLeagueExpV4EntriesQueueTierDivision<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueExpV4EntriesQueueTierDivisionKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['league-exp'].v4
          .entries(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolLeagueExpV4EntriesQueueTierDivision<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.lol)['league-exp']['v4']['entries']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueExpV4EntriesQueueTierDivisionKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['league-exp'].v4
          .entries(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolLeagueV4ChallengerleaguesByQueueQueueKey(
  params: Parameters<(typeof client.lol.league.v4.challengerleagues)['by-queue']>[0],
) {
  return ['lol', '/lol/league/v4/challengerleagues/by-queue/{queue}', params] as const
}

export function useGetLolLeagueV4ChallengerleaguesByQueueQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.challengerleagues)['by-queue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueV4ChallengerleaguesByQueueQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.league.v4.challengerleagues['by-queue'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolLeagueV4ChallengerleaguesByQueueQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.challengerleagues)['by-queue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueV4ChallengerleaguesByQueueQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.league.v4.challengerleagues)['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.league.v4.challengerleagues['by-queue'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolLeagueV4EntriesByPuuidEncryptedPUUIDKey(
  params: Parameters<(typeof client.lol.league.v4.entries)['by-puuid']>[0],
) {
  return ['lol', '/lol/league/v4/entries/by-puuid/{encryptedPUUID}', params] as const
}

export function useGetLolLeagueV4EntriesByPuuidEncryptedPUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.entries)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueV4EntriesByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.league.v4.entries['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolLeagueV4EntriesByPuuidEncryptedPUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.entries)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueV4EntriesByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.league.v4.entries)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.league.v4.entries['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolLeagueV4EntriesQueueTierDivisionKey(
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

export function useGetLolLeagueV4EntriesQueueTierDivision<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueV4EntriesQueueTierDivisionKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.league.v4
          .entries(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolLeagueV4EntriesQueueTierDivision<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueV4EntriesQueueTierDivisionKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lol.league.v4.entries>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.league.v4
          .entries(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolLeagueV4GrandmasterleaguesByQueueQueueKey(
  params: Parameters<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>[0],
) {
  return ['lol', '/lol/league/v4/grandmasterleagues/by-queue/{queue}', params] as const
}

export function useGetLolLeagueV4GrandmasterleaguesByQueueQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueV4GrandmasterleaguesByQueueQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.league.v4.grandmasterleagues['by-queue'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolLeagueV4GrandmasterleaguesByQueueQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueV4GrandmasterleaguesByQueueQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.league.v4.grandmasterleagues)['by-queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.league.v4.grandmasterleagues['by-queue'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolLeagueV4MasterleaguesByQueueQueueKey(
  params: Parameters<(typeof client.lol.league.v4.masterleagues)['by-queue']>[0],
) {
  return ['lol', '/lol/league/v4/masterleagues/by-queue/{queue}', params] as const
}

export function useGetLolLeagueV4MasterleaguesByQueueQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.masterleagues)['by-queue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueV4MasterleaguesByQueueQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.league.v4.masterleagues['by-queue'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolLeagueV4MasterleaguesByQueueQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.league.v4.masterleagues)['by-queue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolLeagueV4MasterleaguesByQueueQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.league.v4.masterleagues)['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.league.v4.masterleagues['by-queue'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolChallengesV1ChallengesConfigKey() {
  return ['lol', '/lol/challenges/v1/challenges/config'] as const
}

export function useGetLolChallengesV1ChallengesConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lol.challenges.v1.challenges.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1ChallengesConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.challenges.v1.challenges.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolChallengesV1ChallengesConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lol.challenges.v1.challenges.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1ChallengesConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.challenges.v1.challenges.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolChallengesV1ChallengesPercentilesKey() {
  return ['lol', '/lol/challenges/v1/challenges/percentiles'] as const
}

export function useGetLolChallengesV1ChallengesPercentiles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lol.challenges.v1.challenges.percentiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1ChallengesPercentilesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.challenges.v1.challenges.percentiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolChallengesV1ChallengesPercentiles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lol.challenges.v1.challenges.percentiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1ChallengesPercentilesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.lol.challenges.v1.challenges.percentiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.challenges.v1.challenges.percentiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolChallengesV1ChallengesChallengeIdConfigKey(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
) {
  return ['lol', '/lol/challenges/v1/challenges/{challengeId}/config', params] as const
}

export function useGetLolChallengesV1ChallengesChallengeIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1ChallengesChallengeIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.challenges.v1
          .challenges(params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolChallengesV1ChallengesChallengeIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1ChallengesChallengeIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.challenges.v1
          .challenges(params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelKey(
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

export function useGetLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevel<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.challenges.v1
          .challenges(params)
          .leaderboards['by-level'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevel<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.lol.challenges.v1.challenges>['leaderboards']['by-level']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.challenges.v1
          .challenges(params)
          .leaderboards['by-level'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolChallengesV1ChallengesChallengeIdPercentilesKey(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
) {
  return ['lol', '/lol/challenges/v1/challenges/{challengeId}/percentiles', params] as const
}

export function useGetLolChallengesV1ChallengesChallengeIdPercentiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1ChallengesChallengeIdPercentilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.challenges.v1
          .challenges(params)
          .percentiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolChallengesV1ChallengesChallengeIdPercentiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.challenges.v1.challenges>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1ChallengesChallengeIdPercentilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.lol.challenges.v1.challenges>['percentiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.challenges.v1
          .challenges(params)
          .percentiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolChallengesV1PlayerDataPuuidKey(
  params: Parameters<(typeof client.lol.challenges.v1)['player-data']>[0],
) {
  return ['lol', '/lol/challenges/v1/player-data/{puuid}', params] as const
}

export function useGetLolChallengesV1PlayerDataPuuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.challenges.v1)['player-data']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1PlayerDataPuuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.challenges.v1['player-data'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolChallengesV1PlayerDataPuuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.challenges.v1)['player-data']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolChallengesV1PlayerDataPuuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.challenges.v1)['player-data']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.challenges.v1['player-data'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolRsoMatchV1MatchesIdsKey(
  options?: Parameters<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lol', '/lol/rso-match/v1/matches/ids', keyArgs] as const
}

export function useGetLolRsoMatchV1MatchesIds<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolRsoMatchV1MatchesIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['rso-match'].v1.matches.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolRsoMatchV1MatchesIds<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolRsoMatchV1MatchesIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']['ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['rso-match'].v1.matches.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolRsoMatchV1MatchesMatchIdKey(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
) {
  return ['lol', '/lol/rso-match/v1/matches/{matchId}', params] as const
}

export function useGetLolRsoMatchV1MatchesMatchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolRsoMatchV1MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['rso-match'].v1.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolRsoMatchV1MatchesMatchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolRsoMatchV1MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['rso-match'].v1.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolRsoMatchV1MatchesMatchIdTimelineKey(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
) {
  return ['lol', '/lol/rso-match/v1/matches/{matchId}/timeline', params] as const
}

export function useGetLolRsoMatchV1MatchesMatchIdTimeline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolRsoMatchV1MatchesMatchIdTimelineKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['rso-match'].v1
          .matches(params)
          .timeline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolRsoMatchV1MatchesMatchIdTimeline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['rso-match']['v1']['matches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolRsoMatchV1MatchesMatchIdTimelineKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol)['rso-match']['v1']['matches']>['timeline']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['rso-match'].v1
          .matches(params)
          .timeline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolStatusV4PlatformDataKey() {
  return ['lol', '/lol/status/v4/platform-data'] as const
}

export function useGetLolStatusV4PlatformData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.lol.status.v4)['platform-data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolStatusV4PlatformDataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.status.v4['platform-data'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolStatusV4PlatformData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.lol.status.v4)['platform-data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolStatusV4PlatformDataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.lol.status.v4)['platform-data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.status.v4['platform-data'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLorDeckV1DecksMeKey() {
  return ['lor', '/lor/deck/v1/decks/me'] as const
}

export function useGetLorDeckV1DecksMe<
  TError = Exclude<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lor.deck.v1.decks.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLorDeckV1DecksMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lor.deck.v1.decks.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLorDeckV1DecksMe<
  TError = Exclude<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lor.deck.v1.decks.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLorDeckV1DecksMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lor.deck.v1.decks.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLorDeckV1DecksMeKey() {
  return ['lor', '/lor/deck/v1/decks/me', 'POST'] as const
}

export function usePostLorDeckV1DecksMe<
  TError = Exclude<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lor.deck.v1.decks.me.post>[0]
      options?: Parameters<typeof client.lor.deck.v1.decks.me.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLorDeckV1DecksMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.lor.deck.v1.decks.me.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lor.deck.v1.decks.me.post>[0]
        options?: Parameters<typeof client.lor.deck.v1.decks.me.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lor.deck.v1.decks.me.post>[0]
            options?: Parameters<typeof client.lor.deck.v1.decks.me.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lor.deck.v1.decks.me.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLorInventoryV1CardsMeKey() {
  return ['lor', '/lor/inventory/v1/cards/me'] as const
}

export function useGetLorInventoryV1CardsMe<
  TError = Exclude<Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lor.inventory.v1.cards.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLorInventoryV1CardsMeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lor.inventory.v1.cards.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLorInventoryV1CardsMe<
  TError = Exclude<Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lor.inventory.v1.cards.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLorInventoryV1CardsMeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.lor.inventory.v1.cards.me.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lor.inventory.v1.cards.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLorMatchV1MatchesByPuuidPuuidIdsKey(
  params: Parameters<(typeof client.lor.match.v1.matches)['by-puuid']>[0],
) {
  return ['lor', '/lor/match/v1/matches/by-puuid/{puuid}/ids', params] as const
}

export function useGetLorMatchV1MatchesByPuuidPuuidIds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lor.match.v1.matches)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLorMatchV1MatchesByPuuidPuuidIdsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lor.match.v1.matches['by-puuid'](params).ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLorMatchV1MatchesByPuuidPuuidIds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lor.match.v1.matches)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLorMatchV1MatchesByPuuidPuuidIdsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lor.match.v1.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lor.match.v1.matches['by-puuid'](params).ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLorMatchV1MatchesMatchIdKey(
  params: Parameters<typeof client.lor.match.v1.matches>[0],
) {
  return ['lor', '/lor/match/v1/matches/{matchId}', params] as const
}

export function useGetLorMatchV1MatchesMatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lor.match.v1.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lor.match.v1.matches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLorMatchV1MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lor.match.v1.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLorMatchV1MatchesMatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lor.match.v1.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lor.match.v1.matches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLorMatchV1MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lor.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lor.match.v1.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLorRankedV1LeaderboardsKey() {
  return ['lor', '/lor/ranked/v1/leaderboards'] as const
}

export function useGetLorRankedV1Leaderboards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lor.ranked.v1.leaderboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLorRankedV1LeaderboardsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lor.ranked.v1.leaderboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLorRankedV1Leaderboards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lor.ranked.v1.leaderboards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLorRankedV1LeaderboardsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.lor.ranked.v1.leaderboards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lor.ranked.v1.leaderboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLorStatusV1PlatformDataKey() {
  return ['lor', '/lor/status/v1/platform-data'] as const
}

export function useGetLorStatusV1PlatformData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.lor.status.v1)['platform-data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLorStatusV1PlatformDataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lor.status.v1['platform-data'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLorStatusV1PlatformData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.lor.status.v1)['platform-data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLorStatusV1PlatformDataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.lor.status.v1)['platform-data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lor.status.v1['platform-data'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolMatchV5MatchesByPuuidPuuidIdsKey(
  params: Parameters<(typeof client.lol.match.v5.matches)['by-puuid']>[0],
  options?: Parameters<
    ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lol', '/lol/match/v5/matches/by-puuid/{puuid}/ids', params, keyArgs] as const
}

export function useGetLolMatchV5MatchesByPuuidPuuidIds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.match.v5.matches)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolMatchV5MatchesByPuuidPuuidIdsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.match.v5.matches['by-puuid'](params).ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolMatchV5MatchesByPuuidPuuidIds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.match.v5.matches)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolMatchV5MatchesByPuuidPuuidIdsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.match.v5.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.match.v5.matches['by-puuid'](params).ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolMatchV5MatchesReplaysKey() {
  return ['lol', '/lol/match/v5/matches/replays'] as const
}

export function useGetLolMatchV5MatchesReplays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lol.match.v5.matches.replays.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolMatchV5MatchesReplaysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.match.v5.matches.replays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolMatchV5MatchesReplays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lol.match.v5.matches.replays.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolMatchV5MatchesReplaysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.lol.match.v5.matches.replays.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.match.v5.matches.replays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolMatchV5MatchesMatchIdKey(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
) {
  return ['lol', '/lol/match/v5/matches/{matchId}', params] as const
}

export function useGetLolMatchV5MatchesMatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolMatchV5MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.match.v5.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolMatchV5MatchesMatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolMatchV5MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.match.v5.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolMatchV5MatchesMatchIdTimelineKey(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
) {
  return ['lol', '/lol/match/v5/matches/{matchId}/timeline', params] as const
}

export function useGetLolMatchV5MatchesMatchIdTimeline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolMatchV5MatchesMatchIdTimelineKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.match.v5
          .matches(params)
          .timeline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolMatchV5MatchesMatchIdTimeline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.match.v5.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolMatchV5MatchesMatchIdTimelineKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.match.v5.matches>['timeline']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.match.v5
          .matches(params)
          .timeline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRiftboundContentV1ContentsKey(
  options?: Parameters<typeof client.riftbound.content.v1.contents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['riftbound', '/riftbound/content/v1/contents', keyArgs] as const
}

export function useGetRiftboundContentV1Contents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.riftbound.content.v1.contents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiftboundContentV1ContentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.riftbound.content.v1.contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRiftboundContentV1Contents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.riftbound.content.v1.contents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRiftboundContentV1ContentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.riftbound.content.v1.contents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.riftbound.content.v1.contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDKey(
  params: Parameters<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>[0],
) {
  return ['lol', '/lol/spectator/tft/v5/active-games/by-puuid/{encryptedPUUID}', params] as const
}

export function useGetLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.spectator.tft.v5['active-games']
          ['by-puuid'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUID<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.spectator.tft.v5)['active-games']['by-puuid']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.spectator.tft.v5['active-games']
          ['by-puuid'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDKey(
  params: Parameters<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>[0],
) {
  return ['lol', '/lol/spectator/v5/active-games/by-summoner/{encryptedPUUID}', params] as const
}

export function useGetLolSpectatorV5ActiveGamesBySummonerEncryptedPUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.spectator.v5['active-games']
          ['by-summoner'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolSpectatorV5ActiveGamesBySummonerEncryptedPUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.spectator.v5)['active-games']['by-summoner']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.spectator.v5['active-games']
          ['by-summoner'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolSummonerV4SummonersByPuuidEncryptedPUUIDKey(
  params: Parameters<(typeof client.lol.summoner.v4.summoners)['by-puuid']>[0],
) {
  return ['lol', '/lol/summoner/v4/summoners/by-puuid/{encryptedPUUID}', params] as const
}

export function useGetLolSummonerV4SummonersByPuuidEncryptedPUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.summoner.v4.summoners)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolSummonerV4SummonersByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.summoner.v4.summoners['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolSummonerV4SummonersByPuuidEncryptedPUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.summoner.v4.summoners)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolSummonerV4SummonersByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol.summoner.v4.summoners)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.summoner.v4.summoners['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolSummonerV4SummonersMeKey() {
  return ['lol', '/lol/summoner/v4/summoners/me'] as const
}

export function useGetLolSummonerV4SummonersMe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lol.summoner.v4.summoners.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolSummonerV4SummonersMeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.summoner.v4.summoners.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolSummonerV4SummonersMe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lol.summoner.v4.summoners.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolSummonerV4SummonersMeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.lol.summoner.v4.summoners.me.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.summoner.v4.summoners.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTftLeagueV1ByPuuidPuuidKey(
  params: Parameters<(typeof client.tft.league.v1)['by-puuid']>[0],
) {
  return ['tft', '/tft/league/v1/by-puuid/{puuid}', params] as const
}

export function useGetTftLeagueV1ByPuuidPuuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.league.v1)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1ByPuuidPuuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.league.v1['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTftLeagueV1ByPuuidPuuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.league.v1)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1ByPuuidPuuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tft.league.v1)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.league.v1['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTftLeagueV1ChallengerKey(
  options?: Parameters<typeof client.tft.league.v1.challenger.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/league/v1/challenger', keyArgs] as const
}

export function useGetTftLeagueV1Challenger<
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tft.league.v1.challenger.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1ChallengerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.league.v1.challenger.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTftLeagueV1Challenger<
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tft.league.v1.challenger.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1ChallengerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.tft.league.v1.challenger.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.league.v1.challenger.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTftLeagueV1EntriesTierDivisionKey(
  params: Parameters<typeof client.tft.league.v1.entries>[0],
  params2: Parameters<ReturnType<typeof client.tft.league.v1.entries>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/league/v1/entries/{tier}/{division}', params, params2, keyArgs] as const
}

export function useGetTftLeagueV1EntriesTierDivision<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1EntriesTierDivisionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.league.v1
          .entries(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTftLeagueV1EntriesTierDivision<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1EntriesTierDivisionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tft.league.v1.entries>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.league.v1
          .entries(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTftLeagueV1GrandmasterKey(
  options?: Parameters<typeof client.tft.league.v1.grandmaster.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/league/v1/grandmaster', keyArgs] as const
}

export function useGetTftLeagueV1Grandmaster<
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tft.league.v1.grandmaster.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1GrandmasterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.league.v1.grandmaster.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTftLeagueV1Grandmaster<
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tft.league.v1.grandmaster.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1GrandmasterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.tft.league.v1.grandmaster.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.league.v1.grandmaster.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTftLeagueV1MasterKey(
  options?: Parameters<typeof client.tft.league.v1.master.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/league/v1/master', keyArgs] as const
}

export function useGetTftLeagueV1Master<
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.master.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tft.league.v1.master.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tft.league.v1.master.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1MasterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tft.league.v1.master.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.league.v1.master.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTftLeagueV1Master<
  TError = Exclude<Awaited<ReturnType<typeof client.tft.league.v1.master.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tft.league.v1.master.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tft.league.v1.master.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1MasterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tft.league.v1.master.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.league.v1.master.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTftLeagueV1RatedLaddersQueueTopKey(
  params: Parameters<(typeof client.tft.league.v1)['rated-ladders']>[0],
) {
  return ['tft', '/tft/league/v1/rated-ladders/{queue}/top', params] as const
}

export function useGetTftLeagueV1RatedLaddersQueueTop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.league.v1)['rated-ladders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1RatedLaddersQueueTopKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.tft.league.v1['rated-ladders'](params).top.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTftLeagueV1RatedLaddersQueueTop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.league.v1)['rated-ladders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftLeagueV1RatedLaddersQueueTopKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.league.v1)['rated-ladders']>['top']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.tft.league.v1['rated-ladders'](params).top.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTftMatchV1MatchesByPuuidPuuidIdsKey(
  params: Parameters<(typeof client.tft.match.v1.matches)['by-puuid']>[0],
  options?: Parameters<
    ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tft', '/tft/match/v1/matches/by-puuid/{puuid}/ids', params, keyArgs] as const
}

export function useGetTftMatchV1MatchesByPuuidPuuidIds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.match.v1.matches)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftMatchV1MatchesByPuuidPuuidIdsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.tft.match.v1.matches['by-puuid'](params).ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTftMatchV1MatchesByPuuidPuuidIds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.match.v1.matches)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftMatchV1MatchesByPuuidPuuidIdsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.match.v1.matches)['by-puuid']>['ids']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.tft.match.v1.matches['by-puuid'](params).ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTftMatchV1MatchesMatchIdKey(
  params: Parameters<typeof client.tft.match.v1.matches>[0],
) {
  return ['tft', '/tft/match/v1/matches/{matchId}', params] as const
}

export function useGetTftMatchV1MatchesMatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tft.match.v1.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tft.match.v1.matches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftMatchV1MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.match.v1.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTftMatchV1MatchesMatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tft.match.v1.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tft.match.v1.matches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftMatchV1MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tft.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.match.v1.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTftStatusV1PlatformDataKey() {
  return ['tft', '/tft/status/v1/platform-data'] as const
}

export function useGetTftStatusV1PlatformData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.tft.status.v1)['platform-data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftStatusV1PlatformDataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.status.v1['platform-data'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTftStatusV1PlatformData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.tft.status.v1)['platform-data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftStatusV1PlatformDataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.tft.status.v1)['platform-data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.status.v1['platform-data'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTftSummonerV1SummonersByPuuidEncryptedPUUIDKey(
  params: Parameters<(typeof client.tft.summoner.v1.summoners)['by-puuid']>[0],
) {
  return ['tft', '/tft/summoner/v1/summoners/by-puuid/{encryptedPUUID}', params] as const
}

export function useGetTftSummonerV1SummonersByPuuidEncryptedPUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.summoner.v1.summoners)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftSummonerV1SummonersByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.tft.summoner.v1.summoners['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTftSummonerV1SummonersByPuuidEncryptedPUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tft.summoner.v1.summoners)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftSummonerV1SummonersByPuuidEncryptedPUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.tft.summoner.v1.summoners)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.tft.summoner.v1.summoners['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTftSummonerV1SummonersMeKey() {
  return ['tft', '/tft/summoner/v1/summoners/me'] as const
}

export function useGetTftSummonerV1SummonersMe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tft.summoner.v1.summoners.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftSummonerV1SummonersMeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.summoner.v1.summoners.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTftSummonerV1SummonersMe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tft.summoner.v1.summoners.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTftSummonerV1SummonersMeKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.tft.summoner.v1.summoners.me.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tft.summoner.v1.summoners.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLolTournamentStubV5CodesKey() {
  return ['lol', '/lol/tournament-stub/v5/codes', 'POST'] as const
}

export function usePostLolTournamentStubV5Codes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>[0]
      options: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLolTournamentStubV5CodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>[0]
        options: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>[0]
            options: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lol['tournament-stub'].v5.codes.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLolTournamentStubV5CodesTournamentCodeKey(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']>[0],
) {
  return ['lol', '/lol/tournament-stub/v5/codes/{tournamentCode}', params] as const
}

export function useGetLolTournamentStubV5CodesTournamentCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolTournamentStubV5CodesTournamentCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['tournament-stub'].v5
          .codes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolTournamentStubV5CodesTournamentCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['codes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolTournamentStubV5CodesTournamentCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.lol)['tournament-stub']['v5']['codes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['tournament-stub'].v5
          .codes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolTournamentStubV5LobbyEventsByCodeTournamentCodeKey(
  params: Parameters<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>[0],
) {
  return ['lol', '/lol/tournament-stub/v5/lobby-events/by-code/{tournamentCode}', params] as const
}

export function useGetLolTournamentStubV5LobbyEventsByCodeTournamentCode<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolTournamentStubV5LobbyEventsByCodeTournamentCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['tournament-stub'].v5['lobby-events']
          ['by-code'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolTournamentStubV5LobbyEventsByCodeTournamentCode<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol)['tournament-stub']['v5']['lobby-events']['by-code']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolTournamentStubV5LobbyEventsByCodeTournamentCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol['tournament-stub'].v5['lobby-events']
          ['by-code'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLolTournamentStubV5ProvidersKey() {
  return ['lol', '/lol/tournament-stub/v5/providers', 'POST'] as const
}

export function usePostLolTournamentStubV5Providers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>[0]
      options?: Parameters<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLolTournamentStubV5ProvidersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>[0]
        options?: Parameters<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.lol)['tournament-stub']['v5']['providers']['post']>[0]
            options?: Parameters<
              (typeof client.lol)['tournament-stub']['v5']['providers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.lol['tournament-stub'].v5.providers.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLolTournamentStubV5TournamentsKey() {
  return ['lol', '/lol/tournament-stub/v5/tournaments', 'POST'] as const
}

export function usePostLolTournamentStubV5Tournaments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>[0]
      options?: Parameters<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLolTournamentStubV5TournamentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>[0]
        options?: Parameters<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.lol)['tournament-stub']['v5']['tournaments']['post']>[0]
            options?: Parameters<
              (typeof client.lol)['tournament-stub']['v5']['tournaments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.lol['tournament-stub'].v5.tournaments.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLolTournamentV5CodesKey() {
  return ['lol', '/lol/tournament/v5/codes', 'POST'] as const
}

export function usePostLolTournamentV5Codes<
  TError = Exclude<Awaited<ReturnType<typeof client.lol.tournament.v5.codes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.tournament.v5.codes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lol.tournament.v5.codes.post>[0]
      options: Parameters<typeof client.lol.tournament.v5.codes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLolTournamentV5CodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.lol.tournament.v5.codes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lol.tournament.v5.codes.post>[0]
        options: Parameters<typeof client.lol.tournament.v5.codes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lol.tournament.v5.codes.post>[0]
            options: Parameters<typeof client.lol.tournament.v5.codes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lol.tournament.v5.codes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLolTournamentV5CodesTournamentCodeKey(
  params: Parameters<typeof client.lol.tournament.v5.codes>[0],
) {
  return ['lol', '/lol/tournament/v5/codes/{tournamentCode}', params] as const
}

export function useGetLolTournamentV5CodesTournamentCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.tournament.v5.codes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolTournamentV5CodesTournamentCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.tournament.v5.codes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolTournamentV5CodesTournamentCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.tournament.v5.codes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolTournamentV5CodesTournamentCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.tournament.v5.codes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLolTournamentV5CodesTournamentCodeKey() {
  return ['lol', '/lol/tournament/v5/codes/{tournamentCode}', 'PUT'] as const
}

export function usePutLolTournamentV5CodesTournamentCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lol.tournament.v5.codes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLolTournamentV5CodesTournamentCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lol.tournament.v5.codes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.lol.tournament.v5.codes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lol.tournament.v5
          .codes(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLolTournamentV5GamesByCodeTournamentCodeKey(
  params: Parameters<(typeof client.lol.tournament.v5.games)['by-code']>[0],
) {
  return ['lol', '/lol/tournament/v5/games/by-code/{tournamentCode}', params] as const
}

export function useGetLolTournamentV5GamesByCodeTournamentCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.tournament.v5.games)['by-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolTournamentV5GamesByCodeTournamentCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.tournament.v5.games['by-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolTournamentV5GamesByCodeTournamentCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.tournament.v5.games)['by-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolTournamentV5GamesByCodeTournamentCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.lol.tournament.v5.games)['by-code']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.lol.tournament.v5.games['by-code'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLolTournamentV5LobbyEventsByCodeTournamentCodeKey(
  params: Parameters<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>[0],
) {
  return ['lol', '/lol/tournament/v5/lobby-events/by-code/{tournamentCode}', params] as const
}

export function useGetLolTournamentV5LobbyEventsByCodeTournamentCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolTournamentV5LobbyEventsByCodeTournamentCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.tournament.v5['lobby-events']
          ['by-code'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLolTournamentV5LobbyEventsByCodeTournamentCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLolTournamentV5LobbyEventsByCodeTournamentCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.lol.tournament.v5)['lobby-events']['by-code']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lol.tournament.v5['lobby-events']
          ['by-code'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLolTournamentV5ProvidersKey() {
  return ['lol', '/lol/tournament/v5/providers', 'POST'] as const
}

export function usePostLolTournamentV5Providers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.tournament.v5.providers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.tournament.v5.providers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lol.tournament.v5.providers.post>[0]
      options?: Parameters<typeof client.lol.tournament.v5.providers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLolTournamentV5ProvidersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.lol.tournament.v5.providers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lol.tournament.v5.providers.post>[0]
        options?: Parameters<typeof client.lol.tournament.v5.providers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lol.tournament.v5.providers.post>[0]
            options?: Parameters<typeof client.lol.tournament.v5.providers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lol.tournament.v5.providers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLolTournamentV5TournamentsKey() {
  return ['lol', '/lol/tournament/v5/tournaments', 'POST'] as const
}

export function usePostLolTournamentV5Tournaments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lol.tournament.v5.tournaments.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lol.tournament.v5.tournaments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lol.tournament.v5.tournaments.post>[0]
      options?: Parameters<typeof client.lol.tournament.v5.tournaments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLolTournamentV5TournamentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.lol.tournament.v5.tournaments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lol.tournament.v5.tournaments.post>[0]
        options?: Parameters<typeof client.lol.tournament.v5.tournaments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lol.tournament.v5.tournaments.post>[0]
            options?: Parameters<typeof client.lol.tournament.v5.tournaments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lol.tournament.v5.tournaments.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetValMatchConsoleV1MatchesMatchIdKey(
  params: Parameters<typeof client.val.match.console.v1.matches>[0],
) {
  return ['val', '/val/match/console/v1/matches/{matchId}', params] as const
}

export function useGetValMatchConsoleV1MatchesMatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.val.match.console.v1.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.val.match.console.v1.matches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchConsoleV1MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.match.console.v1.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetValMatchConsoleV1MatchesMatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.val.match.console.v1.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.val.match.console.v1.matches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchConsoleV1MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.val.match.console.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.match.console.v1.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetValMatchConsoleV1MatchlistsByPuuidPuuidKey(
  params: Parameters<(typeof client.val.match.console.v1.matchlists)['by-puuid']>[0],
  options: Parameters<
    ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['val', '/val/match/console/v1/matchlists/by-puuid/{puuid}', params, keyArgs] as const
}

export function useGetValMatchConsoleV1MatchlistsByPuuidPuuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.console.v1.matchlists)['by-puuid']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchConsoleV1MatchlistsByPuuidPuuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.val.match.console.v1.matchlists['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetValMatchConsoleV1MatchlistsByPuuidPuuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.console.v1.matchlists)['by-puuid']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchConsoleV1MatchlistsByPuuidPuuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.match.console.v1.matchlists)['by-puuid']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.val.match.console.v1.matchlists['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetValMatchConsoleV1RecentMatchesByQueueQueueKey(
  params: Parameters<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>[0],
) {
  return ['val', '/val/match/console/v1/recent-matches/by-queue/{queue}', params] as const
}

export function useGetValMatchConsoleV1RecentMatchesByQueueQueue<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchConsoleV1RecentMatchesByQueueQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.match.console.v1['recent-matches']
          ['by-queue'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetValMatchConsoleV1RecentMatchesByQueueQueue<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchConsoleV1RecentMatchesByQueueQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.val.match.console.v1)['recent-matches']['by-queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.match.console.v1['recent-matches']
          ['by-queue'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetValConsoleRankedV1LeaderboardsByActActIdKey(
  params: Parameters<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>[0],
  options: Parameters<
    ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['val', '/val/console/ranked/v1/leaderboards/by-act/{actId}', params, keyArgs] as const
}

export function useGetValConsoleRankedV1LeaderboardsByActActId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValConsoleRankedV1LeaderboardsByActActIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.val.console.ranked.v1.leaderboards['by-act'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetValConsoleRankedV1LeaderboardsByActActId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValConsoleRankedV1LeaderboardsByActActIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.val.console.ranked.v1.leaderboards)['by-act']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.val.console.ranked.v1.leaderboards['by-act'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetValContentV1ContentsKey(
  options?: Parameters<typeof client.val.content.v1.contents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['val', '/val/content/v1/contents', keyArgs] as const
}

export function useGetValContentV1Contents<
  TError = Exclude<Awaited<ReturnType<typeof client.val.content.v1.contents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.val.content.v1.contents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValContentV1ContentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.content.v1.contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetValContentV1Contents<
  TError = Exclude<Awaited<ReturnType<typeof client.val.content.v1.contents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.val.content.v1.contents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValContentV1ContentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.val.content.v1.contents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.content.v1.contents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetValMatchV1MatchesMatchIdKey(
  params: Parameters<typeof client.val.match.v1.matches>[0],
) {
  return ['val', '/val/match/v1/matches/{matchId}', params] as const
}

export function useGetValMatchV1MatchesMatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.val.match.v1.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.val.match.v1.matches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchV1MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.match.v1.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetValMatchV1MatchesMatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.val.match.v1.matches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.val.match.v1.matches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchV1MatchesMatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.val.match.v1.matches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.match.v1.matches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetValMatchV1MatchlistsByPuuidPuuidKey(
  params: Parameters<(typeof client.val.match.v1.matchlists)['by-puuid']>[0],
) {
  return ['val', '/val/match/v1/matchlists/by-puuid/{puuid}', params] as const
}

export function useGetValMatchV1MatchlistsByPuuidPuuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.v1.matchlists)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchV1MatchlistsByPuuidPuuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.val.match.v1.matchlists['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetValMatchV1MatchlistsByPuuidPuuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.v1.matchlists)['by-puuid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchV1MatchlistsByPuuidPuuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.val.match.v1.matchlists)['by-puuid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.val.match.v1.matchlists['by-puuid'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetValMatchV1RecentMatchesByQueueQueueKey(
  params: Parameters<(typeof client.val.match.v1)['recent-matches']['by-queue']>[0],
) {
  return ['val', '/val/match/v1/recent-matches/by-queue/{queue}', params] as const
}

export function useGetValMatchV1RecentMatchesByQueueQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.v1)['recent-matches']['by-queue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchV1RecentMatchesByQueueQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.match.v1['recent-matches']
          ['by-queue'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetValMatchV1RecentMatchesByQueueQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.match.v1)['recent-matches']['by-queue']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValMatchV1RecentMatchesByQueueQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.match.v1)['recent-matches']['by-queue']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.match.v1['recent-matches']
          ['by-queue'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetValRankedV1LeaderboardsByActActIdKey(
  params: Parameters<(typeof client.val.ranked.v1.leaderboards)['by-act']>[0],
  options?: Parameters<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['val', '/val/ranked/v1/leaderboards/by-act/{actId}', params, keyArgs] as const
}

export function useGetValRankedV1LeaderboardsByActActId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.ranked.v1.leaderboards)['by-act']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValRankedV1LeaderboardsByActActIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.val.ranked.v1.leaderboards['by-act'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetValRankedV1LeaderboardsByActActId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.val.ranked.v1.leaderboards)['by-act']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValRankedV1LeaderboardsByActActIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.val.ranked.v1.leaderboards)['by-act']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.val.ranked.v1.leaderboards['by-act'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetValStatusV1PlatformDataKey() {
  return ['val', '/val/status/v1/platform-data'] as const
}

export function useGetValStatusV1PlatformData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.val.status.v1)['platform-data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValStatusV1PlatformDataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.status.v1['platform-data'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetValStatusV1PlatformData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.val.status.v1)['platform-data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetValStatusV1PlatformDataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.val.status.v1)['platform-data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.val.status.v1['platform-data'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
