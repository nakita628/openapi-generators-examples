import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1CurrenciesHistoryQueryKey(
  options: Parameters<typeof client.api.v1.Currencies.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Currencies/history', keyArgs] as const
}

export function getApiV1CurrenciesHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Currencies.history.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.Currencies.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Currencies.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CurrenciesHistoryQueryKey>
  >({
    queryKey: getApiV1CurrenciesHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Currencies.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CurrenciesHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Currencies.history.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Currencies.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1CurrenciesHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CurrenciesHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Currencies.history.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Currencies.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1CurrenciesHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1CurrenciesHistorySupportedQueryKey(
  options?: Parameters<typeof client.api.v1.Currencies.history.supported.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Currencies/history/supported', keyArgs] as const
}

export function getApiV1CurrenciesHistorySupportedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.history.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Currencies.history.supported.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.Currencies.history.supported.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Currencies.history.supported.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CurrenciesHistorySupportedQueryKey>
  >({
    queryKey: getApiV1CurrenciesHistorySupportedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Currencies.history.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CurrenciesHistorySupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.history.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Currencies.history.supported.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.history.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesHistorySupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Currencies.history.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CurrenciesHistorySupportedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CurrenciesHistorySupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.history.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Currencies.history.supported.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.history.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesHistorySupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Currencies.history.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CurrenciesHistorySupportedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CurrenciesRateQueryKey(
  options: Parameters<typeof client.api.v1.Currencies.rate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Currencies/rate', keyArgs] as const
}

export function getApiV1CurrenciesRateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.rate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Currencies.rate.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.Currencies.rate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.Currencies.rate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CurrenciesRateQueryKey>
  >({
    queryKey: getApiV1CurrenciesRateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Currencies.rate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CurrenciesRate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.rate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Currencies.rate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.rate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Currencies.rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1CurrenciesRateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CurrenciesRate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.rate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Currencies.rate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.rate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Currencies.rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1CurrenciesRateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1CurrenciesRateSupportedQueryKey(
  options?: Parameters<typeof client.api.v1.Currencies.rate.supported.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Currencies/rate/supported', keyArgs] as const
}

export function getApiV1CurrenciesRateSupportedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.rate.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Currencies.rate.supported.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.Currencies.rate.supported.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Currencies.rate.supported.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CurrenciesRateSupportedQueryKey>
  >({
    queryKey: getApiV1CurrenciesRateSupportedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Currencies.rate.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CurrenciesRateSupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.rate.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Currencies.rate.supported.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.rate.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesRateSupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Currencies.rate.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CurrenciesRateSupportedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CurrenciesRateSupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.rate.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Currencies.rate.supported.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.rate.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesRateSupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Currencies.rate.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CurrenciesRateSupportedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CurrenciesSummaryQueryKey(
  options: Parameters<typeof client.api.v1.Currencies.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Currencies/summary', keyArgs] as const
}

export function getApiV1CurrenciesSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Currencies.summary.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.Currencies.summary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Currencies.summary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CurrenciesSummaryQueryKey>
  >({
    queryKey: getApiV1CurrenciesSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Currencies.summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CurrenciesSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Currencies.summary.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Currencies.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1CurrenciesSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CurrenciesSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Currencies.summary.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Currencies.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1CurrenciesSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1CurrenciesSummarySupportedQueryKey(
  options?: Parameters<typeof client.api.v1.Currencies.summary.supported.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Currencies/summary/supported', keyArgs] as const
}

export function getApiV1CurrenciesSummarySupportedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.summary.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Currencies.summary.supported.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.Currencies.summary.supported.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Currencies.summary.supported.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CurrenciesSummarySupportedQueryKey>
  >({
    queryKey: getApiV1CurrenciesSummarySupportedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Currencies.summary.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CurrenciesSummarySupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.summary.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Currencies.summary.supported.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.summary.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesSummarySupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Currencies.summary.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CurrenciesSummarySupportedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CurrenciesSummarySupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Currencies.summary.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Currencies.summary.supported.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Currencies.summary.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CurrenciesSummarySupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Currencies.summary.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CurrenciesSummarySupportedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MetalsBenchmarkHistoryQueryKey(
  options: Parameters<typeof client.api.v1.Metals.benchmark.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/benchmark/history', keyArgs] as const
}

export function getApiV1MetalsBenchmarkHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.Metals.benchmark.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetalsBenchmarkHistoryQueryKey>
  >({
    queryKey: getApiV1MetalsBenchmarkHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Metals.benchmark.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetalsBenchmarkHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsBenchmarkHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.benchmark.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1MetalsBenchmarkHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MetalsBenchmarkHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsBenchmarkHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.benchmark.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1MetalsBenchmarkHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MetalsBenchmarkSummaryQueryKey(
  options: Parameters<typeof client.api.v1.Metals.benchmark.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/benchmark/summary', keyArgs] as const
}

export function getApiV1MetalsBenchmarkSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.summary.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.Metals.benchmark.summary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.summary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetalsBenchmarkSummaryQueryKey>
  >({
    queryKey: getApiV1MetalsBenchmarkSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Metals.benchmark.summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetalsBenchmarkSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.summary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsBenchmarkSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.benchmark.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1MetalsBenchmarkSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MetalsBenchmarkSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.summary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsBenchmarkSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.benchmark.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1MetalsBenchmarkSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MetalsBenchmarkSupportedQueryKey(
  options?: Parameters<typeof client.api.v1.Metals.benchmark.supported.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/benchmark/supported', keyArgs] as const
}

export function getApiV1MetalsBenchmarkSupportedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.supported.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.Metals.benchmark.supported.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.supported.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetalsBenchmarkSupportedQueryKey>
  >({
    queryKey: getApiV1MetalsBenchmarkSupportedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Metals.benchmark.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetalsBenchmarkSupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.supported.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsBenchmarkSupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Metals.benchmark.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1MetalsBenchmarkSupportedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MetalsBenchmarkSupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.supported.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsBenchmarkSupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Metals.benchmark.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1MetalsBenchmarkSupportedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MetalsSpotHistoryQueryKey(
  options: Parameters<typeof client.api.v1.Metals.spot.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/spot/history', keyArgs] as const
}

export function getApiV1MetalsSpotHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.Metals.spot.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Metals.spot.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetalsSpotHistoryQueryKey>
  >({
    queryKey: getApiV1MetalsSpotHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Metals.spot.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetalsSpotHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1MetalsSpotHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1MetalsSpotHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1MetalsSpotHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1MetalsSpotPerformanceQueryKey(
  options: Parameters<typeof client.api.v1.Metals.spot.performance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/spot/performance', keyArgs] as const
}

export function getApiV1MetalsSpotPerformanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.Metals.spot.performance.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetalsSpotPerformanceQueryKey>
  >({
    queryKey: getApiV1MetalsSpotPerformanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Metals.spot.performance.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetalsSpotPerformance<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotPerformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.performance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1MetalsSpotPerformanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1MetalsSpotPerformance<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotPerformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.performance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1MetalsSpotPerformanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1MetalsSpotPerformanceAnnualQueryKey(
  options: Parameters<typeof client.api.v1.Metals.spot.performance.annual.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/spot/performance/annual', keyArgs] as const
}

export function getApiV1MetalsSpotPerformanceAnnualQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.annual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.annual.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.Metals.spot.performance.annual.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.annual.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetalsSpotPerformanceAnnualQueryKey>
  >({
    queryKey: getApiV1MetalsSpotPerformanceAnnualQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Metals.spot.performance.annual.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetalsSpotPerformanceAnnual<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.annual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.annual.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.annual.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotPerformanceAnnualQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.performance.annual.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1MetalsSpotPerformanceAnnualQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MetalsSpotPerformanceAnnual<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.annual.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.annual.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.annual.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotPerformanceAnnualQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.performance.annual.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1MetalsSpotPerformanceAnnualQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MetalsSpotRatioHistoryQueryKey(
  options: Parameters<typeof client.api.v1.Metals.spot.ratio.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/spot/ratio/history', keyArgs] as const
}

export function getApiV1MetalsSpotRatioHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.Metals.spot.ratio.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetalsSpotRatioHistoryQueryKey>
  >({
    queryKey: getApiV1MetalsSpotRatioHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Metals.spot.ratio.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetalsSpotRatioHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotRatioHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.ratio.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1MetalsSpotRatioHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MetalsSpotRatioHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotRatioHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.ratio.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1MetalsSpotRatioHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MetalsSpotRatioSummaryQueryKey(
  options: Parameters<typeof client.api.v1.Metals.spot.ratio.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/spot/ratio/summary', keyArgs] as const
}

export function getApiV1MetalsSpotRatioSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.summary.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.Metals.spot.ratio.summary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.summary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetalsSpotRatioSummaryQueryKey>
  >({
    queryKey: getApiV1MetalsSpotRatioSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Metals.spot.ratio.summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetalsSpotRatioSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.summary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotRatioSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.ratio.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1MetalsSpotRatioSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MetalsSpotRatioSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.summary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotRatioSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.ratio.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1MetalsSpotRatioSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MetalsSpotSummaryQueryKey(
  options: Parameters<typeof client.api.v1.Metals.spot.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/spot/summary', keyArgs] as const
}

export function getApiV1MetalsSpotSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.summary.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.Metals.spot.summary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Metals.spot.summary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetalsSpotSummaryQueryKey>
  >({
    queryKey: getApiV1MetalsSpotSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Metals.spot.summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetalsSpotSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.summary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1MetalsSpotSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1MetalsSpotSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.summary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1MetalsSpotSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1MetalsSpotSupportedQueryKey(
  options?: Parameters<typeof client.api.v1.Metals.spot.supported.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/spot/supported', keyArgs] as const
}

export function getApiV1MetalsSpotSupportedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.supported.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.Metals.spot.supported.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Metals.spot.supported.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetalsSpotSupportedQueryKey>
  >({
    queryKey: getApiV1MetalsSpotSupportedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Metals.spot.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetalsSpotSupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.supported.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotSupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Metals.spot.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1MetalsSpotSupportedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1MetalsSpotSupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.spot.supported.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.spot.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSpotSupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Metals.spot.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1MetalsSpotSupportedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1MetalsSupportedCurrencyQueryKey(
  options?: Parameters<typeof client.api.v1.Metals.supported.currency.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/supported/currency', keyArgs] as const
}

export function getApiV1MetalsSupportedCurrencyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.supported.currency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.supported.currency.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.Metals.supported.currency.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.Metals.supported.currency.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetalsSupportedCurrencyQueryKey>
  >({
    queryKey: getApiV1MetalsSupportedCurrencyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Metals.supported.currency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetalsSupportedCurrency<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.supported.currency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.supported.currency.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.supported.currency.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSupportedCurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Metals.supported.currency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1MetalsSupportedCurrencyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MetalsSupportedCurrency<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Metals.supported.currency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.Metals.supported.currency.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.Metals.supported.currency.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetalsSupportedCurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Metals.supported.currency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1MetalsSupportedCurrencyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
