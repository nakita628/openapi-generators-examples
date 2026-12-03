import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function getQueryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.get>>['error'], null>,
>(options: Parameters<typeof client.query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryQueryKey>
  >({
    queryKey: getQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectQuery<
  TData = Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQueryQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query.post>[0]
          options?: Parameters<typeof client.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getQueryRangeQueryKey(options: Parameters<typeof client.query_range.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query_range', '/query_range', keyArgs] as const
}

export function getQueryRangeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.query_range.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_range.get>>['error'], null>,
>(options: Parameters<typeof client.query_range.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.query_range.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryRangeQueryKey>
  >({
    queryKey: getQueryRangeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query_range.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectQueryRange<
  TData = Extract<Awaited<ReturnType<typeof client.query_range.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_range.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query_range.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueryRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query_range.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQueryRangeQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostQueryRange<
  TError = Exclude<Awaited<ReturnType<typeof client.query_range.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query_range.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query_range.post>[0]
          options?: Parameters<typeof client.query_range.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueryRangeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getQueryCostQueryKey(options: Parameters<typeof client.query_cost.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query_cost', '/query_cost', keyArgs] as const
}

export function getQueryCostQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.query_cost.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_cost.get>>['error'], null>,
>(options: Parameters<typeof client.query_cost.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.query_cost.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryCostQueryKey>
  >({
    queryKey: getQueryCostQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query_cost.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectQueryCost<
  TData = Extract<Awaited<ReturnType<typeof client.query_cost.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_cost.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query_cost.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueryCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query_cost.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQueryCostQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostQueryCost<
  TError = Exclude<Awaited<ReturnType<typeof client.query_cost.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query_cost.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query_cost.post>[0]
          options?: Parameters<typeof client.query_cost.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueryCostMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getQueryRangeCostQueryKey(
  options: Parameters<typeof client.query_range_cost.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query_range_cost', '/query_range_cost', keyArgs] as const
}

export function getQueryRangeCostQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.query_range_cost.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_range_cost.get>>['error'], null>,
>(options: Parameters<typeof client.query_range_cost.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.query_range_cost.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryRangeCostQueryKey>
  >({
    queryKey: getQueryRangeCostQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query_range_cost.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectQueryRangeCost<
  TData = Extract<Awaited<ReturnType<typeof client.query_range_cost.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_range_cost.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query_range_cost.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueryRangeCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query_range_cost.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQueryRangeCostQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostQueryRangeCost<
  TError = Exclude<Awaited<ReturnType<typeof client.query_range_cost.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query_range_cost.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query_range_cost.post>[0]
          options?: Parameters<typeof client.query_range_cost.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueryRangeCostMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getQueryExemplarsQueryKey(
  options: Parameters<typeof client.query_exemplars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query_exemplars', '/query_exemplars', keyArgs] as const
}

export function getQueryExemplarsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.query_exemplars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_exemplars.get>>['error'], null>,
>(options: Parameters<typeof client.query_exemplars.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.query_exemplars.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryExemplarsQueryKey>
  >({
    queryKey: getQueryExemplarsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query_exemplars.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectQueryExemplars<
  TData = Extract<Awaited<ReturnType<typeof client.query_exemplars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query_exemplars.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query_exemplars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueryExemplarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query_exemplars.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQueryExemplarsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostQueryExemplars<
  TError = Exclude<Awaited<ReturnType<typeof client.query_exemplars.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query_exemplars.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query_exemplars.post>[0]
          options?: Parameters<typeof client.query_exemplars.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueryExemplarsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getFormatQueryQueryKey(options: Parameters<typeof client.format_query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['format_query', '/format_query', keyArgs] as const
}

export function getFormatQueryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.format_query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.format_query.get>>['error'], null>,
>(options: Parameters<typeof client.format_query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.format_query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormatQueryQueryKey>
  >({
    queryKey: getFormatQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.format_query.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectFormatQuery<
  TData = Extract<Awaited<ReturnType<typeof client.format_query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.format_query.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.format_query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFormatQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.format_query.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFormatQueryQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostFormatQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.format_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.format_query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.format_query.post>[0]
          options?: Parameters<typeof client.format_query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFormatQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getParseQueryQueryKey(options: Parameters<typeof client.parse_query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['parse_query', '/parse_query', keyArgs] as const
}

export function getParseQueryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.parse_query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parse_query.get>>['error'], null>,
>(options: Parameters<typeof client.parse_query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.parse_query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getParseQueryQueryKey>
  >({
    queryKey: getParseQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.parse_query.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectParseQuery<
  TData = Extract<Awaited<ReturnType<typeof client.parse_query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parse_query.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.parse_query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getParseQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.parse_query.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getParseQueryQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostParseQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.parse_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.parse_query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.parse_query.post>[0]
          options?: Parameters<typeof client.parse_query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostParseQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLabelsQueryKey(options?: Parameters<typeof client.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels', keyArgs] as const
}

export function getLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLabelsQueryKey>
  >({
    queryKey: getLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLabels<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.labels.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.labels.post>[0]
          options?: Parameters<typeof client.labels.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLabelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLabelNameValuesQueryKey(
  params: Parameters<typeof client.label>[0],
  options?: Parameters<ReturnType<typeof client.label>['values']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['label', '/label/{name}/values', params, keyArgs] as const
}

export function getLabelNameValuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.label>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.label>['values']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.label>[0],
  options?: Parameters<ReturnType<typeof client.label>['values']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.label>['values']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLabelNameValuesQueryKey>
  >({
    queryKey: getLabelNameValuesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .label(params)
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLabelNameValues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.label>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.label>['values']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.label>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.label>['values']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelNameValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.label>['values']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLabelNameValuesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getSearchMetricNamesQueryKey(
  options?: Parameters<typeof client.search.metric_names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/metric_names', keyArgs] as const
}

export function getSearchMetricNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.metric_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.metric_names.get>>['error'], null>,
>(options?: Parameters<typeof client.search.metric_names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.metric_names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchMetricNamesQueryKey>
  >({
    queryKey: getSearchMetricNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.metric_names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSearchMetricNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.metric_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.metric_names.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.search.metric_names.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchMetricNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.metric_names.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchMetricNamesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostSearchMetricNames<
  TError = Exclude<Awaited<ReturnType<typeof client.search.metric_names.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSearchMetricNamesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSearchLabelNamesQueryKey(
  options?: Parameters<typeof client.search.label_names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/label_names', keyArgs] as const
}

export function getSearchLabelNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.label_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_names.get>>['error'], null>,
>(options?: Parameters<typeof client.search.label_names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.label_names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchLabelNamesQueryKey>
  >({
    queryKey: getSearchLabelNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.label_names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSearchLabelNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.label_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_names.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.label_names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchLabelNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.label_names.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchLabelNamesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostSearchLabelNames<
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_names.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSearchLabelNamesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSearchLabelValuesQueryKey(
  options?: Parameters<typeof client.search.label_values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/label_values', keyArgs] as const
}

export function getSearchLabelValuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.label_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_values.get>>['error'], null>,
>(options?: Parameters<typeof client.search.label_values.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.label_values.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchLabelValuesQueryKey>
  >({
    queryKey: getSearchLabelValuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.label_values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSearchLabelValues<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.label_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_values.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.search.label_values.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchLabelValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.label_values.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchLabelValuesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostSearchLabelValues<
  TError = Exclude<Awaited<ReturnType<typeof client.search.label_values.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSearchLabelValuesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSeriesQueryKey(options: Parameters<typeof client.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['series', '/series', keyArgs] as const
}

export function getSeriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(options: Parameters<typeof client.series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSeriesQueryKey>
  >({
    queryKey: getSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.series.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSeries<
  TData = Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.series.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.series.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSeriesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostSeries<
  TError = Exclude<Awaited<ReturnType<typeof client.series.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.series.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.series.post>[0]
          options?: Parameters<typeof client.series.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSeriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getMetadataQueryKey(options?: Parameters<typeof client.metadata.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metadata', '/metadata', keyArgs] as const
}

export function getMetadataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.get>>['error'], null>,
>(options?: Parameters<typeof client.metadata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataQueryKey>
  >({
    queryKey: getMetadataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metadata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetadataQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getScrapePoolsQueryKey() {
  return ['scrape_pools', '/scrape_pools'] as const
}

export function getScrapePoolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scrape_pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scrape_pools.get>>['error'], null>,
>(options?: Parameters<typeof client.scrape_pools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scrape_pools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScrapePoolsQueryKey>
  >({
    queryKey: getScrapePoolsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scrape_pools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectScrapePools<
  TData = Extract<Awaited<ReturnType<typeof client.scrape_pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scrape_pools.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scrape_pools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScrapePoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scrape_pools.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getScrapePoolsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getScrapePoolsConfigQueryKey(
  options: Parameters<typeof client.scrape_pools.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scrape_pools', '/scrape_pools/config', keyArgs] as const
}

export function getScrapePoolsConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.scrape_pools.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scrape_pools.config.get>>['error'], null>,
>(options: Parameters<typeof client.scrape_pools.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scrape_pools.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScrapePoolsConfigQueryKey>
  >({
    queryKey: getScrapePoolsConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scrape_pools.config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectScrapePoolsConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.scrape_pools.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scrape_pools.config.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.scrape_pools.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScrapePoolsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.scrape_pools.config.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getScrapePoolsConfigQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTargetsQueryKey(options?: Parameters<typeof client.targets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets', keyArgs] as const
}

export function getTargetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.get>>['error'], null>,
>(options?: Parameters<typeof client.targets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsQueryKey>
  >({
    queryKey: getTargetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTargets<
  TData = Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTargetsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTargetsMetadataQueryKey(
  options?: Parameters<typeof client.targets.metadata.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/metadata', keyArgs] as const
}

export function getTargetsMetadataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.targets.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.metadata.get>>['error'], null>,
>(options?: Parameters<typeof client.targets.metadata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.targets.metadata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsMetadataQueryKey>
  >({
    queryKey: getTargetsMetadataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTargetsMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.targets.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.metadata.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.targets.metadata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.targets.metadata.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTargetsMetadataQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTargetsRelabelStepsQueryKey(
  options: Parameters<typeof client.targets.relabel_steps.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/relabel_steps', keyArgs] as const
}

export function getTargetsRelabelStepsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.relabel_steps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.relabel_steps.get>>['error'], null>,
>(options: Parameters<typeof client.targets.relabel_steps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.targets.relabel_steps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTargetsRelabelStepsQueryKey>
  >({
    queryKey: getTargetsRelabelStepsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.targets.relabel_steps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTargetsRelabelSteps<
  TData = Extract<
    Awaited<ReturnType<typeof client.targets.relabel_steps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.targets.relabel_steps.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.targets.relabel_steps.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTargetsRelabelStepsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.targets.relabel_steps.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTargetsRelabelStepsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getRulesQueryKey(options?: Parameters<typeof client.rules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rules', '/rules', keyArgs] as const
}

export function getRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRulesQueryKey>
  >({
    queryKey: getRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRules<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRulesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAlertsQueryKey() {
  return ['alerts', '/alerts'] as const
}

export function getAlertsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(options?: Parameters<typeof client.alerts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsQueryKey>
  >({
    queryKey: getAlertsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAlerts<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlertsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAlertmanagersQueryKey() {
  return ['alertmanagers', '/alertmanagers'] as const
}

export function getAlertmanagersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.alertmanagers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alertmanagers.get>>['error'], null>,
>(options?: Parameters<typeof client.alertmanagers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.alertmanagers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertmanagersQueryKey>
  >({
    queryKey: getAlertmanagersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alertmanagers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAlertmanagers<
  TData = Extract<Awaited<ReturnType<typeof client.alertmanagers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alertmanagers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.alertmanagers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAlertmanagersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alertmanagers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlertmanagersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStatusConfigQueryKey() {
  return ['status', '/status/config'] as const
}

export function getStatusConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.config.get>>['error'], null>,
>(options?: Parameters<typeof client.status.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusConfigQueryKey>
  >({
    queryKey: getStatusConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStatusConfig<
  TData = Extract<Awaited<ReturnType<typeof client.status.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.config.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusConfigQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStatusRuntimeinfoQueryKey() {
  return ['status', '/status/runtimeinfo'] as const
}

export function getStatusRuntimeinfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.status.runtimeinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.runtimeinfo.get>>['error'], null>,
>(options?: Parameters<typeof client.status.runtimeinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.runtimeinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusRuntimeinfoQueryKey>
  >({
    queryKey: getStatusRuntimeinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.runtimeinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStatusRuntimeinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.status.runtimeinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.runtimeinfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.runtimeinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusRuntimeinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.runtimeinfo.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusRuntimeinfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStatusBuildinfoQueryKey() {
  return ['status', '/status/buildinfo'] as const
}

export function getStatusBuildinfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.buildinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.buildinfo.get>>['error'], null>,
>(options?: Parameters<typeof client.status.buildinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.buildinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusBuildinfoQueryKey>
  >({
    queryKey: getStatusBuildinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.buildinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStatusBuildinfo<
  TData = Extract<Awaited<ReturnType<typeof client.status.buildinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.buildinfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.buildinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusBuildinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.buildinfo.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusBuildinfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStatusFlagsQueryKey() {
  return ['status', '/status/flags'] as const
}

export function getStatusFlagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.flags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.flags.get>>['error'], null>,
>(options?: Parameters<typeof client.status.flags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.flags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusFlagsQueryKey>
  >({
    queryKey: getStatusFlagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.flags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStatusFlags<
  TData = Extract<Awaited<ReturnType<typeof client.status.flags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.flags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.flags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusFlagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.flags.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusFlagsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStatusTsdbQueryKey(options?: Parameters<typeof client.status.tsdb.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status', '/status/tsdb', keyArgs] as const
}

export function getStatusTsdbQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.tsdb.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.tsdb.get>>['error'], null>,
>(options?: Parameters<typeof client.status.tsdb.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.tsdb.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusTsdbQueryKey>
  >({
    queryKey: getStatusTsdbQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.tsdb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStatusTsdb<
  TData = Extract<Awaited<ReturnType<typeof client.status.tsdb.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.tsdb.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.tsdb.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusTsdbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.tsdb.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusTsdbQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStatusTsdbBlocksQueryKey() {
  return ['status', '/status/tsdb/blocks'] as const
}

export function getStatusTsdbBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.status.tsdb.blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.tsdb.blocks.get>>['error'], null>,
>(options?: Parameters<typeof client.status.tsdb.blocks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.tsdb.blocks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusTsdbBlocksQueryKey>
  >({
    queryKey: getStatusTsdbBlocksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.tsdb.blocks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStatusTsdbBlocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.status.tsdb.blocks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.tsdb.blocks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.tsdb.blocks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusTsdbBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.tsdb.blocks.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusTsdbBlocksQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStatusWalreplayQueryKey() {
  return ['status', '/status/walreplay'] as const
}

export function getStatusWalreplayQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.walreplay.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.walreplay.get>>['error'], null>,
>(options?: Parameters<typeof client.status.walreplay.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.walreplay.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusWalreplayQueryKey>
  >({
    queryKey: getStatusWalreplayQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.walreplay.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStatusWalreplay<
  TData = Extract<Awaited<ReturnType<typeof client.status.walreplay.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.walreplay.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.walreplay.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusWalreplayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.walreplay.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusWalreplayQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStatusSelfMetricsQueryKey(
  options?: Parameters<typeof client.status.self_metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status', '/status/self_metrics', keyArgs] as const
}

export function getStatusSelfMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.status.self_metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.self_metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.status.self_metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.self_metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusSelfMetricsQueryKey>
  >({
    queryKey: getStatusSelfMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.self_metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStatusSelfMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.status.self_metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.self_metrics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.status.self_metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatusSelfMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.self_metrics.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusSelfMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutAdminTsdbDeleteSeries<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.delete_series.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminTsdbDeleteSeriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdminTsdbDeleteSeries<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.delete_series.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTsdbDeleteSeriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutAdminTsdbCleanTombstones<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.tsdb.clean_tombstones.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminTsdbCleanTombstonesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdminTsdbCleanTombstones<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.tsdb.clean_tombstones.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTsdbCleanTombstonesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutAdminTsdbSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.snapshot.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminTsdbSnapshotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdminTsdbSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.tsdb.snapshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTsdbSnapshotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostRead<
  TError = Exclude<Awaited<ReturnType<typeof client.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.read.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.read.post>[0]
          options?: Parameters<typeof client.read.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostWrite<
  TError = Exclude<Awaited<ReturnType<typeof client.write.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.write.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.write.post>[0]
          options?: Parameters<typeof client.write.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWriteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostOtlpV1Metrics<
  TError = Exclude<Awaited<ReturnType<typeof client.otlp.v1.metrics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.otlp.v1.metrics.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.otlp.v1.metrics.post>[0]
          options?: Parameters<typeof client.otlp.v1.metrics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOtlpV1MetricsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNotificationsQueryKey() {
  return ['notifications', '/notifications'] as const
}

export function getNotificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsQueryKey>
  >({
    queryKey: getNotificationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getFeaturesQueryKey() {
  return ['features', '/features'] as const
}

export function getFeaturesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.features.get>>['error'], null>,
>(options?: Parameters<typeof client.features.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeaturesQueryKey>
  >({
    queryKey: getFeaturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectFeatures<
  TData = Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.features.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.features.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFeaturesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
