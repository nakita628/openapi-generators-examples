import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getForecastSettingsKey() {
  return ['forecast-settings'] as const
}

export function getGetForecastSettings202609ForecastTypesKey() {
  return ['forecast-settings', '/forecast-settings/2026-09/forecast-types'] as const
}

export function useGetForecastSettings202609ForecastTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForecastSettings202609ForecastTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['forecast-settings']['2026-09']['forecast-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForecastSettings202609ForecastTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForecastSettings202609ForecastTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['forecast-settings']['2026-09']['forecast-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetForecastSettings202609ForecastTypesForecastTypeIdKey(
  params: Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']>[0],
) {
  return [
    'forecast-settings',
    '/forecast-settings/2026-09/forecast-types/{forecastTypeId}',
    params,
  ] as const
}

export function useGetForecastSettings202609ForecastTypesForecastTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForecastSettings202609ForecastTypesForecastTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['forecast-settings']['2026-09']
          ['forecast-types'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForecastSettings202609ForecastTypesForecastTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForecastSettings202609ForecastTypesForecastTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['forecast-settings']['2026-09']
          ['forecast-types'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
