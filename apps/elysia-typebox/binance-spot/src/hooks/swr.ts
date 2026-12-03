import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getSapiKey() {
  return ['sapi'] as const
}

export function getGetApiV3PingKey() {
  return ['api', '/api/v3/ping'] as const
}

export function useGetApiV3Ping<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3PingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Ping<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3PingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3TimeKey() {
  return ['api', '/api/v3/time'] as const
}

export function useGetApiV3Time<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.time.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.time.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.time.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3TimeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.time.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Time<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.time.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.time.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.time.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV3TimeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.time.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3ExchangeInfoKey(
  options?: Parameters<typeof client.api.v3.exchangeInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/exchangeInfo', keyArgs] as const
}

export function useGetApiV3ExchangeInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.exchangeInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ExchangeInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.exchangeInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3ExchangeInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.exchangeInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3ExchangeInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.exchangeInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3DepthKey(options: Parameters<typeof client.api.v3.depth.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/depth', keyArgs] as const
}

export function useGetApiV3Depth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.depth.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.depth.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.depth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3DepthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.depth.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.depth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Depth<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.depth.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.depth.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.depth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3DepthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.depth.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.depth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3TradesKey(options: Parameters<typeof client.api.v3.trades.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/trades', keyArgs] as const
}

export function useGetApiV3Trades<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.trades.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.trades.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.trades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.trades.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.trades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Trades<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.trades.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.trades.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.trades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.trades.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.trades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3HistoricalTradesKey(
  options: Parameters<typeof client.api.v3.historicalTrades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/historicalTrades', keyArgs] as const
}

export function useGetApiV3HistoricalTrades<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.historicalTrades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3HistoricalTradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.historicalTrades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3HistoricalTrades<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.historicalTrades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3HistoricalTradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.historicalTrades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AggTradesKey(
  options: Parameters<typeof client.api.v3.aggTrades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/aggTrades', keyArgs] as const
}

export function useGetApiV3AggTrades<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.aggTrades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AggTradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.aggTrades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AggTrades<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.aggTrades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AggTradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.aggTrades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3KlinesKey(options: Parameters<typeof client.api.v3.klines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/klines', keyArgs] as const
}

export function useGetApiV3Klines<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.klines.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.klines.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.klines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3KlinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.klines.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.klines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Klines<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.klines.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.klines.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.klines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3KlinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.klines.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.klines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3UiKlinesKey(options: Parameters<typeof client.api.v3.uiKlines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/uiKlines', keyArgs] as const
}

export function useGetApiV3UiKlines<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.uiKlines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3UiKlinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.uiKlines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3UiKlines<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.uiKlines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3UiKlinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.uiKlines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AvgPriceKey(options: Parameters<typeof client.api.v3.avgPrice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/avgPrice', keyArgs] as const
}

export function useGetApiV3AvgPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.avgPrice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AvgPriceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.avgPrice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AvgPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.avgPrice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AvgPriceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.avgPrice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3Ticker24hrKey(
  options?: Parameters<(typeof client.api.v3.ticker)['24hr']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/ticker/24hr', keyArgs] as const
}

export function useGetApiV3Ticker24hr<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v3.ticker)['24hr']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3Ticker24hrKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ticker['24hr'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Ticker24hr<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v3.ticker)['24hr']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3Ticker24hrKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ticker['24hr'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3TickerTradingDayKey(
  options?: Parameters<typeof client.api.v3.ticker.tradingDay.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/ticker/tradingDay', keyArgs] as const
}

export function useGetApiV3TickerTradingDay<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.ticker.tradingDay.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TickerTradingDayKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ticker.tradingDay.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3TickerTradingDay<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.ticker.tradingDay.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TickerTradingDayKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ticker.tradingDay.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3TickerPriceKey(
  options?: Parameters<typeof client.api.v3.ticker.price.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/ticker/price', keyArgs] as const
}

export function useGetApiV3TickerPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.ticker.price.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TickerPriceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ticker.price.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3TickerPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.ticker.price.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TickerPriceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ticker.price.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3TickerBookTickerKey(
  options?: Parameters<typeof client.api.v3.ticker.bookTicker.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/ticker/bookTicker', keyArgs] as const
}

export function useGetApiV3TickerBookTicker<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.ticker.bookTicker.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TickerBookTickerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ticker.bookTicker.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3TickerBookTicker<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.ticker.bookTicker.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TickerBookTickerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ticker.bookTicker.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3TickerKey(options?: Parameters<typeof client.api.v3.ticker.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/ticker', keyArgs] as const
}

export function useGetApiV3Ticker<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.ticker.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.ticker.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TickerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.ticker.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ticker.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Ticker<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.ticker.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.ticker.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3TickerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.ticker.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.ticker.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3OrderTestKey() {
  return ['api', '/api/v3/order/test', 'POST'] as const
}

export function usePostApiV3OrderTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.test.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.order.test.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.order.test.post>[0]
      options: Parameters<typeof client.api.v3.order.test.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3OrderTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.order.test.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.order.test.post>[0]
        options: Parameters<typeof client.api.v3.order.test.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.order.test.post>[0]
            options: Parameters<typeof client.api.v3.order.test.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.order.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3OrderKey(options: Parameters<typeof client.api.v3.order.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/order', keyArgs] as const
}

export function useGetApiV3Order<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.order.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.order.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3OrderKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.order.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Order<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.order.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.order.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3OrderKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.order.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3OrderKey() {
  return ['api', '/api/v3/order', 'POST'] as const
}

export function usePostApiV3Order<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.order.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.order.post>[0]
      options: Parameters<typeof client.api.v3.order.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3OrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.order.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.order.post>[0]
        options: Parameters<typeof client.api.v3.order.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.order.post>[0]
            options: Parameters<typeof client.api.v3.order.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.order.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3OrderKey() {
  return ['api', '/api/v3/order', 'DELETE'] as const
}

export function useDeleteApiV3Order<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.order.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.order.delete>[0]
      options: Parameters<typeof client.api.v3.order.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3OrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.order.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.order.delete>[0]
        options: Parameters<typeof client.api.v3.order.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.order.delete>[0]
            options: Parameters<typeof client.api.v3.order.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.order.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3OrderCancelReplaceKey() {
  return ['api', '/api/v3/order/cancelReplace', 'POST'] as const
}

export function usePostApiV3OrderCancelReplace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.order.cancelReplace.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.order.cancelReplace.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.order.cancelReplace.post>[0]
      options: Parameters<typeof client.api.v3.order.cancelReplace.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3OrderCancelReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.order.cancelReplace.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.order.cancelReplace.post>[0]
        options: Parameters<typeof client.api.v3.order.cancelReplace.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.order.cancelReplace.post>[0]
            options: Parameters<typeof client.api.v3.order.cancelReplace.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.order.cancelReplace.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3OpenOrdersKey(
  options: Parameters<typeof client.api.v3.openOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/openOrders', keyArgs] as const
}

export function useGetApiV3OpenOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.openOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3OpenOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.openOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3OpenOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.openOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3OpenOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.openOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3OpenOrdersKey() {
  return ['api', '/api/v3/openOrders', 'DELETE'] as const
}

export function useDeleteApiV3OpenOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrders.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.openOrders.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.openOrders.delete>[0]
      options: Parameters<typeof client.api.v3.openOrders.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3OpenOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.openOrders.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.openOrders.delete>[0]
        options: Parameters<typeof client.api.v3.openOrders.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.openOrders.delete>[0]
            options: Parameters<typeof client.api.v3.openOrders.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.openOrders.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AllOrdersKey(
  options: Parameters<typeof client.api.v3.allOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/allOrders', keyArgs] as const
}

export function useGetApiV3AllOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.allOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AllOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.allOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AllOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.allOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AllOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.allOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3OrderListOcoKey() {
  return ['api', '/api/v3/orderList/oco', 'POST'] as const
}

export function usePostApiV3OrderListOco<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.oco.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.orderList.oco.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.orderList.oco.post>[0]
      options: Parameters<typeof client.api.v3.orderList.oco.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3OrderListOcoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.orderList.oco.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.orderList.oco.post>[0]
        options: Parameters<typeof client.api.v3.orderList.oco.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.orderList.oco.post>[0]
            options: Parameters<typeof client.api.v3.orderList.oco.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.orderList.oco.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3OrderListOtoKey() {
  return ['api', '/api/v3/orderList/oto', 'POST'] as const
}

export function usePostApiV3OrderListOto<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.oto.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.orderList.oto.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.orderList.oto.post>[0]
      options: Parameters<typeof client.api.v3.orderList.oto.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3OrderListOtoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.orderList.oto.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.orderList.oto.post>[0]
        options: Parameters<typeof client.api.v3.orderList.oto.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.orderList.oto.post>[0]
            options: Parameters<typeof client.api.v3.orderList.oto.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.orderList.oto.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3OrderListOtocoKey() {
  return ['api', '/api/v3/orderList/otoco', 'POST'] as const
}

export function usePostApiV3OrderListOtoco<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.otoco.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.orderList.otoco.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.orderList.otoco.post>[0]
      options: Parameters<typeof client.api.v3.orderList.otoco.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3OrderListOtocoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.orderList.otoco.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.orderList.otoco.post>[0]
        options: Parameters<typeof client.api.v3.orderList.otoco.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.orderList.otoco.post>[0]
            options: Parameters<typeof client.api.v3.orderList.otoco.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.orderList.otoco.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3OrderListKey(
  options: Parameters<typeof client.api.v3.orderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/orderList', keyArgs] as const
}

export function useGetApiV3OrderList<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.orderList.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.orderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3OrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.orderList.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.orderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3OrderList<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.orderList.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.orderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3OrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.orderList.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.orderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3OrderListKey() {
  return ['api', '/api/v3/orderList', 'DELETE'] as const
}

export function useDeleteApiV3OrderList<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.orderList.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.orderList.delete>[0]
      options: Parameters<typeof client.api.v3.orderList.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3OrderListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.orderList.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.orderList.delete>[0]
        options: Parameters<typeof client.api.v3.orderList.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.orderList.delete>[0]
            options: Parameters<typeof client.api.v3.orderList.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.orderList.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AllOrderListKey(
  options: Parameters<typeof client.api.v3.allOrderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/allOrderList', keyArgs] as const
}

export function useGetApiV3AllOrderList<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.allOrderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AllOrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.allOrderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AllOrderList<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.allOrderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AllOrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.allOrderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3OpenOrderListKey(
  options: Parameters<typeof client.api.v3.openOrderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/openOrderList', keyArgs] as const
}

export function useGetApiV3OpenOrderList<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.openOrderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3OpenOrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.openOrderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3OpenOrderList<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.openOrderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3OpenOrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.openOrderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3SorOrderKey() {
  return ['api', '/api/v3/sor/order', 'POST'] as const
}

export function usePostApiV3SorOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.sor.order.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.sor.order.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.sor.order.post>[0]
      options: Parameters<typeof client.api.v3.sor.order.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3SorOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v3.sor.order.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.sor.order.post>[0]
        options: Parameters<typeof client.api.v3.sor.order.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.sor.order.post>[0]
            options: Parameters<typeof client.api.v3.sor.order.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.sor.order.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3SorOrderTestKey() {
  return ['api', '/api/v3/sor/order/test', 'POST'] as const
}

export function usePostApiV3SorOrderTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.sor.order.test.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.sor.order.test.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.sor.order.test.post>[0]
      options: Parameters<typeof client.api.v3.sor.order.test.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3SorOrderTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.sor.order.test.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.sor.order.test.post>[0]
        options: Parameters<typeof client.api.v3.sor.order.test.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.sor.order.test.post>[0]
            options: Parameters<typeof client.api.v3.sor.order.test.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.sor.order.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountKey(options: Parameters<typeof client.api.v3.account.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/account', keyArgs] as const
}

export function useGetApiV3Account<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.account.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3Account<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.account.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3MyTradesKey(options: Parameters<typeof client.api.v3.myTrades.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/myTrades', keyArgs] as const
}

export function useGetApiV3MyTrades<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.myTrades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MyTradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.myTrades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3MyTrades<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.myTrades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MyTradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.myTrades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3RateLimitOrderKey(
  options: Parameters<typeof client.api.v3.rateLimit.order.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/rateLimit/order', keyArgs] as const
}

export function useGetApiV3RateLimitOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.rateLimit.order.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RateLimitOrderKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.rateLimit.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3RateLimitOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.rateLimit.order.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3RateLimitOrderKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.rateLimit.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3MyPreventedMatchesKey(
  options: Parameters<typeof client.api.v3.myPreventedMatches.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/myPreventedMatches', keyArgs] as const
}

export function useGetApiV3MyPreventedMatches<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.myPreventedMatches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MyPreventedMatchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.myPreventedMatches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3MyPreventedMatches<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.myPreventedMatches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MyPreventedMatchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.myPreventedMatches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3MyAllocationsKey(
  options: Parameters<typeof client.api.v3.myAllocations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/myAllocations', keyArgs] as const
}

export function useGetApiV3MyAllocations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.myAllocations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MyAllocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.myAllocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3MyAllocations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.myAllocations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3MyAllocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.myAllocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountCommissionKey(
  options: Parameters<typeof client.api.v3.account.commission.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/account/commission', keyArgs] as const
}

export function useGetApiV3AccountCommission<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.account.commission.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.account.commission.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.account.commission.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountCommissionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.account.commission.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.account.commission.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountCommission<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.account.commission.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.account.commission.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v3.account.commission.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountCommissionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.account.commission.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.account.commission.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginBorrowRepayKey(
  options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/borrow-repay', keyArgs] as const
}

export function useGetSapiV1MarginBorrowRepay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginBorrowRepayKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin['borrow-repay'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginBorrowRepay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginBorrowRepayKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin['borrow-repay'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1MarginBorrowRepayKey() {
  return ['sapi', '/sapi/v1/margin/borrow-repay', 'POST'] as const
}

export function usePostSapiV1MarginBorrowRepay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1MarginBorrowRepayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['post']>[0]
            options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin['borrow-repay'].post(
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

export function getGetSapiV1MarginTransferKey(
  options: Parameters<typeof client.sapi.v1.margin.transfer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/transfer', keyArgs] as const
}

export function useGetSapiV1MarginTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.transfer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.transfer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.transfer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.transfer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginAllAssetsKey(
  options: Parameters<typeof client.sapi.v1.margin.allAssets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/allAssets', keyArgs] as const
}

export function useGetSapiV1MarginAllAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.allAssets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAllAssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.allAssets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginAllAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.allAssets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAllAssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.allAssets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginAllPairsKey(
  options: Parameters<typeof client.sapi.v1.margin.allPairs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/allPairs', keyArgs] as const
}

export function useGetSapiV1MarginAllPairs<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.allPairs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAllPairsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.allPairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginAllPairs<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.allPairs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAllPairsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.allPairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginPriceIndexKey(
  options: Parameters<typeof client.sapi.v1.margin.priceIndex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/priceIndex', keyArgs] as const
}

export function useGetSapiV1MarginPriceIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.priceIndex.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginPriceIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.priceIndex.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginPriceIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.priceIndex.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginPriceIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.priceIndex.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginOrderKey(
  options: Parameters<typeof client.sapi.v1.margin.order.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/order', keyArgs] as const
}

export function useGetSapiV1MarginOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.order.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginOrderKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.order.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginOrderKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1MarginOrderKey() {
  return ['sapi', '/sapi/v1/margin/order', 'POST'] as const
}

export function usePostSapiV1MarginOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.margin.order.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.margin.order.post>[0]
      options: Parameters<typeof client.sapi.v1.margin.order.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1MarginOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.order.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.margin.order.post>[0]
        options: Parameters<typeof client.sapi.v1.margin.order.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.margin.order.post>[0]
            options: Parameters<typeof client.sapi.v1.margin.order.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin.order.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSapiV1MarginOrderKey() {
  return ['sapi', '/sapi/v1/margin/order', 'DELETE'] as const
}

export function useDeleteSapiV1MarginOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.order.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.margin.order.delete>[0]
      options: Parameters<typeof client.sapi.v1.margin.order.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSapiV1MarginOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.order.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.margin.order.delete>[0]
        options: Parameters<typeof client.sapi.v1.margin.order.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.margin.order.delete>[0]
            options: Parameters<typeof client.sapi.v1.margin.order.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin.order.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1MarginInterestHistoryKey(
  options: Parameters<typeof client.sapi.v1.margin.interestHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/interestHistory', keyArgs] as const
}

export function useGetSapiV1MarginInterestHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.interestHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginInterestHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.interestHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginInterestHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.interestHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginInterestHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.interestHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginForceLiquidationRecKey(
  options: Parameters<typeof client.sapi.v1.margin.forceLiquidationRec.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/forceLiquidationRec', keyArgs] as const
}

export function useGetSapiV1MarginForceLiquidationRec<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.forceLiquidationRec.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginForceLiquidationRecKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.forceLiquidationRec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginForceLiquidationRec<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.forceLiquidationRec.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginForceLiquidationRecKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.forceLiquidationRec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginAccountKey(
  options: Parameters<typeof client.sapi.v1.margin.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/account', keyArgs] as const
}

export function useGetSapiV1MarginAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginOpenOrdersKey(
  options: Parameters<typeof client.sapi.v1.margin.openOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/openOrders', keyArgs] as const
}

export function useGetSapiV1MarginOpenOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.openOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginOpenOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.openOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginOpenOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.openOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginOpenOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.openOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSapiV1MarginOpenOrdersKey() {
  return ['sapi', '/sapi/v1/margin/openOrders', 'DELETE'] as const
}

export function useDeleteSapiV1MarginOpenOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.margin.openOrders.delete>[0]
      options: Parameters<typeof client.sapi.v1.margin.openOrders.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSapiV1MarginOpenOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.margin.openOrders.delete>[0]
        options: Parameters<typeof client.sapi.v1.margin.openOrders.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.margin.openOrders.delete>[0]
            options: Parameters<typeof client.sapi.v1.margin.openOrders.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin.openOrders.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1MarginAllOrdersKey(
  options: Parameters<typeof client.sapi.v1.margin.allOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/allOrders', keyArgs] as const
}

export function useGetSapiV1MarginAllOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.allOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAllOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.allOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginAllOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.allOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAllOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.allOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1MarginOrderOcoKey() {
  return ['sapi', '/sapi/v1/margin/order/oco', 'POST'] as const
}

export function usePostSapiV1MarginOrderOco<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.oco.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.order.oco.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.margin.order.oco.post>[0]
      options: Parameters<typeof client.sapi.v1.margin.order.oco.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1MarginOrderOcoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.order.oco.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.margin.order.oco.post>[0]
        options: Parameters<typeof client.sapi.v1.margin.order.oco.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.margin.order.oco.post>[0]
            options: Parameters<typeof client.sapi.v1.margin.order.oco.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin.order.oco.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1MarginOrderListKey(
  options: Parameters<typeof client.sapi.v1.margin.orderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/orderList', keyArgs] as const
}

export function useGetSapiV1MarginOrderList<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.orderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginOrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.orderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginOrderList<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.orderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginOrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.orderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSapiV1MarginOrderListKey() {
  return ['sapi', '/sapi/v1/margin/orderList', 'DELETE'] as const
}

export function useDeleteSapiV1MarginOrderList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.margin.orderList.delete>[0]
      options: Parameters<typeof client.sapi.v1.margin.orderList.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSapiV1MarginOrderListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.margin.orderList.delete>[0]
        options: Parameters<typeof client.sapi.v1.margin.orderList.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.margin.orderList.delete>[0]
            options: Parameters<typeof client.sapi.v1.margin.orderList.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin.orderList.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1MarginAllOrderListKey(
  options: Parameters<typeof client.sapi.v1.margin.allOrderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/allOrderList', keyArgs] as const
}

export function useGetSapiV1MarginAllOrderList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.allOrderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAllOrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.allOrderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginAllOrderList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.allOrderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAllOrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.allOrderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginOpenOrderListKey(
  options: Parameters<typeof client.sapi.v1.margin.openOrderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/openOrderList', keyArgs] as const
}

export function useGetSapiV1MarginOpenOrderList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.openOrderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginOpenOrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.openOrderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginOpenOrderList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.openOrderList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginOpenOrderListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.openOrderList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginMyTradesKey(
  options: Parameters<typeof client.sapi.v1.margin.myTrades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/myTrades', keyArgs] as const
}

export function useGetSapiV1MarginMyTrades<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.myTrades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginMyTradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.myTrades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginMyTrades<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.myTrades.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginMyTradesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.myTrades.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginMaxBorrowableKey(
  options: Parameters<typeof client.sapi.v1.margin.maxBorrowable.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/maxBorrowable', keyArgs] as const
}

export function useGetSapiV1MarginMaxBorrowable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.maxBorrowable.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginMaxBorrowableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.maxBorrowable.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginMaxBorrowable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.maxBorrowable.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginMaxBorrowableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.maxBorrowable.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginMaxTransferableKey(
  options: Parameters<typeof client.sapi.v1.margin.maxTransferable.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/maxTransferable', keyArgs] as const
}

export function useGetSapiV1MarginMaxTransferable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.maxTransferable.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginMaxTransferableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.maxTransferable.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginMaxTransferable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.maxTransferable.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginMaxTransferableKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.maxTransferable.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginTradeCoeffKey(
  options: Parameters<typeof client.sapi.v1.margin.tradeCoeff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/tradeCoeff', keyArgs] as const
}

export function useGetSapiV1MarginTradeCoeff<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.tradeCoeff.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginTradeCoeffKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.tradeCoeff.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginTradeCoeff<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.tradeCoeff.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginTradeCoeffKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.tradeCoeff.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginIsolatedAccountKey(
  options: Parameters<typeof client.sapi.v1.margin.isolated.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/isolated/account', keyArgs] as const
}

export function useGetSapiV1MarginIsolatedAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.isolated.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginIsolatedAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.isolated.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginIsolatedAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.isolated.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginIsolatedAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.isolated.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1MarginIsolatedAccountKey() {
  return ['sapi', '/sapi/v1/margin/isolated/account', 'POST'] as const
}

export function usePostSapiV1MarginIsolatedAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.margin.isolated.account.post>[0]
      options: Parameters<typeof client.sapi.v1.margin.isolated.account.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1MarginIsolatedAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.margin.isolated.account.post>[0]
        options: Parameters<typeof client.sapi.v1.margin.isolated.account.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.margin.isolated.account.post>[0]
            options: Parameters<typeof client.sapi.v1.margin.isolated.account.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin.isolated.account.post(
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

export function getDeleteSapiV1MarginIsolatedAccountKey() {
  return ['sapi', '/sapi/v1/margin/isolated/account', 'DELETE'] as const
}

export function useDeleteSapiV1MarginIsolatedAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.margin.isolated.account.delete>[0]
      options: Parameters<typeof client.sapi.v1.margin.isolated.account.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSapiV1MarginIsolatedAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.margin.isolated.account.delete>[0]
        options: Parameters<typeof client.sapi.v1.margin.isolated.account.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.margin.isolated.account.delete>[0]
            options: Parameters<typeof client.sapi.v1.margin.isolated.account.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin.isolated.account.delete(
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

export function getGetSapiV1MarginIsolatedAccountLimitKey(
  options: Parameters<typeof client.sapi.v1.margin.isolated.accountLimit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/isolated/accountLimit', keyArgs] as const
}

export function useGetSapiV1MarginIsolatedAccountLimit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.isolated.accountLimit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginIsolatedAccountLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.isolated.accountLimit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginIsolatedAccountLimit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.isolated.accountLimit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginIsolatedAccountLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.isolated.accountLimit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginIsolatedAllPairsKey(
  options: Parameters<typeof client.sapi.v1.margin.isolated.allPairs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/isolated/allPairs', keyArgs] as const
}

export function useGetSapiV1MarginIsolatedAllPairs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.isolated.allPairs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginIsolatedAllPairsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.isolated.allPairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginIsolatedAllPairs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.isolated.allPairs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginIsolatedAllPairsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.isolated.allPairs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1BnbBurnKey(options: Parameters<typeof client.sapi.v1.bnbBurn.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/bnbBurn', keyArgs] as const
}

export function useGetSapiV1BnbBurn<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.bnbBurn.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1BnbBurnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.bnbBurn.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1BnbBurn<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.bnbBurn.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1BnbBurnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.bnbBurn.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1BnbBurnKey() {
  return ['sapi', '/sapi/v1/bnbBurn', 'POST'] as const
}

export function usePostSapiV1BnbBurn<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.bnbBurn.post>[0]
      options: Parameters<typeof client.sapi.v1.bnbBurn.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1BnbBurnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.bnbBurn.post>[0]
        options: Parameters<typeof client.sapi.v1.bnbBurn.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.bnbBurn.post>[0]
            options: Parameters<typeof client.sapi.v1.bnbBurn.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.bnbBurn.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1MarginInterestRateHistoryKey(
  options: Parameters<typeof client.sapi.v1.margin.interestRateHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/interestRateHistory', keyArgs] as const
}

export function useGetSapiV1MarginInterestRateHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.interestRateHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginInterestRateHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.interestRateHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginInterestRateHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.interestRateHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginInterestRateHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.interestRateHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginCrossMarginDataKey(
  options: Parameters<typeof client.sapi.v1.margin.crossMarginData.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/crossMarginData', keyArgs] as const
}

export function useGetSapiV1MarginCrossMarginData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.crossMarginData.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginCrossMarginDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.crossMarginData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginCrossMarginData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.crossMarginData.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginCrossMarginDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.crossMarginData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginIsolatedMarginDataKey(
  options: Parameters<typeof client.sapi.v1.margin.isolatedMarginData.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/isolatedMarginData', keyArgs] as const
}

export function useGetSapiV1MarginIsolatedMarginData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.isolatedMarginData.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginIsolatedMarginDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.isolatedMarginData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginIsolatedMarginData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.isolatedMarginData.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginIsolatedMarginDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.isolatedMarginData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginIsolatedMarginTierKey(
  options: Parameters<typeof client.sapi.v1.margin.isolatedMarginTier.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/isolatedMarginTier', keyArgs] as const
}

export function useGetSapiV1MarginIsolatedMarginTier<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.isolatedMarginTier.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginIsolatedMarginTierKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.isolatedMarginTier.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginIsolatedMarginTier<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.isolatedMarginTier.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginIsolatedMarginTierKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.isolatedMarginTier.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginRateLimitOrderKey(
  options: Parameters<typeof client.sapi.v1.margin.rateLimit.order.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/rateLimit/order', keyArgs] as const
}

export function useGetSapiV1MarginRateLimitOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.rateLimit.order.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginRateLimitOrderKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.rateLimit.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginRateLimitOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.margin.rateLimit.order.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginRateLimitOrderKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.rateLimit.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginCrossMarginCollateralRatioKey() {
  return ['sapi', '/sapi/v1/margin/crossMarginCollateralRatio'] as const
}

export function useGetSapiV1MarginCrossMarginCollateralRatio<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginCrossMarginCollateralRatioKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.margin.crossMarginCollateralRatio.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginCrossMarginCollateralRatio<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginCrossMarginCollateralRatioKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.margin.crossMarginCollateralRatio.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginExchangeSmallLiabilityKey(
  options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/exchange-small-liability', keyArgs] as const
}

export function useGetSapiV1MarginExchangeSmallLiability<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginExchangeSmallLiabilityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.margin['exchange-small-liability'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginExchangeSmallLiability<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginExchangeSmallLiabilityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.margin['exchange-small-liability'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginExchangeSmallLiabilityHistoryKey(
  options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/exchange-small-liability-history', keyArgs] as const
}

export function useGetSapiV1MarginExchangeSmallLiabilityHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginExchangeSmallLiabilityHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.margin['exchange-small-liability-history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginExchangeSmallLiabilityHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginExchangeSmallLiabilityHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.margin['exchange-small-liability-history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginNextHourlyInterestRateKey(
  options: Parameters<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/next-hourly-interest-rate', keyArgs] as const
}

export function useGetSapiV1MarginNextHourlyInterestRate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginNextHourlyInterestRateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.margin['next-hourly-interest-rate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginNextHourlyInterestRate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginNextHourlyInterestRateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.margin['next-hourly-interest-rate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginCapitalFlowKey(
  options: Parameters<(typeof client.sapi.v1.margin)['capital-flow']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/capital-flow', keyArgs] as const
}

export function useGetSapiV1MarginCapitalFlow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['capital-flow']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginCapitalFlowKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin['capital-flow'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginCapitalFlow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['capital-flow']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginCapitalFlowKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin['capital-flow'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginDelistScheduleKey(
  options: Parameters<(typeof client.sapi.v1.margin)['delist-schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/delist-schedule', keyArgs] as const
}

export function useGetSapiV1MarginDelistSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['delist-schedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginDelistScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin['delist-schedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginDelistSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['delist-schedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginDelistScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin['delist-schedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MarginAvailableInventoryKey(
  options: Parameters<(typeof client.sapi.v1.margin)['available-inventory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/available-inventory', keyArgs] as const
}

export function useGetSapiV1MarginAvailableInventory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['available-inventory']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAvailableInventoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.margin['available-inventory'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginAvailableInventory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.margin)['available-inventory']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginAvailableInventoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.margin['available-inventory'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1MarginManualLiquidationKey() {
  return ['sapi', '/sapi/v1/margin/manual-liquidation', 'POST'] as const
}

export function usePostSapiV1MarginManualLiquidation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1MarginManualLiquidationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>[0]
            options: Parameters<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin['manual-liquidation'].post(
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

export function getPostSapiV1MarginOrderOtoKey() {
  return ['sapi', '/sapi/v1/margin/order/oto', 'POST'] as const
}

export function usePostSapiV1MarginOrderOto<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.oto.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.order.oto.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.margin.order.oto.post>[0]
      options: Parameters<typeof client.sapi.v1.margin.order.oto.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1MarginOrderOtoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.order.oto.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.margin.order.oto.post>[0]
        options: Parameters<typeof client.sapi.v1.margin.order.oto.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.margin.order.oto.post>[0]
            options: Parameters<typeof client.sapi.v1.margin.order.oto.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin.order.oto.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSapiV1MarginOrderOtocoKey() {
  return ['sapi', '/sapi/v1/margin/order/otoco', 'POST'] as const
}

export function usePostSapiV1MarginOrderOtoco<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.order.otoco.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.order.otoco.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.margin.order.otoco.post>[0]
      options: Parameters<typeof client.sapi.v1.margin.order.otoco.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1MarginOrderOtocoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.order.otoco.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.margin.order.otoco.post>[0]
        options: Parameters<typeof client.sapi.v1.margin.order.otoco.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.margin.order.otoco.post>[0]
            options: Parameters<typeof client.sapi.v1.margin.order.otoco.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin.order.otoco.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSapiV1MarginMaxLeverageKey() {
  return ['sapi', '/sapi/v1/margin/max-leverage', 'POST'] as const
}

export function usePostSapiV1MarginMaxLeverage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['max-leverage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['max-leverage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.margin)['max-leverage']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.margin)['max-leverage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1MarginMaxLeverageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.margin)['max-leverage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.margin)['max-leverage']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.margin)['max-leverage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.margin)['max-leverage']['post']>[0]
            options: Parameters<(typeof client.sapi.v1.margin)['max-leverage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.margin['max-leverage'].post(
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

export function getGetSapiV1MarginLeverageBracketKey() {
  return ['sapi', '/sapi/v1/margin/leverageBracket'] as const
}

export function useGetSapiV1MarginLeverageBracket<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.margin.leverageBracket.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginLeverageBracketKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.leverageBracket.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MarginLeverageBracket<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.margin.leverageBracket.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MarginLeverageBracketKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.margin.leverageBracket.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SystemStatusKey() {
  return ['sapi', '/sapi/v1/system/status'] as const
}

export function useGetSapiV1SystemStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.system.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSapiV1SystemStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.system.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SystemStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.system.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSapiV1SystemStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.system.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1CapitalConfigGetallKey(
  options: Parameters<typeof client.sapi.v1.capital.config.getall.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/config/getall', keyArgs] as const
}

export function useGetSapiV1CapitalConfigGetall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.config.getall.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalConfigGetallKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.config.getall.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1CapitalConfigGetall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.config.getall.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalConfigGetallKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.config.getall.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AccountSnapshotKey(
  options: Parameters<typeof client.sapi.v1.accountSnapshot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/accountSnapshot', keyArgs] as const
}

export function useGetSapiV1AccountSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.accountSnapshot.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AccountSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.accountSnapshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AccountSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.accountSnapshot.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AccountSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.accountSnapshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1AccountDisableFastWithdrawSwitchKey() {
  return ['sapi', '/sapi/v1/account/disableFastWithdrawSwitch', 'POST'] as const
}

export function usePostSapiV1AccountDisableFastWithdrawSwitch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>[0]
      options: Parameters<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1AccountDisableFastWithdrawSwitchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>[0]
        options: Parameters<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>[0]
            options: Parameters<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.account.disableFastWithdrawSwitch.post(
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

export function getPostSapiV1AccountEnableFastWithdrawSwitchKey() {
  return ['sapi', '/sapi/v1/account/enableFastWithdrawSwitch', 'POST'] as const
}

export function usePostSapiV1AccountEnableFastWithdrawSwitch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>[0]
      options: Parameters<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1AccountEnableFastWithdrawSwitchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>[0]
        options: Parameters<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>[0]
            options: Parameters<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.account.enableFastWithdrawSwitch.post(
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

export function getPostSapiV1CapitalWithdrawApplyKey() {
  return ['sapi', '/sapi/v1/capital/withdraw/apply', 'POST'] as const
}

export function usePostSapiV1CapitalWithdrawApply<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.apply.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.apply.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.capital.withdraw.apply.post>[0]
      options: Parameters<typeof client.sapi.v1.capital.withdraw.apply.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1CapitalWithdrawApplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.apply.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.capital.withdraw.apply.post>[0]
        options: Parameters<typeof client.sapi.v1.capital.withdraw.apply.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.capital.withdraw.apply.post>[0]
            options: Parameters<typeof client.sapi.v1.capital.withdraw.apply.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.capital.withdraw.apply.post(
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

export function getGetSapiV1CapitalDepositHisrecKey(
  options: Parameters<typeof client.sapi.v1.capital.deposit.hisrec.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/deposit/hisrec', keyArgs] as const
}

export function useGetSapiV1CapitalDepositHisrec<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.deposit.hisrec.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalDepositHisrecKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.deposit.hisrec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1CapitalDepositHisrec<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.deposit.hisrec.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalDepositHisrecKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.deposit.hisrec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1CapitalWithdrawHistoryKey(
  options: Parameters<typeof client.sapi.v1.capital.withdraw.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/withdraw/history', keyArgs] as const
}

export function useGetSapiV1CapitalWithdrawHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.withdraw.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalWithdrawHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.withdraw.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1CapitalWithdrawHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.withdraw.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalWithdrawHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.withdraw.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1CapitalDepositAddressKey(
  options: Parameters<typeof client.sapi.v1.capital.deposit.address.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/deposit/address', keyArgs] as const
}

export function useGetSapiV1CapitalDepositAddress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.deposit.address.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalDepositAddressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.deposit.address.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1CapitalDepositAddress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.deposit.address.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalDepositAddressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.deposit.address.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AccountStatusKey(
  options: Parameters<typeof client.sapi.v1.account.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/account/status', keyArgs] as const
}

export function useGetSapiV1AccountStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.account.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AccountStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.account.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AccountStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.account.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AccountStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.account.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AccountApiTradingStatusKey(
  options: Parameters<typeof client.sapi.v1.account.apiTradingStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/account/apiTradingStatus', keyArgs] as const
}

export function useGetSapiV1AccountApiTradingStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.account.apiTradingStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AccountApiTradingStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.account.apiTradingStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AccountApiTradingStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.account.apiTradingStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AccountApiTradingStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.account.apiTradingStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AssetDribbletKey(
  options: Parameters<typeof client.sapi.v1.asset.dribblet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/dribblet', keyArgs] as const
}

export function useGetSapiV1AssetDribblet<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.dribblet.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetDribbletKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.dribblet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AssetDribblet<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.dribblet.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetDribbletKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.dribblet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1AssetDustBtcKey() {
  return ['sapi', '/sapi/v1/asset/dust-btc', 'POST'] as const
}

export function usePostSapiV1AssetDustBtc<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['dust-btc']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset)['dust-btc']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.asset)['dust-btc']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.asset)['dust-btc']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1AssetDustBtcKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.asset)['dust-btc']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.asset)['dust-btc']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.asset)['dust-btc']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.asset)['dust-btc']['post']>[0]
            options: Parameters<(typeof client.sapi.v1.asset)['dust-btc']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.asset['dust-btc'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSapiV1AssetDustKey() {
  return ['sapi', '/sapi/v1/asset/dust', 'POST'] as const
}

export function usePostSapiV1AssetDust<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.dust.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.dust.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.asset.dust.post>[0]
      options: Parameters<typeof client.sapi.v1.asset.dust.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1AssetDustKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.dust.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.asset.dust.post>[0]
        options: Parameters<typeof client.sapi.v1.asset.dust.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.asset.dust.post>[0]
            options: Parameters<typeof client.sapi.v1.asset.dust.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.asset.dust.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1AssetAssetDividendKey(
  options: Parameters<typeof client.sapi.v1.asset.assetDividend.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/assetDividend', keyArgs] as const
}

export function useGetSapiV1AssetAssetDividend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.assetDividend.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetAssetDividendKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.assetDividend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AssetAssetDividend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.assetDividend.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetAssetDividendKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.assetDividend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AssetAssetDetailKey(
  options: Parameters<typeof client.sapi.v1.asset.assetDetail.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/assetDetail', keyArgs] as const
}

export function useGetSapiV1AssetAssetDetail<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.assetDetail.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetAssetDetailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.assetDetail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AssetAssetDetail<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.assetDetail.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetAssetDetailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.assetDetail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AssetTradeFeeKey(
  options: Parameters<typeof client.sapi.v1.asset.tradeFee.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/tradeFee', keyArgs] as const
}

export function useGetSapiV1AssetTradeFee<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.tradeFee.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetTradeFeeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.tradeFee.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AssetTradeFee<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.tradeFee.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetTradeFeeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.tradeFee.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AssetTransferKey(
  options: Parameters<typeof client.sapi.v1.asset.transfer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/transfer', keyArgs] as const
}

export function useGetSapiV1AssetTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.transfer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.transfer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AssetTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.transfer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.transfer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1AssetTransferKey() {
  return ['sapi', '/sapi/v1/asset/transfer', 'POST'] as const
}

export function usePostSapiV1AssetTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.asset.transfer.post>[0]
      options: Parameters<typeof client.sapi.v1.asset.transfer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1AssetTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.asset.transfer.post>[0]
        options: Parameters<typeof client.sapi.v1.asset.transfer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.asset.transfer.post>[0]
            options: Parameters<typeof client.sapi.v1.asset.transfer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.asset.transfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSapiV1AssetGetFundingAssetKey() {
  return ['sapi', '/sapi/v1/asset/get-funding-asset', 'POST'] as const
}

export function usePostSapiV1AssetGetFundingAsset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1AssetGetFundingAssetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>[0]
            options: Parameters<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.asset['get-funding-asset'].post(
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

export function getPostSapiV3AssetGetUserAssetKey() {
  return ['sapi', '/sapi/v3/asset/getUserAsset', 'POST'] as const
}

export function usePostSapiV3AssetGetUserAsset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v3.asset.getUserAsset.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v3.asset.getUserAsset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v3.asset.getUserAsset.post>[0]
      options: Parameters<typeof client.sapi.v3.asset.getUserAsset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV3AssetGetUserAssetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v3.asset.getUserAsset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v3.asset.getUserAsset.post>[0]
        options: Parameters<typeof client.sapi.v3.asset.getUserAsset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v3.asset.getUserAsset.post>[0]
            options: Parameters<typeof client.sapi.v3.asset.getUserAsset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v3.asset.getUserAsset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSapiV1AssetConvertTransferKey() {
  return ['sapi', '/sapi/v1/asset/convert-transfer', 'POST'] as const
}

export function usePostSapiV1AssetConvertTransfer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1AssetConvertTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['post']>[0]
            options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.asset['convert-transfer'].post(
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

export function getGetSapiV1AssetConvertTransferQueryByPageKey(
  options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/convert-transfer/queryByPage', keyArgs] as const
}

export function useGetSapiV1AssetConvertTransferQueryByPage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetConvertTransferQueryByPageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.asset['convert-transfer'].queryByPage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AssetConvertTransferQueryByPage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetConvertTransferQueryByPageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.asset['convert-transfer'].queryByPage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AssetLedgerTransferCloudMiningQueryByPageKey(
  options: Parameters<
    (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/ledger-transfer/cloud-mining/queryByPage', keyArgs] as const
}

export function useGetSapiV1AssetLedgerTransferCloudMiningQueryByPage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetLedgerTransferCloudMiningQueryByPageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.asset['ledger-transfer']['cloud-mining'].queryByPage.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AssetLedgerTransferCloudMiningQueryByPage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetLedgerTransferCloudMiningQueryByPageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.asset['ledger-transfer']['cloud-mining'].queryByPage.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AccountApiRestrictionsKey(
  options: Parameters<typeof client.sapi.v1.account.apiRestrictions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/account/apiRestrictions', keyArgs] as const
}

export function useGetSapiV1AccountApiRestrictions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.account.apiRestrictions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AccountApiRestrictionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.account.apiRestrictions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AccountApiRestrictions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.account.apiRestrictions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AccountApiRestrictionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.account.apiRestrictions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1CapitalContractConvertibleCoinsKey() {
  return ['sapi', '/sapi/v1/capital/contract/convertible-coins'] as const
}

export function useGetSapiV1CapitalContractConvertibleCoins<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalContractConvertibleCoinsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.capital.contract['convertible-coins'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1CapitalContractConvertibleCoins<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalContractConvertibleCoinsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.capital.contract['convertible-coins'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1CapitalContractConvertibleCoinsKey() {
  return ['sapi', '/sapi/v1/capital/contract/convertible-coins', 'POST'] as const
}

export function usePostSapiV1CapitalContractConvertibleCoins<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1CapitalContractConvertibleCoinsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>[0]
        options: Parameters<
          (typeof client.sapi.v1.capital.contract)['convertible-coins']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1.capital.contract)['convertible-coins']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1.capital.contract)['convertible-coins']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.capital.contract['convertible-coins'].post(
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

export function getPostSapiV1SubAccountVirtualSubAccountKey() {
  return ['sapi', '/sapi/v1/sub-account/virtualSubAccount', 'POST'] as const
}

export function usePostSapiV1SubAccountVirtualSubAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SubAccountVirtualSubAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['sub-account'].virtualSubAccount.post(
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

export function getGetSapiV1SubAccountListKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/list', keyArgs] as const
}

export function useGetSapiV1SubAccountList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['sub-account'].list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['sub-account'].list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SubAccountSubTransferHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/sub/transfer/history', keyArgs] as const
}

export function useGetSapiV1SubAccountSubTransferHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountSubTransferHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].sub.transfer.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountSubTransferHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountSubTransferHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].sub.transfer.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SubAccountFuturesInternalTransferKey(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/futures/internalTransfer', keyArgs] as const
}

export function useGetSapiV1SubAccountFuturesInternalTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountFuturesInternalTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].futures.internalTransfer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountFuturesInternalTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountFuturesInternalTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].futures.internalTransfer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1SubAccountFuturesInternalTransferKey() {
  return ['sapi', '/sapi/v1/sub-account/futures/internalTransfer', 'POST'] as const
}

export function usePostSapiV1SubAccountFuturesInternalTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SubAccountFuturesInternalTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']
        >[0]
        options: Parameters<
          (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['sub-account'].futures.internalTransfer.post(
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

export function getGetSapiV3SubAccountAssetsKey(
  options: Parameters<(typeof client.sapi.v3)['sub-account']['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v3/sub-account/assets', keyArgs] as const
}

export function useGetSapiV3SubAccountAssets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v3)['sub-account']['assets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV3SubAccountAssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v3['sub-account'].assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV3SubAccountAssets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v3)['sub-account']['assets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV3SubAccountAssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v3['sub-account'].assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SubAccountSpotSummaryKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/spotSummary', keyArgs] as const
}

export function useGetSapiV1SubAccountSpotSummary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountSpotSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['sub-account'].spotSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountSpotSummary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountSpotSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['sub-account'].spotSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1CapitalDepositSubAddressKey(
  options: Parameters<typeof client.sapi.v1.capital.deposit.subAddress.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/deposit/subAddress', keyArgs] as const
}

export function useGetSapiV1CapitalDepositSubAddress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.deposit.subAddress.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalDepositSubAddressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.deposit.subAddress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1CapitalDepositSubAddress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.deposit.subAddress.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalDepositSubAddressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.deposit.subAddress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1CapitalDepositSubHisrecKey(
  options: Parameters<typeof client.sapi.v1.capital.deposit.subHisrec.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/deposit/subHisrec', keyArgs] as const
}

export function useGetSapiV1CapitalDepositSubHisrec<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.deposit.subHisrec.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalDepositSubHisrecKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.deposit.subHisrec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1CapitalDepositSubHisrec<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.deposit.subHisrec.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalDepositSubHisrecKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.deposit.subHisrec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1CapitalDepositCreditApplyKey() {
  return ['sapi', '/sapi/v1/capital/deposit/credit-apply', 'POST'] as const
}

export function usePostSapiV1CapitalDepositCreditApply<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1CapitalDepositCreditApplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>[0]
            options: Parameters<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.capital.deposit['credit-apply'].post(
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

export function getGetSapiV1AssetWalletBalanceKey(
  options: Parameters<typeof client.sapi.v1.asset.wallet.balance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/wallet/balance', keyArgs] as const
}

export function useGetSapiV1AssetWalletBalance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.wallet.balance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetWalletBalanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.wallet.balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AssetWalletBalance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.asset.wallet.balance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetWalletBalanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.asset.wallet.balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AssetCustodyTransferHistoryKey(
  options: Parameters<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/custody/transfer-history', keyArgs] as const
}

export function useGetSapiV1AssetCustodyTransferHistory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetCustodyTransferHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.asset.custody['transfer-history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AssetCustodyTransferHistory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AssetCustodyTransferHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.asset.custody['transfer-history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1CapitalDepositAddressListKey(
  options: Parameters<typeof client.sapi.v1.capital.deposit.address.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/deposit/address/list', keyArgs] as const
}

export function useGetSapiV1CapitalDepositAddressList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.deposit.address.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalDepositAddressListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.deposit.address.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1CapitalDepositAddressList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.capital.deposit.address.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalDepositAddressListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.capital.deposit.address.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SpotDelistScheduleKey(
  options: Parameters<(typeof client.sapi.v1.spot)['delist-schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/spot/delist-schedule', keyArgs] as const
}

export function useGetSapiV1SpotDelistSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.spot)['delist-schedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SpotDelistScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.spot['delist-schedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SpotDelistSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.spot)['delist-schedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SpotDelistScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.spot['delist-schedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1CapitalWithdrawAddressListKey() {
  return ['sapi', '/sapi/v1/capital/withdraw/address/list'] as const
}

export function useGetSapiV1CapitalWithdrawAddressList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.capital.withdraw.address.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalWithdrawAddressListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.capital.withdraw.address.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1CapitalWithdrawAddressList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.capital.withdraw.address.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CapitalWithdrawAddressListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.capital.withdraw.address.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AccountInfoKey(
  options: Parameters<typeof client.sapi.v1.account.info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/account/info', keyArgs] as const
}

export function useGetSapiV1AccountInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.account.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AccountInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.account.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AccountInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.account.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AccountInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.account.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SubAccountStatusKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/status', keyArgs] as const
}

export function useGetSapiV1SubAccountStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['status']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['sub-account'].status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['status']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['sub-account'].status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1SubAccountMarginEnableKey() {
  return ['sapi', '/sapi/v1/sub-account/margin/enable', 'POST'] as const
}

export function usePostSapiV1SubAccountMarginEnable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SubAccountMarginEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>[0]
            options: Parameters<
              (typeof client.sapi.v1)['sub-account']['margin']['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['sub-account'].margin.enable.post(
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

export function getGetSapiV1SubAccountMarginAccountKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/margin/account', keyArgs] as const
}

export function useGetSapiV1SubAccountMarginAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountMarginAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].margin.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountMarginAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountMarginAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].margin.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SubAccountMarginAccountSummaryKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/margin/accountSummary', keyArgs] as const
}

export function useGetSapiV1SubAccountMarginAccountSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountMarginAccountSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].margin.accountSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountMarginAccountSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountMarginAccountSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].margin.accountSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1SubAccountFuturesEnableKey() {
  return ['sapi', '/sapi/v1/sub-account/futures/enable', 'POST'] as const
}

export function usePostSapiV1SubAccountFuturesEnable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SubAccountFuturesEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['sub-account']['futures']['enable']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['sub-account']['futures']['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['sub-account'].futures.enable.post(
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

export function getGetSapiV1SubAccountFuturesAccountKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/futures/account', keyArgs] as const
}

export function useGetSapiV1SubAccountFuturesAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountFuturesAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].futures.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountFuturesAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountFuturesAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].futures.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SubAccountFuturesAccountSummaryKey(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/futures/accountSummary', keyArgs] as const
}

export function useGetSapiV1SubAccountFuturesAccountSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountFuturesAccountSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].futures.accountSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountFuturesAccountSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountFuturesAccountSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].futures.accountSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SubAccountFuturesPositionRiskKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/futures/positionRisk', keyArgs] as const
}

export function useGetSapiV1SubAccountFuturesPositionRisk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountFuturesPositionRiskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].futures.positionRisk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountFuturesPositionRisk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountFuturesPositionRiskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].futures.positionRisk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1SubAccountFuturesTransferKey() {
  return ['sapi', '/sapi/v1/sub-account/futures/transfer', 'POST'] as const
}

export function usePostSapiV1SubAccountFuturesTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SubAccountFuturesTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>[0]
        options: Parameters<
          (typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['sub-account'].futures.transfer.post(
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

export function getPostSapiV1SubAccountMarginTransferKey() {
  return ['sapi', '/sapi/v1/sub-account/margin/transfer', 'POST'] as const
}

export function usePostSapiV1SubAccountMarginTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SubAccountMarginTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['sub-account'].margin.transfer.post(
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

export function getPostSapiV1SubAccountTransferSubToSubKey() {
  return ['sapi', '/sapi/v1/sub-account/transfer/subToSub', 'POST'] as const
}

export function usePostSapiV1SubAccountTransferSubToSub<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SubAccountTransferSubToSubKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>[0]
        options: Parameters<
          (typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['sub-account'].transfer.subToSub.post(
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

export function getPostSapiV1SubAccountTransferSubToMasterKey() {
  return ['sapi', '/sapi/v1/sub-account/transfer/subToMaster', 'POST'] as const
}

export function usePostSapiV1SubAccountTransferSubToMaster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SubAccountTransferSubToMasterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']
        >[0]
        options: Parameters<
          (typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['sub-account'].transfer.subToMaster.post(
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

export function getGetSapiV1SubAccountTransferSubUserHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/transfer/subUserHistory', keyArgs] as const
}

export function useGetSapiV1SubAccountTransferSubUserHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountTransferSubUserHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].transfer.subUserHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountTransferSubUserHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountTransferSubUserHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].transfer.subUserHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SubAccountUniversalTransferKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/universalTransfer', keyArgs] as const
}

export function useGetSapiV1SubAccountUniversalTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountUniversalTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].universalTransfer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountUniversalTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountUniversalTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].universalTransfer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1SubAccountUniversalTransferKey() {
  return ['sapi', '/sapi/v1/sub-account/universalTransfer', 'POST'] as const
}

export function usePostSapiV1SubAccountUniversalTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SubAccountUniversalTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['sub-account']['universalTransfer']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['sub-account']['universalTransfer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['sub-account'].universalTransfer.post(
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

export function getGetSapiV2SubAccountFuturesAccountKey(
  options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/sub-account/futures/account', keyArgs] as const
}

export function useGetSapiV2SubAccountFuturesAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2SubAccountFuturesAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v2['sub-account'].futures.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV2SubAccountFuturesAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2SubAccountFuturesAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v2['sub-account'].futures.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV2SubAccountFuturesAccountSummaryKey(
  options: Parameters<
    (typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/sub-account/futures/accountSummary', keyArgs] as const
}

export function useGetSapiV2SubAccountFuturesAccountSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2SubAccountFuturesAccountSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v2['sub-account'].futures.accountSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV2SubAccountFuturesAccountSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2SubAccountFuturesAccountSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v2['sub-account'].futures.accountSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV2SubAccountFuturesPositionRiskKey(
  options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/sub-account/futures/positionRisk', keyArgs] as const
}

export function useGetSapiV2SubAccountFuturesPositionRisk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2SubAccountFuturesPositionRiskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v2['sub-account'].futures.positionRisk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV2SubAccountFuturesPositionRisk<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2SubAccountFuturesPositionRiskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v2['sub-account'].futures.positionRisk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1SubAccountBlvtEnableKey() {
  return ['sapi', '/sapi/v1/sub-account/blvt/enable', 'POST'] as const
}

export function usePostSapiV1SubAccountBlvtEnable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SubAccountBlvtEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>[0]
            options: Parameters<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['sub-account'].blvt.enable.post(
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

export function getPostSapiV1ManagedSubaccountDepositKey() {
  return ['sapi', '/sapi/v1/managed-subaccount/deposit', 'POST'] as const
}

export function usePostSapiV1ManagedSubaccountDeposit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1ManagedSubaccountDepositKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>[0]
            options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['managed-subaccount'].deposit.post(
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

export function getGetSapiV1ManagedSubaccountAssetKey(
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/asset', keyArgs] as const
}

export function useGetSapiV1ManagedSubaccountAsset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['managed-subaccount'].asset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ManagedSubaccountAsset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['managed-subaccount'].asset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1ManagedSubaccountWithdrawKey() {
  return ['sapi', '/sapi/v1/managed-subaccount/withdraw', 'POST'] as const
}

export function usePostSapiV1ManagedSubaccountWithdraw<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1ManagedSubaccountWithdrawKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>[0]
            options: Parameters<
              (typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['managed-subaccount'].withdraw.post(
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

export function getGetSapiV1ManagedSubaccountAccountSnapshotKey(
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/accountSnapshot', keyArgs] as const
}

export function useGetSapiV1ManagedSubaccountAccountSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountAccountSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount'].accountSnapshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ManagedSubaccountAccountSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountAccountSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount'].accountSnapshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1ManagedSubaccountQueryTransLogForInvestorKey(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/queryTransLogForInvestor', keyArgs] as const
}

export function useGetSapiV1ManagedSubaccountQueryTransLogForInvestor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountQueryTransLogForInvestorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount'].queryTransLogForInvestor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ManagedSubaccountQueryTransLogForInvestor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountQueryTransLogForInvestorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount'].queryTransLogForInvestor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1ManagedSubaccountQueryTransLogForTradeParentKey(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/queryTransLogForTradeParent', keyArgs] as const
}

export function useGetSapiV1ManagedSubaccountQueryTransLogForTradeParent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountQueryTransLogForTradeParentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount'].queryTransLogForTradeParent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ManagedSubaccountQueryTransLogForTradeParent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountQueryTransLogForTradeParentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount'].queryTransLogForTradeParent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1ManagedSubaccountFetchFutureAssetKey(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/fetch-future-asset', keyArgs] as const
}

export function useGetSapiV1ManagedSubaccountFetchFutureAsset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountFetchFutureAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount']['fetch-future-asset'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ManagedSubaccountFetchFutureAsset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountFetchFutureAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount']['fetch-future-asset'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1ManagedSubaccountMarginAssetKey(
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/marginAsset', keyArgs] as const
}

export function useGetSapiV1ManagedSubaccountMarginAsset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountMarginAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount'].marginAsset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ManagedSubaccountMarginAsset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountMarginAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount'].marginAsset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1ManagedSubaccountInfoKey(
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/info', keyArgs] as const
}

export function useGetSapiV1ManagedSubaccountInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['managed-subaccount'].info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ManagedSubaccountInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['managed-subaccount'].info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1ManagedSubaccountDepositAddressKey(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/deposit/address', keyArgs] as const
}

export function useGetSapiV1ManagedSubaccountDepositAddress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountDepositAddressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount'].deposit.address.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ManagedSubaccountDepositAddress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountDepositAddressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount'].deposit.address.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1ManagedSubaccountQueryTransLogKey(
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/query-trans-log', keyArgs] as const
}

export function useGetSapiV1ManagedSubaccountQueryTransLog<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountQueryTransLogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount']['query-trans-log'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ManagedSubaccountQueryTransLog<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ManagedSubaccountQueryTransLogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['managed-subaccount']['query-trans-log'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SubAccountSubAccountApiIpRestrictionKey(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/subAccountApi/ipRestriction', keyArgs] as const
}

export function useGetSapiV1SubAccountSubAccountApiIpRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountSubAccountApiIpRestrictionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].subAccountApi.ipRestriction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountSubAccountApiIpRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountSubAccountApiIpRestrictionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account'].subAccountApi.ipRestriction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSapiV1SubAccountSubAccountApiIpRestrictionIpListKey() {
  return ['sapi', '/sapi/v1/sub-account/subAccountApi/ipRestriction/ipList', 'DELETE'] as const
}

export function useDeleteSapiV1SubAccountSubAccountApiIpRestrictionIpList<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSapiV1SubAccountSubAccountApiIpRestrictionIpListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
        >[0]
        options: Parameters<
          (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1[
          'sub-account'
        ].subAccountApi.ipRestriction.ipList.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1SubAccountTransactionStatisticsKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/transaction-statistics', keyArgs] as const
}

export function useGetSapiV1SubAccountTransactionStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountTransactionStatisticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account']['transaction-statistics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SubAccountTransactionStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SubAccountTransactionStatisticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['sub-account']['transaction-statistics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1SubAccountEoptionsEnableKey() {
  return ['sapi', '/sapi/v1/sub-account/eoptions/enable', 'POST'] as const
}

export function usePostSapiV1SubAccountEoptionsEnable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SubAccountEoptionsEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['sub-account'].eoptions.enable.post(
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

export function getPostSapiV2SubAccountSubAccountApiIpRestrictionKey() {
  return ['sapi', '/sapi/v2/sub-account/subAccountApi/ipRestriction', 'POST'] as const
}

export function usePostSapiV2SubAccountSubAccountApiIpRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV2SubAccountSubAccountApiIpRestrictionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
        >[0]
        options: Parameters<
          (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v2[
          'sub-account'
        ].subAccountApi.ipRestriction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV4SubAccountAssetsKey(
  options: Parameters<(typeof client.sapi.v4)['sub-account']['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v4/sub-account/assets', keyArgs] as const
}

export function useGetSapiV4SubAccountAssets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v4)['sub-account']['assets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV4SubAccountAssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v4['sub-account'].assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV4SubAccountAssets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v4)['sub-account']['assets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV4SubAccountAssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v4['sub-account'].assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3UserDataStreamKey() {
  return ['api', '/api/v3/userDataStream', 'PUT'] as const
}

export function usePutApiV3UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.userDataStream.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.userDataStream.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.userDataStream.put>[0]
      options?: Parameters<typeof client.api.v3.userDataStream.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3UserDataStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.userDataStream.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.userDataStream.put>[0]
        options?: Parameters<typeof client.api.v3.userDataStream.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.userDataStream.put>[0]
            options?: Parameters<typeof client.api.v3.userDataStream.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.userDataStream.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3UserDataStreamKey() {
  return ['api', '/api/v3/userDataStream', 'POST'] as const
}

export function usePostApiV3UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.userDataStream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.userDataStream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.userDataStream.post>[0]
      options?: Parameters<typeof client.api.v3.userDataStream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3UserDataStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.userDataStream.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.userDataStream.post>[0]
        options?: Parameters<typeof client.api.v3.userDataStream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.userDataStream.post>[0]
            options?: Parameters<typeof client.api.v3.userDataStream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.userDataStream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3UserDataStreamKey() {
  return ['api', '/api/v3/userDataStream', 'DELETE'] as const
}

export function useDeleteApiV3UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.userDataStream.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.userDataStream.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v3.userDataStream.delete>[0]
      options?: Parameters<typeof client.api.v3.userDataStream.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3UserDataStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v3.userDataStream.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v3.userDataStream.delete>[0]
        options?: Parameters<typeof client.api.v3.userDataStream.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v3.userDataStream.delete>[0]
            options?: Parameters<typeof client.api.v3.userDataStream.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3.userDataStream.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSapiV1UserDataStreamKey() {
  return ['sapi', '/sapi/v1/userDataStream', 'PUT'] as const
}

export function usePutSapiV1UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.userDataStream.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.userDataStream.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.put>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSapiV1UserDataStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.userDataStream.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.userDataStream.put>[0]
        options?: Parameters<typeof client.sapi.v1.userDataStream.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.userDataStream.put>[0]
            options?: Parameters<typeof client.sapi.v1.userDataStream.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.userDataStream.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSapiV1UserDataStreamKey() {
  return ['sapi', '/sapi/v1/userDataStream', 'POST'] as const
}

export function usePostSapiV1UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.userDataStream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.userDataStream.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.post>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1UserDataStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.userDataStream.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.userDataStream.post>[0]
        options?: Parameters<typeof client.sapi.v1.userDataStream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.userDataStream.post>[0]
            options?: Parameters<typeof client.sapi.v1.userDataStream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.userDataStream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSapiV1UserDataStreamKey() {
  return ['sapi', '/sapi/v1/userDataStream', 'DELETE'] as const
}

export function useDeleteSapiV1UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.userDataStream.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.userDataStream.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.delete>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSapiV1UserDataStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.userDataStream.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.userDataStream.delete>[0]
        options?: Parameters<typeof client.sapi.v1.userDataStream.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.userDataStream.delete>[0]
            options?: Parameters<typeof client.sapi.v1.userDataStream.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.userDataStream.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSapiV1UserDataStreamIsolatedKey() {
  return ['sapi', '/sapi/v1/userDataStream/isolated', 'PUT'] as const
}

export function usePutSapiV1UserDataStreamIsolated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.put>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSapiV1UserDataStreamIsolatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.put>[0]
        options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.put>[0]
            options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.userDataStream.isolated.put(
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

export function getPostSapiV1UserDataStreamIsolatedKey() {
  return ['sapi', '/sapi/v1/userDataStream/isolated', 'POST'] as const
}

export function usePostSapiV1UserDataStreamIsolated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.post>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1UserDataStreamIsolatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.post>[0]
        options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.post>[0]
            options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.userDataStream.isolated.post(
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

export function getDeleteSapiV1UserDataStreamIsolatedKey() {
  return ['sapi', '/sapi/v1/userDataStream/isolated', 'DELETE'] as const
}

export function useDeleteSapiV1UserDataStreamIsolated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.delete>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSapiV1UserDataStreamIsolatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.delete>[0]
        options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.delete>[0]
            options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.userDataStream.isolated.delete(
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

export function getGetSapiV1FiatOrdersKey(
  options: Parameters<typeof client.sapi.v1.fiat.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/fiat/orders', keyArgs] as const
}

export function useGetSapiV1FiatOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.fiat.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1FiatOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.fiat.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1FiatOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.fiat.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1FiatOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.fiat.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1FiatPaymentsKey(
  options: Parameters<typeof client.sapi.v1.fiat.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/fiat/payments', keyArgs] as const
}

export function useGetSapiV1FiatPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.fiat.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1FiatPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.fiat.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1FiatPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.fiat.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1FiatPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.fiat.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LendingProjectListKey(
  options: Parameters<typeof client.sapi.v1.lending.project.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/project/list', keyArgs] as const
}

export function useGetSapiV1LendingProjectList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.lending.project.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingProjectListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.lending.project.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingProjectList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.lending.project.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingProjectListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.lending.project.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LendingCustomizedFixedPurchaseKey() {
  return ['sapi', '/sapi/v1/lending/customizedFixed/purchase', 'POST'] as const
}

export function usePostSapiV1LendingCustomizedFixedPurchase<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.customizedFixed.purchase.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.lending.customizedFixed.purchase.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.lending.customizedFixed.purchase.post>[0]
      options: Parameters<typeof client.sapi.v1.lending.customizedFixed.purchase.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LendingCustomizedFixedPurchaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.lending.customizedFixed.purchase.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.lending.customizedFixed.purchase.post>[0]
        options: Parameters<typeof client.sapi.v1.lending.customizedFixed.purchase.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.lending.customizedFixed.purchase.post>[0]
            options: Parameters<typeof client.sapi.v1.lending.customizedFixed.purchase.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.lending.customizedFixed.purchase.post(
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

export function getGetSapiV1LendingProjectPositionListKey(
  options: Parameters<typeof client.sapi.v1.lending.project.position.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/project/position/list', keyArgs] as const
}

export function useGetSapiV1LendingProjectPositionList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.lending.project.position.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingProjectPositionListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending.project.position.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingProjectPositionList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.lending.project.position.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingProjectPositionListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending.project.position.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LendingPositionChangedKey() {
  return ['sapi', '/sapi/v1/lending/positionChanged', 'POST'] as const
}

export function usePostSapiV1LendingPositionChanged<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.positionChanged.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.lending.positionChanged.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.lending.positionChanged.post>[0]
      options: Parameters<typeof client.sapi.v1.lending.positionChanged.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LendingPositionChangedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.lending.positionChanged.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.lending.positionChanged.post>[0]
        options: Parameters<typeof client.sapi.v1.lending.positionChanged.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.lending.positionChanged.post>[0]
            options: Parameters<typeof client.sapi.v1.lending.positionChanged.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.lending.positionChanged.post(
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

export function getGetSapiV1MiningPubAlgoListKey() {
  return ['sapi', '/sapi/v1/mining/pub/algoList'] as const
}

export function useGetSapiV1MiningPubAlgoList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.mining.pub.algoList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningPubAlgoListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.pub.algoList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MiningPubAlgoList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.mining.pub.algoList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningPubAlgoListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.pub.algoList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MiningPubCoinListKey() {
  return ['sapi', '/sapi/v1/mining/pub/coinList'] as const
}

export function useGetSapiV1MiningPubCoinList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.mining.pub.coinList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningPubCoinListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.pub.coinList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MiningPubCoinList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.mining.pub.coinList.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningPubCoinListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.pub.coinList.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MiningWorkerDetailKey(
  options: Parameters<typeof client.sapi.v1.mining.worker.detail.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/worker/detail', keyArgs] as const
}

export function useGetSapiV1MiningWorkerDetail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.worker.detail.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningWorkerDetailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.worker.detail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MiningWorkerDetail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.worker.detail.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningWorkerDetailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.worker.detail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MiningWorkerListKey(
  options: Parameters<typeof client.sapi.v1.mining.worker.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/worker/list', keyArgs] as const
}

export function useGetSapiV1MiningWorkerList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.worker.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningWorkerListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.worker.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MiningWorkerList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.worker.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningWorkerListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.worker.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MiningPaymentListKey(
  options: Parameters<typeof client.sapi.v1.mining.payment.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/payment/list', keyArgs] as const
}

export function useGetSapiV1MiningPaymentList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.payment.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningPaymentListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.payment.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MiningPaymentList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.payment.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningPaymentListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.payment.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MiningPaymentOtherKey(
  options: Parameters<typeof client.sapi.v1.mining.payment.other.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/payment/other', keyArgs] as const
}

export function useGetSapiV1MiningPaymentOther<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.payment.other.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningPaymentOtherKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.payment.other.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MiningPaymentOther<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.payment.other.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningPaymentOtherKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.payment.other.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MiningHashTransferConfigDetailsListKey(
  options: Parameters<
    (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/hash-transfer/config/details/list', keyArgs] as const
}

export function useGetSapiV1MiningHashTransferConfigDetailsList<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningHashTransferConfigDetailsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.mining['hash-transfer'].config.details.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MiningHashTransferConfigDetailsList<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningHashTransferConfigDetailsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.mining['hash-transfer'].config.details.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MiningHashTransferProfitDetailsKey(
  options: Parameters<
    (typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/hash-transfer/profit/details', keyArgs] as const
}

export function useGetSapiV1MiningHashTransferProfitDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningHashTransferProfitDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.mining['hash-transfer'].profit.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MiningHashTransferProfitDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningHashTransferProfitDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.mining['hash-transfer'].profit.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1MiningHashTransferConfigKey() {
  return ['sapi', '/sapi/v1/mining/hash-transfer/config', 'POST'] as const
}

export function usePostSapiV1MiningHashTransferConfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1MiningHashTransferConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>[0]
            options: Parameters<
              (typeof client.sapi.v1.mining)['hash-transfer']['config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.mining['hash-transfer'].config.post(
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

export function getPostSapiV1MiningHashTransferConfigCancelKey() {
  return ['sapi', '/sapi/v1/mining/hash-transfer/config/cancel', 'POST'] as const
}

export function usePostSapiV1MiningHashTransferConfigCancel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1MiningHashTransferConfigCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']
        >[0]
        options: Parameters<
          (typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.mining['hash-transfer'].config.cancel.post(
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

export function getGetSapiV1MiningStatisticsUserStatusKey(
  options: Parameters<typeof client.sapi.v1.mining.statistics.user.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/statistics/user/status', keyArgs] as const
}

export function useGetSapiV1MiningStatisticsUserStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.statistics.user.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningStatisticsUserStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.mining.statistics.user.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MiningStatisticsUserStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.statistics.user.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningStatisticsUserStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.mining.statistics.user.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MiningStatisticsUserListKey(
  options: Parameters<typeof client.sapi.v1.mining.statistics.user.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/statistics/user/list', keyArgs] as const
}

export function useGetSapiV1MiningStatisticsUserList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.statistics.user.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningStatisticsUserListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.statistics.user.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MiningStatisticsUserList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.statistics.user.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningStatisticsUserListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.statistics.user.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1MiningPaymentUidKey(
  options: Parameters<typeof client.sapi.v1.mining.payment.uid.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/payment/uid', keyArgs] as const
}

export function useGetSapiV1MiningPaymentUid<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.payment.uid.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningPaymentUidKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.payment.uid.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1MiningPaymentUid<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.mining.payment.uid.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1MiningPaymentUidKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.mining.payment.uid.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1FuturesTransferKey(
  options: Parameters<typeof client.sapi.v1.futures.transfer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/futures/transfer', keyArgs] as const
}

export function useGetSapiV1FuturesTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.futures.transfer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1FuturesTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.futures.transfer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1FuturesTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.futures.transfer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1FuturesTransferKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.futures.transfer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1FuturesTransferKey() {
  return ['sapi', '/sapi/v1/futures/transfer', 'POST'] as const
}

export function usePostSapiV1FuturesTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.futures.transfer.post>[0]
      options: Parameters<typeof client.sapi.v1.futures.transfer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1FuturesTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.futures.transfer.post>[0]
        options: Parameters<typeof client.sapi.v1.futures.transfer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.futures.transfer.post>[0]
            options: Parameters<typeof client.sapi.v1.futures.transfer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.futures.transfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1FuturesHistDataLinkKey(
  options: Parameters<typeof client.sapi.v1.futures.histDataLink.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/futures/histDataLink', keyArgs] as const
}

export function useGetSapiV1FuturesHistDataLink<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.futures.histDataLink.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1FuturesHistDataLinkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.futures.histDataLink.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1FuturesHistDataLink<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.futures.histDataLink.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1FuturesHistDataLinkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.futures.histDataLink.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1AlgoFuturesNewOrderVpKey() {
  return ['sapi', '/sapi/v1/algo/futures/newOrderVp', 'POST'] as const
}

export function usePostSapiV1AlgoFuturesNewOrderVp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderVp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderVp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.algo.futures.newOrderVp.post>[0]
      options: Parameters<typeof client.sapi.v1.algo.futures.newOrderVp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1AlgoFuturesNewOrderVpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderVp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.algo.futures.newOrderVp.post>[0]
        options: Parameters<typeof client.sapi.v1.algo.futures.newOrderVp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.algo.futures.newOrderVp.post>[0]
            options: Parameters<typeof client.sapi.v1.algo.futures.newOrderVp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.algo.futures.newOrderVp.post(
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

export function getPostSapiV1AlgoFuturesNewOrderTwapKey() {
  return ['sapi', '/sapi/v1/algo/futures/newOrderTwap', 'POST'] as const
}

export function usePostSapiV1AlgoFuturesNewOrderTwap<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderTwap.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderTwap.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.algo.futures.newOrderTwap.post>[0]
      options: Parameters<typeof client.sapi.v1.algo.futures.newOrderTwap.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1AlgoFuturesNewOrderTwapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderTwap.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.algo.futures.newOrderTwap.post>[0]
        options: Parameters<typeof client.sapi.v1.algo.futures.newOrderTwap.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.algo.futures.newOrderTwap.post>[0]
            options: Parameters<typeof client.sapi.v1.algo.futures.newOrderTwap.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.algo.futures.newOrderTwap.post(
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

export function getDeleteSapiV1AlgoFuturesOrderKey() {
  return ['sapi', '/sapi/v1/algo/futures/order', 'DELETE'] as const
}

export function useDeleteSapiV1AlgoFuturesOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.order.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.order.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.algo.futures.order.delete>[0]
      options: Parameters<typeof client.sapi.v1.algo.futures.order.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSapiV1AlgoFuturesOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.futures.order.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.algo.futures.order.delete>[0]
        options: Parameters<typeof client.sapi.v1.algo.futures.order.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.algo.futures.order.delete>[0]
            options: Parameters<typeof client.sapi.v1.algo.futures.order.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.algo.futures.order.delete(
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

export function getGetSapiV1AlgoFuturesOpenOrdersKey(
  options: Parameters<typeof client.sapi.v1.algo.futures.openOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/futures/openOrders', keyArgs] as const
}

export function useGetSapiV1AlgoFuturesOpenOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.futures.openOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoFuturesOpenOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.algo.futures.openOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AlgoFuturesOpenOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.futures.openOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoFuturesOpenOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.algo.futures.openOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AlgoFuturesHistoricalOrdersKey(
  options: Parameters<typeof client.sapi.v1.algo.futures.historicalOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/futures/historicalOrders', keyArgs] as const
}

export function useGetSapiV1AlgoFuturesHistoricalOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.futures.historicalOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoFuturesHistoricalOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.algo.futures.historicalOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AlgoFuturesHistoricalOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.futures.historicalOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoFuturesHistoricalOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.algo.futures.historicalOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AlgoFuturesSubOrdersKey(
  options: Parameters<typeof client.sapi.v1.algo.futures.subOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/futures/subOrders', keyArgs] as const
}

export function useGetSapiV1AlgoFuturesSubOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.futures.subOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoFuturesSubOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.algo.futures.subOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AlgoFuturesSubOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.futures.subOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoFuturesSubOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.algo.futures.subOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1AlgoSpotNewOrderTwapKey() {
  return ['sapi', '/sapi/v1/algo/spot/newOrderTwap', 'POST'] as const
}

export function usePostSapiV1AlgoSpotNewOrderTwap<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.newOrderTwap.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.newOrderTwap.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.algo.spot.newOrderTwap.post>[0]
      options: Parameters<typeof client.sapi.v1.algo.spot.newOrderTwap.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1AlgoSpotNewOrderTwapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.spot.newOrderTwap.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.algo.spot.newOrderTwap.post>[0]
        options: Parameters<typeof client.sapi.v1.algo.spot.newOrderTwap.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.algo.spot.newOrderTwap.post>[0]
            options: Parameters<typeof client.sapi.v1.algo.spot.newOrderTwap.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.algo.spot.newOrderTwap.post(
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

export function getDeleteSapiV1AlgoSpotOrderKey() {
  return ['sapi', '/sapi/v1/algo/spot/order', 'DELETE'] as const
}

export function useDeleteSapiV1AlgoSpotOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.order.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.order.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.algo.spot.order.delete>[0]
      options: Parameters<typeof client.sapi.v1.algo.spot.order.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSapiV1AlgoSpotOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.spot.order.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.algo.spot.order.delete>[0]
        options: Parameters<typeof client.sapi.v1.algo.spot.order.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.algo.spot.order.delete>[0]
            options: Parameters<typeof client.sapi.v1.algo.spot.order.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.algo.spot.order.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1AlgoSpotOpenOrdersKey(
  options: Parameters<typeof client.sapi.v1.algo.spot.openOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/spot/openOrders', keyArgs] as const
}

export function useGetSapiV1AlgoSpotOpenOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.spot.openOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoSpotOpenOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.algo.spot.openOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AlgoSpotOpenOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.spot.openOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoSpotOpenOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.algo.spot.openOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AlgoSpotHistoricalOrdersKey(
  options: Parameters<typeof client.sapi.v1.algo.spot.historicalOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/spot/historicalOrders', keyArgs] as const
}

export function useGetSapiV1AlgoSpotHistoricalOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.spot.historicalOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoSpotHistoricalOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.algo.spot.historicalOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AlgoSpotHistoricalOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.spot.historicalOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoSpotHistoricalOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.algo.spot.historicalOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1AlgoSpotSubOrdersKey(
  options: Parameters<typeof client.sapi.v1.algo.spot.subOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/spot/subOrders', keyArgs] as const
}

export function useGetSapiV1AlgoSpotSubOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.spot.subOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoSpotSubOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.algo.spot.subOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1AlgoSpotSubOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.algo.spot.subOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1AlgoSpotSubOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.algo.spot.subOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1PortfolioAccountKey(
  options: Parameters<typeof client.sapi.v1.portfolio.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/portfolio/account', keyArgs] as const
}

export function useGetSapiV1PortfolioAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.portfolio.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.portfolio.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1PortfolioAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.portfolio.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.portfolio.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1PortfolioCollateralRateKey() {
  return ['sapi', '/sapi/v1/portfolio/collateralRate'] as const
}

export function useGetSapiV1PortfolioCollateralRate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.portfolio.collateralRate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioCollateralRateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.portfolio.collateralRate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1PortfolioCollateralRate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.portfolio.collateralRate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioCollateralRateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.portfolio.collateralRate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV2PortfolioCollateralRateKey(
  options: Parameters<typeof client.sapi.v2.portfolio.collateralRate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/portfolio/collateralRate', keyArgs] as const
}

export function useGetSapiV2PortfolioCollateralRate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.portfolio.collateralRate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2PortfolioCollateralRateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2.portfolio.collateralRate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV2PortfolioCollateralRate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.portfolio.collateralRate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2PortfolioCollateralRateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2.portfolio.collateralRate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1PortfolioPmLoanKey(
  options: Parameters<typeof client.sapi.v1.portfolio.pmLoan.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/portfolio/pmLoan', keyArgs] as const
}

export function useGetSapiV1PortfolioPmLoan<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.portfolio.pmLoan.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioPmLoanKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.portfolio.pmLoan.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1PortfolioPmLoan<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.portfolio.pmLoan.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioPmLoanKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.portfolio.pmLoan.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1PortfolioRepayKey() {
  return ['sapi', '/sapi/v1/portfolio/repay', 'POST'] as const
}

export function usePostSapiV1PortfolioRepay<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.repay.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.portfolio.repay.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.portfolio.repay.post>[0]
      options: Parameters<typeof client.sapi.v1.portfolio.repay.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1PortfolioRepayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.portfolio.repay.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.portfolio.repay.post>[0]
        options: Parameters<typeof client.sapi.v1.portfolio.repay.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.portfolio.repay.post>[0]
            options: Parameters<typeof client.sapi.v1.portfolio.repay.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.portfolio.repay.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1PortfolioInterestHistoryKey(
  options: Parameters<(typeof client.sapi.v1.portfolio)['interest-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/portfolio/interest-history', keyArgs] as const
}

export function useGetSapiV1PortfolioInterestHistory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.portfolio)['interest-history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioInterestHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.portfolio['interest-history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1PortfolioInterestHistory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.portfolio)['interest-history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioInterestHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.portfolio['interest-history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1PortfolioAssetIndexPriceKey(
  options?: Parameters<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/portfolio/asset-index-price', keyArgs] as const
}

export function useGetSapiV1PortfolioAssetIndexPrice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioAssetIndexPriceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.portfolio['asset-index-price'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1PortfolioAssetIndexPrice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioAssetIndexPriceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.portfolio['asset-index-price'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1PortfolioAutoCollectionKey() {
  return ['sapi', '/sapi/v1/portfolio/auto-collection', 'POST'] as const
}

export function usePostSapiV1PortfolioAutoCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1PortfolioAutoCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>[0]
            options: Parameters<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.portfolio['auto-collection'].post(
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

export function getPostSapiV1PortfolioBnbTransferKey() {
  return ['sapi', '/sapi/v1/portfolio/bnb-transfer', 'POST'] as const
}

export function usePostSapiV1PortfolioBnbTransfer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1PortfolioBnbTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>[0]
            options: Parameters<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.portfolio['bnb-transfer'].post(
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

export function getGetSapiV1PortfolioRepayFuturesSwitchKey(
  options: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/portfolio/repay-futures-switch', keyArgs] as const
}

export function useGetSapiV1PortfolioRepayFuturesSwitch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioRepayFuturesSwitchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.portfolio['repay-futures-switch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1PortfolioRepayFuturesSwitch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioRepayFuturesSwitchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.portfolio['repay-futures-switch'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1PortfolioRepayFuturesSwitchKey() {
  return ['sapi', '/sapi/v1/portfolio/repay-futures-switch', 'POST'] as const
}

export function usePostSapiV1PortfolioRepayFuturesSwitch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1PortfolioRepayFuturesSwitchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>[0]
            options: Parameters<
              (typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.portfolio['repay-futures-switch'].post(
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

export function getPostSapiV1PortfolioRepayFuturesNegativeBalanceKey() {
  return ['sapi', '/sapi/v1/portfolio/repay-futures-negative-balance', 'POST'] as const
}

export function usePostSapiV1PortfolioRepayFuturesNegativeBalance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1PortfolioRepayFuturesNegativeBalanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']
        >[0]
        options: Parameters<
          (typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.portfolio[
          'repay-futures-negative-balance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1PortfolioMarginAssetLeverageKey() {
  return ['sapi', '/sapi/v1/portfolio/margin-asset-leverage'] as const
}

export function useGetSapiV1PortfolioMarginAssetLeverage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioMarginAssetLeverageKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.portfolio['margin-asset-leverage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1PortfolioMarginAssetLeverage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PortfolioMarginAssetLeverageKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.portfolio['margin-asset-leverage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1PortfolioAssetCollectionKey() {
  return ['sapi', '/sapi/v1/portfolio/asset-collection', 'POST'] as const
}

export function usePostSapiV1PortfolioAssetCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1PortfolioAssetCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>[0]
            options: Parameters<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.portfolio['asset-collection'].post(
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

export function getGetSapiV1BlvtTokenInfoKey(
  options?: Parameters<typeof client.sapi.v1.blvt.tokenInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/blvt/tokenInfo', keyArgs] as const
}

export function useGetSapiV1BlvtTokenInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.blvt.tokenInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1BlvtTokenInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.blvt.tokenInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1BlvtTokenInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.blvt.tokenInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1BlvtTokenInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.blvt.tokenInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1BlvtSubscribeKey() {
  return ['sapi', '/sapi/v1/blvt/subscribe', 'POST'] as const
}

export function usePostSapiV1BlvtSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.blvt.subscribe.post>[0]
      options: Parameters<typeof client.sapi.v1.blvt.subscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1BlvtSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.blvt.subscribe.post>[0]
        options: Parameters<typeof client.sapi.v1.blvt.subscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.blvt.subscribe.post>[0]
            options: Parameters<typeof client.sapi.v1.blvt.subscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.blvt.subscribe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1BlvtSubscribeRecordKey(
  options: Parameters<typeof client.sapi.v1.blvt.subscribe.record.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/blvt/subscribe/record', keyArgs] as const
}

export function useGetSapiV1BlvtSubscribeRecord<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.blvt.subscribe.record.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1BlvtSubscribeRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.blvt.subscribe.record.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1BlvtSubscribeRecord<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.blvt.subscribe.record.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1BlvtSubscribeRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.blvt.subscribe.record.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1BlvtRedeemKey() {
  return ['sapi', '/sapi/v1/blvt/redeem', 'POST'] as const
}

export function usePostSapiV1BlvtRedeem<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.blvt.redeem.post>[0]
      options: Parameters<typeof client.sapi.v1.blvt.redeem.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1BlvtRedeemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.blvt.redeem.post>[0]
        options: Parameters<typeof client.sapi.v1.blvt.redeem.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.blvt.redeem.post>[0]
            options: Parameters<typeof client.sapi.v1.blvt.redeem.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.blvt.redeem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1BlvtRedeemRecordKey(
  options: Parameters<typeof client.sapi.v1.blvt.redeem.record.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/blvt/redeem/record', keyArgs] as const
}

export function useGetSapiV1BlvtRedeemRecord<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.blvt.redeem.record.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1BlvtRedeemRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.blvt.redeem.record.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1BlvtRedeemRecord<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.blvt.redeem.record.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1BlvtRedeemRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.blvt.redeem.record.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1BlvtUserLimitKey(
  options: Parameters<typeof client.sapi.v1.blvt.userLimit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/blvt/userLimit', keyArgs] as const
}

export function useGetSapiV1BlvtUserLimit<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.blvt.userLimit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1BlvtUserLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.blvt.userLimit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1BlvtUserLimit<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.blvt.userLimit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1BlvtUserLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.blvt.userLimit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1C2cOrderMatchListUserOrderHistoryKey(
  options: Parameters<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/c2c/orderMatch/listUserOrderHistory', keyArgs] as const
}

export function useGetSapiV1C2cOrderMatchListUserOrderHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1C2cOrderMatchListUserOrderHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1C2cOrderMatchListUserOrderHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1C2cOrderMatchListUserOrderHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LoanVipOngoingOrdersKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.ongoing.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/ongoing/orders', keyArgs] as const
}

export function useGetSapiV1LoanVipOngoingOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.ongoing.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipOngoingOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.ongoing.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanVipOngoingOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.ongoing.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipOngoingOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.ongoing.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LoanVipRepayKey() {
  return ['sapi', '/sapi/v1/loan/vip/repay', 'POST'] as const
}

export function usePostSapiV1LoanVipRepay<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.loan.vip.repay.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.vip.repay.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LoanVipRepayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.loan.vip.repay.post>[0]
        options: Parameters<typeof client.sapi.v1.loan.vip.repay.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.loan.vip.repay.post>[0]
            options: Parameters<typeof client.sapi.v1.loan.vip.repay.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.loan.vip.repay.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1LoanVipRepayHistoryKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.repay.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/repay/history', keyArgs] as const
}

export function useGetSapiV1LoanVipRepayHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.repay.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipRepayHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.repay.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanVipRepayHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.repay.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipRepayHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.repay.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LoanVipCollateralAccountKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.collateral.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/collateral/account', keyArgs] as const
}

export function useGetSapiV1LoanVipCollateralAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.collateral.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipCollateralAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.collateral.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanVipCollateralAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.collateral.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipCollateralAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.collateral.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LoanVipBorrowKey() {
  return ['sapi', '/sapi/v1/loan/vip/borrow', 'POST'] as const
}

export function usePostSapiV1LoanVipBorrow<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.vip.borrow.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.borrow.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.loan.vip.borrow.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.vip.borrow.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LoanVipBorrowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.borrow.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.loan.vip.borrow.post>[0]
        options: Parameters<typeof client.sapi.v1.loan.vip.borrow.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.loan.vip.borrow.post>[0]
            options: Parameters<typeof client.sapi.v1.loan.vip.borrow.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.loan.vip.borrow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1LoanVipLoanableDataKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.loanable.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/loanable/data', keyArgs] as const
}

export function useGetSapiV1LoanVipLoanableData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.loanable.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipLoanableDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.loanable.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanVipLoanableData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.loanable.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipLoanableDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.loanable.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LoanVipCollateralDataKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.collateral.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/collateral/data', keyArgs] as const
}

export function useGetSapiV1LoanVipCollateralData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.collateral.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipCollateralDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.collateral.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanVipCollateralData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.collateral.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipCollateralDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.collateral.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LoanVipRequestDataKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.request.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/request/data', keyArgs] as const
}

export function useGetSapiV1LoanVipRequestData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.request.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipRequestDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.request.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanVipRequestData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.request.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipRequestDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.vip.request.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LoanVipRequestInterestRateKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.request.interestRate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/request/interestRate', keyArgs] as const
}

export function useGetSapiV1LoanVipRequestInterestRate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.request.interestRate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipRequestInterestRateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.loan.vip.request.interestRate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanVipRequestInterestRate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.vip.request.interestRate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanVipRequestInterestRateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.loan.vip.request.interestRate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LoanVipRenewKey() {
  return ['sapi', '/sapi/v1/loan/vip/renew', 'POST'] as const
}

export function usePostSapiV1LoanVipRenew<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.vip.renew.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.renew.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.loan.vip.renew.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.vip.renew.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LoanVipRenewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.vip.renew.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.loan.vip.renew.post>[0]
        options: Parameters<typeof client.sapi.v1.loan.vip.renew.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.loan.vip.renew.post>[0]
            options: Parameters<typeof client.sapi.v1.loan.vip.renew.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.loan.vip.renew.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1LoanIncomeKey(
  options: Parameters<typeof client.sapi.v1.loan.income.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/income', keyArgs] as const
}

export function useGetSapiV1LoanIncome<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.income.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanIncomeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.income.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanIncome<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.income.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanIncomeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.income.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LoanBorrowKey() {
  return ['sapi', '/sapi/v1/loan/borrow', 'POST'] as const
}

export function usePostSapiV1LoanBorrow<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.loan.borrow.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.borrow.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LoanBorrowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.loan.borrow.post>[0]
        options: Parameters<typeof client.sapi.v1.loan.borrow.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.loan.borrow.post>[0]
            options: Parameters<typeof client.sapi.v1.loan.borrow.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.loan.borrow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1LoanBorrowHistoryKey(
  options: Parameters<typeof client.sapi.v1.loan.borrow.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/borrow/history', keyArgs] as const
}

export function useGetSapiV1LoanBorrowHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.borrow.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanBorrowHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.borrow.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanBorrowHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.borrow.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanBorrowHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.borrow.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LoanOngoingOrdersKey(
  options: Parameters<typeof client.sapi.v1.loan.ongoing.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/ongoing/orders', keyArgs] as const
}

export function useGetSapiV1LoanOngoingOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.ongoing.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanOngoingOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.ongoing.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanOngoingOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.ongoing.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanOngoingOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.ongoing.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LoanRepayKey() {
  return ['sapi', '/sapi/v1/loan/repay', 'POST'] as const
}

export function usePostSapiV1LoanRepay<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.repay.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.loan.repay.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.loan.repay.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.repay.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LoanRepayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sapi.v1.loan.repay.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.loan.repay.post>[0]
        options: Parameters<typeof client.sapi.v1.loan.repay.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.loan.repay.post>[0]
            options: Parameters<typeof client.sapi.v1.loan.repay.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.loan.repay.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1LoanRepayHistoryKey(
  options: Parameters<typeof client.sapi.v1.loan.repay.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/repay/history', keyArgs] as const
}

export function useGetSapiV1LoanRepayHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.repay.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanRepayHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.repay.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanRepayHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.repay.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanRepayHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.repay.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LoanAdjustLtvKey() {
  return ['sapi', '/sapi/v1/loan/adjust/ltv', 'POST'] as const
}

export function usePostSapiV1LoanAdjustLtv<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.adjust.ltv.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.adjust.ltv.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.loan.adjust.ltv.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.adjust.ltv.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LoanAdjustLtvKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.adjust.ltv.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.loan.adjust.ltv.post>[0]
        options: Parameters<typeof client.sapi.v1.loan.adjust.ltv.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.loan.adjust.ltv.post>[0]
            options: Parameters<typeof client.sapi.v1.loan.adjust.ltv.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.loan.adjust.ltv.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1LoanLtvAdjustmentHistoryKey(
  options: Parameters<typeof client.sapi.v1.loan.ltv.adjustment.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/ltv/adjustment/history', keyArgs] as const
}

export function useGetSapiV1LoanLtvAdjustmentHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.ltv.adjustment.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanLtvAdjustmentHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.ltv.adjustment.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanLtvAdjustmentHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.ltv.adjustment.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanLtvAdjustmentHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.ltv.adjustment.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LoanLoanableDataKey(
  options: Parameters<typeof client.sapi.v1.loan.loanable.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/loanable/data', keyArgs] as const
}

export function useGetSapiV1LoanLoanableData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.loanable.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanLoanableDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.loanable.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanLoanableData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.loanable.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanLoanableDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.loanable.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LoanCollateralDataKey(
  options: Parameters<typeof client.sapi.v1.loan.collateral.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/collateral/data', keyArgs] as const
}

export function useGetSapiV1LoanCollateralData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.collateral.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanCollateralDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.collateral.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanCollateralData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.collateral.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanCollateralDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.collateral.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LoanRepayCollateralRateKey(
  options: Parameters<typeof client.sapi.v1.loan.repay.collateral.rate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/repay/collateral/rate', keyArgs] as const
}

export function useGetSapiV1LoanRepayCollateralRate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.repay.collateral.rate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanRepayCollateralRateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.repay.collateral.rate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LoanRepayCollateralRate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.loan.repay.collateral.rate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LoanRepayCollateralRateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.loan.repay.collateral.rate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LoanCustomizeMarginCallKey() {
  return ['sapi', '/sapi/v1/loan/customize/margin_call', 'POST'] as const
}

export function usePostSapiV1LoanCustomizeMarginCall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.customize.margin_call.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.customize.margin_call.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.loan.customize.margin_call.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.customize.margin_call.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LoanCustomizeMarginCallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.loan.customize.margin_call.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.loan.customize.margin_call.post>[0]
        options: Parameters<typeof client.sapi.v1.loan.customize.margin_call.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.loan.customize.margin_call.post>[0]
            options: Parameters<typeof client.sapi.v1.loan.customize.margin_call.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.loan.customize.margin_call.post(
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

export function getPostSapiV2LoanFlexibleBorrowKey() {
  return ['sapi', '/sapi/v2/loan/flexible/borrow', 'POST'] as const
}

export function usePostSapiV2LoanFlexibleBorrow<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v2.loan.flexible.borrow.post>[0]
      options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV2LoanFlexibleBorrowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v2.loan.flexible.borrow.post>[0]
        options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v2.loan.flexible.borrow.post>[0]
            options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v2.loan.flexible.borrow.post(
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

export function getGetSapiV2LoanFlexibleOngoingOrdersKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/ongoing/orders', keyArgs] as const
}

export function useGetSapiV2LoanFlexibleOngoingOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleOngoingOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2.loan.flexible.ongoing.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV2LoanFlexibleOngoingOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleOngoingOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2.loan.flexible.ongoing.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV2LoanFlexibleBorrowHistoryKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/borrow/history', keyArgs] as const
}

export function useGetSapiV2LoanFlexibleBorrowHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleBorrowHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2.loan.flexible.borrow.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV2LoanFlexibleBorrowHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleBorrowHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2.loan.flexible.borrow.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV2LoanFlexibleRepayKey() {
  return ['sapi', '/sapi/v2/loan/flexible/repay', 'POST'] as const
}

export function usePostSapiV2LoanFlexibleRepay<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v2.loan.flexible.repay.post>[0]
      options: Parameters<typeof client.sapi.v2.loan.flexible.repay.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV2LoanFlexibleRepayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v2.loan.flexible.repay.post>[0]
        options: Parameters<typeof client.sapi.v2.loan.flexible.repay.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v2.loan.flexible.repay.post>[0]
            options: Parameters<typeof client.sapi.v2.loan.flexible.repay.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v2.loan.flexible.repay.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV2LoanFlexibleRepayHistoryKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.repay.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/repay/history', keyArgs] as const
}

export function useGetSapiV2LoanFlexibleRepayHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.repay.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleRepayHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2.loan.flexible.repay.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV2LoanFlexibleRepayHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.repay.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleRepayHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2.loan.flexible.repay.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV2LoanFlexibleAdjustLtvKey() {
  return ['sapi', '/sapi/v2/loan/flexible/adjust/ltv', 'POST'] as const
}

export function usePostSapiV2LoanFlexibleAdjustLtv<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>[0]
      options: Parameters<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV2LoanFlexibleAdjustLtvKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>[0]
        options: Parameters<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>[0]
            options: Parameters<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v2.loan.flexible.adjust.ltv.post(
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

export function getGetSapiV2LoanFlexibleLtvAdjustmentHistoryKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/ltv/adjustment/history', keyArgs] as const
}

export function useGetSapiV2LoanFlexibleLtvAdjustmentHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleLtvAdjustmentHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v2.loan.flexible.ltv.adjustment.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV2LoanFlexibleLtvAdjustmentHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleLtvAdjustmentHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v2.loan.flexible.ltv.adjustment.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV2LoanFlexibleLoanableDataKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.loanable.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/loanable/data', keyArgs] as const
}

export function useGetSapiV2LoanFlexibleLoanableData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.loanable.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleLoanableDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2.loan.flexible.loanable.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV2LoanFlexibleLoanableData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.loanable.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleLoanableDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2.loan.flexible.loanable.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV2LoanFlexibleCollateralDataKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.collateral.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/collateral/data', keyArgs] as const
}

export function useGetSapiV2LoanFlexibleCollateralData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.collateral.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleCollateralDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v2.loan.flexible.collateral.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV2LoanFlexibleCollateralData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v2.loan.flexible.collateral.data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2LoanFlexibleCollateralDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v2.loan.flexible.collateral.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1PayTransactionsKey(
  options: Parameters<typeof client.sapi.v1.pay.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/pay/transactions', keyArgs] as const
}

export function useGetSapiV1PayTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.pay.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PayTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.pay.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1PayTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.pay.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1PayTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.pay.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1ConvertExchangeInfoKey(
  options?: Parameters<typeof client.sapi.v1.convert.exchangeInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/convert/exchangeInfo', keyArgs] as const
}

export function useGetSapiV1ConvertExchangeInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.convert.exchangeInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ConvertExchangeInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.convert.exchangeInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ConvertExchangeInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sapi.v1.convert.exchangeInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ConvertExchangeInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.convert.exchangeInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1ConvertAssetInfoKey(
  options: Parameters<typeof client.sapi.v1.convert.assetInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/convert/assetInfo', keyArgs] as const
}

export function useGetSapiV1ConvertAssetInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.convert.assetInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ConvertAssetInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.convert.assetInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ConvertAssetInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.convert.assetInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ConvertAssetInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.convert.assetInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1ConvertGetQuoteKey() {
  return ['sapi', '/sapi/v1/convert/getQuote', 'POST'] as const
}

export function usePostSapiV1ConvertGetQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.getQuote.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.getQuote.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.convert.getQuote.post>[0]
      options: Parameters<typeof client.sapi.v1.convert.getQuote.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1ConvertGetQuoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.getQuote.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.convert.getQuote.post>[0]
        options: Parameters<typeof client.sapi.v1.convert.getQuote.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.convert.getQuote.post>[0]
            options: Parameters<typeof client.sapi.v1.convert.getQuote.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.convert.getQuote.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSapiV1ConvertAcceptQuoteKey() {
  return ['sapi', '/sapi/v1/convert/acceptQuote', 'POST'] as const
}

export function usePostSapiV1ConvertAcceptQuote<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.acceptQuote.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.acceptQuote.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.convert.acceptQuote.post>[0]
      options: Parameters<typeof client.sapi.v1.convert.acceptQuote.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1ConvertAcceptQuoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.acceptQuote.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.convert.acceptQuote.post>[0]
        options: Parameters<typeof client.sapi.v1.convert.acceptQuote.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.convert.acceptQuote.post>[0]
            options: Parameters<typeof client.sapi.v1.convert.acceptQuote.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.convert.acceptQuote.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1ConvertOrderStatusKey(
  options: Parameters<typeof client.sapi.v1.convert.orderStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/convert/orderStatus', keyArgs] as const
}

export function useGetSapiV1ConvertOrderStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.convert.orderStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ConvertOrderStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.convert.orderStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ConvertOrderStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.convert.orderStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ConvertOrderStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.convert.orderStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1ConvertLimitPlaceOrderKey() {
  return ['sapi', '/sapi/v1/convert/limit/placeOrder', 'POST'] as const
}

export function usePostSapiV1ConvertLimitPlaceOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.placeOrder.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.limit.placeOrder.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.convert.limit.placeOrder.post>[0]
      options: Parameters<typeof client.sapi.v1.convert.limit.placeOrder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1ConvertLimitPlaceOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.limit.placeOrder.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.convert.limit.placeOrder.post>[0]
        options: Parameters<typeof client.sapi.v1.convert.limit.placeOrder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.convert.limit.placeOrder.post>[0]
            options: Parameters<typeof client.sapi.v1.convert.limit.placeOrder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.convert.limit.placeOrder.post(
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

export function getPostSapiV1ConvertLimitCancelOrderKey() {
  return ['sapi', '/sapi/v1/convert/limit/cancelOrder', 'POST'] as const
}

export function usePostSapiV1ConvertLimitCancelOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.cancelOrder.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.limit.cancelOrder.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.convert.limit.cancelOrder.post>[0]
      options: Parameters<typeof client.sapi.v1.convert.limit.cancelOrder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1ConvertLimitCancelOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.limit.cancelOrder.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.convert.limit.cancelOrder.post>[0]
        options: Parameters<typeof client.sapi.v1.convert.limit.cancelOrder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.convert.limit.cancelOrder.post>[0]
            options: Parameters<typeof client.sapi.v1.convert.limit.cancelOrder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.convert.limit.cancelOrder.post(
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

export function getGetSapiV1ConvertLimitQueryOpenOrdersKey(
  options: Parameters<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/convert/limit/queryOpenOrders', keyArgs] as const
}

export function useGetSapiV1ConvertLimitQueryOpenOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ConvertLimitQueryOpenOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.convert.limit.queryOpenOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ConvertLimitQueryOpenOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ConvertLimitQueryOpenOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.convert.limit.queryOpenOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1ConvertTradeFlowKey(
  options: Parameters<typeof client.sapi.v1.convert.tradeFlow.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/convert/tradeFlow', keyArgs] as const
}

export function useGetSapiV1ConvertTradeFlow<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.convert.tradeFlow.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ConvertTradeFlowKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.convert.tradeFlow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1ConvertTradeFlow<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.convert.tradeFlow.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1ConvertTradeFlowKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.convert.tradeFlow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1RebateTaxQueryKey(
  options: Parameters<typeof client.sapi.v1.rebate.taxQuery.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/rebate/taxQuery', keyArgs] as const
}

export function useGetSapiV1RebateTaxQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.rebate.taxQuery.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1RebateTaxQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.rebate.taxQuery.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1RebateTaxQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.rebate.taxQuery.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1RebateTaxQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.rebate.taxQuery.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1NftHistoryTransactionsKey(
  options: Parameters<typeof client.sapi.v1.nft.history.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/nft/history/transactions', keyArgs] as const
}

export function useGetSapiV1NftHistoryTransactions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.nft.history.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1NftHistoryTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.nft.history.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1NftHistoryTransactions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.nft.history.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1NftHistoryTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.nft.history.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1NftHistoryDepositKey(
  options: Parameters<typeof client.sapi.v1.nft.history.deposit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/nft/history/deposit', keyArgs] as const
}

export function useGetSapiV1NftHistoryDeposit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.nft.history.deposit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1NftHistoryDepositKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.nft.history.deposit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1NftHistoryDeposit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.nft.history.deposit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1NftHistoryDepositKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.nft.history.deposit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1NftHistoryWithdrawKey(
  options: Parameters<typeof client.sapi.v1.nft.history.withdraw.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/nft/history/withdraw', keyArgs] as const
}

export function useGetSapiV1NftHistoryWithdraw<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.nft.history.withdraw.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1NftHistoryWithdrawKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.nft.history.withdraw.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1NftHistoryWithdraw<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.nft.history.withdraw.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1NftHistoryWithdrawKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.nft.history.withdraw.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1NftUserGetAssetKey(
  options: Parameters<typeof client.sapi.v1.nft.user.getAsset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/nft/user/getAsset', keyArgs] as const
}

export function useGetSapiV1NftUserGetAsset<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.nft.user.getAsset.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1NftUserGetAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.nft.user.getAsset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1NftUserGetAsset<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.nft.user.getAsset.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1NftUserGetAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.nft.user.getAsset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1GiftcardCreateCodeKey() {
  return ['sapi', '/sapi/v1/giftcard/createCode', 'POST'] as const
}

export function usePostSapiV1GiftcardCreateCode<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.giftcard.createCode.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.giftcard.createCode.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.giftcard.createCode.post>[0]
      options: Parameters<typeof client.sapi.v1.giftcard.createCode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1GiftcardCreateCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.giftcard.createCode.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.giftcard.createCode.post>[0]
        options: Parameters<typeof client.sapi.v1.giftcard.createCode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.giftcard.createCode.post>[0]
            options: Parameters<typeof client.sapi.v1.giftcard.createCode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.giftcard.createCode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSapiV1GiftcardRedeemCodeKey() {
  return ['sapi', '/sapi/v1/giftcard/redeemCode', 'POST'] as const
}

export function usePostSapiV1GiftcardRedeemCode<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.giftcard.redeemCode.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.giftcard.redeemCode.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.giftcard.redeemCode.post>[0]
      options: Parameters<typeof client.sapi.v1.giftcard.redeemCode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1GiftcardRedeemCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.giftcard.redeemCode.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.giftcard.redeemCode.post>[0]
        options: Parameters<typeof client.sapi.v1.giftcard.redeemCode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.giftcard.redeemCode.post>[0]
            options: Parameters<typeof client.sapi.v1.giftcard.redeemCode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.giftcard.redeemCode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1GiftcardVerifyKey(
  options: Parameters<typeof client.sapi.v1.giftcard.verify.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/giftcard/verify', keyArgs] as const
}

export function useGetSapiV1GiftcardVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.giftcard.verify.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1GiftcardVerifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.giftcard.verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1GiftcardVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.giftcard.verify.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1GiftcardVerifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.giftcard.verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1GiftcardCryptographyRsaPublicKeyKey(
  options: Parameters<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/giftcard/cryptography/rsa-public-key', keyArgs] as const
}

export function useGetSapiV1GiftcardCryptographyRsaPublicKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1GiftcardCryptographyRsaPublicKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.giftcard.cryptography['rsa-public-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1GiftcardCryptographyRsaPublicKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1GiftcardCryptographyRsaPublicKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.giftcard.cryptography['rsa-public-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1GiftcardBuyCodeKey() {
  return ['sapi', '/sapi/v1/giftcard/buyCode', 'POST'] as const
}

export function usePostSapiV1GiftcardBuyCode<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.giftcard.buyCode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.giftcard.buyCode.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.giftcard.buyCode.post>[0]
      options: Parameters<typeof client.sapi.v1.giftcard.buyCode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1GiftcardBuyCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.giftcard.buyCode.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.giftcard.buyCode.post>[0]
        options: Parameters<typeof client.sapi.v1.giftcard.buyCode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.giftcard.buyCode.post>[0]
            options: Parameters<typeof client.sapi.v1.giftcard.buyCode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.giftcard.buyCode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1GiftcardBuyCodeTokenLimitKey(
  options: Parameters<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/giftcard/buyCode/token-limit', keyArgs] as const
}

export function useGetSapiV1GiftcardBuyCodeTokenLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1GiftcardBuyCodeTokenLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.giftcard.buyCode['token-limit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1GiftcardBuyCodeTokenLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1GiftcardBuyCodeTokenLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.giftcard.buyCode['token-limit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LendingAutoInvestTargetAssetListKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/target-asset/list', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestTargetAssetList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestTargetAssetListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest']['target-asset'].list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestTargetAssetList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestTargetAssetListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest']['target-asset'].list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LendingAutoInvestTargetAssetRoiListKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/target-asset/roi/list', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestTargetAssetRoiList<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestTargetAssetRoiListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest']['target-asset'].roi.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestTargetAssetRoiList<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestTargetAssetRoiListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest']['target-asset'].roi.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LendingAutoInvestAllAssetKey(
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/all/asset', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestAllAsset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestAllAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].all.asset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestAllAsset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestAllAssetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].all.asset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LendingAutoInvestSourceAssetListKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/source-asset/list', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestSourceAssetList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestSourceAssetListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest']['source-asset'].list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestSourceAssetList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestSourceAssetListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest']['source-asset'].list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LendingAutoInvestPlanAddKey() {
  return ['sapi', '/sapi/v1/lending/auto-invest/plan/add', 'POST'] as const
}

export function usePostSapiV1LendingAutoInvestPlanAdd<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LendingAutoInvestPlanAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>[0]
        options: Parameters<
          (typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.lending['auto-invest'].plan.add.post(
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

export function getPostSapiV1LendingAutoInvestPlanEditKey() {
  return ['sapi', '/sapi/v1/lending/auto-invest/plan/edit', 'POST'] as const
}

export function usePostSapiV1LendingAutoInvestPlanEdit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LendingAutoInvestPlanEditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>[0]
        options: Parameters<
          (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.lending['auto-invest'].plan.edit.post(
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

export function getPostSapiV1LendingAutoInvestPlanEditStatusKey() {
  return ['sapi', '/sapi/v1/lending/auto-invest/plan/edit-status', 'POST'] as const
}

export function usePostSapiV1LendingAutoInvestPlanEditStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LendingAutoInvestPlanEditStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']
        >[0]
        options: Parameters<
          (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.lending['auto-invest'].plan[
          'edit-status'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSapiV1LendingAutoInvestPlanListKey(
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/plan/list', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestPlanList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestPlanListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].plan.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestPlanList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestPlanListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].plan.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LendingAutoInvestPlanIdKey(
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/plan/id', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestPlanIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].plan.id.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestPlanIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].plan.id.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LendingAutoInvestHistoryListKey(
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/history/list', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestHistoryList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestHistoryListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].history.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestHistoryList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestHistoryListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].history.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LendingAutoInvestIndexInfoKey(
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/index/info', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestIndexInfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestIndexInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].index.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestIndexInfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestIndexInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].index.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LendingAutoInvestIndexUserSummaryKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/index/user-summary', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestIndexUserSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestIndexUserSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].index['user-summary'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestIndexUserSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestIndexUserSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].index['user-summary'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LendingAutoInvestOneOffKey() {
  return ['sapi', '/sapi/v1/lending/auto-invest/one-off', 'POST'] as const
}

export function usePostSapiV1LendingAutoInvestOneOff<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LendingAutoInvestOneOffKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>[0]
            options: Parameters<
              (typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.lending['auto-invest']['one-off'].post(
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

export function getGetSapiV1LendingAutoInvestOneOffStatusKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/one-off/status', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestOneOffStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestOneOffStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest']['one-off'].status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestOneOffStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestOneOffStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest']['one-off'].status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1LendingAutoInvestRedeemKey() {
  return ['sapi', '/sapi/v1/lending/auto-invest/redeem', 'POST'] as const
}

export function usePostSapiV1LendingAutoInvestRedeem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1LendingAutoInvestRedeemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>[0]
        options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>[0]
            options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.lending['auto-invest'].redeem.post(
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

export function getGetSapiV1LendingAutoInvestRedeemHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/redeem/history', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestRedeemHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestRedeemHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].redeem.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestRedeemHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestRedeemHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].redeem.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1LendingAutoInvestRebalanceHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/rebalance/history', keyArgs] as const
}

export function useGetSapiV1LendingAutoInvestRebalanceHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestRebalanceHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].rebalance.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1LendingAutoInvestRebalanceHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1LendingAutoInvestRebalanceHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.lending['auto-invest'].rebalance.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV2EthStakingEthStakeKey() {
  return ['sapi', '/sapi/v2/eth-staking/eth/stake', 'POST'] as const
}

export function usePostSapiV2EthStakingEthStake<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>[0]
      options: Parameters<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV2EthStakingEthStakeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>[0]
        options: Parameters<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>[0]
            options: Parameters<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v2['eth-staking'].eth.stake.post(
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

export function getPostSapiV1EthStakingEthRedeemKey() {
  return ['sapi', '/sapi/v1/eth-staking/eth/redeem', 'POST'] as const
}

export function usePostSapiV1EthStakingEthRedeem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1EthStakingEthRedeemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>[0]
            options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['eth-staking'].eth.redeem.post(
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

export function getGetSapiV1EthStakingEthHistoryStakingHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/history/stakingHistory', keyArgs] as const
}

export function useGetSapiV1EthStakingEthHistoryStakingHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthHistoryStakingHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].eth.history.stakingHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1EthStakingEthHistoryStakingHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthHistoryStakingHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].eth.history.stakingHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1EthStakingEthHistoryRedemptionHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/history/redemptionHistory', keyArgs] as const
}

export function useGetSapiV1EthStakingEthHistoryRedemptionHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthHistoryRedemptionHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].eth.history.redemptionHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1EthStakingEthHistoryRedemptionHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthHistoryRedemptionHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].eth.history.redemptionHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1EthStakingEthHistoryRewardsHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/history/rewardsHistory', keyArgs] as const
}

export function useGetSapiV1EthStakingEthHistoryRewardsHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthHistoryRewardsHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].eth.history.rewardsHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1EthStakingEthHistoryRewardsHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthHistoryRewardsHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].eth.history.rewardsHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1EthStakingEthQuotaKey(
  options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/quota', keyArgs] as const
}

export function useGetSapiV1EthStakingEthQuota<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthQuotaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['eth-staking'].eth.quota.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1EthStakingEthQuota<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthQuotaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['eth-staking'].eth.quota.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1EthStakingEthHistoryRateHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/history/rateHistory', keyArgs] as const
}

export function useGetSapiV1EthStakingEthHistoryRateHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthHistoryRateHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].eth.history.rateHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1EthStakingEthHistoryRateHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthHistoryRateHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].eth.history.rateHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV2EthStakingAccountKey(
  options: Parameters<(typeof client.sapi.v2)['eth-staking']['account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/eth-staking/account', keyArgs] as const
}

export function useGetSapiV2EthStakingAccount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v2)['eth-staking']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2EthStakingAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2['eth-staking'].account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV2EthStakingAccount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v2)['eth-staking']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV2EthStakingAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v2['eth-staking'].account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1EthStakingWbethWrapKey() {
  return ['sapi', '/sapi/v1/eth-staking/wbeth/wrap', 'POST'] as const
}

export function usePostSapiV1EthStakingWbethWrap<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1EthStakingWbethWrapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>[0]
            options: Parameters<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['eth-staking'].wbeth.wrap.post(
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

export function getGetSapiV1EthStakingWbethHistoryWrapHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/wbeth/history/wrapHistory', keyArgs] as const
}

export function useGetSapiV1EthStakingWbethHistoryWrapHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingWbethHistoryWrapHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].wbeth.history.wrapHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1EthStakingWbethHistoryWrapHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingWbethHistoryWrapHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].wbeth.history.wrapHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1EthStakingWbethHistoryUnwrapHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/wbeth/history/unwrapHistory', keyArgs] as const
}

export function useGetSapiV1EthStakingWbethHistoryUnwrapHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingWbethHistoryUnwrapHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].wbeth.history.unwrapHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1EthStakingWbethHistoryUnwrapHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingWbethHistoryUnwrapHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].wbeth.history.unwrapHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1EthStakingEthHistoryWbethRewardsHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/history/wbethRewardsHistory', keyArgs] as const
}

export function useGetSapiV1EthStakingEthHistoryWbethRewardsHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthHistoryWbethRewardsHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].eth.history.wbethRewardsHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1EthStakingEthHistoryWbethRewardsHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1EthStakingEthHistoryWbethRewardsHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['eth-staking'].eth.history.wbethRewardsHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1CopyTradingFuturesUserStatusKey(
  options: Parameters<typeof client.sapi.v1.copyTrading.futures.userStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/copyTrading/futures/userStatus', keyArgs] as const
}

export function useGetSapiV1CopyTradingFuturesUserStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.copyTrading.futures.userStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CopyTradingFuturesUserStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.copyTrading.futures.userStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1CopyTradingFuturesUserStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.copyTrading.futures.userStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CopyTradingFuturesUserStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.copyTrading.futures.userStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1CopyTradingFuturesLeadSymbolKey(
  options: Parameters<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/copyTrading/futures/leadSymbol', keyArgs] as const
}

export function useGetSapiV1CopyTradingFuturesLeadSymbol<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CopyTradingFuturesLeadSymbolKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.copyTrading.futures.leadSymbol.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1CopyTradingFuturesLeadSymbol<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1CopyTradingFuturesLeadSymbolKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1.copyTrading.futures.leadSymbol.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnFlexibleListKey(
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/list', keyArgs] as const
}

export function useGetSapiV1SimpleEarnFlexibleList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['simple-earn'].flexible.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnFlexibleList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['simple-earn'].flexible.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnLockedListKey(
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/list', keyArgs] as const
}

export function useGetSapiV1SimpleEarnLockedList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['simple-earn'].locked.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnLockedList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['simple-earn'].locked.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1SimpleEarnFlexibleSubscribeKey() {
  return ['sapi', '/sapi/v1/simple-earn/flexible/subscribe', 'POST'] as const
}

export function usePostSapiV1SimpleEarnFlexibleSubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']>[0]
      options: Parameters<
        (typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SimpleEarnFlexibleSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']
        >[0]
        options: Parameters<
          (typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['simple-earn'].flexible.subscribe.post(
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

export function getPostSapiV1SimpleEarnLockedSubscribeKey() {
  return ['sapi', '/sapi/v1/simple-earn/locked/subscribe', 'POST'] as const
}

export function usePostSapiV1SimpleEarnLockedSubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SimpleEarnLockedSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>[0]
        options: Parameters<
          (typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['simple-earn'].locked.subscribe.post(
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

export function getPostSapiV1SimpleEarnFlexibleRedeemKey() {
  return ['sapi', '/sapi/v1/simple-earn/flexible/redeem', 'POST'] as const
}

export function usePostSapiV1SimpleEarnFlexibleRedeem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SimpleEarnFlexibleRedeemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['simple-earn'].flexible.redeem.post(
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

export function getPostSapiV1SimpleEarnLockedRedeemKey() {
  return ['sapi', '/sapi/v1/simple-earn/locked/redeem', 'POST'] as const
}

export function usePostSapiV1SimpleEarnLockedRedeem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SimpleEarnLockedRedeemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>[0]
        options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>[0]
            options: Parameters<
              (typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['simple-earn'].locked.redeem.post(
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

export function getGetSapiV1SimpleEarnFlexiblePositionKey(
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/position', keyArgs] as const
}

export function useGetSapiV1SimpleEarnFlexiblePosition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexiblePositionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.position.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnFlexiblePosition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexiblePositionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.position.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnLockedPositionKey(
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/position', keyArgs] as const
}

export function useGetSapiV1SimpleEarnLockedPosition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedPositionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.position.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnLockedPosition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedPositionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.position.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnAccountKey(
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/account', keyArgs] as const
}

export function useGetSapiV1SimpleEarnAccount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['simple-earn'].account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnAccount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['account']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1['simple-earn'].account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnFlexibleHistorySubscriptionRecordKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/history/subscriptionRecord', keyArgs] as const
}

export function useGetSapiV1SimpleEarnFlexibleHistorySubscriptionRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleHistorySubscriptionRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.history.subscriptionRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnFlexibleHistorySubscriptionRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleHistorySubscriptionRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.history.subscriptionRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnLockedHistorySubscriptionRecordKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/history/subscriptionRecord', keyArgs] as const
}

export function useGetSapiV1SimpleEarnLockedHistorySubscriptionRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedHistorySubscriptionRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.history.subscriptionRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnLockedHistorySubscriptionRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedHistorySubscriptionRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.history.subscriptionRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnFlexibleHistoryRedemptionRecordKey(
  options?: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/history/redemptionRecord', keyArgs] as const
}

export function useGetSapiV1SimpleEarnFlexibleHistoryRedemptionRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleHistoryRedemptionRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.history.redemptionRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnFlexibleHistoryRedemptionRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleHistoryRedemptionRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.history.redemptionRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnLockedHistoryRedemptionRecordKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/history/redemptionRecord', keyArgs] as const
}

export function useGetSapiV1SimpleEarnLockedHistoryRedemptionRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedHistoryRedemptionRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.history.redemptionRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnLockedHistoryRedemptionRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedHistoryRedemptionRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.history.redemptionRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnFlexibleHistoryRewardsRecordKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/history/rewardsRecord', keyArgs] as const
}

export function useGetSapiV1SimpleEarnFlexibleHistoryRewardsRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleHistoryRewardsRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.history.rewardsRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnFlexibleHistoryRewardsRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleHistoryRewardsRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.history.rewardsRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnLockedHistoryRewardsRecordKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/history/rewardsRecord', keyArgs] as const
}

export function useGetSapiV1SimpleEarnLockedHistoryRewardsRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedHistoryRewardsRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.history.rewardsRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnLockedHistoryRewardsRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedHistoryRewardsRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.history.rewardsRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1SimpleEarnFlexibleSetAutoSubscribeKey() {
  return ['sapi', '/sapi/v1/simple-earn/flexible/setAutoSubscribe', 'POST'] as const
}

export function usePostSapiV1SimpleEarnFlexibleSetAutoSubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SimpleEarnFlexibleSetAutoSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']
        >[0]
        options: Parameters<
          (typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['simple-earn'].flexible.setAutoSubscribe.post(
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

export function getPostSapiV1SimpleEarnLockedSetAutoSubscribeKey() {
  return ['sapi', '/sapi/v1/simple-earn/locked/setAutoSubscribe', 'POST'] as const
}

export function usePostSapiV1SimpleEarnLockedSetAutoSubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1SimpleEarnLockedSetAutoSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']
        >[0]
        options: Parameters<
          (typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1['simple-earn'].locked.setAutoSubscribe.post(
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

export function getGetSapiV1SimpleEarnFlexiblePersonalLeftQuotaKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/personalLeftQuota', keyArgs] as const
}

export function useGetSapiV1SimpleEarnFlexiblePersonalLeftQuota<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexiblePersonalLeftQuotaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.personalLeftQuota.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnFlexiblePersonalLeftQuota<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexiblePersonalLeftQuotaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.personalLeftQuota.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnLockedPersonalLeftQuotaKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/personalLeftQuota', keyArgs] as const
}

export function useGetSapiV1SimpleEarnLockedPersonalLeftQuota<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedPersonalLeftQuotaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.personalLeftQuota.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnLockedPersonalLeftQuota<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedPersonalLeftQuotaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.personalLeftQuota.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnFlexibleSubscriptionPreviewKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/subscriptionPreview', keyArgs] as const
}

export function useGetSapiV1SimpleEarnFlexibleSubscriptionPreview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleSubscriptionPreviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.subscriptionPreview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnFlexibleSubscriptionPreview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleSubscriptionPreviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.subscriptionPreview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnLockedSubscriptionPreviewKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/subscriptionPreview', keyArgs] as const
}

export function useGetSapiV1SimpleEarnLockedSubscriptionPreview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedSubscriptionPreviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.subscriptionPreview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnLockedSubscriptionPreview<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedSubscriptionPreviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.subscriptionPreview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnLockedSetRedeemOptionKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/setRedeemOption', keyArgs] as const
}

export function useGetSapiV1SimpleEarnLockedSetRedeemOption<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedSetRedeemOptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.setRedeemOption.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnLockedSetRedeemOption<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnLockedSetRedeemOptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].locked.setRedeemOption.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnFlexibleHistoryRateHistoryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/history/rateHistory', keyArgs] as const
}

export function useGetSapiV1SimpleEarnFlexibleHistoryRateHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleHistoryRateHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.history.rateHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnFlexibleHistoryRateHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleHistoryRateHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.history.rateHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1SimpleEarnFlexibleHistoryCollateralRecordKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/history/collateralRecord', keyArgs] as const
}

export function useGetSapiV1SimpleEarnFlexibleHistoryCollateralRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleHistoryCollateralRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.history.collateralRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1SimpleEarnFlexibleHistoryCollateralRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1SimpleEarnFlexibleHistoryCollateralRecordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sapi.v1['simple-earn'].flexible.history.collateralRecord.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1DciProductListKey(
  options: Parameters<typeof client.sapi.v1.dci.product.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/dci/product/list', keyArgs] as const
}

export function useGetSapiV1DciProductList<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.dci.product.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1DciProductListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.dci.product.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1DciProductList<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.dci.product.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1DciProductListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.dci.product.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1DciProductSubscribeKey() {
  return ['sapi', '/sapi/v1/dci/product/subscribe', 'POST'] as const
}

export function usePostSapiV1DciProductSubscribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.subscribe.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.dci.product.subscribe.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sapi.v1.dci.product.subscribe.post>[0]
      options: Parameters<typeof client.sapi.v1.dci.product.subscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1DciProductSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.dci.product.subscribe.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sapi.v1.dci.product.subscribe.post>[0]
        options: Parameters<typeof client.sapi.v1.dci.product.subscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sapi.v1.dci.product.subscribe.post>[0]
            options: Parameters<typeof client.sapi.v1.dci.product.subscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.dci.product.subscribe.post(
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

export function getGetSapiV1DciProductPositionsKey(
  options: Parameters<typeof client.sapi.v1.dci.product.positions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/dci/product/positions', keyArgs] as const
}

export function useGetSapiV1DciProductPositions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.dci.product.positions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1DciProductPositionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.dci.product.positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1DciProductPositions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.dci.product.positions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1DciProductPositionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.dci.product.positions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSapiV1DciProductAccountsKey(
  options: Parameters<typeof client.sapi.v1.dci.product.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/dci/product/accounts', keyArgs] as const
}

export function useGetSapiV1DciProductAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.dci.product.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1DciProductAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.dci.product.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSapiV1DciProductAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sapi.v1.dci.product.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSapiV1DciProductAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sapi.v1.dci.product.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSapiV1DciProductAutoCompoundEditStatusKey() {
  return ['sapi', '/sapi/v1/dci/product/auto_compound/edit-status', 'POST'] as const
}

export function usePostSapiV1DciProductAutoCompoundEditStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']>[0]
      options: Parameters<
        (typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSapiV1DciProductAutoCompoundEditStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']
        >[0]
        options: Parameters<
          (typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']
            >[0]
            options: Parameters<
              (typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sapi.v1.dci.product.auto_compound['edit-status'].post(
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
