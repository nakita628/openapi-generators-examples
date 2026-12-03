import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1CorrelationQueryKey(
  options?: Parameters<typeof client.v1.correlation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/correlation', keyArgs] as const
}

export function getV1CorrelationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.correlation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.correlation.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.correlation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.correlation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CorrelationQueryKey>
  >({
    queryKey: getV1CorrelationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.correlation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Correlation<
  TData = Extract<Awaited<ReturnType<typeof client.v1.correlation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.correlation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.correlation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CorrelationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.correlation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CorrelationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Correlation<
  TData = Extract<Awaited<ReturnType<typeof client.v1.correlation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.correlation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.correlation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CorrelationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.correlation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CorrelationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1IndicesQueryKey(options?: Parameters<typeof client.v1.indices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indices', keyArgs] as const
}

export function getV1IndicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.indices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.indices.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.indices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.indices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicesQueryKey>
  >({
    queryKey: getV1IndicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Indices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.indices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.indices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.indices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.indices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1IndicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Indices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.indices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.indices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.indices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.indices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1IndicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1InvestorGradesQueryKey(
  options?: Parameters<(typeof client.v1)['investor-grades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/investor-grades', keyArgs] as const
}

export function getV1InvestorGradesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['investor-grades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['investor-grades']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['investor-grades']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['investor-grades']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InvestorGradesQueryKey>
  >({
    queryKey: getV1InvestorGradesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['investor-grades'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1InvestorGrades<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['investor-grades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['investor-grades']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['investor-grades']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InvestorGradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['investor-grades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1InvestorGradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1InvestorGrades<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['investor-grades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['investor-grades']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['investor-grades']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InvestorGradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['investor-grades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1InvestorGradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1MarketIndicatorQueryKey(
  options?: Parameters<(typeof client.v1)['market-indicator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/market-indicator', keyArgs] as const
}

export function getV1MarketIndicatorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['market-indicator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['market-indicator']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['market-indicator']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['market-indicator']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MarketIndicatorQueryKey>
  >({
    queryKey: getV1MarketIndicatorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['market-indicator'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1MarketIndicator<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['market-indicator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['market-indicator']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['market-indicator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MarketIndicatorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['market-indicator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MarketIndicatorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1MarketIndicator<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['market-indicator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['market-indicator']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['market-indicator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MarketIndicatorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['market-indicator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MarketIndicatorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PriceQueryKey(options?: Parameters<typeof client.v1.price.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/price', keyArgs] as const
}

export function getV1PriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.price.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.price.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.price.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PriceQueryKey>
  >({
    queryKey: getV1PriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.price.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Price<
  TData = Extract<Awaited<ReturnType<typeof client.v1.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.price.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Price<
  TData = Extract<Awaited<ReturnType<typeof client.v1.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.price.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PricePredictionQueryKey(
  options?: Parameters<(typeof client.v1)['price-prediction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/price-prediction', keyArgs] as const
}

export function getV1PricePredictionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['price-prediction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['price-prediction']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['price-prediction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['price-prediction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PricePredictionQueryKey>
  >({
    queryKey: getV1PricePredictionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['price-prediction'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PricePrediction<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['price-prediction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['price-prediction']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['price-prediction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PricePredictionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['price-prediction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PricePredictionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PricePrediction<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['price-prediction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['price-prediction']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['price-prediction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PricePredictionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['price-prediction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PricePredictionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1QuantmetricsTier1QueryKey(
  options?: Parameters<(typeof client.v1)['quantmetrics-tier-1']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/quantmetrics-tier-1', keyArgs] as const
}

export function getV1QuantmetricsTier1QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['quantmetrics-tier-1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1QuantmetricsTier1QueryKey>
  >({
    queryKey: getV1QuantmetricsTier1QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['quantmetrics-tier-1'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1QuantmetricsTier1<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1QuantmetricsTier1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['quantmetrics-tier-1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1QuantmetricsTier1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1QuantmetricsTier1<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1QuantmetricsTier1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['quantmetrics-tier-1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1QuantmetricsTier1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1QuantmetricsTier2QueryKey(
  options?: Parameters<(typeof client.v1)['quantmetrics-tier-2']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/quantmetrics-tier-2', keyArgs] as const
}

export function getV1QuantmetricsTier2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-2']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['quantmetrics-tier-2']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-2']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1QuantmetricsTier2QueryKey>
  >({
    queryKey: getV1QuantmetricsTier2QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['quantmetrics-tier-2'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1QuantmetricsTier2<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-2']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-2']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1QuantmetricsTier2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['quantmetrics-tier-2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1QuantmetricsTier2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1QuantmetricsTier2<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-2']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-2']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1QuantmetricsTier2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['quantmetrics-tier-2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1QuantmetricsTier2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ResistanceSupportQueryKey(
  options?: Parameters<(typeof client.v1)['resistance-support']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/resistance-support', keyArgs] as const
}

export function getV1ResistanceSupportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['resistance-support']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['resistance-support']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['resistance-support']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['resistance-support']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ResistanceSupportQueryKey>
  >({
    queryKey: getV1ResistanceSupportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['resistance-support'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ResistanceSupport<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['resistance-support']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['resistance-support']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['resistance-support']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ResistanceSupportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['resistance-support']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ResistanceSupportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ResistanceSupport<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['resistance-support']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['resistance-support']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['resistance-support']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ResistanceSupportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['resistance-support']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ResistanceSupportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ScenarioAnalysisQueryKey(
  options?: Parameters<(typeof client.v1)['scenario-analysis']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/scenario-analysis', keyArgs] as const
}

export function getV1ScenarioAnalysisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['scenario-analysis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['scenario-analysis']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['scenario-analysis']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['scenario-analysis']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ScenarioAnalysisQueryKey>
  >({
    queryKey: getV1ScenarioAnalysisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['scenario-analysis'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ScenarioAnalysis<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['scenario-analysis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['scenario-analysis']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['scenario-analysis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ScenarioAnalysisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['scenario-analysis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ScenarioAnalysisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ScenarioAnalysis<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['scenario-analysis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['scenario-analysis']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['scenario-analysis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ScenarioAnalysisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['scenario-analysis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ScenarioAnalysisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1SentimentsQueryKey(options?: Parameters<typeof client.v1.sentiments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sentiments', keyArgs] as const
}

export function getV1SentimentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sentiments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sentiments.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.sentiments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.sentiments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SentimentsQueryKey>
  >({
    queryKey: getV1SentimentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.sentiments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Sentiments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sentiments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sentiments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.sentiments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SentimentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.sentiments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SentimentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Sentiments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sentiments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sentiments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.sentiments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SentimentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.sentiments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SentimentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1TokensQueryKey(options?: Parameters<typeof client.v1.tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens', keyArgs] as const
}

export function getV1TokensQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TokensQueryKey>
  >({
    queryKey: getV1TokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Tokens<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Tokens<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1TraderGradesQueryKey(
  options?: Parameters<(typeof client.v1)['trader-grades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/trader-grades', keyArgs] as const
}

export function getV1TraderGradesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['trader-grades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['trader-grades']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v1)['trader-grades']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['trader-grades']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TraderGradesQueryKey>
  >({
    queryKey: getV1TraderGradesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['trader-grades'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1TraderGrades<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['trader-grades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['trader-grades']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['trader-grades']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TraderGradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['trader-grades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TraderGradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1TraderGrades<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['trader-grades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['trader-grades']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['trader-grades']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TraderGradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['trader-grades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TraderGradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1TradingIndicatorQueryKey(
  options?: Parameters<(typeof client.v1)['trading-indicator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/trading-indicator', keyArgs] as const
}

export function getV1TradingIndicatorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['trading-indicator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['trading-indicator']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['trading-indicator']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['trading-indicator']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TradingIndicatorQueryKey>
  >({
    queryKey: getV1TradingIndicatorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['trading-indicator'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1TradingIndicator<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['trading-indicator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['trading-indicator']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['trading-indicator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TradingIndicatorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['trading-indicator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TradingIndicatorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1TradingIndicator<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['trading-indicator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['trading-indicator']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['trading-indicator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TradingIndicatorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['trading-indicator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TradingIndicatorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
