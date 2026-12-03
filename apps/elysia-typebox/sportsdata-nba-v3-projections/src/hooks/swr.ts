import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getGetFormatDepthChartsKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/DepthCharts', params] as const
}

export function useGetFormatDepthCharts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['DepthCharts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['DepthCharts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['DepthCharts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatDepthChartsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['DepthCharts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).DepthCharts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatDepthCharts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['DepthCharts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['DepthCharts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['DepthCharts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatDepthChartsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['DepthCharts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).DepthCharts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatDfsSlatesByDateDateKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0],
) {
  return ['{format}', '/{format}/DfsSlatesByDate/{date}', params, params2] as const
}

export function useGetFormatDfsSlatesByDateDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatDfsSlatesByDateDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).DfsSlatesByDate(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatDfsSlatesByDateDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DfsSlatesByDate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatDfsSlatesByDateDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DfsSlatesByDate']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).DfsSlatesByDate(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatInjuredPlayersKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/InjuredPlayers', params] as const
}

export function useGetFormatInjuredPlayers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['InjuredPlayers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatInjuredPlayersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).InjuredPlayers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatInjuredPlayers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['InjuredPlayers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatInjuredPlayersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['InjuredPlayers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).InjuredPlayers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatPlayerGameProjectionStatsByDateDateKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>[0],
) {
  return ['{format}', '/{format}/PlayerGameProjectionStatsByDate/{date}', params, params2] as const
}

export function useGetFormatPlayerGameProjectionStatsByDateDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayerGameProjectionStatsByDateDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayerGameProjectionStatsByDate(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatPlayerGameProjectionStatsByDateDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayerGameProjectionStatsByDateDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByDate']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayerGameProjectionStatsByDate(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatPlayerGameProjectionStatsByPlayerDatePlayeridKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
  >[0],
) {
  return [
    '{format}',
    '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetFormatPlayerGameProjectionStatsByPlayerDatePlayerid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayerGameProjectionStatsByPlayerDatePlayeridKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayerGameProjectionStatsByPlayer(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatPlayerGameProjectionStatsByPlayerDatePlayerid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayerGameProjectionStatsByPlayerDatePlayeridKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerGameProjectionStatsByPlayer']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayerGameProjectionStatsByPlayer(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatPlayerSeasonProjectionStatsSeasonKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStats']>[0],
) {
  return ['{format}', '/{format}/PlayerSeasonProjectionStats/{season}', params, params2] as const
}

export function useGetFormatPlayerSeasonProjectionStatsSeason<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStats']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayerSeasonProjectionStatsSeasonKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayerSeasonProjectionStats(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatPlayerSeasonProjectionStatsSeason<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStats']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayerSeasonProjectionStatsSeasonKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStats']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayerSeasonProjectionStats(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
  >[0],
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonProjectionStatsByPlayer/{season}/{playerid}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayerid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayerSeasonProjectionStatsByPlayer(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayerid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByPlayer']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayerSeasonProjectionStatsByPlayer(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatPlayerSeasonProjectionStatsByTeamSeasonTeamKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
  >[0],
) {
  return [
    '{format}',
    '/{format}/PlayerSeasonProjectionStatsByTeam/{season}/{team}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetFormatPlayerSeasonProjectionStatsByTeamSeasonTeam<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayerSeasonProjectionStatsByTeamSeasonTeamKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayerSeasonProjectionStatsByTeam(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatPlayerSeasonProjectionStatsByTeamSeasonTeam<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayerSeasonProjectionStatsByTeamSeasonTeamKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['PlayerSeasonProjectionStatsByTeam']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayerSeasonProjectionStatsByTeam(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatStartingLineupsByDateDateKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['StartingLineupsByDate']>[0],
) {
  return ['{format}', '/{format}/StartingLineupsByDate/{date}', params, params2] as const
}

export function useGetFormatStartingLineupsByDateDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['StartingLineupsByDate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatStartingLineupsByDateDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .StartingLineupsByDate(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatStartingLineupsByDateDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['StartingLineupsByDate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatStartingLineupsByDateDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['StartingLineupsByDate']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .StartingLineupsByDate(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
