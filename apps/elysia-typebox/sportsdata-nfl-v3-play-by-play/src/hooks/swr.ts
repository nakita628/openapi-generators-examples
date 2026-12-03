import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getGetFormatPlayByPlaySeasonWeekHometeamKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlay']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlay']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayByPlay/{season}/{week}/{hometeam}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetFormatPlayByPlaySeasonWeekHometeam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlay']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlay']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayByPlaySeasonWeekHometeamKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayByPlay(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatPlayByPlaySeasonWeekHometeam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlay']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlay']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayByPlaySeasonWeekHometeamKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlay']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayByPlay(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatPlayByPlayDeltaSeasonWeekMinutesKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlayDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>[0],
) {
  return [
    '{format}',
    '/{format}/PlayByPlayDelta/{season}/{week}/{minutes}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetFormatPlayByPlayDeltaSeasonWeekMinutes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlayDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayByPlayDeltaSeasonWeekMinutesKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayByPlayDelta(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatPlayByPlayDeltaSeasonWeekMinutes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['PlayByPlayDelta']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatPlayByPlayDeltaSeasonWeekMinutesKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['PlayByPlayDelta']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .PlayByPlayDelta(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatSimulatedPlayByPlayNumberofplaysKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SimulatedPlayByPlay']>[0],
) {
  return ['{format}', '/{format}/SimulatedPlayByPlay/{numberofplays}', params, params2] as const
}

export function useGetFormatSimulatedPlayByPlayNumberofplays<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SimulatedPlayByPlay']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatSimulatedPlayByPlayNumberofplaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).SimulatedPlayByPlay(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatSimulatedPlayByPlayNumberofplays<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['SimulatedPlayByPlay']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatSimulatedPlayByPlayNumberofplaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['SimulatedPlayByPlay']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).SimulatedPlayByPlay(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
