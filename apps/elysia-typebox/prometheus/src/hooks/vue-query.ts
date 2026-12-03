import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getAlertmanagersKey() {
  return ['alertmanagers'] as const
}

export function getAlertsKey() {
  return ['alerts'] as const
}

export function getFeaturesKey() {
  return ['features'] as const
}

export function getFormatQueryKey() {
  return ['format_query'] as const
}

export function getLabelKey() {
  return ['label'] as const
}

export function getLabelsKey() {
  return ['labels'] as const
}

export function getMetadataKey() {
  return ['metadata'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getOtlpKey() {
  return ['otlp'] as const
}

export function getParseQueryKey() {
  return ['parse_query'] as const
}

export function getQueryKey() {
  return ['query'] as const
}

export function getQueryCostKey() {
  return ['query_cost'] as const
}

export function getQueryExemplarsKey() {
  return ['query_exemplars'] as const
}

export function getQueryRangeKey() {
  return ['query_range'] as const
}

export function getQueryRangeCostKey() {
  return ['query_range_cost'] as const
}

export function getReadKey() {
  return ['read'] as const
}

export function getRulesKey() {
  return ['rules'] as const
}

export function getScrapePoolsKey() {
  return ['scrape_pools'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSeriesKey() {
  return ['series'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getTargetsKey() {
  return ['targets'] as const
}

export function getWriteKey() {
  return ['write'] as const
}

export function getQueryQueryKey(options: Parameters<typeof client.query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query', keyArgs] as const
}

export function getQueryQueryOptions(options: Parameters<typeof client.query.get>[0]) {
  return {
    queryKey: getQueryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuery<
  TData = Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
          ReturnType<typeof getQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query.get({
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

export function getPostQueryMutationKey() {
  return ['query', '/query', 'POST'] as const
}

export function getPostQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query.post>[0]
      options?: Parameters<typeof client.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.query.post>[0]
            options?: Parameters<typeof client.query.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueryRangeQueryKey(options: Parameters<typeof client.query_range.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query_range', '/query_range', keyArgs] as const
}

export function getQueryRangeQueryOptions(options: Parameters<typeof client.query_range.get>[0]) {
  return {
    queryKey: getQueryRangeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query_range.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueryRange<
  TData = Extract<Awaited<ReturnType<typeof client.query_range.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_range.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.query_range.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.query_range.get>>, { error: null }>['data'],
          ReturnType<typeof getQueryRangeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query_range.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueryRangeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query_range.get({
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

export function getPostQueryRangeMutationKey() {
  return ['query_range', '/query_range', 'POST'] as const
}

export function getPostQueryRangeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query_range.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query_range.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query_range.post>[0]
      options?: Parameters<typeof client.query_range.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryRangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query_range.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueryRange<
  TError = Exclude<Awaited<ReturnType<typeof client.query_range.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.query_range.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.query_range.post>[0]
            options?: Parameters<typeof client.query_range.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryRangeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueryCostQueryKey(options: Parameters<typeof client.query_cost.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query_cost', '/query_cost', keyArgs] as const
}

export function getQueryCostQueryOptions(options: Parameters<typeof client.query_cost.get>[0]) {
  return {
    queryKey: getQueryCostQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query_cost.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueryCost<
  TData = Extract<Awaited<ReturnType<typeof client.query_cost.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_cost.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.query_cost.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.query_cost.get>>, { error: null }>['data'],
          ReturnType<typeof getQueryCostQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query_cost.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueryCostQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query_cost.get({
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

export function getPostQueryCostMutationKey() {
  return ['query_cost', '/query_cost', 'POST'] as const
}

export function getPostQueryCostMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query_cost.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query_cost.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query_cost.post>[0]
      options?: Parameters<typeof client.query_cost.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryCostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query_cost.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueryCost<
  TError = Exclude<Awaited<ReturnType<typeof client.query_cost.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.query_cost.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.query_cost.post>[0]
            options?: Parameters<typeof client.query_cost.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryCostMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueryRangeCostQueryKey(
  options: Parameters<typeof client.query_range_cost.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query_range_cost', '/query_range_cost', keyArgs] as const
}

export function getQueryRangeCostQueryOptions(
  options: Parameters<typeof client.query_range_cost.get>[0],
) {
  return {
    queryKey: getQueryRangeCostQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query_range_cost.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueryRangeCost<
  TData = Extract<Awaited<ReturnType<typeof client.query_range_cost.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_range_cost.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.query_range_cost.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.query_range_cost.get>>, { error: null }>['data'],
          ReturnType<typeof getQueryRangeCostQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query_range_cost.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueryRangeCostQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query_range_cost.get({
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

export function getPostQueryRangeCostMutationKey() {
  return ['query_range_cost', '/query_range_cost', 'POST'] as const
}

export function getPostQueryRangeCostMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query_range_cost.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query_range_cost.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query_range_cost.post>[0]
      options?: Parameters<typeof client.query_range_cost.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryRangeCostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query_range_cost.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueryRangeCost<
  TError = Exclude<Awaited<ReturnType<typeof client.query_range_cost.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.query_range_cost.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.query_range_cost.post>[0]
            options?: Parameters<typeof client.query_range_cost.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryRangeCostMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueryExemplarsQueryKey(
  options: Parameters<typeof client.query_exemplars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query_exemplars', '/query_exemplars', keyArgs] as const
}

export function getQueryExemplarsQueryOptions(
  options: Parameters<typeof client.query_exemplars.get>[0],
) {
  return {
    queryKey: getQueryExemplarsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query_exemplars.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueryExemplars<
  TData = Extract<Awaited<ReturnType<typeof client.query_exemplars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_exemplars.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.query_exemplars.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.query_exemplars.get>>, { error: null }>['data'],
          ReturnType<typeof getQueryExemplarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query_exemplars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueryExemplarsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query_exemplars.get({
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

export function getPostQueryExemplarsMutationKey() {
  return ['query_exemplars', '/query_exemplars', 'POST'] as const
}

export function getPostQueryExemplarsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query_exemplars.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query_exemplars.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query_exemplars.post>[0]
      options?: Parameters<typeof client.query_exemplars.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryExemplarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query_exemplars.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueryExemplars<
  TError = Exclude<Awaited<ReturnType<typeof client.query_exemplars.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.query_exemplars.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.query_exemplars.post>[0]
            options?: Parameters<typeof client.query_exemplars.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryExemplarsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFormatQueryQueryKey(options: Parameters<typeof client.format_query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['format_query', '/format_query', keyArgs] as const
}

export function getFormatQueryQueryOptions(options: Parameters<typeof client.format_query.get>[0]) {
  return {
    queryKey: getFormatQueryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.format_query.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatQuery<
  TData = Extract<Awaited<ReturnType<typeof client.format_query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.format_query.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.format_query.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.format_query.get>>, { error: null }>['data'],
          ReturnType<typeof getFormatQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.format_query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFormatQueryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.format_query.get({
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

export function getPostFormatQueryMutationKey() {
  return ['format_query', '/format_query', 'POST'] as const
}

export function getPostFormatQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.format_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.format_query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.format_query.post>[0]
      options?: Parameters<typeof client.format_query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFormatQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.format_query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFormatQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.format_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.format_query.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.format_query.post>[0]
            options?: Parameters<typeof client.format_query.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFormatQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getParseQueryQueryKey(options: Parameters<typeof client.parse_query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['parse_query', '/parse_query', keyArgs] as const
}

export function getParseQueryQueryOptions(options: Parameters<typeof client.parse_query.get>[0]) {
  return {
    queryKey: getParseQueryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.parse_query.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useParseQuery<
  TData = Extract<Awaited<ReturnType<typeof client.parse_query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parse_query.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.parse_query.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.parse_query.get>>, { error: null }>['data'],
          ReturnType<typeof getParseQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.parse_query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getParseQueryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.parse_query.get({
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

export function getPostParseQueryMutationKey() {
  return ['parse_query', '/parse_query', 'POST'] as const
}

export function getPostParseQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.parse_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.parse_query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.parse_query.post>[0]
      options?: Parameters<typeof client.parse_query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParseQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.parse_query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostParseQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.parse_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.parse_query.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.parse_query.post>[0]
            options?: Parameters<typeof client.parse_query.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostParseQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLabelsQueryKey(options?: Parameters<typeof client.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels', keyArgs] as const
}

export function getLabelsQueryOptions(options?: Parameters<typeof client.labels.get>[0]) {
  return {
    queryKey: getLabelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLabels<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
          ReturnType<typeof getLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLabelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.labels.get({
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

export function getPostLabelsMutationKey() {
  return ['labels', '/labels', 'POST'] as const
}

export function getPostLabelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.labels.post>[0]
      options?: Parameters<typeof client.labels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.labels.post>[0]
            options?: Parameters<typeof client.labels.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLabelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLabelNameValuesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.label>[0]>,
  options?: Parameters<ReturnType<typeof client.label>['values']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['label', '/label/{name}/values', toValue(params), keyArgs] as const
}

export function getLabelNameValuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.label>[0]>,
  options?: Parameters<ReturnType<typeof client.label>['values']['get']>[0],
) {
  return {
    queryKey: computed(() => getLabelNameValuesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .label(toValue(params))
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLabelNameValues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.label>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.label>['values']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.label>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.label>['values']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.label>['values']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelNameValuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.label>['values']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLabelNameValuesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .label(toValue(params))
          .values.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchMetricNamesQueryKey(
  options?: Parameters<typeof client.search.metric_names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/metric_names', keyArgs] as const
}

export function getSearchMetricNamesQueryOptions(
  options?: Parameters<typeof client.search.metric_names.get>[0],
) {
  return {
    queryKey: getSearchMetricNamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.metric_names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchMetricNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.metric_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.metric_names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.metric_names.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.metric_names.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchMetricNamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.metric_names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchMetricNamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.metric_names.get({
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

export function getPostSearchMetricNamesMutationKey() {
  return ['search', '/search/metric_names', 'POST'] as const
}

export function getPostSearchMetricNamesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.metric_names.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.metric_names.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.metric_names.post>[0]
      options?: Parameters<typeof client.search.metric_names.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchMetricNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.metric_names.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchMetricNames<
  TError = Exclude<Awaited<ReturnType<typeof client.search.metric_names.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.metric_names.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.search.metric_names.post>[0]
            options?: Parameters<typeof client.search.metric_names.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchMetricNamesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchLabelNamesQueryKey(
  options?: Parameters<typeof client.search.label_names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/label_names', keyArgs] as const
}

export function getSearchLabelNamesQueryOptions(
  options?: Parameters<typeof client.search.label_names.get>[0],
) {
  return {
    queryKey: getSearchLabelNamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.label_names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchLabelNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.label_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.label_names.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.label_names.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchLabelNamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.label_names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchLabelNamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.label_names.get({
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

export function getPostSearchLabelNamesMutationKey() {
  return ['search', '/search/label_names', 'POST'] as const
}

export function getPostSearchLabelNamesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_names.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.label_names.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.label_names.post>[0]
      options?: Parameters<typeof client.search.label_names.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchLabelNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.label_names.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchLabelNames<
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_names.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.label_names.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.search.label_names.post>[0]
            options?: Parameters<typeof client.search.label_names.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchLabelNamesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchLabelValuesQueryKey(
  options?: Parameters<typeof client.search.label_values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/label_values', keyArgs] as const
}

export function getSearchLabelValuesQueryOptions(
  options?: Parameters<typeof client.search.label_values.get>[0],
) {
  return {
    queryKey: getSearchLabelValuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.label_values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchLabelValues<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.label_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_values.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.label_values.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.label_values.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchLabelValuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.label_values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchLabelValuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.label_values.get({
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

export function getPostSearchLabelValuesMutationKey() {
  return ['search', '/search/label_values', 'POST'] as const
}

export function getPostSearchLabelValuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_values.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.label_values.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.label_values.post>[0]
      options?: Parameters<typeof client.search.label_values.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchLabelValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.label_values.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchLabelValues<
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_values.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.label_values.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.search.label_values.post>[0]
            options?: Parameters<typeof client.search.label_values.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchLabelValuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSeriesQueryKey(options: Parameters<typeof client.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series', keyArgs] as const
}

export function getSeriesQueryOptions(options: Parameters<typeof client.series.get>[0]) {
  return {
    queryKey: getSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.series.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
          ReturnType<typeof getSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.series.get({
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

export function getPostSeriesMutationKey() {
  return ['series', '/series', 'POST'] as const
}

export function getPostSeriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.series.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.series.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.series.post>[0]
      options?: Parameters<typeof client.series.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.series.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeries<
  TError = Exclude<Awaited<ReturnType<typeof client.series.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.series.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.series.post>[0]
            options?: Parameters<typeof client.series.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSeriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetadataQueryKey(options?: Parameters<typeof client.metadata.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata', '/metadata', keyArgs] as const
}

export function getMetadataQueryOptions(options?: Parameters<typeof client.metadata.get>[0]) {
  return {
    queryKey: getMetadataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
          ReturnType<typeof getMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetadataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metadata.get({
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

export function getScrapePoolsQueryKey() {
  return ['scrape_pools', '/scrape_pools'] as const
}

export function getScrapePoolsQueryOptions(
  options?: Parameters<typeof client.scrape_pools.get>[0],
) {
  return {
    queryKey: getScrapePoolsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scrape_pools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScrapePools<
  TData = Extract<Awaited<ReturnType<typeof client.scrape_pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scrape_pools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.scrape_pools.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.scrape_pools.get>>, { error: null }>['data'],
          ReturnType<typeof getScrapePoolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scrape_pools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScrapePoolsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scrape_pools.get({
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

export function getScrapePoolsConfigQueryKey(
  options: Parameters<typeof client.scrape_pools.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scrape_pools', '/scrape_pools/config', keyArgs] as const
}

export function getScrapePoolsConfigQueryOptions(
  options: Parameters<typeof client.scrape_pools.config.get>[0],
) {
  return {
    queryKey: getScrapePoolsConfigQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scrape_pools.config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScrapePoolsConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.scrape_pools.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scrape_pools.config.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.scrape_pools.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.scrape_pools.config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScrapePoolsConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.scrape_pools.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScrapePoolsConfigQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scrape_pools.config.get({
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

export function getTargetsQueryKey(options?: Parameters<typeof client.targets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets', keyArgs] as const
}

export function getTargetsQueryOptions(options?: Parameters<typeof client.targets.get>[0]) {
  return {
    queryKey: getTargetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.targets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTargets<
  TData = Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
          ReturnType<typeof getTargetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTargetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.targets.get({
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

export function getTargetsMetadataQueryKey(
  options?: Parameters<typeof client.targets.metadata.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/metadata', keyArgs] as const
}

export function getTargetsMetadataQueryOptions(
  options?: Parameters<typeof client.targets.metadata.get>[0],
) {
  return {
    queryKey: getTargetsMetadataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.targets.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTargetsMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.targets.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.targets.metadata.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.targets.metadata.get>>, { error: null }>['data'],
          ReturnType<typeof getTargetsMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTargetsMetadataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.targets.metadata.get({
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

export function getTargetsRelabelStepsQueryKey(
  options: Parameters<typeof client.targets.relabel_steps.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/relabel_steps', keyArgs] as const
}

export function getTargetsRelabelStepsQueryOptions(
  options: Parameters<typeof client.targets.relabel_steps.get>[0],
) {
  return {
    queryKey: getTargetsRelabelStepsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.targets.relabel_steps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTargetsRelabelSteps<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.relabel_steps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.relabel_steps.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.targets.relabel_steps.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.targets.relabel_steps.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTargetsRelabelStepsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.targets.relabel_steps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTargetsRelabelStepsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.targets.relabel_steps.get({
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

export function getRulesQueryKey(options?: Parameters<typeof client.rules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rules', '/rules', keyArgs] as const
}

export function getRulesQueryOptions(options?: Parameters<typeof client.rules.get>[0]) {
  return {
    queryKey: getRulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRules<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
          ReturnType<typeof getRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rules.get({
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

export function getAlertsQueryKey() {
  return ['alerts', '/alerts'] as const
}

export function getAlertsQueryOptions(options?: Parameters<typeof client.alerts.get>[0]) {
  return {
    queryKey: getAlertsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlerts<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
          ReturnType<typeof getAlertsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlertsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alerts.get({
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

export function getAlertmanagersQueryKey() {
  return ['alertmanagers', '/alertmanagers'] as const
}

export function getAlertmanagersQueryOptions(
  options?: Parameters<typeof client.alertmanagers.get>[0],
) {
  return {
    queryKey: getAlertmanagersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alertmanagers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlertmanagers<
  TData = Extract<Awaited<ReturnType<typeof client.alertmanagers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alertmanagers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.alertmanagers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.alertmanagers.get>>, { error: null }>['data'],
          ReturnType<typeof getAlertmanagersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alertmanagers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlertmanagersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alertmanagers.get({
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

export function getStatusConfigQueryKey() {
  return ['status', '/status/config'] as const
}

export function getStatusConfigQueryOptions(
  options?: Parameters<typeof client.status.config.get>[0],
) {
  return {
    queryKey: getStatusConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatusConfig<
  TData = Extract<Awaited<ReturnType<typeof client.status.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.config.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.config.get({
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

export function getStatusRuntimeinfoQueryKey() {
  return ['status', '/status/runtimeinfo'] as const
}

export function getStatusRuntimeinfoQueryOptions(
  options?: Parameters<typeof client.status.runtimeinfo.get>[0],
) {
  return {
    queryKey: getStatusRuntimeinfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.runtimeinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatusRuntimeinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.status.runtimeinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.runtimeinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.status.runtimeinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.status.runtimeinfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatusRuntimeinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.runtimeinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusRuntimeinfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.runtimeinfo.get({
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

export function getStatusBuildinfoQueryKey() {
  return ['status', '/status/buildinfo'] as const
}

export function getStatusBuildinfoQueryOptions(
  options?: Parameters<typeof client.status.buildinfo.get>[0],
) {
  return {
    queryKey: getStatusBuildinfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.buildinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatusBuildinfo<
  TData = Extract<Awaited<ReturnType<typeof client.status.buildinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.buildinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.buildinfo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.buildinfo.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusBuildinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.buildinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusBuildinfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.buildinfo.get({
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

export function getStatusFlagsQueryKey() {
  return ['status', '/status/flags'] as const
}

export function getStatusFlagsQueryOptions(
  options?: Parameters<typeof client.status.flags.get>[0],
) {
  return {
    queryKey: getStatusFlagsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.flags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatusFlags<
  TData = Extract<Awaited<ReturnType<typeof client.status.flags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.flags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.flags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.flags.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusFlagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.flags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusFlagsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.flags.get({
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

export function getStatusTsdbQueryKey(options?: Parameters<typeof client.status.tsdb.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status', '/status/tsdb', keyArgs] as const
}

export function getStatusTsdbQueryOptions(options?: Parameters<typeof client.status.tsdb.get>[0]) {
  return {
    queryKey: getStatusTsdbQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.tsdb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatusTsdb<
  TData = Extract<Awaited<ReturnType<typeof client.status.tsdb.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.tsdb.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.tsdb.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.tsdb.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusTsdbQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.tsdb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusTsdbQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.tsdb.get({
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

export function getStatusTsdbBlocksQueryKey() {
  return ['status', '/status/tsdb/blocks'] as const
}

export function getStatusTsdbBlocksQueryOptions(
  options?: Parameters<typeof client.status.tsdb.blocks.get>[0],
) {
  return {
    queryKey: getStatusTsdbBlocksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.tsdb.blocks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatusTsdbBlocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.status.tsdb.blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.tsdb.blocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.status.tsdb.blocks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.status.tsdb.blocks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatusTsdbBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.tsdb.blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusTsdbBlocksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.tsdb.blocks.get({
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

export function getStatusWalreplayQueryKey() {
  return ['status', '/status/walreplay'] as const
}

export function getStatusWalreplayQueryOptions(
  options?: Parameters<typeof client.status.walreplay.get>[0],
) {
  return {
    queryKey: getStatusWalreplayQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.walreplay.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatusWalreplay<
  TData = Extract<Awaited<ReturnType<typeof client.status.walreplay.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.walreplay.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.walreplay.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.walreplay.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusWalreplayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.walreplay.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusWalreplayQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.walreplay.get({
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

export function getStatusSelfMetricsQueryKey(
  options?: Parameters<typeof client.status.self_metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status', '/status/self_metrics', keyArgs] as const
}

export function getStatusSelfMetricsQueryOptions(
  options?: Parameters<typeof client.status.self_metrics.get>[0],
) {
  return {
    queryKey: getStatusSelfMetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.self_metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatusSelfMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.status.self_metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.self_metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.status.self_metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.status.self_metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatusSelfMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.self_metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusSelfMetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.self_metrics.get({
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

export function getPutAdminTsdbDeleteSeriesMutationKey() {
  return ['admin', '/admin/tsdb/delete_series', 'PUT'] as const
}

export function getPutAdminTsdbDeleteSeriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.delete_series.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.tsdb.delete_series.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.tsdb.delete_series.put>[0]
      options: Parameters<typeof client.admin.tsdb.delete_series.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminTsdbDeleteSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.tsdb.delete_series.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminTsdbDeleteSeries<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.delete_series.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.tsdb.delete_series.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.tsdb.delete_series.put>[0]
            options: Parameters<typeof client.admin.tsdb.delete_series.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminTsdbDeleteSeriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminTsdbDeleteSeriesMutationKey() {
  return ['admin', '/admin/tsdb/delete_series', 'POST'] as const
}

export function getPostAdminTsdbDeleteSeriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.delete_series.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.tsdb.delete_series.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.tsdb.delete_series.post>[0]
      options: Parameters<typeof client.admin.tsdb.delete_series.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTsdbDeleteSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.tsdb.delete_series.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTsdbDeleteSeries<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.delete_series.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.tsdb.delete_series.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.tsdb.delete_series.post>[0]
            options: Parameters<typeof client.admin.tsdb.delete_series.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTsdbDeleteSeriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAdminTsdbCleanTombstonesMutationKey() {
  return ['admin', '/admin/tsdb/clean_tombstones', 'PUT'] as const
}

export function getPutAdminTsdbCleanTombstonesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.tsdb.clean_tombstones.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.tsdb.clean_tombstones.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.tsdb.clean_tombstones.put>[0]
      options?: Parameters<typeof client.admin.tsdb.clean_tombstones.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminTsdbCleanTombstonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.tsdb.clean_tombstones.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminTsdbCleanTombstones<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.tsdb.clean_tombstones.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.tsdb.clean_tombstones.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.tsdb.clean_tombstones.put>[0]
            options?: Parameters<typeof client.admin.tsdb.clean_tombstones.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminTsdbCleanTombstonesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminTsdbCleanTombstonesMutationKey() {
  return ['admin', '/admin/tsdb/clean_tombstones', 'POST'] as const
}

export function getPostAdminTsdbCleanTombstonesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.tsdb.clean_tombstones.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.tsdb.clean_tombstones.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.tsdb.clean_tombstones.post>[0]
      options?: Parameters<typeof client.admin.tsdb.clean_tombstones.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTsdbCleanTombstonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.tsdb.clean_tombstones.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTsdbCleanTombstones<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.tsdb.clean_tombstones.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.tsdb.clean_tombstones.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.tsdb.clean_tombstones.post>[0]
            options?: Parameters<typeof client.admin.tsdb.clean_tombstones.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTsdbCleanTombstonesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAdminTsdbSnapshotMutationKey() {
  return ['admin', '/admin/tsdb/snapshot', 'PUT'] as const
}

export function getPutAdminTsdbSnapshotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.snapshot.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.tsdb.snapshot.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.tsdb.snapshot.put>[0]
      options?: Parameters<typeof client.admin.tsdb.snapshot.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminTsdbSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.tsdb.snapshot.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminTsdbSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.snapshot.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.tsdb.snapshot.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.tsdb.snapshot.put>[0]
            options?: Parameters<typeof client.admin.tsdb.snapshot.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminTsdbSnapshotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminTsdbSnapshotMutationKey() {
  return ['admin', '/admin/tsdb/snapshot', 'POST'] as const
}

export function getPostAdminTsdbSnapshotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.snapshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.tsdb.snapshot.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.tsdb.snapshot.post>[0]
      options?: Parameters<typeof client.admin.tsdb.snapshot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTsdbSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.tsdb.snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTsdbSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.snapshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.tsdb.snapshot.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.admin.tsdb.snapshot.post>[0]
            options?: Parameters<typeof client.admin.tsdb.snapshot.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTsdbSnapshotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReadMutationKey() {
  return ['read', '/read', 'POST'] as const
}

export function getPostReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.read.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.read.post>[0]
      options?: Parameters<typeof client.read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRead<
  TError = Exclude<Awaited<ReturnType<typeof client.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.read.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.read.post>[0]
            options?: Parameters<typeof client.read.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWriteMutationKey() {
  return ['write', '/write', 'POST'] as const
}

export function getPostWriteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.write.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.write.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.write.post>[0]
      options?: Parameters<typeof client.write.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.write.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWrite<
  TError = Exclude<Awaited<ReturnType<typeof client.write.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.write.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.write.post>[0]
            options?: Parameters<typeof client.write.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWriteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOtlpV1MetricsMutationKey() {
  return ['otlp', '/otlp/v1/metrics', 'POST'] as const
}

export function getPostOtlpV1MetricsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.otlp.v1.metrics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.otlp.v1.metrics.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.otlp.v1.metrics.post>[0]
      options?: Parameters<typeof client.otlp.v1.metrics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOtlpV1MetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.otlp.v1.metrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOtlpV1Metrics<
  TError = Exclude<Awaited<ReturnType<typeof client.otlp.v1.metrics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.otlp.v1.metrics.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.otlp.v1.metrics.post>[0]
            options?: Parameters<typeof client.otlp.v1.metrics.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOtlpV1MetricsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationsQueryKey() {
  return ['notifications', '/notifications'] as const
}

export function getNotificationsQueryOptions(
  options?: Parameters<typeof client.notifications.get>[0],
) {
  return {
    queryKey: getNotificationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          ReturnType<typeof getNotificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.get({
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

export function getFeaturesQueryKey() {
  return ['features', '/features'] as const
}

export function getFeaturesQueryOptions(options?: Parameters<typeof client.features.get>[0]) {
  return {
    queryKey: getFeaturesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeatures<
  TData = Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
          ReturnType<typeof getFeaturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeaturesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.features.get({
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
