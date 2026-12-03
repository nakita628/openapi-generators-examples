import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getV1CorrelationQueryOptions(
  options?: Parameters<typeof client.v1.correlation.get>[0],
) {
  return {
    queryKey: getV1CorrelationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.correlation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Correlation<
  TData = Extract<Awaited<ReturnType<typeof client.v1.correlation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.correlation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.correlation.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.correlation.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CorrelationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.correlation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CorrelationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.correlation.get({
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

export function getV1IndicesQueryKey(options?: Parameters<typeof client.v1.indices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indices', keyArgs] as const
}

export function getV1IndicesQueryOptions(options?: Parameters<typeof client.v1.indices.get>[0]) {
  return {
    queryKey: getV1IndicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Indices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.indices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.indices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.indices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.indices.get>>, { error: null }>['data'],
          ReturnType<typeof getV1IndicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.indices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1IndicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indices.get({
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

export function getV1InvestorGradesQueryKey(
  options?: Parameters<(typeof client.v1)['investor-grades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/investor-grades', keyArgs] as const
}

export function getV1InvestorGradesQueryOptions(
  options?: Parameters<(typeof client.v1)['investor-grades']['get']>[0],
) {
  return {
    queryKey: getV1InvestorGradesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['investor-grades'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['investor-grades']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['investor-grades']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1InvestorGradesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['investor-grades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1InvestorGradesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['investor-grades'].get({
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

export function getV1MarketIndicatorQueryKey(
  options?: Parameters<(typeof client.v1)['market-indicator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/market-indicator', keyArgs] as const
}

export function getV1MarketIndicatorQueryOptions(
  options?: Parameters<(typeof client.v1)['market-indicator']['get']>[0],
) {
  return {
    queryKey: getV1MarketIndicatorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['market-indicator'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['market-indicator']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['market-indicator']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MarketIndicatorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['market-indicator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MarketIndicatorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['market-indicator'].get({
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

export function getV1PriceQueryKey(options?: Parameters<typeof client.v1.price.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/price', keyArgs] as const
}

export function getV1PriceQueryOptions(options?: Parameters<typeof client.v1.price.get>[0]) {
  return {
    queryKey: getV1PriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.price.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Price<
  TData = Extract<Awaited<ReturnType<typeof client.v1.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.price.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.price.get>>, { error: null }>['data'],
          ReturnType<typeof getV1PriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.price.get({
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

export function getV1PricePredictionQueryKey(
  options?: Parameters<(typeof client.v1)['price-prediction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/price-prediction', keyArgs] as const
}

export function getV1PricePredictionQueryOptions(
  options?: Parameters<(typeof client.v1)['price-prediction']['get']>[0],
) {
  return {
    queryKey: getV1PricePredictionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['price-prediction'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['price-prediction']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['price-prediction']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PricePredictionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['price-prediction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PricePredictionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['price-prediction'].get({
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

export function getV1QuantmetricsTier1QueryKey(
  options?: Parameters<(typeof client.v1)['quantmetrics-tier-1']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/quantmetrics-tier-1', keyArgs] as const
}

export function getV1QuantmetricsTier1QueryOptions(
  options?: Parameters<(typeof client.v1)['quantmetrics-tier-1']['get']>[0],
) {
  return {
    queryKey: getV1QuantmetricsTier1QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['quantmetrics-tier-1'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1QuantmetricsTier1QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['quantmetrics-tier-1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1QuantmetricsTier1QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['quantmetrics-tier-1'].get({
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

export function getV1QuantmetricsTier2QueryKey(
  options?: Parameters<(typeof client.v1)['quantmetrics-tier-2']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/quantmetrics-tier-2', keyArgs] as const
}

export function getV1QuantmetricsTier2QueryOptions(
  options?: Parameters<(typeof client.v1)['quantmetrics-tier-2']['get']>[0],
) {
  return {
    queryKey: getV1QuantmetricsTier2QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['quantmetrics-tier-2'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-2']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['quantmetrics-tier-2']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1QuantmetricsTier2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['quantmetrics-tier-2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1QuantmetricsTier2QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['quantmetrics-tier-2'].get({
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

export function getV1ResistanceSupportQueryKey(
  options?: Parameters<(typeof client.v1)['resistance-support']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/resistance-support', keyArgs] as const
}

export function getV1ResistanceSupportQueryOptions(
  options?: Parameters<(typeof client.v1)['resistance-support']['get']>[0],
) {
  return {
    queryKey: getV1ResistanceSupportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['resistance-support'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['resistance-support']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['resistance-support']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ResistanceSupportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['resistance-support']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ResistanceSupportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['resistance-support'].get({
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

export function getV1ScenarioAnalysisQueryKey(
  options?: Parameters<(typeof client.v1)['scenario-analysis']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/scenario-analysis', keyArgs] as const
}

export function getV1ScenarioAnalysisQueryOptions(
  options?: Parameters<(typeof client.v1)['scenario-analysis']['get']>[0],
) {
  return {
    queryKey: getV1ScenarioAnalysisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['scenario-analysis'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['scenario-analysis']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['scenario-analysis']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ScenarioAnalysisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['scenario-analysis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ScenarioAnalysisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['scenario-analysis'].get({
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

export function getV1SentimentsQueryKey(options?: Parameters<typeof client.v1.sentiments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sentiments', keyArgs] as const
}

export function getV1SentimentsQueryOptions(
  options?: Parameters<typeof client.v1.sentiments.get>[0],
) {
  return {
    queryKey: getV1SentimentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.sentiments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Sentiments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sentiments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sentiments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.sentiments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.sentiments.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SentimentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.sentiments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SentimentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.sentiments.get({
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

export function getV1TokensQueryKey(options?: Parameters<typeof client.v1.tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens', keyArgs] as const
}

export function getV1TokensQueryOptions(options?: Parameters<typeof client.v1.tokens.get>[0]) {
  return {
    queryKey: getV1TokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Tokens<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.tokens.get({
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

export function getV1TraderGradesQueryKey(
  options?: Parameters<(typeof client.v1)['trader-grades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/trader-grades', keyArgs] as const
}

export function getV1TraderGradesQueryOptions(
  options?: Parameters<(typeof client.v1)['trader-grades']['get']>[0],
) {
  return {
    queryKey: getV1TraderGradesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['trader-grades'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['trader-grades']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['trader-grades']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TraderGradesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['trader-grades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TraderGradesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['trader-grades'].get({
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

export function getV1TradingIndicatorQueryKey(
  options?: Parameters<(typeof client.v1)['trading-indicator']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/trading-indicator', keyArgs] as const
}

export function getV1TradingIndicatorQueryOptions(
  options?: Parameters<(typeof client.v1)['trading-indicator']['get']>[0],
) {
  return {
    queryKey: getV1TradingIndicatorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['trading-indicator'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['trading-indicator']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['trading-indicator']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TradingIndicatorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['trading-indicator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TradingIndicatorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['trading-indicator'].get({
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
