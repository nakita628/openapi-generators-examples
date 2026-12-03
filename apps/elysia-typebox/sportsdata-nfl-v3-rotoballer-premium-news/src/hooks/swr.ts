import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getGetFormatRotoBallerPremiumNewsKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/RotoBallerPremiumNews', params] as const
}

export function useGetFormatRotoBallerPremiumNews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerPremiumNewsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).RotoBallerPremiumNews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatRotoBallerPremiumNews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerPremiumNewsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).RotoBallerPremiumNews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatRotoBallerPremiumNewsByDateDateKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>[0],
) {
  return ['{format}', '/{format}/RotoBallerPremiumNewsByDate/{date}', params, params2] as const
}

export function useGetFormatRotoBallerPremiumNewsByDateDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerPremiumNewsByDateDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .RotoBallerPremiumNewsByDate(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatRotoBallerPremiumNewsByDateDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerPremiumNewsByDateDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByDate']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .RotoBallerPremiumNewsByDate(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatRotoBallerPremiumNewsByPlayerIDPlayeridKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>[0],
) {
  return [
    '{format}',
    '/{format}/RotoBallerPremiumNewsByPlayerID/{playerid}',
    params,
    params2,
  ] as const
}

export function useGetFormatRotoBallerPremiumNewsByPlayerIDPlayerid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerPremiumNewsByPlayerIDPlayeridKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .RotoBallerPremiumNewsByPlayerID(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatRotoBallerPremiumNewsByPlayerIDPlayerid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerPremiumNewsByPlayerIDPlayeridKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByPlayerID']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .RotoBallerPremiumNewsByPlayerID(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatRotoBallerPremiumNewsByTeamTeamKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>[0],
) {
  return ['{format}', '/{format}/RotoBallerPremiumNewsByTeam/{team}', params, params2] as const
}

export function useGetFormatRotoBallerPremiumNewsByTeamTeam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerPremiumNewsByTeamTeamKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .RotoBallerPremiumNewsByTeam(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatRotoBallerPremiumNewsByTeamTeam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerPremiumNewsByTeamTeamKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerPremiumNewsByTeam']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .RotoBallerPremiumNewsByTeam(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
