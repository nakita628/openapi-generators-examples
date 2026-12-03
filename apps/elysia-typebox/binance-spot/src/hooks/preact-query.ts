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

export function getApiKey() {
  return ['api'] as const
}

export function getSapiKey() {
  return ['sapi'] as const
}

export function getApiV3PingQueryKey() {
  return ['api', '/api/v3/ping'] as const
}

export function getApiV3PingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3PingQueryKey>
  >({
    queryKey: getApiV3PingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Ping<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3PingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3PingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Ping<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3PingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3PingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3TimeQueryKey() {
  return ['api', '/api/v3/time'] as const
}

export function getApiV3TimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.time.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.time.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.time.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3TimeQueryKey>
  >({
    queryKey: getApiV3TimeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.time.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Time<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.time.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.time.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.time.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3TimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Time<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.time.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.time.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.time.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3TimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ExchangeInfoQueryKey(
  options?: Parameters<typeof client.api.v3.exchangeInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/exchangeInfo', keyArgs] as const
}

export function getApiV3ExchangeInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.exchangeInfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ExchangeInfoQueryKey>
  >({
    queryKey: getApiV3ExchangeInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.exchangeInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ExchangeInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ExchangeInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.exchangeInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ExchangeInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ExchangeInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.exchangeInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ExchangeInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.exchangeInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ExchangeInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3DepthQueryKey(options: Parameters<typeof client.api.v3.depth.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/depth', keyArgs] as const
}

export function getApiV3DepthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.depth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.depth.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.depth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.depth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3DepthQueryKey>
  >({
    queryKey: getApiV3DepthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.depth.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Depth<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.depth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.depth.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.depth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DepthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.depth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3DepthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Depth<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.depth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.depth.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.depth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DepthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.depth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3DepthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3TradesQueryKey(options: Parameters<typeof client.api.v3.trades.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/trades', keyArgs] as const
}

export function getApiV3TradesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.trades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.trades.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.trades.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.trades.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3TradesQueryKey>
  >({
    queryKey: getApiV3TradesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.trades.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Trades<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.trades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.trades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.trades.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.trades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3TradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Trades<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.trades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.trades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.trades.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.trades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3TradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3HistoricalTradesQueryKey(
  options: Parameters<typeof client.api.v3.historicalTrades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/historicalTrades', keyArgs] as const
}

export function getApiV3HistoricalTradesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.historicalTrades.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3HistoricalTradesQueryKey>
  >({
    queryKey: getApiV3HistoricalTradesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.historicalTrades.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3HistoricalTrades<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3HistoricalTradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.historicalTrades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3HistoricalTradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3HistoricalTrades<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.historicalTrades.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3HistoricalTradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.historicalTrades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3HistoricalTradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3AggTradesQueryKey(
  options: Parameters<typeof client.api.v3.aggTrades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/aggTrades', keyArgs] as const
}

export function getApiV3AggTradesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.aggTrades.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AggTradesQueryKey>
  >({
    queryKey: getApiV3AggTradesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.aggTrades.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3AggTrades<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AggTradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.aggTrades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3AggTradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3AggTrades<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.aggTrades.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AggTradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.aggTrades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3AggTradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3KlinesQueryKey(options: Parameters<typeof client.api.v3.klines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/klines', keyArgs] as const
}

export function getApiV3KlinesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.klines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.klines.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.klines.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.klines.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3KlinesQueryKey>
  >({
    queryKey: getApiV3KlinesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.klines.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Klines<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.klines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.klines.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.klines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3KlinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.klines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3KlinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Klines<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.klines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.klines.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.klines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3KlinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.klines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3KlinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3UiKlinesQueryKey(
  options: Parameters<typeof client.api.v3.uiKlines.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/uiKlines', keyArgs] as const
}

export function getApiV3UiKlinesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.uiKlines.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3UiKlinesQueryKey>
  >({
    queryKey: getApiV3UiKlinesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.uiKlines.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3UiKlines<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3UiKlinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.uiKlines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3UiKlinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3UiKlines<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.uiKlines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3UiKlinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.uiKlines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3UiKlinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3AvgPriceQueryKey(
  options: Parameters<typeof client.api.v3.avgPrice.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/avgPrice', keyArgs] as const
}

export function getApiV3AvgPriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.avgPrice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AvgPriceQueryKey>
  >({
    queryKey: getApiV3AvgPriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.avgPrice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3AvgPrice<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AvgPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.avgPrice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3AvgPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3AvgPrice<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.avgPrice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AvgPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.avgPrice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3AvgPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3Ticker24hrQueryKey(
  options?: Parameters<(typeof client.api.v3.ticker)['24hr']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/ticker/24hr', keyArgs] as const
}

export function getApiV3Ticker24hrQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v3.ticker)['24hr']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3Ticker24hrQueryKey>
  >({
    queryKey: getApiV3Ticker24hrQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.ticker['24hr'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Ticker24hr<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3Ticker24hrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v3.ticker)['24hr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3Ticker24hrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Ticker24hr<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v3.ticker)['24hr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3Ticker24hrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v3.ticker)['24hr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3Ticker24hrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3TickerTradingDayQueryKey(
  options?: Parameters<typeof client.api.v3.ticker.tradingDay.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/ticker/tradingDay', keyArgs] as const
}

export function getApiV3TickerTradingDayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.ticker.tradingDay.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3TickerTradingDayQueryKey>
  >({
    queryKey: getApiV3TickerTradingDayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.ticker.tradingDay.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3TickerTradingDay<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TickerTradingDayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.ticker.tradingDay.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3TickerTradingDayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3TickerTradingDay<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.ticker.tradingDay.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TickerTradingDayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.ticker.tradingDay.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3TickerTradingDayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3TickerPriceQueryKey(
  options?: Parameters<typeof client.api.v3.ticker.price.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/ticker/price', keyArgs] as const
}

export function getApiV3TickerPriceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.ticker.price.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3TickerPriceQueryKey>
  >({
    queryKey: getApiV3TickerPriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.ticker.price.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3TickerPrice<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TickerPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.ticker.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3TickerPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3TickerPrice<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.ticker.price.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TickerPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.ticker.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3TickerPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3TickerBookTickerQueryKey(
  options?: Parameters<typeof client.api.v3.ticker.bookTicker.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/ticker/bookTicker', keyArgs] as const
}

export function getApiV3TickerBookTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.ticker.bookTicker.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3TickerBookTickerQueryKey>
  >({
    queryKey: getApiV3TickerBookTickerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.ticker.bookTicker.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3TickerBookTicker<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TickerBookTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.ticker.bookTicker.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3TickerBookTickerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3TickerBookTicker<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.ticker.bookTicker.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TickerBookTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.ticker.bookTicker.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3TickerBookTickerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3TickerQueryKey(options?: Parameters<typeof client.api.v3.ticker.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/ticker', keyArgs] as const
}

export function getApiV3TickerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.ticker.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.ticker.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.ticker.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3TickerQueryKey>
  >({
    queryKey: getApiV3TickerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.ticker.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Ticker<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.ticker.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.ticker.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.ticker.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3TickerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Ticker<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.ticker.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.ticker.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.ticker.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.ticker.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3TickerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3OrderTestMutationKey() {
  return ['api', '/api/v3/order/test', 'POST'] as const
}

export function getPostApiV3OrderTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.order.test.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.order.test.post>[0]
      options: Parameters<typeof client.api.v3.order.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3OrderTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.order.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3OrderTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.order.test.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.order.test.post>[0]
          options: Parameters<typeof client.api.v3.order.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3OrderTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3OrderQueryKey(options: Parameters<typeof client.api.v3.order.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/order', keyArgs] as const
}

export function getApiV3OrderQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.order.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.order.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.order.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3OrderQueryKey>
  >({
    queryKey: getApiV3OrderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.order.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Order<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.order.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.order.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3OrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.order.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3OrderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Order<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.order.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.order.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3OrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.order.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3OrderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3OrderMutationKey() {
  return ['api', '/api/v3/order', 'POST'] as const
}

export function getPostApiV3OrderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.order.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.order.post>[0]
      options: Parameters<typeof client.api.v3.order.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3OrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.order.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Order<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.order.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.order.post>[0]
          options: Parameters<typeof client.api.v3.order.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3OrderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3OrderMutationKey() {
  return ['api', '/api/v3/order', 'DELETE'] as const
}

export function getDeleteApiV3OrderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.order.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.order.delete>[0]
      options: Parameters<typeof client.api.v3.order.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3OrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.order.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3Order<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.order.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.order.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.order.delete>[0]
          options: Parameters<typeof client.api.v3.order.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3OrderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3OrderCancelReplaceMutationKey() {
  return ['api', '/api/v3/order/cancelReplace', 'POST'] as const
}

export function getPostApiV3OrderCancelReplaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.order.cancelReplace.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.order.cancelReplace.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.order.cancelReplace.post>[0]
      options: Parameters<typeof client.api.v3.order.cancelReplace.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3OrderCancelReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.order.cancelReplace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3OrderCancelReplace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.order.cancelReplace.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.order.cancelReplace.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.order.cancelReplace.post>[0]
          options: Parameters<typeof client.api.v3.order.cancelReplace.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3OrderCancelReplaceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3OpenOrdersQueryKey(
  options: Parameters<typeof client.api.v3.openOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/openOrders', keyArgs] as const
}

export function getApiV3OpenOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.openOrders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3OpenOrdersQueryKey>
  >({
    queryKey: getApiV3OpenOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.openOrders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3OpenOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3OpenOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.openOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3OpenOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3OpenOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.openOrders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3OpenOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.openOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3OpenOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV3OpenOrdersMutationKey() {
  return ['api', '/api/v3/openOrders', 'DELETE'] as const
}

export function getDeleteApiV3OpenOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrders.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.openOrders.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.openOrders.delete>[0]
      options: Parameters<typeof client.api.v3.openOrders.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3OpenOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.openOrders.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3OpenOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrders.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.openOrders.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.openOrders.delete>[0]
          options: Parameters<typeof client.api.v3.openOrders.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3OpenOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AllOrdersQueryKey(
  options: Parameters<typeof client.api.v3.allOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/allOrders', keyArgs] as const
}

export function getApiV3AllOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.allOrders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AllOrdersQueryKey>
  >({
    queryKey: getApiV3AllOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.allOrders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3AllOrders<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AllOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.allOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3AllOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3AllOrders<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.allOrders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AllOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.allOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3AllOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3OrderListOcoMutationKey() {
  return ['api', '/api/v3/orderList/oco', 'POST'] as const
}

export function getPostApiV3OrderListOcoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.oco.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.orderList.oco.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.orderList.oco.post>[0]
      options: Parameters<typeof client.api.v3.orderList.oco.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3OrderListOcoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.orderList.oco.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3OrderListOco<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.oco.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.orderList.oco.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.orderList.oco.post>[0]
          options: Parameters<typeof client.api.v3.orderList.oco.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3OrderListOcoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3OrderListOtoMutationKey() {
  return ['api', '/api/v3/orderList/oto', 'POST'] as const
}

export function getPostApiV3OrderListOtoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.oto.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.orderList.oto.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.orderList.oto.post>[0]
      options: Parameters<typeof client.api.v3.orderList.oto.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3OrderListOtoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.orderList.oto.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3OrderListOto<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.oto.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.orderList.oto.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.orderList.oto.post>[0]
          options: Parameters<typeof client.api.v3.orderList.oto.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3OrderListOtoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3OrderListOtocoMutationKey() {
  return ['api', '/api/v3/orderList/otoco', 'POST'] as const
}

export function getPostApiV3OrderListOtocoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.otoco.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.orderList.otoco.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.orderList.otoco.post>[0]
      options: Parameters<typeof client.api.v3.orderList.otoco.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3OrderListOtocoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.orderList.otoco.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3OrderListOtoco<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.otoco.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.orderList.otoco.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.orderList.otoco.post>[0]
          options: Parameters<typeof client.api.v3.orderList.otoco.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3OrderListOtocoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3OrderListQueryKey(
  options: Parameters<typeof client.api.v3.orderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/orderList', keyArgs] as const
}

export function getApiV3OrderListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.orderList.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.orderList.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.orderList.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3OrderListQueryKey>
  >({
    queryKey: getApiV3OrderListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.orderList.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3OrderList<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.orderList.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.orderList.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3OrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.orderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3OrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3OrderList<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.orderList.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.orderList.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3OrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.orderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3OrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV3OrderListMutationKey() {
  return ['api', '/api/v3/orderList', 'DELETE'] as const
}

export function getDeleteApiV3OrderListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.orderList.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.orderList.delete>[0]
      options: Parameters<typeof client.api.v3.orderList.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3OrderListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.orderList.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3OrderList<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.orderList.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.orderList.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.orderList.delete>[0]
          options: Parameters<typeof client.api.v3.orderList.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3OrderListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AllOrderListQueryKey(
  options: Parameters<typeof client.api.v3.allOrderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/allOrderList', keyArgs] as const
}

export function getApiV3AllOrderListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.allOrderList.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AllOrderListQueryKey>
  >({
    queryKey: getApiV3AllOrderListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.allOrderList.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3AllOrderList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AllOrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.allOrderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3AllOrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3AllOrderList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.allOrderList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AllOrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.allOrderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3AllOrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3OpenOrderListQueryKey(
  options: Parameters<typeof client.api.v3.openOrderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/openOrderList', keyArgs] as const
}

export function getApiV3OpenOrderListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.openOrderList.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3OpenOrderListQueryKey>
  >({
    queryKey: getApiV3OpenOrderListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.openOrderList.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3OpenOrderList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3OpenOrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.openOrderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3OpenOrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3OpenOrderList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.openOrderList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3OpenOrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.openOrderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3OpenOrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3SorOrderMutationKey() {
  return ['api', '/api/v3/sor/order', 'POST'] as const
}

export function getPostApiV3SorOrderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.sor.order.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.sor.order.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.sor.order.post>[0]
      options: Parameters<typeof client.api.v3.sor.order.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SorOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.sor.order.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3SorOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.sor.order.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.sor.order.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.sor.order.post>[0]
          options: Parameters<typeof client.api.v3.sor.order.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SorOrderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3SorOrderTestMutationKey() {
  return ['api', '/api/v3/sor/order/test', 'POST'] as const
}

export function getPostApiV3SorOrderTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.sor.order.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.sor.order.test.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.sor.order.test.post>[0]
      options: Parameters<typeof client.api.v3.sor.order.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SorOrderTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.sor.order.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3SorOrderTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.sor.order.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.sor.order.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.sor.order.test.post>[0]
          options: Parameters<typeof client.api.v3.sor.order.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SorOrderTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AccountQueryKey(options: Parameters<typeof client.api.v3.account.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/account', keyArgs] as const
}

export function getApiV3AccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.account.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AccountQueryKey>
  >({
    queryKey: getApiV3AccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Account<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.account.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3AccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Account<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.account.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3AccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3MyTradesQueryKey(
  options: Parameters<typeof client.api.v3.myTrades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/myTrades', keyArgs] as const
}

export function getApiV3MyTradesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.myTrades.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MyTradesQueryKey>
  >({
    queryKey: getApiV3MyTradesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.myTrades.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MyTrades<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MyTradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.myTrades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3MyTradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3MyTrades<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.myTrades.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MyTradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.myTrades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3MyTradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3RateLimitOrderQueryKey(
  options: Parameters<typeof client.api.v3.rateLimit.order.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/rateLimit/order', keyArgs] as const
}

export function getApiV3RateLimitOrderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.rateLimit.order.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3RateLimitOrderQueryKey>
  >({
    queryKey: getApiV3RateLimitOrderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.rateLimit.order.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3RateLimitOrder<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RateLimitOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.rateLimit.order.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3RateLimitOrderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3RateLimitOrder<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.rateLimit.order.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RateLimitOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.rateLimit.order.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3RateLimitOrderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3MyPreventedMatchesQueryKey(
  options: Parameters<typeof client.api.v3.myPreventedMatches.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/myPreventedMatches', keyArgs] as const
}

export function getApiV3MyPreventedMatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.myPreventedMatches.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MyPreventedMatchesQueryKey>
  >({
    queryKey: getApiV3MyPreventedMatchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.myPreventedMatches.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MyPreventedMatches<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MyPreventedMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.myPreventedMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3MyPreventedMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3MyPreventedMatches<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.myPreventedMatches.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MyPreventedMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.myPreventedMatches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3MyPreventedMatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3MyAllocationsQueryKey(
  options: Parameters<typeof client.api.v3.myAllocations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/myAllocations', keyArgs] as const
}

export function getApiV3MyAllocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.myAllocations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MyAllocationsQueryKey>
  >({
    queryKey: getApiV3MyAllocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.myAllocations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MyAllocations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MyAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.myAllocations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3MyAllocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3MyAllocations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.myAllocations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MyAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.myAllocations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3MyAllocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3AccountCommissionQueryKey(
  options: Parameters<typeof client.api.v3.account.commission.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/account/commission', keyArgs] as const
}

export function getApiV3AccountCommissionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.account.commission.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.account.commission.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.account.commission.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.account.commission.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AccountCommissionQueryKey>
  >({
    queryKey: getApiV3AccountCommissionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.account.commission.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3AccountCommission<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.account.commission.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.account.commission.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.account.commission.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AccountCommissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.account.commission.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3AccountCommissionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3AccountCommission<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.account.commission.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.account.commission.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.account.commission.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AccountCommissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.account.commission.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3AccountCommissionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginBorrowRepayQueryKey(
  options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/borrow-repay', keyArgs] as const
}

export function getSapiV1MarginBorrowRepayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginBorrowRepayQueryKey>
  >({
    queryKey: getSapiV1MarginBorrowRepayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin['borrow-repay'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginBorrowRepay<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginBorrowRepayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginBorrowRepayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginBorrowRepay<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginBorrowRepayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginBorrowRepayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1MarginBorrowRepayMutationKey() {
  return ['sapi', '/sapi/v1/margin/borrow-repay', 'POST'] as const
}

export function getPostSapiV1MarginBorrowRepayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1MarginBorrowRepayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin['borrow-repay'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1MarginBorrowRepay<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['borrow-repay']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.margin)['borrow-repay']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1MarginBorrowRepayMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1MarginTransferQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.transfer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/transfer', keyArgs] as const
}

export function getSapiV1MarginTransferQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.margin.transfer.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginTransferQueryKey>
  >({
    queryKey: getSapiV1MarginTransferQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.transfer.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginTransfer<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginTransferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.transfer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginTransferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginTransfer<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.transfer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginTransferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.transfer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginTransferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginAllAssetsQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.allAssets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/allAssets', keyArgs] as const
}

export function getSapiV1MarginAllAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.margin.allAssets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginAllAssetsQueryKey>
  >({
    queryKey: getSapiV1MarginAllAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.allAssets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginAllAssets<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAllAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.allAssets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginAllAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginAllAssets<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.allAssets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAllAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.allAssets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginAllAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginAllPairsQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.allPairs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/allPairs', keyArgs] as const
}

export function getSapiV1MarginAllPairsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.margin.allPairs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginAllPairsQueryKey>
  >({
    queryKey: getSapiV1MarginAllPairsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.allPairs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginAllPairs<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAllPairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.allPairs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginAllPairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginAllPairs<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.allPairs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAllPairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.allPairs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginAllPairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginPriceIndexQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.priceIndex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/priceIndex', keyArgs] as const
}

export function getSapiV1MarginPriceIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.margin.priceIndex.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginPriceIndexQueryKey>
  >({
    queryKey: getSapiV1MarginPriceIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.priceIndex.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginPriceIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginPriceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.priceIndex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginPriceIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginPriceIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.priceIndex.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginPriceIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.priceIndex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginPriceIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginOrderQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.order.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/order', keyArgs] as const
}

export function getSapiV1MarginOrderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.margin.order.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginOrderQueryKey>
  >({
    queryKey: getSapiV1MarginOrderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.order.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginOrder<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.order.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginOrderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginOrder<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.order.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.order.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginOrderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1MarginOrderMutationKey() {
  return ['sapi', '/sapi/v1/margin/order', 'POST'] as const
}

export function getPostSapiV1MarginOrderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.margin.order.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.margin.order.post>[0]
      options: Parameters<typeof client.sapi.v1.margin.order.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1MarginOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin.order.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1MarginOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.order.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.margin.order.post>[0]
          options: Parameters<typeof client.sapi.v1.margin.order.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1MarginOrderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSapiV1MarginOrderMutationKey() {
  return ['sapi', '/sapi/v1/margin/order', 'DELETE'] as const
}

export function getDeleteSapiV1MarginOrderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.order.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.margin.order.delete>[0]
      options: Parameters<typeof client.sapi.v1.margin.order.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSapiV1MarginOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin.order.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSapiV1MarginOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.order.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.margin.order.delete>[0]
          options: Parameters<typeof client.sapi.v1.margin.order.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSapiV1MarginOrderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1MarginInterestHistoryQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.interestHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/interestHistory', keyArgs] as const
}

export function getSapiV1MarginInterestHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.interestHistory.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginInterestHistoryQueryKey>
  >({
    queryKey: getSapiV1MarginInterestHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.interestHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginInterestHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginInterestHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.interestHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginInterestHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginInterestHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.interestHistory.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginInterestHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.interestHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginInterestHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginForceLiquidationRecQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.forceLiquidationRec.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/forceLiquidationRec', keyArgs] as const
}

export function getSapiV1MarginForceLiquidationRecQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.forceLiquidationRec.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginForceLiquidationRecQueryKey>
  >({
    queryKey: getSapiV1MarginForceLiquidationRecQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.forceLiquidationRec.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginForceLiquidationRec<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginForceLiquidationRecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.forceLiquidationRec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginForceLiquidationRecQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginForceLiquidationRec<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.forceLiquidationRec.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginForceLiquidationRecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.forceLiquidationRec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginForceLiquidationRecQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginAccountQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/account', keyArgs] as const
}

export function getSapiV1MarginAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.margin.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginAccountQueryKey>
  >({
    queryKey: getSapiV1MarginAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginOpenOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.openOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/openOrders', keyArgs] as const
}

export function getSapiV1MarginOpenOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.margin.openOrders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginOpenOrdersQueryKey>
  >({
    queryKey: getSapiV1MarginOpenOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.openOrders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginOpenOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginOpenOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.openOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginOpenOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginOpenOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginOpenOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.openOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginOpenOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSapiV1MarginOpenOrdersMutationKey() {
  return ['sapi', '/sapi/v1/margin/openOrders', 'DELETE'] as const
}

export function getDeleteSapiV1MarginOpenOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.margin.openOrders.delete>[0]
      options: Parameters<typeof client.sapi.v1.margin.openOrders.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSapiV1MarginOpenOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin.openOrders.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSapiV1MarginOpenOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.openOrders.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.margin.openOrders.delete>[0]
          options: Parameters<typeof client.sapi.v1.margin.openOrders.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSapiV1MarginOpenOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1MarginAllOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.allOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/allOrders', keyArgs] as const
}

export function getSapiV1MarginAllOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.margin.allOrders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginAllOrdersQueryKey>
  >({
    queryKey: getSapiV1MarginAllOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.allOrders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginAllOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAllOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.allOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginAllOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginAllOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.allOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAllOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.allOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginAllOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1MarginOrderOcoMutationKey() {
  return ['sapi', '/sapi/v1/margin/order/oco', 'POST'] as const
}

export function getPostSapiV1MarginOrderOcoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.oco.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.order.oco.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.margin.order.oco.post>[0]
      options: Parameters<typeof client.sapi.v1.margin.order.oco.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1MarginOrderOcoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin.order.oco.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1MarginOrderOco<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.oco.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.order.oco.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.margin.order.oco.post>[0]
          options: Parameters<typeof client.sapi.v1.margin.order.oco.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1MarginOrderOcoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1MarginOrderListQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.orderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/orderList', keyArgs] as const
}

export function getSapiV1MarginOrderListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.margin.orderList.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginOrderListQueryKey>
  >({
    queryKey: getSapiV1MarginOrderListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.orderList.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginOrderList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginOrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.orderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginOrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginOrderList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginOrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.orderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginOrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSapiV1MarginOrderListMutationKey() {
  return ['sapi', '/sapi/v1/margin/orderList', 'DELETE'] as const
}

export function getDeleteSapiV1MarginOrderListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.margin.orderList.delete>[0]
      options: Parameters<typeof client.sapi.v1.margin.orderList.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSapiV1MarginOrderListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin.orderList.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSapiV1MarginOrderList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.orderList.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.margin.orderList.delete>[0]
          options: Parameters<typeof client.sapi.v1.margin.orderList.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSapiV1MarginOrderListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1MarginAllOrderListQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.allOrderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/allOrderList', keyArgs] as const
}

export function getSapiV1MarginAllOrderListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.allOrderList.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginAllOrderListQueryKey>
  >({
    queryKey: getSapiV1MarginAllOrderListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.allOrderList.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginAllOrderList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAllOrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.allOrderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginAllOrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginAllOrderList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.allOrderList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAllOrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.allOrderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginAllOrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginOpenOrderListQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.openOrderList.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/openOrderList', keyArgs] as const
}

export function getSapiV1MarginOpenOrderListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.openOrderList.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginOpenOrderListQueryKey>
  >({
    queryKey: getSapiV1MarginOpenOrderListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.openOrderList.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginOpenOrderList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginOpenOrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.openOrderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginOpenOrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginOpenOrderList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.openOrderList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginOpenOrderListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.openOrderList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginOpenOrderListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginMyTradesQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.myTrades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/myTrades', keyArgs] as const
}

export function getSapiV1MarginMyTradesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.margin.myTrades.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginMyTradesQueryKey>
  >({
    queryKey: getSapiV1MarginMyTradesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.myTrades.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginMyTrades<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginMyTradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.myTrades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginMyTradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginMyTrades<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.myTrades.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginMyTradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.myTrades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginMyTradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginMaxBorrowableQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.maxBorrowable.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/maxBorrowable', keyArgs] as const
}

export function getSapiV1MarginMaxBorrowableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.maxBorrowable.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginMaxBorrowableQueryKey>
  >({
    queryKey: getSapiV1MarginMaxBorrowableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.maxBorrowable.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginMaxBorrowable<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginMaxBorrowableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.maxBorrowable.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginMaxBorrowableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginMaxBorrowable<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.maxBorrowable.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginMaxBorrowableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.maxBorrowable.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginMaxBorrowableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginMaxTransferableQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.maxTransferable.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/maxTransferable', keyArgs] as const
}

export function getSapiV1MarginMaxTransferableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.maxTransferable.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginMaxTransferableQueryKey>
  >({
    queryKey: getSapiV1MarginMaxTransferableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.maxTransferable.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginMaxTransferable<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginMaxTransferableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.maxTransferable.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginMaxTransferableQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginMaxTransferable<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.maxTransferable.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginMaxTransferableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.maxTransferable.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginMaxTransferableQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginTradeCoeffQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.tradeCoeff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/tradeCoeff', keyArgs] as const
}

export function getSapiV1MarginTradeCoeffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.margin.tradeCoeff.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginTradeCoeffQueryKey>
  >({
    queryKey: getSapiV1MarginTradeCoeffQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.tradeCoeff.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginTradeCoeff<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginTradeCoeffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.tradeCoeff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginTradeCoeffQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginTradeCoeff<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.tradeCoeff.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginTradeCoeffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.tradeCoeff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginTradeCoeffQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginIsolatedAccountQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.isolated.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/isolated/account', keyArgs] as const
}

export function getSapiV1MarginIsolatedAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.isolated.account.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginIsolatedAccountQueryKey>
  >({
    queryKey: getSapiV1MarginIsolatedAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.isolated.account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginIsolatedAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginIsolatedAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.isolated.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginIsolatedAccountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginIsolatedAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginIsolatedAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.isolated.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginIsolatedAccountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1MarginIsolatedAccountMutationKey() {
  return ['sapi', '/sapi/v1/margin/isolated/account', 'POST'] as const
}

export function getPostSapiV1MarginIsolatedAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.margin.isolated.account.post>[0]
      options: Parameters<typeof client.sapi.v1.margin.isolated.account.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1MarginIsolatedAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin.isolated.account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1MarginIsolatedAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.margin.isolated.account.post>[0]
          options: Parameters<typeof client.sapi.v1.margin.isolated.account.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1MarginIsolatedAccountMutationOptions<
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

export function getDeleteSapiV1MarginIsolatedAccountMutationKey() {
  return ['sapi', '/sapi/v1/margin/isolated/account', 'DELETE'] as const
}

export function getDeleteSapiV1MarginIsolatedAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.margin.isolated.account.delete>[0]
      options: Parameters<typeof client.sapi.v1.margin.isolated.account.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSapiV1MarginIsolatedAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin.isolated.account.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSapiV1MarginIsolatedAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.account.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.margin.isolated.account.delete>[0]
          options: Parameters<typeof client.sapi.v1.margin.isolated.account.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSapiV1MarginIsolatedAccountMutationOptions<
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

export function getSapiV1MarginIsolatedAccountLimitQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.isolated.accountLimit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/isolated/accountLimit', keyArgs] as const
}

export function getSapiV1MarginIsolatedAccountLimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.isolated.accountLimit.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginIsolatedAccountLimitQueryKey>
  >({
    queryKey: getSapiV1MarginIsolatedAccountLimitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.isolated.accountLimit.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginIsolatedAccountLimit<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginIsolatedAccountLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.isolated.accountLimit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginIsolatedAccountLimitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginIsolatedAccountLimit<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.accountLimit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginIsolatedAccountLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.isolated.accountLimit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginIsolatedAccountLimitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginIsolatedAllPairsQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.isolated.allPairs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/isolated/allPairs', keyArgs] as const
}

export function getSapiV1MarginIsolatedAllPairsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.isolated.allPairs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginIsolatedAllPairsQueryKey>
  >({
    queryKey: getSapiV1MarginIsolatedAllPairsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.isolated.allPairs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginIsolatedAllPairs<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginIsolatedAllPairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.isolated.allPairs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginIsolatedAllPairsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginIsolatedAllPairs<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolated.allPairs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginIsolatedAllPairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.isolated.allPairs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginIsolatedAllPairsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1BnbBurnQueryKey(
  options: Parameters<typeof client.sapi.v1.bnbBurn.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/bnbBurn', keyArgs] as const
}

export function getSapiV1BnbBurnQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.bnbBurn.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1BnbBurnQueryKey>
  >({
    queryKey: getSapiV1BnbBurnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.bnbBurn.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1BnbBurn<
  TData = Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1BnbBurnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.bnbBurn.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1BnbBurnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1BnbBurn<
  TData = Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1BnbBurnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.bnbBurn.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1BnbBurnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1BnbBurnMutationKey() {
  return ['sapi', '/sapi/v1/bnbBurn', 'POST'] as const
}

export function getPostSapiV1BnbBurnMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.bnbBurn.post>[0]
      options: Parameters<typeof client.sapi.v1.bnbBurn.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1BnbBurnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.bnbBurn.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1BnbBurn<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sapi.v1.bnbBurn.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.bnbBurn.post>[0]
          options: Parameters<typeof client.sapi.v1.bnbBurn.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1BnbBurnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1MarginInterestRateHistoryQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.interestRateHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/interestRateHistory', keyArgs] as const
}

export function getSapiV1MarginInterestRateHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.interestRateHistory.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginInterestRateHistoryQueryKey>
  >({
    queryKey: getSapiV1MarginInterestRateHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.interestRateHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginInterestRateHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginInterestRateHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.interestRateHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginInterestRateHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginInterestRateHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.interestRateHistory.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginInterestRateHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.interestRateHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginInterestRateHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginCrossMarginDataQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.crossMarginData.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/crossMarginData', keyArgs] as const
}

export function getSapiV1MarginCrossMarginDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.crossMarginData.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginCrossMarginDataQueryKey>
  >({
    queryKey: getSapiV1MarginCrossMarginDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.crossMarginData.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginCrossMarginData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginCrossMarginDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.crossMarginData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginCrossMarginDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginCrossMarginData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginCrossMarginDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.crossMarginData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginCrossMarginDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginIsolatedMarginDataQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.isolatedMarginData.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/isolatedMarginData', keyArgs] as const
}

export function getSapiV1MarginIsolatedMarginDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.isolatedMarginData.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginIsolatedMarginDataQueryKey>
  >({
    queryKey: getSapiV1MarginIsolatedMarginDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.isolatedMarginData.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginIsolatedMarginData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginIsolatedMarginDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.isolatedMarginData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginIsolatedMarginDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginIsolatedMarginData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginIsolatedMarginDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.isolatedMarginData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginIsolatedMarginDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginIsolatedMarginTierQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.isolatedMarginTier.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/isolatedMarginTier', keyArgs] as const
}

export function getSapiV1MarginIsolatedMarginTierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.isolatedMarginTier.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginIsolatedMarginTierQueryKey>
  >({
    queryKey: getSapiV1MarginIsolatedMarginTierQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.isolatedMarginTier.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginIsolatedMarginTier<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginIsolatedMarginTierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.isolatedMarginTier.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginIsolatedMarginTierQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginIsolatedMarginTier<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.isolatedMarginTier.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginIsolatedMarginTierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.isolatedMarginTier.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginIsolatedMarginTierQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginRateLimitOrderQueryKey(
  options: Parameters<typeof client.sapi.v1.margin.rateLimit.order.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/rateLimit/order', keyArgs] as const
}

export function getSapiV1MarginRateLimitOrderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.margin.rateLimit.order.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginRateLimitOrderQueryKey>
  >({
    queryKey: getSapiV1MarginRateLimitOrderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.rateLimit.order.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginRateLimitOrder<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginRateLimitOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.rateLimit.order.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginRateLimitOrderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginRateLimitOrder<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.rateLimit.order.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginRateLimitOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.margin.rateLimit.order.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginRateLimitOrderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginCrossMarginCollateralRatioQueryKey() {
  return ['sapi', '/sapi/v1/margin/crossMarginCollateralRatio'] as const
}

export function getSapiV1MarginCrossMarginCollateralRatioQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginCrossMarginCollateralRatioQueryKey>
  >({
    queryKey: getSapiV1MarginCrossMarginCollateralRatioQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.crossMarginCollateralRatio.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginCrossMarginCollateralRatio<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginCrossMarginCollateralRatioQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSapiV1MarginCrossMarginCollateralRatioQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginCrossMarginCollateralRatio<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginCrossMarginCollateralRatioQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.margin.crossMarginCollateralRatio.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSapiV1MarginCrossMarginCollateralRatioQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginExchangeSmallLiabilityQueryKey(
  options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/exchange-small-liability', keyArgs] as const
}

export function getSapiV1MarginExchangeSmallLiabilityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginExchangeSmallLiabilityQueryKey>
  >({
    queryKey: getSapiV1MarginExchangeSmallLiabilityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin['exchange-small-liability'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginExchangeSmallLiability<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginExchangeSmallLiabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginExchangeSmallLiabilityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginExchangeSmallLiability<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginExchangeSmallLiabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginExchangeSmallLiabilityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginExchangeSmallLiabilityHistoryQueryKey(
  options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/exchange-small-liability-history', keyArgs] as const
}

export function getSapiV1MarginExchangeSmallLiabilityHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginExchangeSmallLiabilityHistoryQueryKey>
  >({
    queryKey: getSapiV1MarginExchangeSmallLiabilityHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin['exchange-small-liability-history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginExchangeSmallLiabilityHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginExchangeSmallLiabilityHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginExchangeSmallLiabilityHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginExchangeSmallLiabilityHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginExchangeSmallLiabilityHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.margin)['exchange-small-liability-history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginExchangeSmallLiabilityHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginNextHourlyInterestRateQueryKey(
  options: Parameters<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/next-hourly-interest-rate', keyArgs] as const
}

export function getSapiV1MarginNextHourlyInterestRateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginNextHourlyInterestRateQueryKey>
  >({
    queryKey: getSapiV1MarginNextHourlyInterestRateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin['next-hourly-interest-rate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginNextHourlyInterestRate<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginNextHourlyInterestRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginNextHourlyInterestRateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginNextHourlyInterestRate<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginNextHourlyInterestRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['next-hourly-interest-rate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginNextHourlyInterestRateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MarginCapitalFlowQueryKey(
  options: Parameters<(typeof client.sapi.v1.margin)['capital-flow']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/capital-flow', keyArgs] as const
}

export function getSapiV1MarginCapitalFlowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.margin)['capital-flow']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginCapitalFlowQueryKey>
  >({
    queryKey: getSapiV1MarginCapitalFlowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin['capital-flow'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginCapitalFlow<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginCapitalFlowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['capital-flow']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginCapitalFlowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginCapitalFlow<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['capital-flow']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginCapitalFlowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['capital-flow']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginCapitalFlowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginDelistScheduleQueryKey(
  options: Parameters<(typeof client.sapi.v1.margin)['delist-schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/delist-schedule', keyArgs] as const
}

export function getSapiV1MarginDelistScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.margin)['delist-schedule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginDelistScheduleQueryKey>
  >({
    queryKey: getSapiV1MarginDelistScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin['delist-schedule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginDelistSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginDelistScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['delist-schedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MarginDelistScheduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginDelistSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['delist-schedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginDelistScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['delist-schedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MarginDelistScheduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MarginAvailableInventoryQueryKey(
  options: Parameters<(typeof client.sapi.v1.margin)['available-inventory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/margin/available-inventory', keyArgs] as const
}

export function getSapiV1MarginAvailableInventoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.margin)['available-inventory']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginAvailableInventoryQueryKey>
  >({
    queryKey: getSapiV1MarginAvailableInventoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin['available-inventory'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginAvailableInventory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAvailableInventoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['available-inventory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MarginAvailableInventoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginAvailableInventory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['available-inventory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginAvailableInventoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.margin)['available-inventory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MarginAvailableInventoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1MarginManualLiquidationMutationKey() {
  return ['sapi', '/sapi/v1/margin/manual-liquidation', 'POST'] as const
}

export function getPostSapiV1MarginManualLiquidationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1MarginManualLiquidationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin['manual-liquidation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1MarginManualLiquidation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.margin)['manual-liquidation']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1MarginManualLiquidationMutationOptions<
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

export function getPostSapiV1MarginOrderOtoMutationKey() {
  return ['sapi', '/sapi/v1/margin/order/oto', 'POST'] as const
}

export function getPostSapiV1MarginOrderOtoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.oto.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.order.oto.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.margin.order.oto.post>[0]
      options: Parameters<typeof client.sapi.v1.margin.order.oto.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1MarginOrderOtoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin.order.oto.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1MarginOrderOto<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.margin.order.oto.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.order.oto.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.margin.order.oto.post>[0]
          options: Parameters<typeof client.sapi.v1.margin.order.oto.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1MarginOrderOtoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSapiV1MarginOrderOtocoMutationKey() {
  return ['sapi', '/sapi/v1/margin/order/otoco', 'POST'] as const
}

export function getPostSapiV1MarginOrderOtocoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.order.otoco.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.order.otoco.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.margin.order.otoco.post>[0]
      options: Parameters<typeof client.sapi.v1.margin.order.otoco.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1MarginOrderOtocoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin.order.otoco.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1MarginOrderOtoco<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.order.otoco.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.order.otoco.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.margin.order.otoco.post>[0]
          options: Parameters<typeof client.sapi.v1.margin.order.otoco.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1MarginOrderOtocoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSapiV1MarginMaxLeverageMutationKey() {
  return ['sapi', '/sapi/v1/margin/max-leverage', 'POST'] as const
}

export function getPostSapiV1MarginMaxLeverageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['max-leverage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.margin)['max-leverage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.margin)['max-leverage']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.margin)['max-leverage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1MarginMaxLeverageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.margin['max-leverage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1MarginMaxLeverage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.margin)['max-leverage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.margin)['max-leverage']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.margin)['max-leverage']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.margin)['max-leverage']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1MarginMaxLeverageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1MarginLeverageBracketQueryKey() {
  return ['sapi', '/sapi/v1/margin/leverageBracket'] as const
}

export function getSapiV1MarginLeverageBracketQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.sapi.v1.margin.leverageBracket.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MarginLeverageBracketQueryKey>
  >({
    queryKey: getSapiV1MarginLeverageBracketQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.margin.leverageBracket.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MarginLeverageBracket<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginLeverageBracketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.margin.leverageBracket.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSapiV1MarginLeverageBracketQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MarginLeverageBracket<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.margin.leverageBracket.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MarginLeverageBracketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.margin.leverageBracket.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSapiV1MarginLeverageBracketQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SystemStatusQueryKey() {
  return ['sapi', '/sapi/v1/system/status'] as const
}

export function getSapiV1SystemStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>['error'], null>,
>(options?: Parameters<typeof client.sapi.v1.system.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SystemStatusQueryKey>
  >({
    queryKey: getSapiV1SystemStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.system.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SystemStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SystemStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.system.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSapiV1SystemStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1SystemStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.system.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SystemStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.system.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSapiV1SystemStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1CapitalConfigGetallQueryKey(
  options: Parameters<typeof client.sapi.v1.capital.config.getall.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/config/getall', keyArgs] as const
}

export function getSapiV1CapitalConfigGetallQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.capital.config.getall.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1CapitalConfigGetallQueryKey>
  >({
    queryKey: getSapiV1CapitalConfigGetallQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.capital.config.getall.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1CapitalConfigGetall<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalConfigGetallQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.config.getall.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1CapitalConfigGetallQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1CapitalConfigGetall<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.config.getall.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalConfigGetallQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.config.getall.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1CapitalConfigGetallQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1AccountSnapshotQueryKey(
  options: Parameters<typeof client.sapi.v1.accountSnapshot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/accountSnapshot', keyArgs] as const
}

export function getSapiV1AccountSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.accountSnapshot.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AccountSnapshotQueryKey>
  >({
    queryKey: getSapiV1AccountSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.accountSnapshot.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AccountSnapshot<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AccountSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.accountSnapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AccountSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AccountSnapshot<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.accountSnapshot.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AccountSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.accountSnapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AccountSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1AccountDisableFastWithdrawSwitchMutationKey() {
  return ['sapi', '/sapi/v1/account/disableFastWithdrawSwitch', 'POST'] as const
}

export function getPostSapiV1AccountDisableFastWithdrawSwitchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>[0]
      options: Parameters<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1AccountDisableFastWithdrawSwitchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.account.disableFastWithdrawSwitch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1AccountDisableFastWithdrawSwitch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>[0]
          options: Parameters<typeof client.sapi.v1.account.disableFastWithdrawSwitch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1AccountDisableFastWithdrawSwitchMutationOptions<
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

export function getPostSapiV1AccountEnableFastWithdrawSwitchMutationKey() {
  return ['sapi', '/sapi/v1/account/enableFastWithdrawSwitch', 'POST'] as const
}

export function getPostSapiV1AccountEnableFastWithdrawSwitchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>[0]
      options: Parameters<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1AccountEnableFastWithdrawSwitchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.account.enableFastWithdrawSwitch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1AccountEnableFastWithdrawSwitch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>[0]
          options: Parameters<typeof client.sapi.v1.account.enableFastWithdrawSwitch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1AccountEnableFastWithdrawSwitchMutationOptions<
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

export function getPostSapiV1CapitalWithdrawApplyMutationKey() {
  return ['sapi', '/sapi/v1/capital/withdraw/apply', 'POST'] as const
}

export function getPostSapiV1CapitalWithdrawApplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.apply.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.apply.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.capital.withdraw.apply.post>[0]
      options: Parameters<typeof client.sapi.v1.capital.withdraw.apply.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1CapitalWithdrawApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.capital.withdraw.apply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1CapitalWithdrawApply<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.apply.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.apply.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.capital.withdraw.apply.post>[0]
          options: Parameters<typeof client.sapi.v1.capital.withdraw.apply.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1CapitalWithdrawApplyMutationOptions<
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

export function getSapiV1CapitalDepositHisrecQueryKey(
  options: Parameters<typeof client.sapi.v1.capital.deposit.hisrec.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/deposit/hisrec', keyArgs] as const
}

export function getSapiV1CapitalDepositHisrecQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.capital.deposit.hisrec.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1CapitalDepositHisrecQueryKey>
  >({
    queryKey: getSapiV1CapitalDepositHisrecQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.capital.deposit.hisrec.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1CapitalDepositHisrec<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalDepositHisrecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.deposit.hisrec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1CapitalDepositHisrecQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1CapitalDepositHisrec<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.hisrec.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalDepositHisrecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.deposit.hisrec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1CapitalDepositHisrecQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1CapitalWithdrawHistoryQueryKey(
  options: Parameters<typeof client.sapi.v1.capital.withdraw.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/withdraw/history', keyArgs] as const
}

export function getSapiV1CapitalWithdrawHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.capital.withdraw.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1CapitalWithdrawHistoryQueryKey>
  >({
    queryKey: getSapiV1CapitalWithdrawHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.capital.withdraw.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1CapitalWithdrawHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalWithdrawHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.withdraw.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1CapitalWithdrawHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1CapitalWithdrawHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalWithdrawHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.withdraw.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1CapitalWithdrawHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1CapitalDepositAddressQueryKey(
  options: Parameters<typeof client.sapi.v1.capital.deposit.address.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/deposit/address', keyArgs] as const
}

export function getSapiV1CapitalDepositAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.capital.deposit.address.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1CapitalDepositAddressQueryKey>
  >({
    queryKey: getSapiV1CapitalDepositAddressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.capital.deposit.address.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1CapitalDepositAddress<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalDepositAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.deposit.address.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1CapitalDepositAddressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1CapitalDepositAddress<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalDepositAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.deposit.address.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1CapitalDepositAddressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1AccountStatusQueryKey(
  options: Parameters<typeof client.sapi.v1.account.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/account/status', keyArgs] as const
}

export function getSapiV1AccountStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.account.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AccountStatusQueryKey>
  >({
    queryKey: getSapiV1AccountStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.account.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AccountStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AccountStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.account.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AccountStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AccountStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.account.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AccountStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.account.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AccountStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1AccountApiTradingStatusQueryKey(
  options: Parameters<typeof client.sapi.v1.account.apiTradingStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/account/apiTradingStatus', keyArgs] as const
}

export function getSapiV1AccountApiTradingStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.account.apiTradingStatus.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AccountApiTradingStatusQueryKey>
  >({
    queryKey: getSapiV1AccountApiTradingStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.account.apiTradingStatus.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AccountApiTradingStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AccountApiTradingStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.account.apiTradingStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1AccountApiTradingStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1AccountApiTradingStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.account.apiTradingStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AccountApiTradingStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.account.apiTradingStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1AccountApiTradingStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1AssetDribbletQueryKey(
  options: Parameters<typeof client.sapi.v1.asset.dribblet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/dribblet', keyArgs] as const
}

export function getSapiV1AssetDribbletQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.asset.dribblet.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AssetDribbletQueryKey>
  >({
    queryKey: getSapiV1AssetDribbletQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.asset.dribblet.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AssetDribblet<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetDribbletQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.dribblet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AssetDribbletQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AssetDribblet<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.dribblet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetDribbletQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.dribblet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AssetDribbletQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1AssetDustBtcMutationKey() {
  return ['sapi', '/sapi/v1/asset/dust-btc', 'POST'] as const
}

export function getPostSapiV1AssetDustBtcMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['dust-btc']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset)['dust-btc']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.asset)['dust-btc']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.asset)['dust-btc']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1AssetDustBtcMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.asset['dust-btc'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1AssetDustBtc<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['dust-btc']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.asset)['dust-btc']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.asset)['dust-btc']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.asset)['dust-btc']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1AssetDustBtcMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSapiV1AssetDustMutationKey() {
  return ['sapi', '/sapi/v1/asset/dust', 'POST'] as const
}

export function getPostSapiV1AssetDustMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.dust.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.dust.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.asset.dust.post>[0]
      options: Parameters<typeof client.sapi.v1.asset.dust.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1AssetDustMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.asset.dust.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1AssetDust<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.dust.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.dust.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.asset.dust.post>[0]
          options: Parameters<typeof client.sapi.v1.asset.dust.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1AssetDustMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1AssetAssetDividendQueryKey(
  options: Parameters<typeof client.sapi.v1.asset.assetDividend.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/assetDividend', keyArgs] as const
}

export function getSapiV1AssetAssetDividendQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.asset.assetDividend.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AssetAssetDividendQueryKey>
  >({
    queryKey: getSapiV1AssetAssetDividendQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.asset.assetDividend.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AssetAssetDividend<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetAssetDividendQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.assetDividend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AssetAssetDividendQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AssetAssetDividend<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.assetDividend.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetAssetDividendQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.assetDividend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AssetAssetDividendQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1AssetAssetDetailQueryKey(
  options: Parameters<typeof client.sapi.v1.asset.assetDetail.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/assetDetail', keyArgs] as const
}

export function getSapiV1AssetAssetDetailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.asset.assetDetail.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AssetAssetDetailQueryKey>
  >({
    queryKey: getSapiV1AssetAssetDetailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.asset.assetDetail.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AssetAssetDetail<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetAssetDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.assetDetail.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AssetAssetDetailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AssetAssetDetail<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.assetDetail.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetAssetDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.assetDetail.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AssetAssetDetailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1AssetTradeFeeQueryKey(
  options: Parameters<typeof client.sapi.v1.asset.tradeFee.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/tradeFee', keyArgs] as const
}

export function getSapiV1AssetTradeFeeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.asset.tradeFee.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AssetTradeFeeQueryKey>
  >({
    queryKey: getSapiV1AssetTradeFeeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.asset.tradeFee.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AssetTradeFee<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetTradeFeeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.tradeFee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AssetTradeFeeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AssetTradeFee<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.tradeFee.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetTradeFeeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.tradeFee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AssetTradeFeeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1AssetTransferQueryKey(
  options: Parameters<typeof client.sapi.v1.asset.transfer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/transfer', keyArgs] as const
}

export function getSapiV1AssetTransferQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.asset.transfer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AssetTransferQueryKey>
  >({
    queryKey: getSapiV1AssetTransferQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.asset.transfer.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AssetTransfer<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetTransferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.transfer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AssetTransferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AssetTransfer<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetTransferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.transfer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AssetTransferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1AssetTransferMutationKey() {
  return ['sapi', '/sapi/v1/asset/transfer', 'POST'] as const
}

export function getPostSapiV1AssetTransferMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.asset.transfer.post>[0]
      options: Parameters<typeof client.sapi.v1.asset.transfer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1AssetTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.asset.transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1AssetTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.transfer.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.asset.transfer.post>[0]
          options: Parameters<typeof client.sapi.v1.asset.transfer.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1AssetTransferMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSapiV1AssetGetFundingAssetMutationKey() {
  return ['sapi', '/sapi/v1/asset/get-funding-asset', 'POST'] as const
}

export function getPostSapiV1AssetGetFundingAssetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1AssetGetFundingAssetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.asset['get-funding-asset'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1AssetGetFundingAsset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.asset)['get-funding-asset']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1AssetGetFundingAssetMutationOptions<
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

export function getPostSapiV3AssetGetUserAssetMutationKey() {
  return ['sapi', '/sapi/v3/asset/getUserAsset', 'POST'] as const
}

export function getPostSapiV3AssetGetUserAssetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v3.asset.getUserAsset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v3.asset.getUserAsset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v3.asset.getUserAsset.post>[0]
      options: Parameters<typeof client.sapi.v3.asset.getUserAsset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV3AssetGetUserAssetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v3.asset.getUserAsset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV3AssetGetUserAsset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v3.asset.getUserAsset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v3.asset.getUserAsset.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v3.asset.getUserAsset.post>[0]
          options: Parameters<typeof client.sapi.v3.asset.getUserAsset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV3AssetGetUserAssetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSapiV1AssetConvertTransferMutationKey() {
  return ['sapi', '/sapi/v1/asset/convert-transfer', 'POST'] as const
}

export function getPostSapiV1AssetConvertTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1AssetConvertTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.asset['convert-transfer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1AssetConvertTransfer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1AssetConvertTransferMutationOptions<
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

export function getSapiV1AssetConvertTransferQueryByPageQueryKey(
  options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/convert-transfer/queryByPage', keyArgs] as const
}

export function getSapiV1AssetConvertTransferQueryByPageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AssetConvertTransferQueryByPageQueryKey>
  >({
    queryKey: getSapiV1AssetConvertTransferQueryByPageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.asset['convert-transfer'].queryByPage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AssetConvertTransferQueryByPage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetConvertTransferQueryByPageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1AssetConvertTransferQueryByPageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1AssetConvertTransferQueryByPage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetConvertTransferQueryByPageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.asset)['convert-transfer']['queryByPage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1AssetConvertTransferQueryByPageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1AssetLedgerTransferCloudMiningQueryByPageQueryKey(
  options: Parameters<
    (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/ledger-transfer/cloud-mining/queryByPage', keyArgs] as const
}

export function getSapiV1AssetLedgerTransferCloudMiningQueryByPageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AssetLedgerTransferCloudMiningQueryByPageQueryKey>
  >({
    queryKey: getSapiV1AssetLedgerTransferCloudMiningQueryByPageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.asset['ledger-transfer'][
        'cloud-mining'
      ].queryByPage.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AssetLedgerTransferCloudMiningQueryByPage<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetLedgerTransferCloudMiningQueryByPageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1AssetLedgerTransferCloudMiningQueryByPageQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1AssetLedgerTransferCloudMiningQueryByPage<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetLedgerTransferCloudMiningQueryByPageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.asset)['ledger-transfer']['cloud-mining']['queryByPage']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1AssetLedgerTransferCloudMiningQueryByPageQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1AccountApiRestrictionsQueryKey(
  options: Parameters<typeof client.sapi.v1.account.apiRestrictions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/account/apiRestrictions', keyArgs] as const
}

export function getSapiV1AccountApiRestrictionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.account.apiRestrictions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AccountApiRestrictionsQueryKey>
  >({
    queryKey: getSapiV1AccountApiRestrictionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.account.apiRestrictions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AccountApiRestrictions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AccountApiRestrictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.account.apiRestrictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1AccountApiRestrictionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1AccountApiRestrictions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.account.apiRestrictions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AccountApiRestrictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.account.apiRestrictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1AccountApiRestrictionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1CapitalContractConvertibleCoinsQueryKey() {
  return ['sapi', '/sapi/v1/capital/contract/convertible-coins'] as const
}

export function getSapiV1CapitalContractConvertibleCoinsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1CapitalContractConvertibleCoinsQueryKey>
  >({
    queryKey: getSapiV1CapitalContractConvertibleCoinsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.capital.contract['convertible-coins'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1CapitalContractConvertibleCoins<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalContractConvertibleCoinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSapiV1CapitalContractConvertibleCoinsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1CapitalContractConvertibleCoins<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalContractConvertibleCoinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sapi.v1.capital.contract)['convertible-coins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSapiV1CapitalContractConvertibleCoinsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1CapitalContractConvertibleCoinsMutationKey() {
  return ['sapi', '/sapi/v1/capital/contract/convertible-coins', 'POST'] as const
}

export function getPostSapiV1CapitalContractConvertibleCoinsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1CapitalContractConvertibleCoinsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.capital.contract['convertible-coins'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1CapitalContractConvertibleCoins<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.capital.contract)['convertible-coins']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1.capital.contract)['convertible-coins']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1.capital.contract)['convertible-coins']['post']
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
  const mutationDefaults = getPostSapiV1CapitalContractConvertibleCoinsMutationOptions<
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

export function getPostSapiV1SubAccountVirtualSubAccountMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/virtualSubAccount', 'POST'] as const
}

export function getPostSapiV1SubAccountVirtualSubAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SubAccountVirtualSubAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['sub-account'].virtualSubAccount.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SubAccountVirtualSubAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']>[0]
          options: Parameters<
            (typeof client.sapi.v1)['sub-account']['virtualSubAccount']['post']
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
  const mutationDefaults = getPostSapiV1SubAccountVirtualSubAccountMutationOptions<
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

export function getSapiV1SubAccountListQueryKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/list', keyArgs] as const
}

export function getSapiV1SubAccountListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['sub-account']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountListQueryKey>
  >({
    queryKey: getSapiV1SubAccountListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1SubAccountListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1SubAccountListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1SubAccountSubTransferHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/sub/transfer/history', keyArgs] as const
}

export function getSapiV1SubAccountSubTransferHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountSubTransferHistoryQueryKey>
  >({
    queryKey: getSapiV1SubAccountSubTransferHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].sub.transfer.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountSubTransferHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountSubTransferHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountSubTransferHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountSubTransferHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountSubTransferHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['sub']['transfer']['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountSubTransferHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SubAccountFuturesInternalTransferQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/futures/internalTransfer', keyArgs] as const
}

export function getSapiV1SubAccountFuturesInternalTransferQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountFuturesInternalTransferQueryKey>
  >({
    queryKey: getSapiV1SubAccountFuturesInternalTransferQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].futures.internalTransfer.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountFuturesInternalTransfer<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountFuturesInternalTransferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountFuturesInternalTransferQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountFuturesInternalTransfer<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountFuturesInternalTransferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountFuturesInternalTransferQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1SubAccountFuturesInternalTransferMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/futures/internalTransfer', 'POST'] as const
}

export function getPostSapiV1SubAccountFuturesInternalTransferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SubAccountFuturesInternalTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['sub-account'].futures.internalTransfer.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SubAccountFuturesInternalTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1)['sub-account']['futures']['internalTransfer']['post']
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
  const mutationDefaults = getPostSapiV1SubAccountFuturesInternalTransferMutationOptions<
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

export function getSapiV3SubAccountAssetsQueryKey(
  options: Parameters<(typeof client.sapi.v3)['sub-account']['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v3/sub-account/assets', keyArgs] as const
}

export function getSapiV3SubAccountAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v3)['sub-account']['assets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV3SubAccountAssetsQueryKey>
  >({
    queryKey: getSapiV3SubAccountAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v3['sub-account'].assets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV3SubAccountAssets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV3SubAccountAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v3)['sub-account']['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV3SubAccountAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV3SubAccountAssets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v3)['sub-account']['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV3SubAccountAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v3)['sub-account']['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV3SubAccountAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1SubAccountSpotSummaryQueryKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/spotSummary', keyArgs] as const
}

export function getSapiV1SubAccountSpotSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountSpotSummaryQueryKey>
  >({
    queryKey: getSapiV1SubAccountSpotSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].spotSummary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountSpotSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountSpotSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountSpotSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountSpotSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountSpotSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['spotSummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountSpotSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1CapitalDepositSubAddressQueryKey(
  options: Parameters<typeof client.sapi.v1.capital.deposit.subAddress.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/deposit/subAddress', keyArgs] as const
}

export function getSapiV1CapitalDepositSubAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.capital.deposit.subAddress.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1CapitalDepositSubAddressQueryKey>
  >({
    queryKey: getSapiV1CapitalDepositSubAddressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.capital.deposit.subAddress.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1CapitalDepositSubAddress<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalDepositSubAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.deposit.subAddress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1CapitalDepositSubAddressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1CapitalDepositSubAddress<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subAddress.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalDepositSubAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.deposit.subAddress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1CapitalDepositSubAddressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1CapitalDepositSubHisrecQueryKey(
  options: Parameters<typeof client.sapi.v1.capital.deposit.subHisrec.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/deposit/subHisrec', keyArgs] as const
}

export function getSapiV1CapitalDepositSubHisrecQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.capital.deposit.subHisrec.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1CapitalDepositSubHisrecQueryKey>
  >({
    queryKey: getSapiV1CapitalDepositSubHisrecQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.capital.deposit.subHisrec.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1CapitalDepositSubHisrec<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalDepositSubHisrecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.deposit.subHisrec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1CapitalDepositSubHisrecQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1CapitalDepositSubHisrec<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.subHisrec.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalDepositSubHisrecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.deposit.subHisrec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1CapitalDepositSubHisrecQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1CapitalDepositCreditApplyMutationKey() {
  return ['sapi', '/sapi/v1/capital/deposit/credit-apply', 'POST'] as const
}

export function getPostSapiV1CapitalDepositCreditApplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1CapitalDepositCreditApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.capital.deposit['credit-apply'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1CapitalDepositCreditApply<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.capital.deposit)['credit-apply']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1CapitalDepositCreditApplyMutationOptions<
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

export function getSapiV1AssetWalletBalanceQueryKey(
  options: Parameters<typeof client.sapi.v1.asset.wallet.balance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/wallet/balance', keyArgs] as const
}

export function getSapiV1AssetWalletBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.asset.wallet.balance.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AssetWalletBalanceQueryKey>
  >({
    queryKey: getSapiV1AssetWalletBalanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.asset.wallet.balance.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AssetWalletBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetWalletBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.wallet.balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AssetWalletBalanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AssetWalletBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.asset.wallet.balance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetWalletBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.asset.wallet.balance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AssetWalletBalanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1AssetCustodyTransferHistoryQueryKey(
  options: Parameters<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/asset/custody/transfer-history', keyArgs] as const
}

export function getSapiV1AssetCustodyTransferHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AssetCustodyTransferHistoryQueryKey>
  >({
    queryKey: getSapiV1AssetCustodyTransferHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.asset.custody['transfer-history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AssetCustodyTransferHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetCustodyTransferHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1AssetCustodyTransferHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1AssetCustodyTransferHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AssetCustodyTransferHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.asset.custody)['transfer-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1AssetCustodyTransferHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1CapitalDepositAddressListQueryKey(
  options: Parameters<typeof client.sapi.v1.capital.deposit.address.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/capital/deposit/address/list', keyArgs] as const
}

export function getSapiV1CapitalDepositAddressListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.capital.deposit.address.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1CapitalDepositAddressListQueryKey>
  >({
    queryKey: getSapiV1CapitalDepositAddressListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.capital.deposit.address.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1CapitalDepositAddressList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalDepositAddressListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.deposit.address.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1CapitalDepositAddressListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1CapitalDepositAddressList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.deposit.address.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalDepositAddressListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.capital.deposit.address.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1CapitalDepositAddressListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SpotDelistScheduleQueryKey(
  options: Parameters<(typeof client.sapi.v1.spot)['delist-schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/spot/delist-schedule', keyArgs] as const
}

export function getSapiV1SpotDelistScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.spot)['delist-schedule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SpotDelistScheduleQueryKey>
  >({
    queryKey: getSapiV1SpotDelistScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.spot['delist-schedule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SpotDelistSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SpotDelistScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.spot)['delist-schedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1SpotDelistScheduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1SpotDelistSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.spot)['delist-schedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SpotDelistScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.spot)['delist-schedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1SpotDelistScheduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1CapitalWithdrawAddressListQueryKey() {
  return ['sapi', '/sapi/v1/capital/withdraw/address/list'] as const
}

export function getSapiV1CapitalWithdrawAddressListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.sapi.v1.capital.withdraw.address.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1CapitalWithdrawAddressListQueryKey>
  >({
    queryKey: getSapiV1CapitalWithdrawAddressListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.capital.withdraw.address.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1CapitalWithdrawAddressList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalWithdrawAddressListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.capital.withdraw.address.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSapiV1CapitalWithdrawAddressListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1CapitalWithdrawAddressList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.capital.withdraw.address.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CapitalWithdrawAddressListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.capital.withdraw.address.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSapiV1CapitalWithdrawAddressListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1AccountInfoQueryKey(
  options: Parameters<typeof client.sapi.v1.account.info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/account/info', keyArgs] as const
}

export function getSapiV1AccountInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.account.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AccountInfoQueryKey>
  >({
    queryKey: getSapiV1AccountInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.account.info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AccountInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AccountInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.account.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AccountInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AccountInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.account.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AccountInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.account.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AccountInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1SubAccountStatusQueryKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/status', keyArgs] as const
}

export function getSapiV1SubAccountStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['sub-account']['status']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountStatusQueryKey>
  >({
    queryKey: getSapiV1SubAccountStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1SubAccountStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1SubAccountStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1SubAccountMarginEnableMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/margin/enable', 'POST'] as const
}

export function getPostSapiV1SubAccountMarginEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SubAccountMarginEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['sub-account'].margin.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SubAccountMarginEnable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>[0]
          options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1SubAccountMarginEnableMutationOptions<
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

export function getSapiV1SubAccountMarginAccountQueryKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/margin/account', keyArgs] as const
}

export function getSapiV1SubAccountMarginAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountMarginAccountQueryKey>
  >({
    queryKey: getSapiV1SubAccountMarginAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].margin.account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountMarginAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountMarginAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountMarginAccountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountMarginAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountMarginAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountMarginAccountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SubAccountMarginAccountSummaryQueryKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/margin/accountSummary', keyArgs] as const
}

export function getSapiV1SubAccountMarginAccountSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountMarginAccountSummaryQueryKey>
  >({
    queryKey: getSapiV1SubAccountMarginAccountSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].margin.accountSummary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountMarginAccountSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountMarginAccountSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountMarginAccountSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountMarginAccountSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountMarginAccountSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['margin']['accountSummary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountMarginAccountSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1SubAccountFuturesEnableMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/futures/enable', 'POST'] as const
}

export function getPostSapiV1SubAccountFuturesEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SubAccountFuturesEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['sub-account'].futures.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SubAccountFuturesEnable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['enable']['post']>[0]
          options: Parameters<
            (typeof client.sapi.v1)['sub-account']['futures']['enable']['post']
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
  const mutationDefaults = getPostSapiV1SubAccountFuturesEnableMutationOptions<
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

export function getSapiV1SubAccountFuturesAccountQueryKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/futures/account', keyArgs] as const
}

export function getSapiV1SubAccountFuturesAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountFuturesAccountQueryKey>
  >({
    queryKey: getSapiV1SubAccountFuturesAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].futures.account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountFuturesAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountFuturesAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountFuturesAccountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountFuturesAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountFuturesAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountFuturesAccountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SubAccountFuturesAccountSummaryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/futures/accountSummary', keyArgs] as const
}

export function getSapiV1SubAccountFuturesAccountSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountFuturesAccountSummaryQueryKey>
  >({
    queryKey: getSapiV1SubAccountFuturesAccountSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].futures.accountSummary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountFuturesAccountSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountFuturesAccountSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountFuturesAccountSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountFuturesAccountSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountFuturesAccountSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['futures']['accountSummary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountFuturesAccountSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SubAccountFuturesPositionRiskQueryKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/futures/positionRisk', keyArgs] as const
}

export function getSapiV1SubAccountFuturesPositionRiskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountFuturesPositionRiskQueryKey>
  >({
    queryKey: getSapiV1SubAccountFuturesPositionRiskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].futures.positionRisk.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountFuturesPositionRisk<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountFuturesPositionRiskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountFuturesPositionRiskQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountFuturesPositionRisk<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountFuturesPositionRiskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['positionRisk']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountFuturesPositionRiskQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1SubAccountFuturesTransferMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/futures/transfer', 'POST'] as const
}

export function getPostSapiV1SubAccountFuturesTransferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SubAccountFuturesTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['sub-account'].futures.transfer.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SubAccountFuturesTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1)['sub-account']['futures']['transfer']['post']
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
  const mutationDefaults = getPostSapiV1SubAccountFuturesTransferMutationOptions<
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

export function getPostSapiV1SubAccountMarginTransferMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/margin/transfer', 'POST'] as const
}

export function getPostSapiV1SubAccountMarginTransferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SubAccountMarginTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['sub-account'].margin.transfer.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SubAccountMarginTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']>[0]
          options: Parameters<
            (typeof client.sapi.v1)['sub-account']['margin']['transfer']['post']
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
  const mutationDefaults = getPostSapiV1SubAccountMarginTransferMutationOptions<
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

export function getPostSapiV1SubAccountTransferSubToSubMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/transfer/subToSub', 'POST'] as const
}

export function getPostSapiV1SubAccountTransferSubToSubMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SubAccountTransferSubToSubMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['sub-account'].transfer.subToSub.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SubAccountTransferSubToSub<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1)['sub-account']['transfer']['subToSub']['post']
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
  const mutationDefaults = getPostSapiV1SubAccountTransferSubToSubMutationOptions<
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

export function getPostSapiV1SubAccountTransferSubToMasterMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/transfer/subToMaster', 'POST'] as const
}

export function getPostSapiV1SubAccountTransferSubToMasterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SubAccountTransferSubToMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['sub-account'].transfer.subToMaster.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SubAccountTransferSubToMaster<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1)['sub-account']['transfer']['subToMaster']['post']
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
  const mutationDefaults = getPostSapiV1SubAccountTransferSubToMasterMutationOptions<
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

export function getSapiV1SubAccountTransferSubUserHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/transfer/subUserHistory', keyArgs] as const
}

export function getSapiV1SubAccountTransferSubUserHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountTransferSubUserHistoryQueryKey>
  >({
    queryKey: getSapiV1SubAccountTransferSubUserHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].transfer.subUserHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountTransferSubUserHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountTransferSubUserHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountTransferSubUserHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountTransferSubUserHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountTransferSubUserHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['transfer']['subUserHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountTransferSubUserHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SubAccountUniversalTransferQueryKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/universalTransfer', keyArgs] as const
}

export function getSapiV1SubAccountUniversalTransferQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountUniversalTransferQueryKey>
  >({
    queryKey: getSapiV1SubAccountUniversalTransferQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].universalTransfer.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountUniversalTransfer<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountUniversalTransferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountUniversalTransferQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountUniversalTransfer<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountUniversalTransferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountUniversalTransferQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1SubAccountUniversalTransferMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/universalTransfer', 'POST'] as const
}

export function getPostSapiV1SubAccountUniversalTransferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SubAccountUniversalTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['sub-account'].universalTransfer.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SubAccountUniversalTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['sub-account']['universalTransfer']['post']>[0]
          options: Parameters<
            (typeof client.sapi.v1)['sub-account']['universalTransfer']['post']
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
  const mutationDefaults = getPostSapiV1SubAccountUniversalTransferMutationOptions<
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

export function getSapiV2SubAccountFuturesAccountQueryKey(
  options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/sub-account/futures/account', keyArgs] as const
}

export function getSapiV2SubAccountFuturesAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV2SubAccountFuturesAccountQueryKey>
  >({
    queryKey: getSapiV2SubAccountFuturesAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v2['sub-account'].futures.account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV2SubAccountFuturesAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2SubAccountFuturesAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV2SubAccountFuturesAccountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV2SubAccountFuturesAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2SubAccountFuturesAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV2SubAccountFuturesAccountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV2SubAccountFuturesAccountSummaryQueryKey(
  options: Parameters<
    (typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/sub-account/futures/accountSummary', keyArgs] as const
}

export function getSapiV2SubAccountFuturesAccountSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV2SubAccountFuturesAccountSummaryQueryKey>
  >({
    queryKey: getSapiV2SubAccountFuturesAccountSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v2['sub-account'].futures.accountSummary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV2SubAccountFuturesAccountSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2SubAccountFuturesAccountSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV2SubAccountFuturesAccountSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV2SubAccountFuturesAccountSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2SubAccountFuturesAccountSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v2)['sub-account']['futures']['accountSummary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV2SubAccountFuturesAccountSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV2SubAccountFuturesPositionRiskQueryKey(
  options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/sub-account/futures/positionRisk', keyArgs] as const
}

export function getSapiV2SubAccountFuturesPositionRiskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV2SubAccountFuturesPositionRiskQueryKey>
  >({
    queryKey: getSapiV2SubAccountFuturesPositionRiskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v2['sub-account'].futures.positionRisk.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV2SubAccountFuturesPositionRisk<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2SubAccountFuturesPositionRiskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV2SubAccountFuturesPositionRiskQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV2SubAccountFuturesPositionRisk<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2SubAccountFuturesPositionRiskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v2)['sub-account']['futures']['positionRisk']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV2SubAccountFuturesPositionRiskQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1SubAccountBlvtEnableMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/blvt/enable', 'POST'] as const
}

export function getPostSapiV1SubAccountBlvtEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SubAccountBlvtEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['sub-account'].blvt.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SubAccountBlvtEnable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>[0]
          options: Parameters<(typeof client.sapi.v1)['sub-account']['blvt']['enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1SubAccountBlvtEnableMutationOptions<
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

export function getPostSapiV1ManagedSubaccountDepositMutationKey() {
  return ['sapi', '/sapi/v1/managed-subaccount/deposit', 'POST'] as const
}

export function getPostSapiV1ManagedSubaccountDepositMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1ManagedSubaccountDepositMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['managed-subaccount'].deposit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1ManagedSubaccountDeposit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>[0]
          options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['deposit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1ManagedSubaccountDepositMutationOptions<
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

export function getSapiV1ManagedSubaccountAssetQueryKey(
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/asset', keyArgs] as const
}

export function getSapiV1ManagedSubaccountAssetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ManagedSubaccountAssetQueryKey>
  >({
    queryKey: getSapiV1ManagedSubaccountAssetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['managed-subaccount'].asset.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ManagedSubaccountAsset<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1ManagedSubaccountAssetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1ManagedSubaccountAsset<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['asset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1ManagedSubaccountAssetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1ManagedSubaccountWithdrawMutationKey() {
  return ['sapi', '/sapi/v1/managed-subaccount/withdraw', 'POST'] as const
}

export function getPostSapiV1ManagedSubaccountWithdrawMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1ManagedSubaccountWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['managed-subaccount'].withdraw.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1ManagedSubaccountWithdraw<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>[0]
          options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['withdraw']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1ManagedSubaccountWithdrawMutationOptions<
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

export function getSapiV1ManagedSubaccountAccountSnapshotQueryKey(
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/accountSnapshot', keyArgs] as const
}

export function getSapiV1ManagedSubaccountAccountSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ManagedSubaccountAccountSnapshotQueryKey>
  >({
    queryKey: getSapiV1ManagedSubaccountAccountSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['managed-subaccount'].accountSnapshot.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ManagedSubaccountAccountSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountAccountSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1ManagedSubaccountAccountSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1ManagedSubaccountAccountSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountAccountSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['accountSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1ManagedSubaccountAccountSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1ManagedSubaccountQueryTransLogForInvestorQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/queryTransLogForInvestor', keyArgs] as const
}

export function getSapiV1ManagedSubaccountQueryTransLogForInvestorQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ManagedSubaccountQueryTransLogForInvestorQueryKey>
  >({
    queryKey: getSapiV1ManagedSubaccountQueryTransLogForInvestorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1[
        'managed-subaccount'
      ].queryTransLogForInvestor.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ManagedSubaccountQueryTransLogForInvestor<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountQueryTransLogForInvestorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1ManagedSubaccountQueryTransLogForInvestorQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1ManagedSubaccountQueryTransLogForInvestor<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountQueryTransLogForInvestorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForInvestor']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1ManagedSubaccountQueryTransLogForInvestorQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1ManagedSubaccountQueryTransLogForTradeParentQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/queryTransLogForTradeParent', keyArgs] as const
}

export function getSapiV1ManagedSubaccountQueryTransLogForTradeParentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ManagedSubaccountQueryTransLogForTradeParentQueryKey>
  >({
    queryKey: getSapiV1ManagedSubaccountQueryTransLogForTradeParentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1[
        'managed-subaccount'
      ].queryTransLogForTradeParent.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ManagedSubaccountQueryTransLogForTradeParent<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountQueryTransLogForTradeParentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1ManagedSubaccountQueryTransLogForTradeParentQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1ManagedSubaccountQueryTransLogForTradeParent<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountQueryTransLogForTradeParentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['managed-subaccount']['queryTransLogForTradeParent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1ManagedSubaccountQueryTransLogForTradeParentQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1ManagedSubaccountFetchFutureAssetQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/fetch-future-asset', keyArgs] as const
}

export function getSapiV1ManagedSubaccountFetchFutureAssetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ManagedSubaccountFetchFutureAssetQueryKey>
  >({
    queryKey: getSapiV1ManagedSubaccountFetchFutureAssetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['managed-subaccount']['fetch-future-asset'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ManagedSubaccountFetchFutureAsset<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountFetchFutureAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1ManagedSubaccountFetchFutureAssetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1ManagedSubaccountFetchFutureAsset<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountFetchFutureAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['managed-subaccount']['fetch-future-asset']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1ManagedSubaccountFetchFutureAssetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1ManagedSubaccountMarginAssetQueryKey(
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/marginAsset', keyArgs] as const
}

export function getSapiV1ManagedSubaccountMarginAssetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ManagedSubaccountMarginAssetQueryKey>
  >({
    queryKey: getSapiV1ManagedSubaccountMarginAssetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['managed-subaccount'].marginAsset.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ManagedSubaccountMarginAsset<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountMarginAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1ManagedSubaccountMarginAssetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1ManagedSubaccountMarginAsset<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountMarginAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['marginAsset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1ManagedSubaccountMarginAssetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1ManagedSubaccountInfoQueryKey(
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/info', keyArgs] as const
}

export function getSapiV1ManagedSubaccountInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ManagedSubaccountInfoQueryKey>
  >({
    queryKey: getSapiV1ManagedSubaccountInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['managed-subaccount'].info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ManagedSubaccountInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1ManagedSubaccountInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1ManagedSubaccountInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1ManagedSubaccountInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1ManagedSubaccountDepositAddressQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/deposit/address', keyArgs] as const
}

export function getSapiV1ManagedSubaccountDepositAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ManagedSubaccountDepositAddressQueryKey>
  >({
    queryKey: getSapiV1ManagedSubaccountDepositAddressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['managed-subaccount'].deposit.address.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ManagedSubaccountDepositAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountDepositAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1ManagedSubaccountDepositAddressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1ManagedSubaccountDepositAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountDepositAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['managed-subaccount']['deposit']['address']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1ManagedSubaccountDepositAddressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1ManagedSubaccountQueryTransLogQueryKey(
  options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/managed-subaccount/query-trans-log', keyArgs] as const
}

export function getSapiV1ManagedSubaccountQueryTransLogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ManagedSubaccountQueryTransLogQueryKey>
  >({
    queryKey: getSapiV1ManagedSubaccountQueryTransLogQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['managed-subaccount']['query-trans-log'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ManagedSubaccountQueryTransLog<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountQueryTransLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1ManagedSubaccountQueryTransLogQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1ManagedSubaccountQueryTransLog<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ManagedSubaccountQueryTransLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['managed-subaccount']['query-trans-log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1ManagedSubaccountQueryTransLogQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SubAccountSubAccountApiIpRestrictionQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/subAccountApi/ipRestriction', keyArgs] as const
}

export function getSapiV1SubAccountSubAccountApiIpRestrictionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountSubAccountApiIpRestrictionQueryKey>
  >({
    queryKey: getSapiV1SubAccountSubAccountApiIpRestrictionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account'].subAccountApi.ipRestriction.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountSubAccountApiIpRestriction<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountSubAccountApiIpRestrictionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountSubAccountApiIpRestrictionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountSubAccountApiIpRestriction<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountSubAccountApiIpRestrictionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountSubAccountApiIpRestrictionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSapiV1SubAccountSubAccountApiIpRestrictionIpListMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/subAccountApi/ipRestriction/ipList', 'DELETE'] as const
}

export function getDeleteSapiV1SubAccountSubAccountApiIpRestrictionIpListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSapiV1SubAccountSubAccountApiIpRestrictionIpListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1[
        'sub-account'
      ].subAccountApi.ipRestriction.ipList.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1)['sub-account']['subAccountApi']['ipRestriction']['ipList']['delete']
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
  const mutationDefaults = getDeleteSapiV1SubAccountSubAccountApiIpRestrictionIpListMutationOptions<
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

export function getSapiV1SubAccountTransactionStatisticsQueryKey(
  options: Parameters<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/sub-account/transaction-statistics', keyArgs] as const
}

export function getSapiV1SubAccountTransactionStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SubAccountTransactionStatisticsQueryKey>
  >({
    queryKey: getSapiV1SubAccountTransactionStatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['sub-account']['transaction-statistics'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SubAccountTransactionStatistics<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountTransactionStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SubAccountTransactionStatisticsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SubAccountTransactionStatistics<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SubAccountTransactionStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['sub-account']['transaction-statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SubAccountTransactionStatisticsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1SubAccountEoptionsEnableMutationKey() {
  return ['sapi', '/sapi/v1/sub-account/eoptions/enable', 'POST'] as const
}

export function getPostSapiV1SubAccountEoptionsEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SubAccountEoptionsEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['sub-account'].eoptions.enable.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SubAccountEoptionsEnable<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']>[0]
          options: Parameters<
            (typeof client.sapi.v1)['sub-account']['eoptions']['enable']['post']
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
  const mutationDefaults = getPostSapiV1SubAccountEoptionsEnableMutationOptions<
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

export function getPostSapiV2SubAccountSubAccountApiIpRestrictionMutationKey() {
  return ['sapi', '/sapi/v2/sub-account/subAccountApi/ipRestriction', 'POST'] as const
}

export function getPostSapiV2SubAccountSubAccountApiIpRestrictionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV2SubAccountSubAccountApiIpRestrictionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v2['sub-account'].subAccountApi.ipRestriction.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV2SubAccountSubAccountApiIpRestriction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v2)['sub-account']['subAccountApi']['ipRestriction']['post']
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
  const mutationDefaults = getPostSapiV2SubAccountSubAccountApiIpRestrictionMutationOptions<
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

export function getSapiV4SubAccountAssetsQueryKey(
  options: Parameters<(typeof client.sapi.v4)['sub-account']['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v4/sub-account/assets', keyArgs] as const
}

export function getSapiV4SubAccountAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v4)['sub-account']['assets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV4SubAccountAssetsQueryKey>
  >({
    queryKey: getSapiV4SubAccountAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v4['sub-account'].assets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV4SubAccountAssets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV4SubAccountAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v4)['sub-account']['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV4SubAccountAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV4SubAccountAssets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v4)['sub-account']['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV4SubAccountAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v4)['sub-account']['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV4SubAccountAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3UserDataStreamMutationKey() {
  return ['api', '/api/v3/userDataStream', 'PUT'] as const
}

export function getPutApiV3UserDataStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.userDataStream.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.userDataStream.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.userDataStream.put>[0]
      options?: Parameters<typeof client.api.v3.userDataStream.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3UserDataStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.userDataStream.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.userDataStream.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.userDataStream.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.userDataStream.put>[0]
          options?: Parameters<typeof client.api.v3.userDataStream.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3UserDataStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3UserDataStreamMutationKey() {
  return ['api', '/api/v3/userDataStream', 'POST'] as const
}

export function getPostApiV3UserDataStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.userDataStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.userDataStream.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.userDataStream.post>[0]
      options?: Parameters<typeof client.api.v3.userDataStream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3UserDataStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.userDataStream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.userDataStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.userDataStream.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.userDataStream.post>[0]
          options?: Parameters<typeof client.api.v3.userDataStream.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3UserDataStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3UserDataStreamMutationKey() {
  return ['api', '/api/v3/userDataStream', 'DELETE'] as const
}

export function getDeleteApiV3UserDataStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.userDataStream.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.userDataStream.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.userDataStream.delete>[0]
      options?: Parameters<typeof client.api.v3.userDataStream.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3UserDataStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.userDataStream.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.userDataStream.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.userDataStream.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.userDataStream.delete>[0]
          options?: Parameters<typeof client.api.v3.userDataStream.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3UserDataStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSapiV1UserDataStreamMutationKey() {
  return ['sapi', '/sapi/v1/userDataStream', 'PUT'] as const
}

export function getPutSapiV1UserDataStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.userDataStream.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.userDataStream.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.put>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSapiV1UserDataStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.userDataStream.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSapiV1UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.userDataStream.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.userDataStream.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.userDataStream.put>[0]
          options?: Parameters<typeof client.sapi.v1.userDataStream.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSapiV1UserDataStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSapiV1UserDataStreamMutationKey() {
  return ['sapi', '/sapi/v1/userDataStream', 'POST'] as const
}

export function getPostSapiV1UserDataStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.userDataStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.userDataStream.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.post>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1UserDataStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.userDataStream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.userDataStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.userDataStream.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.userDataStream.post>[0]
          options?: Parameters<typeof client.sapi.v1.userDataStream.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1UserDataStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSapiV1UserDataStreamMutationKey() {
  return ['sapi', '/sapi/v1/userDataStream', 'DELETE'] as const
}

export function getDeleteSapiV1UserDataStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.userDataStream.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.userDataStream.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.delete>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSapiV1UserDataStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.userDataStream.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSapiV1UserDataStream<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.userDataStream.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.userDataStream.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.userDataStream.delete>[0]
          options?: Parameters<typeof client.sapi.v1.userDataStream.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSapiV1UserDataStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSapiV1UserDataStreamIsolatedMutationKey() {
  return ['sapi', '/sapi/v1/userDataStream/isolated', 'PUT'] as const
}

export function getPutSapiV1UserDataStreamIsolatedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.put>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSapiV1UserDataStreamIsolatedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.userDataStream.isolated.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSapiV1UserDataStreamIsolated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.put>[0]
          options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSapiV1UserDataStreamIsolatedMutationOptions<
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

export function getPostSapiV1UserDataStreamIsolatedMutationKey() {
  return ['sapi', '/sapi/v1/userDataStream/isolated', 'POST'] as const
}

export function getPostSapiV1UserDataStreamIsolatedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.post>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1UserDataStreamIsolatedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.userDataStream.isolated.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1UserDataStreamIsolated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.post>[0]
          options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1UserDataStreamIsolatedMutationOptions<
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

export function getDeleteSapiV1UserDataStreamIsolatedMutationKey() {
  return ['sapi', '/sapi/v1/userDataStream/isolated', 'DELETE'] as const
}

export function getDeleteSapiV1UserDataStreamIsolatedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.delete>[0]
      options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSapiV1UserDataStreamIsolatedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.userDataStream.isolated.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSapiV1UserDataStreamIsolated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.userDataStream.isolated.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.userDataStream.isolated.delete>[0]
          options?: Parameters<typeof client.sapi.v1.userDataStream.isolated.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSapiV1UserDataStreamIsolatedMutationOptions<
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

export function getSapiV1FiatOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.fiat.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/fiat/orders', keyArgs] as const
}

export function getSapiV1FiatOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.fiat.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1FiatOrdersQueryKey>
  >({
    queryKey: getSapiV1FiatOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.fiat.orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1FiatOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1FiatOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.fiat.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1FiatOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1FiatOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.fiat.orders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1FiatOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.fiat.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1FiatOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1FiatPaymentsQueryKey(
  options: Parameters<typeof client.sapi.v1.fiat.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/fiat/payments', keyArgs] as const
}

export function getSapiV1FiatPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.fiat.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1FiatPaymentsQueryKey>
  >({
    queryKey: getSapiV1FiatPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.fiat.payments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1FiatPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1FiatPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.fiat.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1FiatPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1FiatPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.fiat.payments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1FiatPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.fiat.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1FiatPaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1LendingProjectListQueryKey(
  options: Parameters<typeof client.sapi.v1.lending.project.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/project/list', keyArgs] as const
}

export function getSapiV1LendingProjectListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.lending.project.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingProjectListQueryKey>
  >({
    queryKey: getSapiV1LendingProjectListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending.project.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingProjectList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingProjectListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.lending.project.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1LendingProjectListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingProjectList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.lending.project.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingProjectListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.lending.project.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1LendingProjectListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1LendingCustomizedFixedPurchaseMutationKey() {
  return ['sapi', '/sapi/v1/lending/customizedFixed/purchase', 'POST'] as const
}

export function getPostSapiV1LendingCustomizedFixedPurchaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.customizedFixed.purchase.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.lending.customizedFixed.purchase.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.lending.customizedFixed.purchase.post>[0]
      options: Parameters<typeof client.sapi.v1.lending.customizedFixed.purchase.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LendingCustomizedFixedPurchaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.lending.customizedFixed.purchase.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LendingCustomizedFixedPurchase<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.customizedFixed.purchase.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.lending.customizedFixed.purchase.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.lending.customizedFixed.purchase.post>[0]
          options: Parameters<typeof client.sapi.v1.lending.customizedFixed.purchase.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1LendingCustomizedFixedPurchaseMutationOptions<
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

export function getSapiV1LendingProjectPositionListQueryKey(
  options: Parameters<typeof client.sapi.v1.lending.project.position.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/project/position/list', keyArgs] as const
}

export function getSapiV1LendingProjectPositionListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.lending.project.position.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingProjectPositionListQueryKey>
  >({
    queryKey: getSapiV1LendingProjectPositionListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending.project.position.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingProjectPositionList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingProjectPositionListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.lending.project.position.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingProjectPositionListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingProjectPositionList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.lending.project.position.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingProjectPositionListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.lending.project.position.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingProjectPositionListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1LendingPositionChangedMutationKey() {
  return ['sapi', '/sapi/v1/lending/positionChanged', 'POST'] as const
}

export function getPostSapiV1LendingPositionChangedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.positionChanged.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.lending.positionChanged.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.lending.positionChanged.post>[0]
      options: Parameters<typeof client.sapi.v1.lending.positionChanged.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LendingPositionChangedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.lending.positionChanged.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LendingPositionChanged<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.lending.positionChanged.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.lending.positionChanged.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.lending.positionChanged.post>[0]
          options: Parameters<typeof client.sapi.v1.lending.positionChanged.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1LendingPositionChangedMutationOptions<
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

export function getSapiV1MiningPubAlgoListQueryKey() {
  return ['sapi', '/sapi/v1/mining/pub/algoList'] as const
}

export function getSapiV1MiningPubAlgoListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.sapi.v1.mining.pub.algoList.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MiningPubAlgoListQueryKey>
  >({
    queryKey: getSapiV1MiningPubAlgoListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.mining.pub.algoList.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MiningPubAlgoList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningPubAlgoListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.mining.pub.algoList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSapiV1MiningPubAlgoListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MiningPubAlgoList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.pub.algoList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningPubAlgoListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.mining.pub.algoList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSapiV1MiningPubAlgoListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MiningPubCoinListQueryKey() {
  return ['sapi', '/sapi/v1/mining/pub/coinList'] as const
}

export function getSapiV1MiningPubCoinListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.sapi.v1.mining.pub.coinList.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MiningPubCoinListQueryKey>
  >({
    queryKey: getSapiV1MiningPubCoinListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.mining.pub.coinList.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MiningPubCoinList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningPubCoinListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.mining.pub.coinList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSapiV1MiningPubCoinListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MiningPubCoinList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.pub.coinList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningPubCoinListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.mining.pub.coinList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSapiV1MiningPubCoinListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MiningWorkerDetailQueryKey(
  options: Parameters<typeof client.sapi.v1.mining.worker.detail.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/worker/detail', keyArgs] as const
}

export function getSapiV1MiningWorkerDetailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.mining.worker.detail.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MiningWorkerDetailQueryKey>
  >({
    queryKey: getSapiV1MiningWorkerDetailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.mining.worker.detail.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MiningWorkerDetail<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningWorkerDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.worker.detail.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MiningWorkerDetailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MiningWorkerDetail<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.worker.detail.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningWorkerDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.worker.detail.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MiningWorkerDetailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MiningWorkerListQueryKey(
  options: Parameters<typeof client.sapi.v1.mining.worker.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/worker/list', keyArgs] as const
}

export function getSapiV1MiningWorkerListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.mining.worker.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MiningWorkerListQueryKey>
  >({
    queryKey: getSapiV1MiningWorkerListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.mining.worker.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MiningWorkerList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningWorkerListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.worker.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MiningWorkerListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MiningWorkerList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.worker.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningWorkerListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.worker.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MiningWorkerListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MiningPaymentListQueryKey(
  options: Parameters<typeof client.sapi.v1.mining.payment.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/payment/list', keyArgs] as const
}

export function getSapiV1MiningPaymentListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.mining.payment.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MiningPaymentListQueryKey>
  >({
    queryKey: getSapiV1MiningPaymentListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.mining.payment.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MiningPaymentList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningPaymentListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.payment.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MiningPaymentListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MiningPaymentList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.payment.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningPaymentListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.payment.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MiningPaymentListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MiningPaymentOtherQueryKey(
  options: Parameters<typeof client.sapi.v1.mining.payment.other.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/payment/other', keyArgs] as const
}

export function getSapiV1MiningPaymentOtherQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.mining.payment.other.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MiningPaymentOtherQueryKey>
  >({
    queryKey: getSapiV1MiningPaymentOtherQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.mining.payment.other.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MiningPaymentOther<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningPaymentOtherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.payment.other.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MiningPaymentOtherQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MiningPaymentOther<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.payment.other.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningPaymentOtherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.payment.other.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MiningPaymentOtherQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1MiningHashTransferConfigDetailsListQueryKey(
  options: Parameters<
    (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/hash-transfer/config/details/list', keyArgs] as const
}

export function getSapiV1MiningHashTransferConfigDetailsListQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MiningHashTransferConfigDetailsListQueryKey>
  >({
    queryKey: getSapiV1MiningHashTransferConfigDetailsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.mining['hash-transfer'].config.details.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MiningHashTransferConfigDetailsList<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningHashTransferConfigDetailsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MiningHashTransferConfigDetailsListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MiningHashTransferConfigDetailsList<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningHashTransferConfigDetailsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.mining)['hash-transfer']['config']['details']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MiningHashTransferConfigDetailsListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MiningHashTransferProfitDetailsQueryKey(
  options: Parameters<
    (typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/hash-transfer/profit/details', keyArgs] as const
}

export function getSapiV1MiningHashTransferProfitDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MiningHashTransferProfitDetailsQueryKey>
  >({
    queryKey: getSapiV1MiningHashTransferProfitDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.mining['hash-transfer'].profit.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MiningHashTransferProfitDetails<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningHashTransferProfitDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MiningHashTransferProfitDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MiningHashTransferProfitDetails<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningHashTransferProfitDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.mining)['hash-transfer']['profit']['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MiningHashTransferProfitDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1MiningHashTransferConfigMutationKey() {
  return ['sapi', '/sapi/v1/mining/hash-transfer/config', 'POST'] as const
}

export function getPostSapiV1MiningHashTransferConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1MiningHashTransferConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.mining['hash-transfer'].config.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1MiningHashTransferConfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.mining)['hash-transfer']['config']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1MiningHashTransferConfigMutationOptions<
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

export function getPostSapiV1MiningHashTransferConfigCancelMutationKey() {
  return ['sapi', '/sapi/v1/mining/hash-transfer/config/cancel', 'POST'] as const
}

export function getPostSapiV1MiningHashTransferConfigCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1MiningHashTransferConfigCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.mining['hash-transfer'].config.cancel.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1MiningHashTransferConfigCancel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1.mining)['hash-transfer']['config']['cancel']['post']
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
  const mutationDefaults = getPostSapiV1MiningHashTransferConfigCancelMutationOptions<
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

export function getSapiV1MiningStatisticsUserStatusQueryKey(
  options: Parameters<typeof client.sapi.v1.mining.statistics.user.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/statistics/user/status', keyArgs] as const
}

export function getSapiV1MiningStatisticsUserStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.mining.statistics.user.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MiningStatisticsUserStatusQueryKey>
  >({
    queryKey: getSapiV1MiningStatisticsUserStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.mining.statistics.user.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MiningStatisticsUserStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningStatisticsUserStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.statistics.user.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MiningStatisticsUserStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MiningStatisticsUserStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningStatisticsUserStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.statistics.user.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MiningStatisticsUserStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MiningStatisticsUserListQueryKey(
  options: Parameters<typeof client.sapi.v1.mining.statistics.user.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/statistics/user/list', keyArgs] as const
}

export function getSapiV1MiningStatisticsUserListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.mining.statistics.user.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MiningStatisticsUserListQueryKey>
  >({
    queryKey: getSapiV1MiningStatisticsUserListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.mining.statistics.user.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MiningStatisticsUserList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningStatisticsUserListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.statistics.user.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1MiningStatisticsUserListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1MiningStatisticsUserList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.statistics.user.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningStatisticsUserListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.statistics.user.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1MiningStatisticsUserListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1MiningPaymentUidQueryKey(
  options: Parameters<typeof client.sapi.v1.mining.payment.uid.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/mining/payment/uid', keyArgs] as const
}

export function getSapiV1MiningPaymentUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.mining.payment.uid.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1MiningPaymentUidQueryKey>
  >({
    queryKey: getSapiV1MiningPaymentUidQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.mining.payment.uid.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1MiningPaymentUid<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningPaymentUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.payment.uid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1MiningPaymentUidQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1MiningPaymentUid<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.mining.payment.uid.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1MiningPaymentUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.mining.payment.uid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1MiningPaymentUidQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1FuturesTransferQueryKey(
  options: Parameters<typeof client.sapi.v1.futures.transfer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/futures/transfer', keyArgs] as const
}

export function getSapiV1FuturesTransferQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.futures.transfer.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1FuturesTransferQueryKey>
  >({
    queryKey: getSapiV1FuturesTransferQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.futures.transfer.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1FuturesTransfer<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1FuturesTransferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.futures.transfer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1FuturesTransferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1FuturesTransfer<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1FuturesTransferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.futures.transfer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1FuturesTransferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1FuturesTransferMutationKey() {
  return ['sapi', '/sapi/v1/futures/transfer', 'POST'] as const
}

export function getPostSapiV1FuturesTransferMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.futures.transfer.post>[0]
      options: Parameters<typeof client.sapi.v1.futures.transfer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1FuturesTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.futures.transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1FuturesTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.futures.transfer.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.futures.transfer.post>[0]
          options: Parameters<typeof client.sapi.v1.futures.transfer.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1FuturesTransferMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1FuturesHistDataLinkQueryKey(
  options: Parameters<typeof client.sapi.v1.futures.histDataLink.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/futures/histDataLink', keyArgs] as const
}

export function getSapiV1FuturesHistDataLinkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.futures.histDataLink.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1FuturesHistDataLinkQueryKey>
  >({
    queryKey: getSapiV1FuturesHistDataLinkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.futures.histDataLink.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1FuturesHistDataLink<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1FuturesHistDataLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.futures.histDataLink.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1FuturesHistDataLinkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1FuturesHistDataLink<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.futures.histDataLink.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1FuturesHistDataLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.futures.histDataLink.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1FuturesHistDataLinkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1AlgoFuturesNewOrderVpMutationKey() {
  return ['sapi', '/sapi/v1/algo/futures/newOrderVp', 'POST'] as const
}

export function getPostSapiV1AlgoFuturesNewOrderVpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderVp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderVp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.algo.futures.newOrderVp.post>[0]
      options: Parameters<typeof client.sapi.v1.algo.futures.newOrderVp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1AlgoFuturesNewOrderVpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.algo.futures.newOrderVp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1AlgoFuturesNewOrderVp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderVp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderVp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.algo.futures.newOrderVp.post>[0]
          options: Parameters<typeof client.sapi.v1.algo.futures.newOrderVp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1AlgoFuturesNewOrderVpMutationOptions<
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

export function getPostSapiV1AlgoFuturesNewOrderTwapMutationKey() {
  return ['sapi', '/sapi/v1/algo/futures/newOrderTwap', 'POST'] as const
}

export function getPostSapiV1AlgoFuturesNewOrderTwapMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderTwap.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderTwap.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.algo.futures.newOrderTwap.post>[0]
      options: Parameters<typeof client.sapi.v1.algo.futures.newOrderTwap.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1AlgoFuturesNewOrderTwapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.algo.futures.newOrderTwap.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1AlgoFuturesNewOrderTwap<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderTwap.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.futures.newOrderTwap.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.algo.futures.newOrderTwap.post>[0]
          options: Parameters<typeof client.sapi.v1.algo.futures.newOrderTwap.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1AlgoFuturesNewOrderTwapMutationOptions<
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

export function getDeleteSapiV1AlgoFuturesOrderMutationKey() {
  return ['sapi', '/sapi/v1/algo/futures/order', 'DELETE'] as const
}

export function getDeleteSapiV1AlgoFuturesOrderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.order.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.order.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.algo.futures.order.delete>[0]
      options: Parameters<typeof client.sapi.v1.algo.futures.order.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSapiV1AlgoFuturesOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.algo.futures.order.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSapiV1AlgoFuturesOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.order.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.futures.order.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.algo.futures.order.delete>[0]
          options: Parameters<typeof client.sapi.v1.algo.futures.order.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSapiV1AlgoFuturesOrderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1AlgoFuturesOpenOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.algo.futures.openOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/futures/openOrders', keyArgs] as const
}

export function getSapiV1AlgoFuturesOpenOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.algo.futures.openOrders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AlgoFuturesOpenOrdersQueryKey>
  >({
    queryKey: getSapiV1AlgoFuturesOpenOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.algo.futures.openOrders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AlgoFuturesOpenOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoFuturesOpenOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.futures.openOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1AlgoFuturesOpenOrdersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1AlgoFuturesOpenOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.futures.openOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoFuturesOpenOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.futures.openOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1AlgoFuturesOpenOrdersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1AlgoFuturesHistoricalOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.algo.futures.historicalOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/futures/historicalOrders', keyArgs] as const
}

export function getSapiV1AlgoFuturesHistoricalOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.algo.futures.historicalOrders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AlgoFuturesHistoricalOrdersQueryKey>
  >({
    queryKey: getSapiV1AlgoFuturesHistoricalOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.algo.futures.historicalOrders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AlgoFuturesHistoricalOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoFuturesHistoricalOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.futures.historicalOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1AlgoFuturesHistoricalOrdersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1AlgoFuturesHistoricalOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.futures.historicalOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoFuturesHistoricalOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.futures.historicalOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1AlgoFuturesHistoricalOrdersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1AlgoFuturesSubOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.algo.futures.subOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/futures/subOrders', keyArgs] as const
}

export function getSapiV1AlgoFuturesSubOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.algo.futures.subOrders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AlgoFuturesSubOrdersQueryKey>
  >({
    queryKey: getSapiV1AlgoFuturesSubOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.algo.futures.subOrders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AlgoFuturesSubOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoFuturesSubOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.futures.subOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AlgoFuturesSubOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AlgoFuturesSubOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.futures.subOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoFuturesSubOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.futures.subOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AlgoFuturesSubOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1AlgoSpotNewOrderTwapMutationKey() {
  return ['sapi', '/sapi/v1/algo/spot/newOrderTwap', 'POST'] as const
}

export function getPostSapiV1AlgoSpotNewOrderTwapMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.newOrderTwap.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.newOrderTwap.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.algo.spot.newOrderTwap.post>[0]
      options: Parameters<typeof client.sapi.v1.algo.spot.newOrderTwap.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1AlgoSpotNewOrderTwapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.algo.spot.newOrderTwap.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1AlgoSpotNewOrderTwap<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.newOrderTwap.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.spot.newOrderTwap.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.algo.spot.newOrderTwap.post>[0]
          options: Parameters<typeof client.sapi.v1.algo.spot.newOrderTwap.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1AlgoSpotNewOrderTwapMutationOptions<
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

export function getDeleteSapiV1AlgoSpotOrderMutationKey() {
  return ['sapi', '/sapi/v1/algo/spot/order', 'DELETE'] as const
}

export function getDeleteSapiV1AlgoSpotOrderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.order.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.order.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.algo.spot.order.delete>[0]
      options: Parameters<typeof client.sapi.v1.algo.spot.order.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSapiV1AlgoSpotOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.algo.spot.order.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSapiV1AlgoSpotOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.order.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.spot.order.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.algo.spot.order.delete>[0]
          options: Parameters<typeof client.sapi.v1.algo.spot.order.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSapiV1AlgoSpotOrderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1AlgoSpotOpenOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.algo.spot.openOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/spot/openOrders', keyArgs] as const
}

export function getSapiV1AlgoSpotOpenOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.algo.spot.openOrders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AlgoSpotOpenOrdersQueryKey>
  >({
    queryKey: getSapiV1AlgoSpotOpenOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.algo.spot.openOrders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AlgoSpotOpenOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoSpotOpenOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.spot.openOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AlgoSpotOpenOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AlgoSpotOpenOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.spot.openOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoSpotOpenOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.spot.openOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AlgoSpotOpenOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1AlgoSpotHistoricalOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.algo.spot.historicalOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/spot/historicalOrders', keyArgs] as const
}

export function getSapiV1AlgoSpotHistoricalOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.algo.spot.historicalOrders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AlgoSpotHistoricalOrdersQueryKey>
  >({
    queryKey: getSapiV1AlgoSpotHistoricalOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.algo.spot.historicalOrders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AlgoSpotHistoricalOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoSpotHistoricalOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.spot.historicalOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1AlgoSpotHistoricalOrdersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1AlgoSpotHistoricalOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.spot.historicalOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoSpotHistoricalOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.spot.historicalOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1AlgoSpotHistoricalOrdersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1AlgoSpotSubOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.algo.spot.subOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/algo/spot/subOrders', keyArgs] as const
}

export function getSapiV1AlgoSpotSubOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.algo.spot.subOrders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1AlgoSpotSubOrdersQueryKey>
  >({
    queryKey: getSapiV1AlgoSpotSubOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.algo.spot.subOrders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1AlgoSpotSubOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoSpotSubOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.spot.subOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1AlgoSpotSubOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1AlgoSpotSubOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.algo.spot.subOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1AlgoSpotSubOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.algo.spot.subOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1AlgoSpotSubOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1PortfolioAccountQueryKey(
  options: Parameters<typeof client.sapi.v1.portfolio.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/portfolio/account', keyArgs] as const
}

export function getSapiV1PortfolioAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.portfolio.account.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1PortfolioAccountQueryKey>
  >({
    queryKey: getSapiV1PortfolioAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.portfolio.account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1PortfolioAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.portfolio.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1PortfolioAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1PortfolioAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.portfolio.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.portfolio.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1PortfolioAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1PortfolioCollateralRateQueryKey() {
  return ['sapi', '/sapi/v1/portfolio/collateralRate'] as const
}

export function getSapiV1PortfolioCollateralRateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.sapi.v1.portfolio.collateralRate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1PortfolioCollateralRateQueryKey>
  >({
    queryKey: getSapiV1PortfolioCollateralRateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.portfolio.collateralRate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1PortfolioCollateralRate<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioCollateralRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.portfolio.collateralRate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSapiV1PortfolioCollateralRateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1PortfolioCollateralRate<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.portfolio.collateralRate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioCollateralRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.portfolio.collateralRate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSapiV1PortfolioCollateralRateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV2PortfolioCollateralRateQueryKey(
  options: Parameters<typeof client.sapi.v2.portfolio.collateralRate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/portfolio/collateralRate', keyArgs] as const
}

export function getSapiV2PortfolioCollateralRateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v2.portfolio.collateralRate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV2PortfolioCollateralRateQueryKey>
  >({
    queryKey: getSapiV2PortfolioCollateralRateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v2.portfolio.collateralRate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV2PortfolioCollateralRate<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2PortfolioCollateralRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.portfolio.collateralRate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV2PortfolioCollateralRateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV2PortfolioCollateralRate<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.portfolio.collateralRate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2PortfolioCollateralRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.portfolio.collateralRate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV2PortfolioCollateralRateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1PortfolioPmLoanQueryKey(
  options: Parameters<typeof client.sapi.v1.portfolio.pmLoan.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/portfolio/pmLoan', keyArgs] as const
}

export function getSapiV1PortfolioPmLoanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.portfolio.pmLoan.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1PortfolioPmLoanQueryKey>
  >({
    queryKey: getSapiV1PortfolioPmLoanQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.portfolio.pmLoan.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1PortfolioPmLoan<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioPmLoanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.portfolio.pmLoan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1PortfolioPmLoanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1PortfolioPmLoan<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.portfolio.pmLoan.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioPmLoanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.portfolio.pmLoan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1PortfolioPmLoanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1PortfolioRepayMutationKey() {
  return ['sapi', '/sapi/v1/portfolio/repay', 'POST'] as const
}

export function getPostSapiV1PortfolioRepayMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.repay.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.portfolio.repay.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.portfolio.repay.post>[0]
      options: Parameters<typeof client.sapi.v1.portfolio.repay.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1PortfolioRepayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.portfolio.repay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1PortfolioRepay<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.portfolio.repay.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.portfolio.repay.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.portfolio.repay.post>[0]
          options: Parameters<typeof client.sapi.v1.portfolio.repay.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1PortfolioRepayMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1PortfolioInterestHistoryQueryKey(
  options: Parameters<(typeof client.sapi.v1.portfolio)['interest-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/portfolio/interest-history', keyArgs] as const
}

export function getSapiV1PortfolioInterestHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.portfolio)['interest-history']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1PortfolioInterestHistoryQueryKey>
  >({
    queryKey: getSapiV1PortfolioInterestHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.portfolio['interest-history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1PortfolioInterestHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioInterestHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.portfolio)['interest-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1PortfolioInterestHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1PortfolioInterestHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['interest-history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioInterestHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.portfolio)['interest-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1PortfolioInterestHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1PortfolioAssetIndexPriceQueryKey(
  options?: Parameters<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/portfolio/asset-index-price', keyArgs] as const
}

export function getSapiV1PortfolioAssetIndexPriceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1PortfolioAssetIndexPriceQueryKey>
  >({
    queryKey: getSapiV1PortfolioAssetIndexPriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.portfolio['asset-index-price'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1PortfolioAssetIndexPrice<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioAssetIndexPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSapiV1PortfolioAssetIndexPriceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1PortfolioAssetIndexPrice<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioAssetIndexPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sapi.v1.portfolio)['asset-index-price']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSapiV1PortfolioAssetIndexPriceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1PortfolioAutoCollectionMutationKey() {
  return ['sapi', '/sapi/v1/portfolio/auto-collection', 'POST'] as const
}

export function getPostSapiV1PortfolioAutoCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1PortfolioAutoCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.portfolio['auto-collection'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1PortfolioAutoCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.portfolio)['auto-collection']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1PortfolioAutoCollectionMutationOptions<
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

export function getPostSapiV1PortfolioBnbTransferMutationKey() {
  return ['sapi', '/sapi/v1/portfolio/bnb-transfer', 'POST'] as const
}

export function getPostSapiV1PortfolioBnbTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1PortfolioBnbTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.portfolio['bnb-transfer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1PortfolioBnbTransfer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.portfolio)['bnb-transfer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1PortfolioBnbTransferMutationOptions<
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

export function getSapiV1PortfolioRepayFuturesSwitchQueryKey(
  options: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/portfolio/repay-futures-switch', keyArgs] as const
}

export function getSapiV1PortfolioRepayFuturesSwitchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1PortfolioRepayFuturesSwitchQueryKey>
  >({
    queryKey: getSapiV1PortfolioRepayFuturesSwitchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.portfolio['repay-futures-switch'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1PortfolioRepayFuturesSwitch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioRepayFuturesSwitchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1PortfolioRepayFuturesSwitchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1PortfolioRepayFuturesSwitch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioRepayFuturesSwitchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1PortfolioRepayFuturesSwitchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1PortfolioRepayFuturesSwitchMutationKey() {
  return ['sapi', '/sapi/v1/portfolio/repay-futures-switch', 'POST'] as const
}

export function getPostSapiV1PortfolioRepayFuturesSwitchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1PortfolioRepayFuturesSwitchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.portfolio['repay-futures-switch'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1PortfolioRepayFuturesSwitch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.portfolio)['repay-futures-switch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1PortfolioRepayFuturesSwitchMutationOptions<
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

export function getPostSapiV1PortfolioRepayFuturesNegativeBalanceMutationKey() {
  return ['sapi', '/sapi/v1/portfolio/repay-futures-negative-balance', 'POST'] as const
}

export function getPostSapiV1PortfolioRepayFuturesNegativeBalanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1PortfolioRepayFuturesNegativeBalanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.portfolio['repay-futures-negative-balance'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1PortfolioRepayFuturesNegativeBalance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1.portfolio)['repay-futures-negative-balance']['post']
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
  const mutationDefaults = getPostSapiV1PortfolioRepayFuturesNegativeBalanceMutationOptions<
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

export function getSapiV1PortfolioMarginAssetLeverageQueryKey() {
  return ['sapi', '/sapi/v1/portfolio/margin-asset-leverage'] as const
}

export function getSapiV1PortfolioMarginAssetLeverageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1PortfolioMarginAssetLeverageQueryKey>
  >({
    queryKey: getSapiV1PortfolioMarginAssetLeverageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.portfolio['margin-asset-leverage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1PortfolioMarginAssetLeverage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioMarginAssetLeverageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSapiV1PortfolioMarginAssetLeverageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1PortfolioMarginAssetLeverage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PortfolioMarginAssetLeverageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sapi.v1.portfolio)['margin-asset-leverage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSapiV1PortfolioMarginAssetLeverageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1PortfolioAssetCollectionMutationKey() {
  return ['sapi', '/sapi/v1/portfolio/asset-collection', 'POST'] as const
}

export function getPostSapiV1PortfolioAssetCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1PortfolioAssetCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.portfolio['asset-collection'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1PortfolioAssetCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.portfolio)['asset-collection']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1PortfolioAssetCollectionMutationOptions<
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

export function getSapiV1BlvtTokenInfoQueryKey(
  options?: Parameters<typeof client.sapi.v1.blvt.tokenInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/blvt/tokenInfo', keyArgs] as const
}

export function getSapiV1BlvtTokenInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>['error'], null>,
>(options?: Parameters<typeof client.sapi.v1.blvt.tokenInfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1BlvtTokenInfoQueryKey>
  >({
    queryKey: getSapiV1BlvtTokenInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.blvt.tokenInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1BlvtTokenInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1BlvtTokenInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.blvt.tokenInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSapiV1BlvtTokenInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1BlvtTokenInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.blvt.tokenInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1BlvtTokenInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.blvt.tokenInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSapiV1BlvtTokenInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1BlvtSubscribeMutationKey() {
  return ['sapi', '/sapi/v1/blvt/subscribe', 'POST'] as const
}

export function getPostSapiV1BlvtSubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.blvt.subscribe.post>[0]
      options: Parameters<typeof client.sapi.v1.blvt.subscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1BlvtSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.blvt.subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1BlvtSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.blvt.subscribe.post>[0]
          options: Parameters<typeof client.sapi.v1.blvt.subscribe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1BlvtSubscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1BlvtSubscribeRecordQueryKey(
  options: Parameters<typeof client.sapi.v1.blvt.subscribe.record.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/blvt/subscribe/record', keyArgs] as const
}

export function getSapiV1BlvtSubscribeRecordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.blvt.subscribe.record.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1BlvtSubscribeRecordQueryKey>
  >({
    queryKey: getSapiV1BlvtSubscribeRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.blvt.subscribe.record.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1BlvtSubscribeRecord<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1BlvtSubscribeRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.blvt.subscribe.record.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1BlvtSubscribeRecordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1BlvtSubscribeRecord<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.blvt.subscribe.record.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1BlvtSubscribeRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.blvt.subscribe.record.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1BlvtSubscribeRecordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1BlvtRedeemMutationKey() {
  return ['sapi', '/sapi/v1/blvt/redeem', 'POST'] as const
}

export function getPostSapiV1BlvtRedeemMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.blvt.redeem.post>[0]
      options: Parameters<typeof client.sapi.v1.blvt.redeem.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1BlvtRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.blvt.redeem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1BlvtRedeem<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.blvt.redeem.post>[0]
          options: Parameters<typeof client.sapi.v1.blvt.redeem.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1BlvtRedeemMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1BlvtRedeemRecordQueryKey(
  options: Parameters<typeof client.sapi.v1.blvt.redeem.record.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/blvt/redeem/record', keyArgs] as const
}

export function getSapiV1BlvtRedeemRecordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.blvt.redeem.record.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1BlvtRedeemRecordQueryKey>
  >({
    queryKey: getSapiV1BlvtRedeemRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.blvt.redeem.record.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1BlvtRedeemRecord<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1BlvtRedeemRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.blvt.redeem.record.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1BlvtRedeemRecordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1BlvtRedeemRecord<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.blvt.redeem.record.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1BlvtRedeemRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.blvt.redeem.record.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1BlvtRedeemRecordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1BlvtUserLimitQueryKey(
  options: Parameters<typeof client.sapi.v1.blvt.userLimit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/blvt/userLimit', keyArgs] as const
}

export function getSapiV1BlvtUserLimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.blvt.userLimit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1BlvtUserLimitQueryKey>
  >({
    queryKey: getSapiV1BlvtUserLimitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.blvt.userLimit.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1BlvtUserLimit<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1BlvtUserLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.blvt.userLimit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1BlvtUserLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1BlvtUserLimit<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.blvt.userLimit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1BlvtUserLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.blvt.userLimit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1BlvtUserLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1C2cOrderMatchListUserOrderHistoryQueryKey(
  options: Parameters<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/c2c/orderMatch/listUserOrderHistory', keyArgs] as const
}

export function getSapiV1C2cOrderMatchListUserOrderHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1C2cOrderMatchListUserOrderHistoryQueryKey>
  >({
    queryKey: getSapiV1C2cOrderMatchListUserOrderHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1C2cOrderMatchListUserOrderHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1C2cOrderMatchListUserOrderHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1C2cOrderMatchListUserOrderHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1C2cOrderMatchListUserOrderHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1C2cOrderMatchListUserOrderHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.c2c.orderMatch.listUserOrderHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1C2cOrderMatchListUserOrderHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LoanVipOngoingOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.ongoing.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/ongoing/orders', keyArgs] as const
}

export function getSapiV1LoanVipOngoingOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.vip.ongoing.orders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanVipOngoingOrdersQueryKey>
  >({
    queryKey: getSapiV1LoanVipOngoingOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.vip.ongoing.orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanVipOngoingOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipOngoingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.ongoing.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1LoanVipOngoingOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanVipOngoingOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.ongoing.orders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipOngoingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.ongoing.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1LoanVipOngoingOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1LoanVipRepayMutationKey() {
  return ['sapi', '/sapi/v1/loan/vip/repay', 'POST'] as const
}

export function getPostSapiV1LoanVipRepayMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.loan.vip.repay.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.vip.repay.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LoanVipRepayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.loan.vip.repay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LoanVipRepay<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.loan.vip.repay.post>[0]
          options: Parameters<typeof client.sapi.v1.loan.vip.repay.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1LoanVipRepayMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1LoanVipRepayHistoryQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.repay.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/repay/history', keyArgs] as const
}

export function getSapiV1LoanVipRepayHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.vip.repay.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanVipRepayHistoryQueryKey>
  >({
    queryKey: getSapiV1LoanVipRepayHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.vip.repay.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanVipRepayHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipRepayHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.repay.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1LoanVipRepayHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanVipRepayHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.repay.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipRepayHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.repay.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1LoanVipRepayHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1LoanVipCollateralAccountQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.collateral.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/collateral/account', keyArgs] as const
}

export function getSapiV1LoanVipCollateralAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.vip.collateral.account.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanVipCollateralAccountQueryKey>
  >({
    queryKey: getSapiV1LoanVipCollateralAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.vip.collateral.account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanVipCollateralAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipCollateralAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.collateral.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LoanVipCollateralAccountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanVipCollateralAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipCollateralAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.collateral.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LoanVipCollateralAccountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1LoanVipBorrowMutationKey() {
  return ['sapi', '/sapi/v1/loan/vip/borrow', 'POST'] as const
}

export function getPostSapiV1LoanVipBorrowMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.vip.borrow.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.borrow.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.loan.vip.borrow.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.vip.borrow.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LoanVipBorrowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.loan.vip.borrow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LoanVipBorrow<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.vip.borrow.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.borrow.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.loan.vip.borrow.post>[0]
          options: Parameters<typeof client.sapi.v1.loan.vip.borrow.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1LoanVipBorrowMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1LoanVipLoanableDataQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.loanable.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/loanable/data', keyArgs] as const
}

export function getSapiV1LoanVipLoanableDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.vip.loanable.data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanVipLoanableDataQueryKey>
  >({
    queryKey: getSapiV1LoanVipLoanableDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.vip.loanable.data.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanVipLoanableData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipLoanableDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.loanable.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1LoanVipLoanableDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanVipLoanableData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.loanable.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipLoanableDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.loanable.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1LoanVipLoanableDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1LoanVipCollateralDataQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.collateral.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/collateral/data', keyArgs] as const
}

export function getSapiV1LoanVipCollateralDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.vip.collateral.data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanVipCollateralDataQueryKey>
  >({
    queryKey: getSapiV1LoanVipCollateralDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.vip.collateral.data.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanVipCollateralData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipCollateralDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.collateral.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LoanVipCollateralDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanVipCollateralData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.collateral.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipCollateralDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.collateral.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LoanVipCollateralDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LoanVipRequestDataQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.request.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/request/data', keyArgs] as const
}

export function getSapiV1LoanVipRequestDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.vip.request.data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanVipRequestDataQueryKey>
  >({
    queryKey: getSapiV1LoanVipRequestDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.vip.request.data.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanVipRequestData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipRequestDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.request.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1LoanVipRequestDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanVipRequestData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipRequestDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.request.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1LoanVipRequestDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1LoanVipRequestInterestRateQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.vip.request.interestRate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/vip/request/interestRate', keyArgs] as const
}

export function getSapiV1LoanVipRequestInterestRateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.vip.request.interestRate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanVipRequestInterestRateQueryKey>
  >({
    queryKey: getSapiV1LoanVipRequestInterestRateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.vip.request.interestRate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanVipRequestInterestRate<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipRequestInterestRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.request.interestRate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LoanVipRequestInterestRateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanVipRequestInterestRate<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.request.interestRate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanVipRequestInterestRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.vip.request.interestRate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LoanVipRequestInterestRateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1LoanVipRenewMutationKey() {
  return ['sapi', '/sapi/v1/loan/vip/renew', 'POST'] as const
}

export function getPostSapiV1LoanVipRenewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.vip.renew.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.vip.renew.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.loan.vip.renew.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.vip.renew.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LoanVipRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.loan.vip.renew.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LoanVipRenew<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.vip.renew.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.vip.renew.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.loan.vip.renew.post>[0]
          options: Parameters<typeof client.sapi.v1.loan.vip.renew.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1LoanVipRenewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1LoanIncomeQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.income.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/income', keyArgs] as const
}

export function getSapiV1LoanIncomeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.loan.income.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanIncomeQueryKey>
  >({
    queryKey: getSapiV1LoanIncomeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.income.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanIncome<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanIncomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.income.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1LoanIncomeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanIncome<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.income.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanIncomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.income.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1LoanIncomeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1LoanBorrowMutationKey() {
  return ['sapi', '/sapi/v1/loan/borrow', 'POST'] as const
}

export function getPostSapiV1LoanBorrowMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.loan.borrow.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.borrow.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LoanBorrowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.loan.borrow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LoanBorrow<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.loan.borrow.post>[0]
          options: Parameters<typeof client.sapi.v1.loan.borrow.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1LoanBorrowMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1LoanBorrowHistoryQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.borrow.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/borrow/history', keyArgs] as const
}

export function getSapiV1LoanBorrowHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.borrow.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanBorrowHistoryQueryKey>
  >({
    queryKey: getSapiV1LoanBorrowHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.borrow.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanBorrowHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanBorrowHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.borrow.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1LoanBorrowHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanBorrowHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.borrow.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanBorrowHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.borrow.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1LoanBorrowHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1LoanOngoingOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.ongoing.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/ongoing/orders', keyArgs] as const
}

export function getSapiV1LoanOngoingOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.ongoing.orders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanOngoingOrdersQueryKey>
  >({
    queryKey: getSapiV1LoanOngoingOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.ongoing.orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanOngoingOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanOngoingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.ongoing.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1LoanOngoingOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanOngoingOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.ongoing.orders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanOngoingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.ongoing.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1LoanOngoingOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1LoanRepayMutationKey() {
  return ['sapi', '/sapi/v1/loan/repay', 'POST'] as const
}

export function getPostSapiV1LoanRepayMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.repay.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sapi.v1.loan.repay.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.loan.repay.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.repay.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LoanRepayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.loan.repay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LoanRepay<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.repay.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.repay.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.loan.repay.post>[0]
          options: Parameters<typeof client.sapi.v1.loan.repay.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1LoanRepayMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1LoanRepayHistoryQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.repay.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/repay/history', keyArgs] as const
}

export function getSapiV1LoanRepayHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.repay.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanRepayHistoryQueryKey>
  >({
    queryKey: getSapiV1LoanRepayHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.repay.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanRepayHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanRepayHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.repay.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1LoanRepayHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanRepayHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.repay.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanRepayHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.repay.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1LoanRepayHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1LoanAdjustLtvMutationKey() {
  return ['sapi', '/sapi/v1/loan/adjust/ltv', 'POST'] as const
}

export function getPostSapiV1LoanAdjustLtvMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.adjust.ltv.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.adjust.ltv.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.loan.adjust.ltv.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.adjust.ltv.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LoanAdjustLtvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.loan.adjust.ltv.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LoanAdjustLtv<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.loan.adjust.ltv.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.adjust.ltv.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.loan.adjust.ltv.post>[0]
          options: Parameters<typeof client.sapi.v1.loan.adjust.ltv.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1LoanAdjustLtvMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1LoanLtvAdjustmentHistoryQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.ltv.adjustment.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/ltv/adjustment/history', keyArgs] as const
}

export function getSapiV1LoanLtvAdjustmentHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.ltv.adjustment.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanLtvAdjustmentHistoryQueryKey>
  >({
    queryKey: getSapiV1LoanLtvAdjustmentHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.ltv.adjustment.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanLtvAdjustmentHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanLtvAdjustmentHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.ltv.adjustment.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LoanLtvAdjustmentHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanLtvAdjustmentHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.ltv.adjustment.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanLtvAdjustmentHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.ltv.adjustment.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LoanLtvAdjustmentHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LoanLoanableDataQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.loanable.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/loanable/data', keyArgs] as const
}

export function getSapiV1LoanLoanableDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.loanable.data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanLoanableDataQueryKey>
  >({
    queryKey: getSapiV1LoanLoanableDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.loanable.data.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanLoanableData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanLoanableDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.loanable.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1LoanLoanableDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanLoanableData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.loanable.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanLoanableDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.loanable.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1LoanLoanableDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1LoanCollateralDataQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.collateral.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/collateral/data', keyArgs] as const
}

export function getSapiV1LoanCollateralDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.collateral.data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanCollateralDataQueryKey>
  >({
    queryKey: getSapiV1LoanCollateralDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.collateral.data.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanCollateralData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanCollateralDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.collateral.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1LoanCollateralDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanCollateralData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.collateral.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanCollateralDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.collateral.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1LoanCollateralDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1LoanRepayCollateralRateQueryKey(
  options: Parameters<typeof client.sapi.v1.loan.repay.collateral.rate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/loan/repay/collateral/rate', keyArgs] as const
}

export function getSapiV1LoanRepayCollateralRateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.loan.repay.collateral.rate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LoanRepayCollateralRateQueryKey>
  >({
    queryKey: getSapiV1LoanRepayCollateralRateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.loan.repay.collateral.rate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LoanRepayCollateralRate<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanRepayCollateralRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.repay.collateral.rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LoanRepayCollateralRateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LoanRepayCollateralRate<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.repay.collateral.rate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LoanRepayCollateralRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.loan.repay.collateral.rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LoanRepayCollateralRateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1LoanCustomizeMarginCallMutationKey() {
  return ['sapi', '/sapi/v1/loan/customize/margin_call', 'POST'] as const
}

export function getPostSapiV1LoanCustomizeMarginCallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.customize.margin_call.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.loan.customize.margin_call.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.loan.customize.margin_call.post>[0]
      options: Parameters<typeof client.sapi.v1.loan.customize.margin_call.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LoanCustomizeMarginCallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.loan.customize.margin_call.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LoanCustomizeMarginCall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.loan.customize.margin_call.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.loan.customize.margin_call.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.loan.customize.margin_call.post>[0]
          options: Parameters<typeof client.sapi.v1.loan.customize.margin_call.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1LoanCustomizeMarginCallMutationOptions<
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

export function getPostSapiV2LoanFlexibleBorrowMutationKey() {
  return ['sapi', '/sapi/v2/loan/flexible/borrow', 'POST'] as const
}

export function getPostSapiV2LoanFlexibleBorrowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v2.loan.flexible.borrow.post>[0]
      options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV2LoanFlexibleBorrowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v2.loan.flexible.borrow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV2LoanFlexibleBorrow<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v2.loan.flexible.borrow.post>[0]
          options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV2LoanFlexibleBorrowMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV2LoanFlexibleOngoingOrdersQueryKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/ongoing/orders', keyArgs] as const
}

export function getSapiV2LoanFlexibleOngoingOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV2LoanFlexibleOngoingOrdersQueryKey>
  >({
    queryKey: getSapiV2LoanFlexibleOngoingOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v2.loan.flexible.ongoing.orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV2LoanFlexibleOngoingOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleOngoingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV2LoanFlexibleOngoingOrdersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV2LoanFlexibleOngoingOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleOngoingOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.ongoing.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV2LoanFlexibleOngoingOrdersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV2LoanFlexibleBorrowHistoryQueryKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/borrow/history', keyArgs] as const
}

export function getSapiV2LoanFlexibleBorrowHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV2LoanFlexibleBorrowHistoryQueryKey>
  >({
    queryKey: getSapiV2LoanFlexibleBorrowHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v2.loan.flexible.borrow.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV2LoanFlexibleBorrowHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleBorrowHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV2LoanFlexibleBorrowHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV2LoanFlexibleBorrowHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.borrow.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleBorrowHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.borrow.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV2LoanFlexibleBorrowHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV2LoanFlexibleRepayMutationKey() {
  return ['sapi', '/sapi/v2/loan/flexible/repay', 'POST'] as const
}

export function getPostSapiV2LoanFlexibleRepayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v2.loan.flexible.repay.post>[0]
      options: Parameters<typeof client.sapi.v2.loan.flexible.repay.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV2LoanFlexibleRepayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v2.loan.flexible.repay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV2LoanFlexibleRepay<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v2.loan.flexible.repay.post>[0]
          options: Parameters<typeof client.sapi.v2.loan.flexible.repay.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV2LoanFlexibleRepayMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV2LoanFlexibleRepayHistoryQueryKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.repay.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/repay/history', keyArgs] as const
}

export function getSapiV2LoanFlexibleRepayHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v2.loan.flexible.repay.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV2LoanFlexibleRepayHistoryQueryKey>
  >({
    queryKey: getSapiV2LoanFlexibleRepayHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v2.loan.flexible.repay.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV2LoanFlexibleRepayHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleRepayHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.repay.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV2LoanFlexibleRepayHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV2LoanFlexibleRepayHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.repay.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleRepayHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.repay.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV2LoanFlexibleRepayHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV2LoanFlexibleAdjustLtvMutationKey() {
  return ['sapi', '/sapi/v2/loan/flexible/adjust/ltv', 'POST'] as const
}

export function getPostSapiV2LoanFlexibleAdjustLtvMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>[0]
      options: Parameters<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV2LoanFlexibleAdjustLtvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v2.loan.flexible.adjust.ltv.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV2LoanFlexibleAdjustLtv<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>[0]
          options: Parameters<typeof client.sapi.v2.loan.flexible.adjust.ltv.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV2LoanFlexibleAdjustLtvMutationOptions<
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

export function getSapiV2LoanFlexibleLtvAdjustmentHistoryQueryKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/ltv/adjustment/history', keyArgs] as const
}

export function getSapiV2LoanFlexibleLtvAdjustmentHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV2LoanFlexibleLtvAdjustmentHistoryQueryKey>
  >({
    queryKey: getSapiV2LoanFlexibleLtvAdjustmentHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v2.loan.flexible.ltv.adjustment.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV2LoanFlexibleLtvAdjustmentHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleLtvAdjustmentHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV2LoanFlexibleLtvAdjustmentHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV2LoanFlexibleLtvAdjustmentHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleLtvAdjustmentHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.ltv.adjustment.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV2LoanFlexibleLtvAdjustmentHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV2LoanFlexibleLoanableDataQueryKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.loanable.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/loanable/data', keyArgs] as const
}

export function getSapiV2LoanFlexibleLoanableDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v2.loan.flexible.loanable.data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV2LoanFlexibleLoanableDataQueryKey>
  >({
    queryKey: getSapiV2LoanFlexibleLoanableDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v2.loan.flexible.loanable.data.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV2LoanFlexibleLoanableData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleLoanableDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.loanable.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV2LoanFlexibleLoanableDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV2LoanFlexibleLoanableData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.loanable.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleLoanableDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.loanable.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV2LoanFlexibleLoanableDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV2LoanFlexibleCollateralDataQueryKey(
  options: Parameters<typeof client.sapi.v2.loan.flexible.collateral.data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/loan/flexible/collateral/data', keyArgs] as const
}

export function getSapiV2LoanFlexibleCollateralDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v2.loan.flexible.collateral.data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV2LoanFlexibleCollateralDataQueryKey>
  >({
    queryKey: getSapiV2LoanFlexibleCollateralDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v2.loan.flexible.collateral.data.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV2LoanFlexibleCollateralData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleCollateralDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.collateral.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV2LoanFlexibleCollateralDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV2LoanFlexibleCollateralData<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v2.loan.flexible.collateral.data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2LoanFlexibleCollateralDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v2.loan.flexible.collateral.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV2LoanFlexibleCollateralDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1PayTransactionsQueryKey(
  options: Parameters<typeof client.sapi.v1.pay.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/pay/transactions', keyArgs] as const
}

export function getSapiV1PayTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.pay.transactions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1PayTransactionsQueryKey>
  >({
    queryKey: getSapiV1PayTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.pay.transactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1PayTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PayTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.pay.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1PayTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1PayTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.pay.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1PayTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.pay.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1PayTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1ConvertExchangeInfoQueryKey(
  options?: Parameters<typeof client.sapi.v1.convert.exchangeInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/convert/exchangeInfo', keyArgs] as const
}

export function getSapiV1ConvertExchangeInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.sapi.v1.convert.exchangeInfo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ConvertExchangeInfoQueryKey>
  >({
    queryKey: getSapiV1ConvertExchangeInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.convert.exchangeInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ConvertExchangeInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ConvertExchangeInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.convert.exchangeInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSapiV1ConvertExchangeInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1ConvertExchangeInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.exchangeInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ConvertExchangeInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sapi.v1.convert.exchangeInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSapiV1ConvertExchangeInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1ConvertAssetInfoQueryKey(
  options: Parameters<typeof client.sapi.v1.convert.assetInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/convert/assetInfo', keyArgs] as const
}

export function getSapiV1ConvertAssetInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.convert.assetInfo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ConvertAssetInfoQueryKey>
  >({
    queryKey: getSapiV1ConvertAssetInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.convert.assetInfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ConvertAssetInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ConvertAssetInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.convert.assetInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1ConvertAssetInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1ConvertAssetInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.assetInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ConvertAssetInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.convert.assetInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1ConvertAssetInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1ConvertGetQuoteMutationKey() {
  return ['sapi', '/sapi/v1/convert/getQuote', 'POST'] as const
}

export function getPostSapiV1ConvertGetQuoteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.getQuote.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.getQuote.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.convert.getQuote.post>[0]
      options: Parameters<typeof client.sapi.v1.convert.getQuote.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1ConvertGetQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.convert.getQuote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1ConvertGetQuote<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.getQuote.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.getQuote.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.convert.getQuote.post>[0]
          options: Parameters<typeof client.sapi.v1.convert.getQuote.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1ConvertGetQuoteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSapiV1ConvertAcceptQuoteMutationKey() {
  return ['sapi', '/sapi/v1/convert/acceptQuote', 'POST'] as const
}

export function getPostSapiV1ConvertAcceptQuoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.acceptQuote.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.acceptQuote.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.convert.acceptQuote.post>[0]
      options: Parameters<typeof client.sapi.v1.convert.acceptQuote.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1ConvertAcceptQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.convert.acceptQuote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1ConvertAcceptQuote<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.acceptQuote.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.acceptQuote.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.convert.acceptQuote.post>[0]
          options: Parameters<typeof client.sapi.v1.convert.acceptQuote.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1ConvertAcceptQuoteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1ConvertOrderStatusQueryKey(
  options: Parameters<typeof client.sapi.v1.convert.orderStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/convert/orderStatus', keyArgs] as const
}

export function getSapiV1ConvertOrderStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.convert.orderStatus.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ConvertOrderStatusQueryKey>
  >({
    queryKey: getSapiV1ConvertOrderStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.convert.orderStatus.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ConvertOrderStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ConvertOrderStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.convert.orderStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1ConvertOrderStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1ConvertOrderStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.orderStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ConvertOrderStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.convert.orderStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1ConvertOrderStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1ConvertLimitPlaceOrderMutationKey() {
  return ['sapi', '/sapi/v1/convert/limit/placeOrder', 'POST'] as const
}

export function getPostSapiV1ConvertLimitPlaceOrderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.placeOrder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.limit.placeOrder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.convert.limit.placeOrder.post>[0]
      options: Parameters<typeof client.sapi.v1.convert.limit.placeOrder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1ConvertLimitPlaceOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.convert.limit.placeOrder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1ConvertLimitPlaceOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.placeOrder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.limit.placeOrder.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.convert.limit.placeOrder.post>[0]
          options: Parameters<typeof client.sapi.v1.convert.limit.placeOrder.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1ConvertLimitPlaceOrderMutationOptions<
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

export function getPostSapiV1ConvertLimitCancelOrderMutationKey() {
  return ['sapi', '/sapi/v1/convert/limit/cancelOrder', 'POST'] as const
}

export function getPostSapiV1ConvertLimitCancelOrderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.cancelOrder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.limit.cancelOrder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.convert.limit.cancelOrder.post>[0]
      options: Parameters<typeof client.sapi.v1.convert.limit.cancelOrder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1ConvertLimitCancelOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.convert.limit.cancelOrder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1ConvertLimitCancelOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.cancelOrder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.limit.cancelOrder.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.convert.limit.cancelOrder.post>[0]
          options: Parameters<typeof client.sapi.v1.convert.limit.cancelOrder.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1ConvertLimitCancelOrderMutationOptions<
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

export function getSapiV1ConvertLimitQueryOpenOrdersQueryKey(
  options: Parameters<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/convert/limit/queryOpenOrders', keyArgs] as const
}

export function getSapiV1ConvertLimitQueryOpenOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ConvertLimitQueryOpenOrdersQueryKey>
  >({
    queryKey: getSapiV1ConvertLimitQueryOpenOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.convert.limit.queryOpenOrders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ConvertLimitQueryOpenOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ConvertLimitQueryOpenOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1ConvertLimitQueryOpenOrdersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1ConvertLimitQueryOpenOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ConvertLimitQueryOpenOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.convert.limit.queryOpenOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1ConvertLimitQueryOpenOrdersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1ConvertTradeFlowQueryKey(
  options: Parameters<typeof client.sapi.v1.convert.tradeFlow.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/convert/tradeFlow', keyArgs] as const
}

export function getSapiV1ConvertTradeFlowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.convert.tradeFlow.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1ConvertTradeFlowQueryKey>
  >({
    queryKey: getSapiV1ConvertTradeFlowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.convert.tradeFlow.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1ConvertTradeFlow<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ConvertTradeFlowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.convert.tradeFlow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1ConvertTradeFlowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1ConvertTradeFlow<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.convert.tradeFlow.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1ConvertTradeFlowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.convert.tradeFlow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1ConvertTradeFlowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1RebateTaxQueryQueryKey(
  options: Parameters<typeof client.sapi.v1.rebate.taxQuery.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/rebate/taxQuery', keyArgs] as const
}

export function getSapiV1RebateTaxQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.rebate.taxQuery.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1RebateTaxQueryQueryKey>
  >({
    queryKey: getSapiV1RebateTaxQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.rebate.taxQuery.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1RebateTaxQuery<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1RebateTaxQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.rebate.taxQuery.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1RebateTaxQueryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1RebateTaxQuery<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.rebate.taxQuery.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1RebateTaxQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.rebate.taxQuery.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1RebateTaxQueryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1NftHistoryTransactionsQueryKey(
  options: Parameters<typeof client.sapi.v1.nft.history.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/nft/history/transactions', keyArgs] as const
}

export function getSapiV1NftHistoryTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.nft.history.transactions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1NftHistoryTransactionsQueryKey>
  >({
    queryKey: getSapiV1NftHistoryTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.nft.history.transactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1NftHistoryTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1NftHistoryTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.nft.history.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1NftHistoryTransactionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1NftHistoryTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.nft.history.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1NftHistoryTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.nft.history.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1NftHistoryTransactionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1NftHistoryDepositQueryKey(
  options: Parameters<typeof client.sapi.v1.nft.history.deposit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/nft/history/deposit', keyArgs] as const
}

export function getSapiV1NftHistoryDepositQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.nft.history.deposit.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1NftHistoryDepositQueryKey>
  >({
    queryKey: getSapiV1NftHistoryDepositQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.nft.history.deposit.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1NftHistoryDeposit<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1NftHistoryDepositQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.nft.history.deposit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1NftHistoryDepositQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1NftHistoryDeposit<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.nft.history.deposit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1NftHistoryDepositQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.nft.history.deposit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1NftHistoryDepositQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1NftHistoryWithdrawQueryKey(
  options: Parameters<typeof client.sapi.v1.nft.history.withdraw.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/nft/history/withdraw', keyArgs] as const
}

export function getSapiV1NftHistoryWithdrawQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.nft.history.withdraw.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1NftHistoryWithdrawQueryKey>
  >({
    queryKey: getSapiV1NftHistoryWithdrawQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.nft.history.withdraw.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1NftHistoryWithdraw<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1NftHistoryWithdrawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.nft.history.withdraw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1NftHistoryWithdrawQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1NftHistoryWithdraw<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.nft.history.withdraw.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1NftHistoryWithdrawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.nft.history.withdraw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1NftHistoryWithdrawQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1NftUserGetAssetQueryKey(
  options: Parameters<typeof client.sapi.v1.nft.user.getAsset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/nft/user/getAsset', keyArgs] as const
}

export function getSapiV1NftUserGetAssetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.nft.user.getAsset.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1NftUserGetAssetQueryKey>
  >({
    queryKey: getSapiV1NftUserGetAssetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.nft.user.getAsset.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1NftUserGetAsset<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1NftUserGetAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.nft.user.getAsset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1NftUserGetAssetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1NftUserGetAsset<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.nft.user.getAsset.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1NftUserGetAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.nft.user.getAsset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1NftUserGetAssetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1GiftcardCreateCodeMutationKey() {
  return ['sapi', '/sapi/v1/giftcard/createCode', 'POST'] as const
}

export function getPostSapiV1GiftcardCreateCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.giftcard.createCode.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.giftcard.createCode.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.giftcard.createCode.post>[0]
      options: Parameters<typeof client.sapi.v1.giftcard.createCode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1GiftcardCreateCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.giftcard.createCode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1GiftcardCreateCode<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.giftcard.createCode.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.giftcard.createCode.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.giftcard.createCode.post>[0]
          options: Parameters<typeof client.sapi.v1.giftcard.createCode.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1GiftcardCreateCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSapiV1GiftcardRedeemCodeMutationKey() {
  return ['sapi', '/sapi/v1/giftcard/redeemCode', 'POST'] as const
}

export function getPostSapiV1GiftcardRedeemCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.giftcard.redeemCode.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.giftcard.redeemCode.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.giftcard.redeemCode.post>[0]
      options: Parameters<typeof client.sapi.v1.giftcard.redeemCode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1GiftcardRedeemCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.giftcard.redeemCode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1GiftcardRedeemCode<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.giftcard.redeemCode.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.giftcard.redeemCode.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.giftcard.redeemCode.post>[0]
          options: Parameters<typeof client.sapi.v1.giftcard.redeemCode.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1GiftcardRedeemCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1GiftcardVerifyQueryKey(
  options: Parameters<typeof client.sapi.v1.giftcard.verify.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/giftcard/verify', keyArgs] as const
}

export function getSapiV1GiftcardVerifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.giftcard.verify.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1GiftcardVerifyQueryKey>
  >({
    queryKey: getSapiV1GiftcardVerifyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.giftcard.verify.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1GiftcardVerify<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1GiftcardVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.giftcard.verify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1GiftcardVerifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1GiftcardVerify<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.giftcard.verify.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1GiftcardVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.giftcard.verify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1GiftcardVerifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1GiftcardCryptographyRsaPublicKeyQueryKey(
  options: Parameters<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/giftcard/cryptography/rsa-public-key', keyArgs] as const
}

export function getSapiV1GiftcardCryptographyRsaPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1GiftcardCryptographyRsaPublicKeyQueryKey>
  >({
    queryKey: getSapiV1GiftcardCryptographyRsaPublicKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.giftcard.cryptography['rsa-public-key'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1GiftcardCryptographyRsaPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1GiftcardCryptographyRsaPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1GiftcardCryptographyRsaPublicKeyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1GiftcardCryptographyRsaPublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1GiftcardCryptographyRsaPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.giftcard.cryptography)['rsa-public-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1GiftcardCryptographyRsaPublicKeyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1GiftcardBuyCodeMutationKey() {
  return ['sapi', '/sapi/v1/giftcard/buyCode', 'POST'] as const
}

export function getPostSapiV1GiftcardBuyCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.giftcard.buyCode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.giftcard.buyCode.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.giftcard.buyCode.post>[0]
      options: Parameters<typeof client.sapi.v1.giftcard.buyCode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1GiftcardBuyCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.giftcard.buyCode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1GiftcardBuyCode<
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.giftcard.buyCode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.giftcard.buyCode.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.giftcard.buyCode.post>[0]
          options: Parameters<typeof client.sapi.v1.giftcard.buyCode.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1GiftcardBuyCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSapiV1GiftcardBuyCodeTokenLimitQueryKey(
  options: Parameters<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/giftcard/buyCode/token-limit', keyArgs] as const
}

export function getSapiV1GiftcardBuyCodeTokenLimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1GiftcardBuyCodeTokenLimitQueryKey>
  >({
    queryKey: getSapiV1GiftcardBuyCodeTokenLimitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.giftcard.buyCode['token-limit'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1GiftcardBuyCodeTokenLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1GiftcardBuyCodeTokenLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1GiftcardBuyCodeTokenLimitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1GiftcardBuyCodeTokenLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1GiftcardBuyCodeTokenLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.giftcard.buyCode)['token-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1GiftcardBuyCodeTokenLimitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LendingAutoInvestTargetAssetListQueryKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/target-asset/list', keyArgs] as const
}

export function getSapiV1LendingAutoInvestTargetAssetListQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestTargetAssetListQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestTargetAssetListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest']['target-asset'].list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestTargetAssetList<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestTargetAssetListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestTargetAssetListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestTargetAssetList<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestTargetAssetListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestTargetAssetListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LendingAutoInvestTargetAssetRoiListQueryKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/target-asset/roi/list', keyArgs] as const
}

export function getSapiV1LendingAutoInvestTargetAssetRoiListQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestTargetAssetRoiListQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestTargetAssetRoiListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'][
        'target-asset'
      ].roi.list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestTargetAssetRoiList<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestTargetAssetRoiListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestTargetAssetRoiListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestTargetAssetRoiList<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestTargetAssetRoiListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['target-asset']['roi']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestTargetAssetRoiListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LendingAutoInvestAllAssetQueryKey(
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/all/asset', keyArgs] as const
}

export function getSapiV1LendingAutoInvestAllAssetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestAllAssetQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestAllAssetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].all.asset.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestAllAsset<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestAllAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestAllAssetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestAllAsset<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestAllAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['all']['asset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestAllAssetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LendingAutoInvestSourceAssetListQueryKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/source-asset/list', keyArgs] as const
}

export function getSapiV1LendingAutoInvestSourceAssetListQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestSourceAssetListQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestSourceAssetListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest']['source-asset'].list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestSourceAssetList<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestSourceAssetListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestSourceAssetListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestSourceAssetList<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestSourceAssetListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['source-asset']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestSourceAssetListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1LendingAutoInvestPlanAddMutationKey() {
  return ['sapi', '/sapi/v1/lending/auto-invest/plan/add', 'POST'] as const
}

export function getPostSapiV1LendingAutoInvestPlanAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LendingAutoInvestPlanAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].plan.add.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LendingAutoInvestPlanAdd<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1.lending)['auto-invest']['plan']['add']['post']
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
  const mutationDefaults = getPostSapiV1LendingAutoInvestPlanAddMutationOptions<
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

export function getPostSapiV1LendingAutoInvestPlanEditMutationKey() {
  return ['sapi', '/sapi/v1/lending/auto-invest/plan/edit', 'POST'] as const
}

export function getPostSapiV1LendingAutoInvestPlanEditMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LendingAutoInvestPlanEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].plan.edit.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LendingAutoInvestPlanEdit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit']['post']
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
  const mutationDefaults = getPostSapiV1LendingAutoInvestPlanEditMutationOptions<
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

export function getPostSapiV1LendingAutoInvestPlanEditStatusMutationKey() {
  return ['sapi', '/sapi/v1/lending/auto-invest/plan/edit-status', 'POST'] as const
}

export function getPostSapiV1LendingAutoInvestPlanEditStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LendingAutoInvestPlanEditStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].plan['edit-status'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LendingAutoInvestPlanEditStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1.lending)['auto-invest']['plan']['edit-status']['post']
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
  const mutationDefaults = getPostSapiV1LendingAutoInvestPlanEditStatusMutationOptions<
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

export function getSapiV1LendingAutoInvestPlanListQueryKey(
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/plan/list', keyArgs] as const
}

export function getSapiV1LendingAutoInvestPlanListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestPlanListQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestPlanListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].plan.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestPlanList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestPlanListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestPlanListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestPlanList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestPlanListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestPlanListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LendingAutoInvestPlanIdQueryKey(
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/plan/id', keyArgs] as const
}

export function getSapiV1LendingAutoInvestPlanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestPlanIdQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestPlanIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].plan.id.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestPlanId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestPlanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestPlanIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestPlanId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestPlanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['plan']['id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestPlanIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LendingAutoInvestHistoryListQueryKey(
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/history/list', keyArgs] as const
}

export function getSapiV1LendingAutoInvestHistoryListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestHistoryListQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestHistoryListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].history.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestHistoryList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestHistoryListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestHistoryListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestHistoryList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestHistoryListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['history']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestHistoryListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LendingAutoInvestIndexInfoQueryKey(
  options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/index/info', keyArgs] as const
}

export function getSapiV1LendingAutoInvestIndexInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestIndexInfoQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestIndexInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].index.info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestIndexInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestIndexInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestIndexInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestIndexInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestIndexInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['index']['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestIndexInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LendingAutoInvestIndexUserSummaryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/index/user-summary', keyArgs] as const
}

export function getSapiV1LendingAutoInvestIndexUserSummaryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestIndexUserSummaryQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestIndexUserSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].index['user-summary'].get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestIndexUserSummary<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestIndexUserSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestIndexUserSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestIndexUserSummary<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestIndexUserSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['index']['user-summary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestIndexUserSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1LendingAutoInvestOneOffMutationKey() {
  return ['sapi', '/sapi/v1/lending/auto-invest/one-off', 'POST'] as const
}

export function getPostSapiV1LendingAutoInvestOneOffMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LendingAutoInvestOneOffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest']['one-off'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LendingAutoInvestOneOff<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1LendingAutoInvestOneOffMutationOptions<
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

export function getSapiV1LendingAutoInvestOneOffStatusQueryKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/one-off/status', keyArgs] as const
}

export function getSapiV1LendingAutoInvestOneOffStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestOneOffStatusQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestOneOffStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest']['one-off'].status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestOneOffStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestOneOffStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestOneOffStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestOneOffStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestOneOffStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['one-off']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestOneOffStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1LendingAutoInvestRedeemMutationKey() {
  return ['sapi', '/sapi/v1/lending/auto-invest/redeem', 'POST'] as const
}

export function getPostSapiV1LendingAutoInvestRedeemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>[0]
      options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1LendingAutoInvestRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].redeem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1LendingAutoInvestRedeem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>[0]
          options: Parameters<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1LendingAutoInvestRedeemMutationOptions<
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

export function getSapiV1LendingAutoInvestRedeemHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/redeem/history', keyArgs] as const
}

export function getSapiV1LendingAutoInvestRedeemHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestRedeemHistoryQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestRedeemHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].redeem.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestRedeemHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestRedeemHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestRedeemHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestRedeemHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestRedeemHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['redeem']['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestRedeemHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1LendingAutoInvestRebalanceHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/lending/auto-invest/rebalance/history', keyArgs] as const
}

export function getSapiV1LendingAutoInvestRebalanceHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1LendingAutoInvestRebalanceHistoryQueryKey>
  >({
    queryKey: getSapiV1LendingAutoInvestRebalanceHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.lending['auto-invest'].rebalance.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1LendingAutoInvestRebalanceHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestRebalanceHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1LendingAutoInvestRebalanceHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1LendingAutoInvestRebalanceHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1LendingAutoInvestRebalanceHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1.lending)['auto-invest']['rebalance']['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1LendingAutoInvestRebalanceHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV2EthStakingEthStakeMutationKey() {
  return ['sapi', '/sapi/v2/eth-staking/eth/stake', 'POST'] as const
}

export function getPostSapiV2EthStakingEthStakeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>[0]
      options: Parameters<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV2EthStakingEthStakeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v2['eth-staking'].eth.stake.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV2EthStakingEthStake<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>[0]
          options: Parameters<(typeof client.sapi.v2)['eth-staking']['eth']['stake']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV2EthStakingEthStakeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSapiV1EthStakingEthRedeemMutationKey() {
  return ['sapi', '/sapi/v1/eth-staking/eth/redeem', 'POST'] as const
}

export function getPostSapiV1EthStakingEthRedeemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1EthStakingEthRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['eth-staking'].eth.redeem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1EthStakingEthRedeem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>[0]
          options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['redeem']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1EthStakingEthRedeemMutationOptions<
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

export function getSapiV1EthStakingEthHistoryStakingHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/history/stakingHistory', keyArgs] as const
}

export function getSapiV1EthStakingEthHistoryStakingHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1EthStakingEthHistoryStakingHistoryQueryKey>
  >({
    queryKey: getSapiV1EthStakingEthHistoryStakingHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['eth-staking'].eth.history.stakingHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1EthStakingEthHistoryStakingHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthHistoryStakingHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1EthStakingEthHistoryStakingHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1EthStakingEthHistoryStakingHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthHistoryStakingHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['eth']['history']['stakingHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1EthStakingEthHistoryStakingHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1EthStakingEthHistoryRedemptionHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/history/redemptionHistory', keyArgs] as const
}

export function getSapiV1EthStakingEthHistoryRedemptionHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1EthStakingEthHistoryRedemptionHistoryQueryKey>
  >({
    queryKey: getSapiV1EthStakingEthHistoryRedemptionHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['eth-staking'].eth.history.redemptionHistory.get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1EthStakingEthHistoryRedemptionHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthHistoryRedemptionHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1EthStakingEthHistoryRedemptionHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1EthStakingEthHistoryRedemptionHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthHistoryRedemptionHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['eth']['history']['redemptionHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1EthStakingEthHistoryRedemptionHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1EthStakingEthHistoryRewardsHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/history/rewardsHistory', keyArgs] as const
}

export function getSapiV1EthStakingEthHistoryRewardsHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1EthStakingEthHistoryRewardsHistoryQueryKey>
  >({
    queryKey: getSapiV1EthStakingEthHistoryRewardsHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['eth-staking'].eth.history.rewardsHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1EthStakingEthHistoryRewardsHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthHistoryRewardsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1EthStakingEthHistoryRewardsHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1EthStakingEthHistoryRewardsHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthHistoryRewardsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['eth']['history']['rewardsHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1EthStakingEthHistoryRewardsHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1EthStakingEthQuotaQueryKey(
  options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/quota', keyArgs] as const
}

export function getSapiV1EthStakingEthQuotaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1EthStakingEthQuotaQueryKey>
  >({
    queryKey: getSapiV1EthStakingEthQuotaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['eth-staking'].eth.quota.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1EthStakingEthQuota<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1EthStakingEthQuotaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1EthStakingEthQuota<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['eth-staking']['eth']['quota']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1EthStakingEthQuotaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1EthStakingEthHistoryRateHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/history/rateHistory', keyArgs] as const
}

export function getSapiV1EthStakingEthHistoryRateHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1EthStakingEthHistoryRateHistoryQueryKey>
  >({
    queryKey: getSapiV1EthStakingEthHistoryRateHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['eth-staking'].eth.history.rateHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1EthStakingEthHistoryRateHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthHistoryRateHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1EthStakingEthHistoryRateHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1EthStakingEthHistoryRateHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthHistoryRateHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['eth']['history']['rateHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1EthStakingEthHistoryRateHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV2EthStakingAccountQueryKey(
  options: Parameters<(typeof client.sapi.v2)['eth-staking']['account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v2/eth-staking/account', keyArgs] as const
}

export function getSapiV2EthStakingAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v2)['eth-staking']['account']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV2EthStakingAccountQueryKey>
  >({
    queryKey: getSapiV2EthStakingAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v2['eth-staking'].account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV2EthStakingAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2EthStakingAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v2)['eth-staking']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV2EthStakingAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV2EthStakingAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v2)['eth-staking']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV2EthStakingAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v2)['eth-staking']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV2EthStakingAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1EthStakingWbethWrapMutationKey() {
  return ['sapi', '/sapi/v1/eth-staking/wbeth/wrap', 'POST'] as const
}

export function getPostSapiV1EthStakingWbethWrapMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1EthStakingWbethWrapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['eth-staking'].wbeth.wrap.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1EthStakingWbethWrap<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>[0]
          options: Parameters<(typeof client.sapi.v1)['eth-staking']['wbeth']['wrap']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1EthStakingWbethWrapMutationOptions<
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

export function getSapiV1EthStakingWbethHistoryWrapHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/wbeth/history/wrapHistory', keyArgs] as const
}

export function getSapiV1EthStakingWbethHistoryWrapHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1EthStakingWbethHistoryWrapHistoryQueryKey>
  >({
    queryKey: getSapiV1EthStakingWbethHistoryWrapHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['eth-staking'].wbeth.history.wrapHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1EthStakingWbethHistoryWrapHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingWbethHistoryWrapHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1EthStakingWbethHistoryWrapHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1EthStakingWbethHistoryWrapHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingWbethHistoryWrapHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['wrapHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1EthStakingWbethHistoryWrapHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1EthStakingWbethHistoryUnwrapHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/wbeth/history/unwrapHistory', keyArgs] as const
}

export function getSapiV1EthStakingWbethHistoryUnwrapHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1EthStakingWbethHistoryUnwrapHistoryQueryKey>
  >({
    queryKey: getSapiV1EthStakingWbethHistoryUnwrapHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['eth-staking'].wbeth.history.unwrapHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1EthStakingWbethHistoryUnwrapHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingWbethHistoryUnwrapHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1EthStakingWbethHistoryUnwrapHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1EthStakingWbethHistoryUnwrapHistory<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingWbethHistoryUnwrapHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['wbeth']['history']['unwrapHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1EthStakingWbethHistoryUnwrapHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1EthStakingEthHistoryWbethRewardsHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/eth-staking/eth/history/wbethRewardsHistory', keyArgs] as const
}

export function getSapiV1EthStakingEthHistoryWbethRewardsHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1EthStakingEthHistoryWbethRewardsHistoryQueryKey>
  >({
    queryKey: getSapiV1EthStakingEthHistoryWbethRewardsHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1[
        'eth-staking'
      ].eth.history.wbethRewardsHistory.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1EthStakingEthHistoryWbethRewardsHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthHistoryWbethRewardsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1EthStakingEthHistoryWbethRewardsHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1EthStakingEthHistoryWbethRewardsHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1EthStakingEthHistoryWbethRewardsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['eth-staking']['eth']['history']['wbethRewardsHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1EthStakingEthHistoryWbethRewardsHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1CopyTradingFuturesUserStatusQueryKey(
  options: Parameters<typeof client.sapi.v1.copyTrading.futures.userStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/copyTrading/futures/userStatus', keyArgs] as const
}

export function getSapiV1CopyTradingFuturesUserStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.copyTrading.futures.userStatus.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1CopyTradingFuturesUserStatusQueryKey>
  >({
    queryKey: getSapiV1CopyTradingFuturesUserStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.copyTrading.futures.userStatus.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1CopyTradingFuturesUserStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CopyTradingFuturesUserStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.copyTrading.futures.userStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1CopyTradingFuturesUserStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1CopyTradingFuturesUserStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.userStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CopyTradingFuturesUserStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.copyTrading.futures.userStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1CopyTradingFuturesUserStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1CopyTradingFuturesLeadSymbolQueryKey(
  options: Parameters<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/copyTrading/futures/leadSymbol', keyArgs] as const
}

export function getSapiV1CopyTradingFuturesLeadSymbolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1CopyTradingFuturesLeadSymbolQueryKey>
  >({
    queryKey: getSapiV1CopyTradingFuturesLeadSymbolQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.copyTrading.futures.leadSymbol.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1CopyTradingFuturesLeadSymbol<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CopyTradingFuturesLeadSymbolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1CopyTradingFuturesLeadSymbolQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1CopyTradingFuturesLeadSymbol<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1CopyTradingFuturesLeadSymbolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.copyTrading.futures.leadSymbol.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1CopyTradingFuturesLeadSymbolQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnFlexibleListQueryKey(
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/list', keyArgs] as const
}

export function getSapiV1SimpleEarnFlexibleListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnFlexibleListQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnFlexibleListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].flexible.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnFlexibleList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnFlexibleListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnFlexibleList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnFlexibleListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnLockedListQueryKey(
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/list', keyArgs] as const
}

export function getSapiV1SimpleEarnLockedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnLockedListQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnLockedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].locked.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnLockedList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1SimpleEarnLockedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnLockedList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1SimpleEarnLockedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1SimpleEarnFlexibleSubscribeMutationKey() {
  return ['sapi', '/sapi/v1/simple-earn/flexible/subscribe', 'POST'] as const
}

export function getPostSapiV1SimpleEarnFlexibleSubscribeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']>[0]
      options: Parameters<
        (typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SimpleEarnFlexibleSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].flexible.subscribe.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SimpleEarnFlexibleSubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1)['simple-earn']['flexible']['subscribe']['post']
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
  const mutationDefaults = getPostSapiV1SimpleEarnFlexibleSubscribeMutationOptions<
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

export function getPostSapiV1SimpleEarnLockedSubscribeMutationKey() {
  return ['sapi', '/sapi/v1/simple-earn/locked/subscribe', 'POST'] as const
}

export function getPostSapiV1SimpleEarnLockedSubscribeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SimpleEarnLockedSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].locked.subscribe.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SimpleEarnLockedSubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1)['simple-earn']['locked']['subscribe']['post']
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
  const mutationDefaults = getPostSapiV1SimpleEarnLockedSubscribeMutationOptions<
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

export function getPostSapiV1SimpleEarnFlexibleRedeemMutationKey() {
  return ['sapi', '/sapi/v1/simple-earn/flexible/redeem', 'POST'] as const
}

export function getPostSapiV1SimpleEarnFlexibleRedeemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SimpleEarnFlexibleRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].flexible.redeem.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SimpleEarnFlexibleRedeem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']>[0]
          options: Parameters<
            (typeof client.sapi.v1)['simple-earn']['flexible']['redeem']['post']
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
  const mutationDefaults = getPostSapiV1SimpleEarnFlexibleRedeemMutationOptions<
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

export function getPostSapiV1SimpleEarnLockedRedeemMutationKey() {
  return ['sapi', '/sapi/v1/simple-earn/locked/redeem', 'POST'] as const
}

export function getPostSapiV1SimpleEarnLockedRedeemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>[0]
      options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SimpleEarnLockedRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].locked.redeem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SimpleEarnLockedRedeem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>[0]
          options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['redeem']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1SimpleEarnLockedRedeemMutationOptions<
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

export function getSapiV1SimpleEarnFlexiblePositionQueryKey(
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/position', keyArgs] as const
}

export function getSapiV1SimpleEarnFlexiblePositionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnFlexiblePositionQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnFlexiblePositionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].flexible.position.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnFlexiblePosition<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexiblePositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnFlexiblePositionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnFlexiblePosition<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexiblePositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['simple-earn']['flexible']['position']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnFlexiblePositionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnLockedPositionQueryKey(
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/position', keyArgs] as const
}

export function getSapiV1SimpleEarnLockedPositionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnLockedPositionQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnLockedPositionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].locked.position.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnLockedPosition<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedPositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnLockedPositionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnLockedPosition<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedPositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['simple-earn']['locked']['position']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnLockedPositionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnAccountQueryKey(
  options: Parameters<(typeof client.sapi.v1)['simple-earn']['account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/account', keyArgs] as const
}

export function getSapiV1SimpleEarnAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sapi.v1)['simple-earn']['account']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnAccountQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['simple-earn']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1SimpleEarnAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnAccount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['account']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sapi.v1)['simple-earn']['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1SimpleEarnAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/history/subscriptionRecord', keyArgs] as const
}

export function getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1[
        'simple-earn'
      ].flexible.history.subscriptionRecord.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnFlexibleHistorySubscriptionRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnFlexibleHistorySubscriptionRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['history']['subscriptionRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnLockedHistorySubscriptionRecordQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/history/subscriptionRecord', keyArgs] as const
}

export function getSapiV1SimpleEarnLockedHistorySubscriptionRecordQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnLockedHistorySubscriptionRecordQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnLockedHistorySubscriptionRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1[
        'simple-earn'
      ].locked.history.subscriptionRecord.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnLockedHistorySubscriptionRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedHistorySubscriptionRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnLockedHistorySubscriptionRecordQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnLockedHistorySubscriptionRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedHistorySubscriptionRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['history']['subscriptionRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnLockedHistorySubscriptionRecordQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordQueryKey(
  options?: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/history/redemptionRecord', keyArgs] as const
}

export function getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1[
        'simple-earn'
      ].flexible.history.redemptionRecord.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnFlexibleHistoryRedemptionRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnFlexibleHistoryRedemptionRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['history']['redemptionRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnLockedHistoryRedemptionRecordQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/history/redemptionRecord', keyArgs] as const
}

export function getSapiV1SimpleEarnLockedHistoryRedemptionRecordQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnLockedHistoryRedemptionRecordQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnLockedHistoryRedemptionRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1[
        'simple-earn'
      ].locked.history.redemptionRecord.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnLockedHistoryRedemptionRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedHistoryRedemptionRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnLockedHistoryRedemptionRecordQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnLockedHistoryRedemptionRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedHistoryRedemptionRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['history']['redemptionRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnLockedHistoryRedemptionRecordQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnFlexibleHistoryRewardsRecordQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/history/rewardsRecord', keyArgs] as const
}

export function getSapiV1SimpleEarnFlexibleHistoryRewardsRecordQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryRewardsRecordQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnFlexibleHistoryRewardsRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1[
        'simple-earn'
      ].flexible.history.rewardsRecord.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnFlexibleHistoryRewardsRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryRewardsRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnFlexibleHistoryRewardsRecordQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnFlexibleHistoryRewardsRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryRewardsRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rewardsRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnFlexibleHistoryRewardsRecordQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnLockedHistoryRewardsRecordQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/history/rewardsRecord', keyArgs] as const
}

export function getSapiV1SimpleEarnLockedHistoryRewardsRecordQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnLockedHistoryRewardsRecordQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnLockedHistoryRewardsRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].locked.history.rewardsRecord.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnLockedHistoryRewardsRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedHistoryRewardsRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnLockedHistoryRewardsRecordQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnLockedHistoryRewardsRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedHistoryRewardsRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['history']['rewardsRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnLockedHistoryRewardsRecordQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSapiV1SimpleEarnFlexibleSetAutoSubscribeMutationKey() {
  return ['sapi', '/sapi/v1/simple-earn/flexible/setAutoSubscribe', 'POST'] as const
}

export function getPostSapiV1SimpleEarnFlexibleSetAutoSubscribeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SimpleEarnFlexibleSetAutoSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].flexible.setAutoSubscribe.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SimpleEarnFlexibleSetAutoSubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1)['simple-earn']['flexible']['setAutoSubscribe']['post']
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
  const mutationDefaults = getPostSapiV1SimpleEarnFlexibleSetAutoSubscribeMutationOptions<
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

export function getPostSapiV1SimpleEarnLockedSetAutoSubscribeMutationKey() {
  return ['sapi', '/sapi/v1/simple-earn/locked/setAutoSubscribe', 'POST'] as const
}

export function getPostSapiV1SimpleEarnLockedSetAutoSubscribeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']
      >[0]
      options: Parameters<
        (typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1SimpleEarnLockedSetAutoSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].locked.setAutoSubscribe.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1SimpleEarnLockedSetAutoSubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1)['simple-earn']['locked']['setAutoSubscribe']['post']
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
  const mutationDefaults = getPostSapiV1SimpleEarnLockedSetAutoSubscribeMutationOptions<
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

export function getSapiV1SimpleEarnFlexiblePersonalLeftQuotaQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/personalLeftQuota', keyArgs] as const
}

export function getSapiV1SimpleEarnFlexiblePersonalLeftQuotaQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnFlexiblePersonalLeftQuotaQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnFlexiblePersonalLeftQuotaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].flexible.personalLeftQuota.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnFlexiblePersonalLeftQuota<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexiblePersonalLeftQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnFlexiblePersonalLeftQuotaQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnFlexiblePersonalLeftQuota<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexiblePersonalLeftQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['personalLeftQuota']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnFlexiblePersonalLeftQuotaQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnLockedPersonalLeftQuotaQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/personalLeftQuota', keyArgs] as const
}

export function getSapiV1SimpleEarnLockedPersonalLeftQuotaQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnLockedPersonalLeftQuotaQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnLockedPersonalLeftQuotaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].locked.personalLeftQuota.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnLockedPersonalLeftQuota<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedPersonalLeftQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnLockedPersonalLeftQuotaQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnLockedPersonalLeftQuota<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedPersonalLeftQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['personalLeftQuota']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnLockedPersonalLeftQuotaQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnFlexibleSubscriptionPreviewQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/subscriptionPreview', keyArgs] as const
}

export function getSapiV1SimpleEarnFlexibleSubscriptionPreviewQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnFlexibleSubscriptionPreviewQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnFlexibleSubscriptionPreviewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].flexible.subscriptionPreview.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnFlexibleSubscriptionPreview<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleSubscriptionPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnFlexibleSubscriptionPreviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnFlexibleSubscriptionPreview<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleSubscriptionPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['subscriptionPreview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnFlexibleSubscriptionPreviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnLockedSubscriptionPreviewQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/subscriptionPreview', keyArgs] as const
}

export function getSapiV1SimpleEarnLockedSubscriptionPreviewQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnLockedSubscriptionPreviewQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnLockedSubscriptionPreviewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].locked.subscriptionPreview.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnLockedSubscriptionPreview<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedSubscriptionPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnLockedSubscriptionPreviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnLockedSubscriptionPreview<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedSubscriptionPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['subscriptionPreview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnLockedSubscriptionPreviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnLockedSetRedeemOptionQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/locked/setRedeemOption', keyArgs] as const
}

export function getSapiV1SimpleEarnLockedSetRedeemOptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnLockedSetRedeemOptionQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnLockedSetRedeemOptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].locked.setRedeemOption.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnLockedSetRedeemOption<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedSetRedeemOptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnLockedSetRedeemOptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnLockedSetRedeemOption<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnLockedSetRedeemOptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['locked']['setRedeemOption']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnLockedSetRedeemOptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnFlexibleHistoryRateHistoryQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/history/rateHistory', keyArgs] as const
}

export function getSapiV1SimpleEarnFlexibleHistoryRateHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryRateHistoryQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnFlexibleHistoryRateHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1['simple-earn'].flexible.history.rateHistory.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnFlexibleHistoryRateHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryRateHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnFlexibleHistoryRateHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnFlexibleHistoryRateHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryRateHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['history']['rateHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnFlexibleHistoryRateHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1SimpleEarnFlexibleHistoryCollateralRecordQueryKey(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/simple-earn/flexible/history/collateralRecord', keyArgs] as const
}

export function getSapiV1SimpleEarnFlexibleHistoryCollateralRecordQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryCollateralRecordQueryKey>
  >({
    queryKey: getSapiV1SimpleEarnFlexibleHistoryCollateralRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1[
        'simple-earn'
      ].flexible.history.collateralRecord.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1SimpleEarnFlexibleHistoryCollateralRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryCollateralRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSapiV1SimpleEarnFlexibleHistoryCollateralRecordQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSapiV1SimpleEarnFlexibleHistoryCollateralRecord<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1SimpleEarnFlexibleHistoryCollateralRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.sapi.v1)['simple-earn']['flexible']['history']['collateralRecord']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSapiV1SimpleEarnFlexibleHistoryCollateralRecordQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSapiV1DciProductListQueryKey(
  options: Parameters<typeof client.sapi.v1.dci.product.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/dci/product/list', keyArgs] as const
}

export function getSapiV1DciProductListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>['error'], null>,
>(options: Parameters<typeof client.sapi.v1.dci.product.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1DciProductListQueryKey>
  >({
    queryKey: getSapiV1DciProductListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.dci.product.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1DciProductList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1DciProductListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.dci.product.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1DciProductListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1DciProductList<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.dci.product.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1DciProductListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.dci.product.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1DciProductListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1DciProductSubscribeMutationKey() {
  return ['sapi', '/sapi/v1/dci/product/subscribe', 'POST'] as const
}

export function getPostSapiV1DciProductSubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.subscribe.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.dci.product.subscribe.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.sapi.v1.dci.product.subscribe.post>[0]
      options: Parameters<typeof client.sapi.v1.dci.product.subscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1DciProductSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.dci.product.subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1DciProductSubscribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.subscribe.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.dci.product.subscribe.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.sapi.v1.dci.product.subscribe.post>[0]
          options: Parameters<typeof client.sapi.v1.dci.product.subscribe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSapiV1DciProductSubscribeMutationOptions<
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

export function getSapiV1DciProductPositionsQueryKey(
  options: Parameters<typeof client.sapi.v1.dci.product.positions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/dci/product/positions', keyArgs] as const
}

export function getSapiV1DciProductPositionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.dci.product.positions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1DciProductPositionsQueryKey>
  >({
    queryKey: getSapiV1DciProductPositionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.dci.product.positions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1DciProductPositions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1DciProductPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.dci.product.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1DciProductPositionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1DciProductPositions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.dci.product.positions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1DciProductPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.dci.product.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1DciProductPositionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSapiV1DciProductAccountsQueryKey(
  options: Parameters<typeof client.sapi.v1.dci.product.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sapi', '/sapi/v1/dci/product/accounts', keyArgs] as const
}

export function getSapiV1DciProductAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.sapi.v1.dci.product.accounts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSapiV1DciProductAccountsQueryKey>
  >({
    queryKey: getSapiV1DciProductAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sapi.v1.dci.product.accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSapiV1DciProductAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1DciProductAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.dci.product.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSapiV1DciProductAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSapiV1DciProductAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sapi.v1.dci.product.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSapiV1DciProductAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sapi.v1.dci.product.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSapiV1DciProductAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSapiV1DciProductAutoCompoundEditStatusMutationKey() {
  return ['sapi', '/sapi/v1/dci/product/auto_compound/edit-status', 'POST'] as const
}

export function getPostSapiV1DciProductAutoCompoundEditStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']>[0]
      options: Parameters<
        (typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSapiV1DciProductAutoCompoundEditStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sapi.v1.dci.product.auto_compound['edit-status'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSapiV1DciProductAutoCompoundEditStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']
          >[0]
          options: Parameters<
            (typeof client.sapi.v1.dci.product.auto_compound)['edit-status']['post']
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
  const mutationDefaults = getPostSapiV1DciProductAutoCompoundEditStatusMutationOptions<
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
