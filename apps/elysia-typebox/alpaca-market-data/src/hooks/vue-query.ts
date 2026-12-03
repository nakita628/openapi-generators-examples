import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta3Key() {
  return ['v1beta3'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV1beta1EventsCorporateActionsQueryKey(
  options?: Parameters<(typeof client.v1beta1.events)['corporate-actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/events/corporate-actions', keyArgs] as const
}

export function getV1beta1EventsCorporateActionsQueryOptions(
  options?: Parameters<(typeof client.v1beta1.events)['corporate-actions']['get']>[0],
) {
  return {
    queryKey: getV1beta1EventsCorporateActionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.events['corporate-actions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1EventsCorporateActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1.events)['corporate-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1.events)['corporate-actions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1.events)['corporate-actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1.events)['corporate-actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1EventsCorporateActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1beta1.events)['corporate-actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1EventsCorporateActionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.events['corporate-actions'].get({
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

export function getV1beta1FixedIncomeLatestPricesQueryKey(
  options: Parameters<typeof client.v1beta1.fixed_income.latest.prices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/fixed_income/latest/prices', keyArgs] as const
}

export function getV1beta1FixedIncomeLatestPricesQueryOptions(
  options: Parameters<typeof client.v1beta1.fixed_income.latest.prices.get>[0],
) {
  return {
    queryKey: getV1beta1FixedIncomeLatestPricesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.fixed_income.latest.prices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1FixedIncomeLatestPrices<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.prices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.prices.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.prices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.prices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1FixedIncomeLatestPricesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.fixed_income.latest.prices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1FixedIncomeLatestPricesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.fixed_income.latest.prices.get({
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

export function getV1beta1FixedIncomeLatestQuotesQueryKey(
  options: Parameters<typeof client.v1beta1.fixed_income.latest.quotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/fixed_income/latest/quotes', keyArgs] as const
}

export function getV1beta1FixedIncomeLatestQuotesQueryOptions(
  options: Parameters<typeof client.v1beta1.fixed_income.latest.quotes.get>[0],
) {
  return {
    queryKey: getV1beta1FixedIncomeLatestQuotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.fixed_income.latest.quotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1FixedIncomeLatestQuotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.quotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.quotes.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.quotes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.quotes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1FixedIncomeLatestQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.fixed_income.latest.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1FixedIncomeLatestQuotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.fixed_income.latest.quotes.get({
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

export function getV1beta1LogosSymbolQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.logos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.logos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/logos/{symbol}', toValue(params), keyArgs] as const
}

export function getV1beta1LogosSymbolQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.logos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.logos>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1LogosSymbolQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .logos(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1LogosSymbol<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.logos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1LogosSymbolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.logos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1LogosSymbolQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .logos(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1NewsQueryKey(options?: Parameters<typeof client.v1beta1.news.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/news', keyArgs] as const
}

export function getV1beta1NewsQueryOptions(
  options?: Parameters<typeof client.v1beta1.news.get>[0],
) {
  return {
    queryKey: getV1beta1NewsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.news.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1News<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.news.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1beta1.news.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1beta1.news.get>>, { error: null }>['data'],
          ReturnType<typeof getV1beta1NewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.news.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1NewsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.news.get({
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

export function getV1beta1OptionsBarsQueryKey(
  options: Parameters<typeof client.v1beta1.options.bars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/options/bars', keyArgs] as const
}

export function getV1beta1OptionsBarsQueryOptions(
  options: Parameters<typeof client.v1beta1.options.bars.get>[0],
) {
  return {
    queryKey: getV1beta1OptionsBarsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.options.bars.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1OptionsBars<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.bars.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.options.bars.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.bars.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.bars.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1OptionsBarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.options.bars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1OptionsBarsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.options.bars.get({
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

export function getV1beta1OptionsMetaConditionsTicktypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.options.meta.conditions>[0]>,
) {
  return ['v1beta1', '/v1beta1/options/meta/conditions/{ticktype}', toValue(params)] as const
}

export function getV1beta1OptionsMetaConditionsTicktypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.options.meta.conditions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1OptionsMetaConditionsTicktypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.options.meta
        .conditions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1OptionsMetaConditionsTicktype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.options.meta.conditions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1OptionsMetaConditionsTicktypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1OptionsMetaConditionsTicktypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.options.meta
          .conditions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1OptionsMetaExchangesQueryKey() {
  return ['v1beta1', '/v1beta1/options/meta/exchanges'] as const
}

export function getV1beta1OptionsMetaExchangesQueryOptions(
  options?: Parameters<typeof client.v1beta1.options.meta.exchanges.get>[0],
) {
  return {
    queryKey: getV1beta1OptionsMetaExchangesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.options.meta.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1OptionsMetaExchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.meta.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.options.meta.exchanges.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.meta.exchanges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.meta.exchanges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1OptionsMetaExchangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.options.meta.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1OptionsMetaExchangesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.options.meta.exchanges.get({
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

export function getV1beta1OptionsQuotesLatestQueryKey(
  options: Parameters<typeof client.v1beta1.options.quotes.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/options/quotes/latest', keyArgs] as const
}

export function getV1beta1OptionsQuotesLatestQueryOptions(
  options: Parameters<typeof client.v1beta1.options.quotes.latest.get>[0],
) {
  return {
    queryKey: getV1beta1OptionsQuotesLatestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.options.quotes.latest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1OptionsQuotesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.quotes.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.options.quotes.latest.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.quotes.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.quotes.latest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1OptionsQuotesLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.options.quotes.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1OptionsQuotesLatestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.options.quotes.latest.get({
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

export function getV1beta1OptionsSnapshotsQueryKey(
  options: Parameters<typeof client.v1beta1.options.snapshots.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/options/snapshots', keyArgs] as const
}

export function getV1beta1OptionsSnapshotsQueryOptions(
  options: Parameters<typeof client.v1beta1.options.snapshots.get>[0],
) {
  return {
    queryKey: getV1beta1OptionsSnapshotsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.options.snapshots.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1OptionsSnapshots<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.options.snapshots.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.snapshots.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.snapshots.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1OptionsSnapshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.options.snapshots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1OptionsSnapshotsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.options.snapshots.get({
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

export function getV1beta1OptionsSnapshotsUnderlyingSymbolQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.options.snapshots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.options.snapshots>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/options/snapshots/{underlying_symbol}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1beta1OptionsSnapshotsUnderlyingSymbolQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.options.snapshots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.options.snapshots>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1OptionsSnapshotsUnderlyingSymbolQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.options
        .snapshots(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1OptionsSnapshotsUnderlyingSymbol<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.snapshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.snapshots>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.options.snapshots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.snapshots>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.snapshots>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1OptionsSnapshotsUnderlyingSymbolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.options.snapshots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1beta1OptionsSnapshotsUnderlyingSymbolQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.options
          .snapshots(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1OptionsTradesQueryKey(
  options: Parameters<typeof client.v1beta1.options.trades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/options/trades', keyArgs] as const
}

export function getV1beta1OptionsTradesQueryOptions(
  options: Parameters<typeof client.v1beta1.options.trades.get>[0],
) {
  return {
    queryKey: getV1beta1OptionsTradesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.options.trades.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1OptionsTrades<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.trades.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.options.trades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.trades.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.trades.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1OptionsTradesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.options.trades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1OptionsTradesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.options.trades.get({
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

export function getV1beta1OptionsTradesLatestQueryKey(
  options: Parameters<typeof client.v1beta1.options.trades.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/options/trades/latest', keyArgs] as const
}

export function getV1beta1OptionsTradesLatestQueryOptions(
  options: Parameters<typeof client.v1beta1.options.trades.latest.get>[0],
) {
  return {
    queryKey: getV1beta1OptionsTradesLatestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.options.trades.latest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1OptionsTradesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.trades.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.options.trades.latest.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.trades.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.trades.latest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1OptionsTradesLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.options.trades.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1OptionsTradesLatestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.options.trades.latest.get({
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

export function getV1beta1ScreenerMarketTypeMoversQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.screener>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.screener>['movers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/screener/{market_type}/movers', toValue(params), keyArgs] as const
}

export function getV1beta1ScreenerMarketTypeMoversQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.screener>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.screener>['movers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ScreenerMarketTypeMoversQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .screener(toValue(params))
        .movers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1ScreenerMarketTypeMovers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.screener>['movers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.screener>['movers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.screener>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.screener>['movers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.screener>['movers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ScreenerMarketTypeMoversQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.screener>['movers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1ScreenerMarketTypeMoversQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .screener(toValue(params))
          .movers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ScreenerStocksMostActivesQueryKey(
  options?: Parameters<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/screener/stocks/most-actives', keyArgs] as const
}

export function getV1beta1ScreenerStocksMostActivesQueryOptions(
  options?: Parameters<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>[0],
) {
  return {
    queryKey: getV1beta1ScreenerStocksMostActivesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.screener.stocks['most-actives'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1ScreenerStocksMostActives<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ScreenerStocksMostActivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1ScreenerStocksMostActivesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.screener.stocks['most-actives'].get({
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

export function getV1beta3CryptoLocBarsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/bars', toValue(params), keyArgs] as const
}

export function getV1beta3CryptoLocBarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3CryptoLocBarsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta3
        .crypto(toValue(params))
        .bars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3CryptoLocBars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3CryptoLocBarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3CryptoLocBarsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta3
          .crypto(toValue(params))
          .bars.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta3CryptoLocLatestBarsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/latest/bars', toValue(params), keyArgs] as const
}

export function getV1beta3CryptoLocLatestBarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3CryptoLocLatestBarsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta3
        .crypto(toValue(params))
        .latest.bars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3CryptoLocLatestBars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3CryptoLocLatestBarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3CryptoLocLatestBarsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta3
          .crypto(toValue(params))
          .latest.bars.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta3CryptoLocLatestOrderbooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/latest/orderbooks', toValue(params), keyArgs] as const
}

export function getV1beta3CryptoLocLatestOrderbooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3CryptoLocLatestOrderbooksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta3
        .crypto(toValue(params))
        .latest.orderbooks.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3CryptoLocLatestOrderbooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3CryptoLocLatestOrderbooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3CryptoLocLatestOrderbooksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta3
          .crypto(toValue(params))
          .latest.orderbooks.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta3CryptoLocLatestQuotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/latest/quotes', toValue(params), keyArgs] as const
}

export function getV1beta3CryptoLocLatestQuotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3CryptoLocLatestQuotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta3
        .crypto(toValue(params))
        .latest.quotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3CryptoLocLatestQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3CryptoLocLatestQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3CryptoLocLatestQuotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta3
          .crypto(toValue(params))
          .latest.quotes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta3CryptoLocLatestTradesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/latest/trades', toValue(params), keyArgs] as const
}

export function getV1beta3CryptoLocLatestTradesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3CryptoLocLatestTradesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta3
        .crypto(toValue(params))
        .latest.trades.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3CryptoLocLatestTrades<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3CryptoLocLatestTradesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3CryptoLocLatestTradesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta3
          .crypto(toValue(params))
          .latest.trades.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta3CryptoLocQuotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/quotes', toValue(params), keyArgs] as const
}

export function getV1beta3CryptoLocQuotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3CryptoLocQuotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta3
        .crypto(toValue(params))
        .quotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3CryptoLocQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3CryptoLocQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3CryptoLocQuotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta3
          .crypto(toValue(params))
          .quotes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta3CryptoLocSnapshotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/snapshots', toValue(params), keyArgs] as const
}

export function getV1beta3CryptoLocSnapshotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3CryptoLocSnapshotsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta3
        .crypto(toValue(params))
        .snapshots.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3CryptoLocSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3CryptoLocSnapshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3CryptoLocSnapshotsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta3
          .crypto(toValue(params))
          .snapshots.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta3CryptoLocTradesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/trades', toValue(params), keyArgs] as const
}

export function getV1beta3CryptoLocTradesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3CryptoLocTradesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta3
        .crypto(toValue(params))
        .trades.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3CryptoLocTrades<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3.crypto>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3CryptoLocTradesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3CryptoLocTradesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta3
          .crypto(toValue(params))
          .trades.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CorporateActionsQueryKey(
  options?: Parameters<(typeof client.v1)['corporate-actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/corporate-actions', keyArgs] as const
}

export function getV1CorporateActionsQueryOptions(
  options?: Parameters<(typeof client.v1)['corporate-actions']['get']>[0],
) {
  return {
    queryKey: getV1CorporateActionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['corporate-actions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CorporateActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['corporate-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['corporate-actions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['corporate-actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['corporate-actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CorporateActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['corporate-actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CorporateActionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['corporate-actions'].get({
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

export function getV2StocksSymbolAuctionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['auctions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/auctions', toValue(params), keyArgs] as const
}

export function getV2StocksSymbolAuctionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['auctions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2StocksSymbolAuctionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .stocks(toValue(params))
        .auctions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksSymbolAuctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['auctions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['auctions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['auctions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['auctions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksSymbolAuctionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['auctions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2StocksSymbolAuctionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .stocks(toValue(params))
          .auctions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2StocksSymbolBarsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v2.stocks>['bars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/bars', toValue(params), keyArgs] as const
}

export function getV2StocksSymbolBarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v2.stocks>['bars']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2StocksSymbolBarsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .stocks(toValue(params))
        .bars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksSymbolBars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksSymbolBarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.stocks>['bars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2StocksSymbolBarsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .stocks(toValue(params))
          .bars.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2StocksSymbolBarsLatestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/bars/latest', toValue(params), keyArgs] as const
}

export function getV2StocksSymbolBarsLatestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2StocksSymbolBarsLatestQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .stocks(toValue(params))
        .bars.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksSymbolBarsLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksSymbolBarsLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2StocksSymbolBarsLatestQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .stocks(toValue(params))
          .bars.latest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2StocksSymbolQuotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/quotes', toValue(params), keyArgs] as const
}

export function getV2StocksSymbolQuotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2StocksSymbolQuotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .stocks(toValue(params))
        .quotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksSymbolQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksSymbolQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2StocksSymbolQuotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .stocks(toValue(params))
          .quotes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2StocksSymbolQuotesLatestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/quotes/latest', toValue(params), keyArgs] as const
}

export function getV2StocksSymbolQuotesLatestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2StocksSymbolQuotesLatestQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .stocks(toValue(params))
        .quotes.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksSymbolQuotesLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksSymbolQuotesLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2StocksSymbolQuotesLatestQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .stocks(toValue(params))
          .quotes.latest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2StocksSymbolSnapshotQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['snapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/snapshot', toValue(params), keyArgs] as const
}

export function getV2StocksSymbolSnapshotQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['snapshot']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2StocksSymbolSnapshotQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .stocks(toValue(params))
        .snapshot.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksSymbolSnapshot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['snapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['snapshot']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['snapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['snapshot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksSymbolSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['snapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2StocksSymbolSnapshotQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .stocks(toValue(params))
          .snapshot.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2StocksSymbolTradesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/trades', toValue(params), keyArgs] as const
}

export function getV2StocksSymbolTradesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2StocksSymbolTradesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .stocks(toValue(params))
        .trades.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksSymbolTrades<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksSymbolTradesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2StocksSymbolTradesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .stocks(toValue(params))
          .trades.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2StocksSymbolTradesLatestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/trades/latest', toValue(params), keyArgs] as const
}

export function getV2StocksSymbolTradesLatestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2StocksSymbolTradesLatestQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .stocks(toValue(params))
        .trades.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksSymbolTradesLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksSymbolTradesLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2StocksSymbolTradesLatestQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .stocks(toValue(params))
          .trades.latest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2StocksAuctionsQueryKey(
  options: Parameters<typeof client.v2.stocks.auctions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/auctions', keyArgs] as const
}

export function getV2StocksAuctionsQueryOptions(
  options: Parameters<typeof client.v2.stocks.auctions.get>[0],
) {
  return {
    queryKey: getV2StocksAuctionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.stocks.auctions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksAuctions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.auctions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.auctions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.auctions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.auctions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksAuctionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.auctions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2StocksAuctionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.stocks.auctions.get({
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

export function getV2StocksBarsQueryKey(options: Parameters<typeof client.v2.stocks.bars.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/bars', keyArgs] as const
}

export function getV2StocksBarsQueryOptions(
  options: Parameters<typeof client.v2.stocks.bars.get>[0],
) {
  return {
    queryKey: getV2StocksBarsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.stocks.bars.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksBars<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stocks.bars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.bars.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.stocks.bars.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.stocks.bars.get>>, { error: null }>['data'],
          ReturnType<typeof getV2StocksBarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.bars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2StocksBarsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.stocks.bars.get({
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

export function getV2StocksBarsLatestQueryKey(
  options: Parameters<typeof client.v2.stocks.bars.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/bars/latest', keyArgs] as const
}

export function getV2StocksBarsLatestQueryOptions(
  options: Parameters<typeof client.v2.stocks.bars.latest.get>[0],
) {
  return {
    queryKey: getV2StocksBarsLatestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.stocks.bars.latest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksBarsLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.bars.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.bars.latest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.bars.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.bars.latest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksBarsLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.bars.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2StocksBarsLatestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.stocks.bars.latest.get({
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

export function getV2StocksMetaConditionsTicktypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks.meta.conditions>[0]>,
  options: Parameters<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/meta/conditions/{ticktype}', toValue(params), keyArgs] as const
}

export function getV2StocksMetaConditionsTicktypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks.meta.conditions>[0]>,
  options: Parameters<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2StocksMetaConditionsTicktypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.stocks.meta
        .conditions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksMetaConditionsTicktype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.stocks.meta.conditions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksMetaConditionsTicktypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2StocksMetaConditionsTicktypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.stocks.meta
          .conditions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2StocksMetaExchangesQueryKey() {
  return ['v2', '/v2/stocks/meta/exchanges'] as const
}

export function getV2StocksMetaExchangesQueryOptions(
  options?: Parameters<typeof client.v2.stocks.meta.exchanges.get>[0],
) {
  return {
    queryKey: getV2StocksMetaExchangesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.stocks.meta.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksMetaExchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.meta.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.meta.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.meta.exchanges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.meta.exchanges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksMetaExchangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.stocks.meta.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2StocksMetaExchangesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.stocks.meta.exchanges.get({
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

export function getV2StocksQuotesQueryKey(
  options: Parameters<typeof client.v2.stocks.quotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/quotes', keyArgs] as const
}

export function getV2StocksQuotesQueryOptions(
  options: Parameters<typeof client.v2.stocks.quotes.get>[0],
) {
  return {
    queryKey: getV2StocksQuotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.stocks.quotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stocks.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.quotes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.stocks.quotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.stocks.quotes.get>>, { error: null }>['data'],
          ReturnType<typeof getV2StocksQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2StocksQuotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.stocks.quotes.get({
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

export function getV2StocksQuotesLatestQueryKey(
  options: Parameters<typeof client.v2.stocks.quotes.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/quotes/latest', keyArgs] as const
}

export function getV2StocksQuotesLatestQueryOptions(
  options: Parameters<typeof client.v2.stocks.quotes.latest.get>[0],
) {
  return {
    queryKey: getV2StocksQuotesLatestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.stocks.quotes.latest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksQuotesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.quotes.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.quotes.latest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.quotes.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.quotes.latest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksQuotesLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.quotes.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2StocksQuotesLatestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.stocks.quotes.latest.get({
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

export function getV2StocksSnapshotsQueryKey(
  options: Parameters<typeof client.v2.stocks.snapshots.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/snapshots', keyArgs] as const
}

export function getV2StocksSnapshotsQueryOptions(
  options: Parameters<typeof client.v2.stocks.snapshots.get>[0],
) {
  return {
    queryKey: getV2StocksSnapshotsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.stocks.snapshots.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksSnapshots<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.snapshots.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.snapshots.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.snapshots.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksSnapshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.snapshots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2StocksSnapshotsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.stocks.snapshots.get({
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

export function getV2StocksTradesQueryKey(
  options: Parameters<typeof client.v2.stocks.trades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/trades', keyArgs] as const
}

export function getV2StocksTradesQueryOptions(
  options: Parameters<typeof client.v2.stocks.trades.get>[0],
) {
  return {
    queryKey: getV2StocksTradesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.stocks.trades.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksTrades<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stocks.trades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.trades.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.stocks.trades.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.stocks.trades.get>>, { error: null }>['data'],
          ReturnType<typeof getV2StocksTradesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.trades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2StocksTradesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.stocks.trades.get({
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

export function getV2StocksTradesLatestQueryKey(
  options: Parameters<typeof client.v2.stocks.trades.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/trades/latest', keyArgs] as const
}

export function getV2StocksTradesLatestQueryOptions(
  options: Parameters<typeof client.v2.stocks.trades.latest.get>[0],
) {
  return {
    queryKey: getV2StocksTradesLatestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.stocks.trades.latest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2StocksTradesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.trades.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.trades.latest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.trades.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.trades.latest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2StocksTradesLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.trades.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2StocksTradesLatestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.stocks.trades.latest.get({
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

export function getV3StocksFeedBarsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['bars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/bars', toValue(params), keyArgs] as const
}

export function getV3StocksFeedBarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['bars']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3StocksFeedBarsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .stocks(toValue(params))
        .bars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3StocksFeedBars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['bars']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['bars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['bars']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3StocksFeedBarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['bars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3StocksFeedBarsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .stocks(toValue(params))
          .bars.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3StocksFeedLatestBarsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/latest/bars', toValue(params), keyArgs] as const
}

export function getV3StocksFeedLatestBarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3StocksFeedLatestBarsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .stocks(toValue(params))
        .latest.bars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3StocksFeedLatestBars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3StocksFeedLatestBarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3StocksFeedLatestBarsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .stocks(toValue(params))
          .latest.bars.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3StocksFeedLatestQuotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/latest/quotes', toValue(params), keyArgs] as const
}

export function getV3StocksFeedLatestQuotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3StocksFeedLatestQuotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .stocks(toValue(params))
        .latest.quotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3StocksFeedLatestQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3StocksFeedLatestQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3StocksFeedLatestQuotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .stocks(toValue(params))
          .latest.quotes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3StocksFeedLatestTradesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/latest/trades', toValue(params), keyArgs] as const
}

export function getV3StocksFeedLatestTradesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3StocksFeedLatestTradesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .stocks(toValue(params))
        .latest.trades.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3StocksFeedLatestTrades<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3StocksFeedLatestTradesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3StocksFeedLatestTradesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .stocks(toValue(params))
          .latest.trades.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3StocksFeedQuotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/quotes', toValue(params), keyArgs] as const
}

export function getV3StocksFeedQuotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['quotes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3StocksFeedQuotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .stocks(toValue(params))
        .quotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3StocksFeedQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['quotes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['quotes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3StocksFeedQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['quotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3StocksFeedQuotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .stocks(toValue(params))
          .quotes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3StocksFeedSnapshotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['snapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/snapshots', toValue(params), keyArgs] as const
}

export function getV3StocksFeedSnapshotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['snapshots']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3StocksFeedSnapshotsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .stocks(toValue(params))
        .snapshots.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3StocksFeedSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['snapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['snapshots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3StocksFeedSnapshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['snapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3StocksFeedSnapshotsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .stocks(toValue(params))
          .snapshots.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3StocksFeedTradesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/trades', toValue(params), keyArgs] as const
}

export function getV3StocksFeedTradesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: Parameters<ReturnType<typeof client.v3.stocks>['trades']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3StocksFeedTradesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .stocks(toValue(params))
        .trades.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3StocksFeedTrades<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['trades']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stocks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['trades']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['trades']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3StocksFeedTradesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['trades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3StocksFeedTradesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .stocks(toValue(params))
          .trades.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
