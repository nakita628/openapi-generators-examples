import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getApiV1CurrenciesHistoryQueryOptions(
  options: Parameters<typeof client.api.v1.Currencies.history.get>[0],
) {
  return {
    queryKey: getApiV1CurrenciesHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Currencies.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.history.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.history.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CurrenciesHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Currencies.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CurrenciesHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Currencies.history.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CurrenciesHistorySupportedQueryKey(
  options?: Parameters<typeof client.api.v1.Currencies.history.supported.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Currencies/history/supported', keyArgs] as const
}

export function getApiV1CurrenciesHistorySupportedQueryOptions(
  options?: Parameters<typeof client.api.v1.Currencies.history.supported.get>[0],
) {
  return {
    queryKey: getApiV1CurrenciesHistorySupportedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Currencies.history.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.history.supported.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.history.supported.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CurrenciesHistorySupportedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1CurrenciesHistorySupportedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Currencies.history.supported.get({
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

export function getApiV1CurrenciesRateQueryKey(
  options: Parameters<typeof client.api.v1.Currencies.rate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Currencies/rate', keyArgs] as const
}

export function getApiV1CurrenciesRateQueryOptions(
  options: Parameters<typeof client.api.v1.Currencies.rate.get>[0],
) {
  return {
    queryKey: getApiV1CurrenciesRateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Currencies.rate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.rate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.rate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CurrenciesRateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Currencies.rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CurrenciesRateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Currencies.rate.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CurrenciesRateSupportedQueryKey(
  options?: Parameters<typeof client.api.v1.Currencies.rate.supported.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Currencies/rate/supported', keyArgs] as const
}

export function getApiV1CurrenciesRateSupportedQueryOptions(
  options?: Parameters<typeof client.api.v1.Currencies.rate.supported.get>[0],
) {
  return {
    queryKey: getApiV1CurrenciesRateSupportedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Currencies.rate.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.rate.supported.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.rate.supported.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CurrenciesRateSupportedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1CurrenciesRateSupportedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Currencies.rate.supported.get({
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

export function getApiV1CurrenciesSummaryQueryKey(
  options: Parameters<typeof client.api.v1.Currencies.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Currencies/summary', keyArgs] as const
}

export function getApiV1CurrenciesSummaryQueryOptions(
  options: Parameters<typeof client.api.v1.Currencies.summary.get>[0],
) {
  return {
    queryKey: getApiV1CurrenciesSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Currencies.summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CurrenciesSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Currencies.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CurrenciesSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Currencies.summary.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CurrenciesSummarySupportedQueryKey(
  options?: Parameters<typeof client.api.v1.Currencies.summary.supported.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Currencies/summary/supported', keyArgs] as const
}

export function getApiV1CurrenciesSummarySupportedQueryOptions(
  options?: Parameters<typeof client.api.v1.Currencies.summary.supported.get>[0],
) {
  return {
    queryKey: getApiV1CurrenciesSummarySupportedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Currencies.summary.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.summary.supported.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Currencies.summary.supported.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CurrenciesSummarySupportedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1CurrenciesSummarySupportedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Currencies.summary.supported.get({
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

export function getApiV1MetalsBenchmarkHistoryQueryKey(
  options: Parameters<typeof client.api.v1.Metals.benchmark.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/benchmark/history', keyArgs] as const
}

export function getApiV1MetalsBenchmarkHistoryQueryOptions(
  options: Parameters<typeof client.api.v1.Metals.benchmark.history.get>[0],
) {
  return {
    queryKey: getApiV1MetalsBenchmarkHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Metals.benchmark.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.history.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.history.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetalsBenchmarkHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1MetalsBenchmarkHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Metals.benchmark.history.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getApiV1MetalsBenchmarkSummaryQueryOptions(
  options: Parameters<typeof client.api.v1.Metals.benchmark.summary.get>[0],
) {
  return {
    queryKey: getApiV1MetalsBenchmarkSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Metals.benchmark.summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetalsBenchmarkSummaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1MetalsBenchmarkSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Metals.benchmark.summary.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getApiV1MetalsBenchmarkSupportedQueryOptions(
  options?: Parameters<typeof client.api.v1.Metals.benchmark.supported.get>[0],
) {
  return {
    queryKey: getApiV1MetalsBenchmarkSupportedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Metals.benchmark.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.supported.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.benchmark.supported.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetalsBenchmarkSupportedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1MetalsBenchmarkSupportedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Metals.benchmark.supported.get({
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

export function getApiV1MetalsSpotHistoryQueryKey(
  options: Parameters<typeof client.api.v1.Metals.spot.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/spot/history', keyArgs] as const
}

export function getApiV1MetalsSpotHistoryQueryOptions(
  options: Parameters<typeof client.api.v1.Metals.spot.history.get>[0],
) {
  return {
    queryKey: getApiV1MetalsSpotHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Metals.spot.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.history.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.history.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetalsSpotHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1MetalsSpotHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Metals.spot.history.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MetalsSpotPerformanceQueryKey(
  options: Parameters<typeof client.api.v1.Metals.spot.performance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/spot/performance', keyArgs] as const
}

export function getApiV1MetalsSpotPerformanceQueryOptions(
  options: Parameters<typeof client.api.v1.Metals.spot.performance.get>[0],
) {
  return {
    queryKey: getApiV1MetalsSpotPerformanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Metals.spot.performance.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetalsSpotPerformanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.performance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1MetalsSpotPerformanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Metals.spot.performance.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MetalsSpotPerformanceAnnualQueryKey(
  options: Parameters<typeof client.api.v1.Metals.spot.performance.annual.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/spot/performance/annual', keyArgs] as const
}

export function getApiV1MetalsSpotPerformanceAnnualQueryOptions(
  options: Parameters<typeof client.api.v1.Metals.spot.performance.annual.get>[0],
) {
  return {
    queryKey: getApiV1MetalsSpotPerformanceAnnualQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Metals.spot.performance.annual.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.annual.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.performance.annual.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetalsSpotPerformanceAnnualQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1MetalsSpotPerformanceAnnualQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Metals.spot.performance.annual.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getApiV1MetalsSpotRatioHistoryQueryOptions(
  options: Parameters<typeof client.api.v1.Metals.spot.ratio.history.get>[0],
) {
  return {
    queryKey: getApiV1MetalsSpotRatioHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Metals.spot.ratio.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.history.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.history.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetalsSpotRatioHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1MetalsSpotRatioHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Metals.spot.ratio.history.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getApiV1MetalsSpotRatioSummaryQueryOptions(
  options: Parameters<typeof client.api.v1.Metals.spot.ratio.summary.get>[0],
) {
  return {
    queryKey: getApiV1MetalsSpotRatioSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Metals.spot.ratio.summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.ratio.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetalsSpotRatioSummaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1MetalsSpotRatioSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Metals.spot.ratio.summary.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getApiV1MetalsSpotSummaryQueryOptions(
  options: Parameters<typeof client.api.v1.Metals.spot.summary.get>[0],
) {
  return {
    queryKey: getApiV1MetalsSpotSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Metals.spot.summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetalsSpotSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.Metals.spot.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1MetalsSpotSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Metals.spot.summary.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MetalsSpotSupportedQueryKey(
  options?: Parameters<typeof client.api.v1.Metals.spot.supported.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/spot/supported', keyArgs] as const
}

export function getApiV1MetalsSpotSupportedQueryOptions(
  options?: Parameters<typeof client.api.v1.Metals.spot.supported.get>[0],
) {
  return {
    queryKey: getApiV1MetalsSpotSupportedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Metals.spot.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.supported.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.spot.supported.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetalsSpotSupportedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Metals.spot.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1MetalsSpotSupportedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Metals.spot.supported.get({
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

export function getApiV1MetalsSupportedCurrencyQueryKey(
  options?: Parameters<typeof client.api.v1.Metals.supported.currency.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Metals/supported/currency', keyArgs] as const
}

export function getApiV1MetalsSupportedCurrencyQueryOptions(
  options?: Parameters<typeof client.api.v1.Metals.supported.currency.get>[0],
) {
  return {
    queryKey: getApiV1MetalsSupportedCurrencyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Metals.supported.currency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.supported.currency.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Metals.supported.currency.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetalsSupportedCurrencyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1MetalsSupportedCurrencyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Metals.supported.currency.get({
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
