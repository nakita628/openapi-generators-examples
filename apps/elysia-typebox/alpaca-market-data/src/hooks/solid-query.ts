import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getV1beta1EventsCorporateActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1.events)['corporate-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1.events)['corporate-actions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1beta1.events)['corporate-actions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1.events)['corporate-actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1EventsCorporateActionsQueryKey>
  >({
    queryKey: getV1beta1EventsCorporateActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.events['corporate-actions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1EventsCorporateActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1.events)['corporate-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1.events)['corporate-actions']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1.events)['corporate-actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1EventsCorporateActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1beta1.events)['corporate-actions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta1EventsCorporateActionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta1FixedIncomeLatestPricesQueryKey(
  options: Parameters<typeof client.v1beta1.fixed_income.latest.prices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/fixed_income/latest/prices', keyArgs] as const
}

export function getV1beta1FixedIncomeLatestPricesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.prices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.prices.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1beta1.fixed_income.latest.prices.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.prices.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1FixedIncomeLatestPricesQueryKey>
  >({
    queryKey: getV1beta1FixedIncomeLatestPricesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.fixed_income.latest.prices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1FixedIncomeLatestPrices<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.prices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.prices.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.prices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1FixedIncomeLatestPricesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.fixed_income.latest.prices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1beta1FixedIncomeLatestPricesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta1FixedIncomeLatestQuotesQueryKey(
  options: Parameters<typeof client.v1beta1.fixed_income.latest.quotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/fixed_income/latest/quotes', keyArgs] as const
}

export function getV1beta1FixedIncomeLatestQuotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.quotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.quotes.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1beta1.fixed_income.latest.quotes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.quotes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1FixedIncomeLatestQuotesQueryKey>
  >({
    queryKey: getV1beta1FixedIncomeLatestQuotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.fixed_income.latest.quotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1FixedIncomeLatestQuotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.quotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.quotes.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.fixed_income.latest.quotes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1FixedIncomeLatestQuotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.fixed_income.latest.quotes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1beta1FixedIncomeLatestQuotesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta1LogosSymbolQueryKey(
  params: Parameters<typeof client.v1beta1.logos>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.logos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/logos/{symbol}', params, keyArgs] as const
}

export function getV1beta1LogosSymbolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.logos>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.logos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1LogosSymbolQueryKey>
  >({
    queryKey: getV1beta1LogosSymbolQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .logos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1LogosSymbol<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta1.logos>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1LogosSymbolQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.logos>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta1LogosSymbolQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta1NewsQueryKey(options?: Parameters<typeof client.v1beta1.news.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/news', keyArgs] as const
}

export function getV1beta1NewsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.news.get>>['error'], null>,
>(options?: Parameters<typeof client.v1beta1.news.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.news.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NewsQueryKey>
  >({
    queryKey: getV1beta1NewsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.news.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1News<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.news.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1beta1.news.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1NewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.news.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1beta1NewsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1beta1OptionsBarsQueryKey(
  options: Parameters<typeof client.v1beta1.options.bars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/options/bars', keyArgs] as const
}

export function getV1beta1OptionsBarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.bars.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.options.bars.get>>['error'], null>,
>(options: Parameters<typeof client.v1beta1.options.bars.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.options.bars.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1OptionsBarsQueryKey>
  >({
    queryKey: getV1beta1OptionsBarsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.options.bars.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1OptionsBars<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.bars.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.options.bars.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.bars.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1OptionsBarsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.options.bars.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1beta1OptionsBarsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1beta1OptionsMetaConditionsTicktypeQueryKey(
  params: Parameters<typeof client.v1beta1.options.meta.conditions>[0],
) {
  return ['v1beta1', '/v1beta1/options/meta/conditions/{ticktype}', params] as const
}

export function getV1beta1OptionsMetaConditionsTicktypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.options.meta.conditions>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1OptionsMetaConditionsTicktypeQueryKey>
  >({
    queryKey: getV1beta1OptionsMetaConditionsTicktypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.options.meta
        .conditions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1OptionsMetaConditionsTicktype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta1.options.meta.conditions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1OptionsMetaConditionsTicktypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.options.meta.conditions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta1OptionsMetaConditionsTicktypeQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1beta1OptionsMetaExchangesQueryKey() {
  return ['v1beta1', '/v1beta1/options/meta/exchanges'] as const
}

export function getV1beta1OptionsMetaExchangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.meta.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.options.meta.exchanges.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1beta1.options.meta.exchanges.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta1.options.meta.exchanges.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1OptionsMetaExchangesQueryKey>
  >({
    queryKey: getV1beta1OptionsMetaExchangesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.options.meta.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1OptionsMetaExchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.meta.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.options.meta.exchanges.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.meta.exchanges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1OptionsMetaExchangesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.options.meta.exchanges.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1beta1OptionsMetaExchangesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1beta1OptionsQuotesLatestQueryKey(
  options: Parameters<typeof client.v1beta1.options.quotes.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/options/quotes/latest', keyArgs] as const
}

export function getV1beta1OptionsQuotesLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.quotes.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.options.quotes.latest.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1beta1.options.quotes.latest.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta1.options.quotes.latest.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1OptionsQuotesLatestQueryKey>
  >({
    queryKey: getV1beta1OptionsQuotesLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.options.quotes.latest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1OptionsQuotesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.quotes.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.options.quotes.latest.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.quotes.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1OptionsQuotesLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.options.quotes.latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1beta1OptionsQuotesLatestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1beta1OptionsSnapshotsQueryKey(
  options: Parameters<typeof client.v1beta1.options.snapshots.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/options/snapshots', keyArgs] as const
}

export function getV1beta1OptionsSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.options.snapshots.get>>['error'], null>,
>(options: Parameters<typeof client.v1beta1.options.snapshots.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta1.options.snapshots.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1OptionsSnapshotsQueryKey>
  >({
    queryKey: getV1beta1OptionsSnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.options.snapshots.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1OptionsSnapshots<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.options.snapshots.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.snapshots.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1OptionsSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.options.snapshots.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1beta1OptionsSnapshotsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1beta1OptionsSnapshotsUnderlyingSymbolQueryKey(
  params: Parameters<typeof client.v1beta1.options.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.options.snapshots>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/options/snapshots/{underlying_symbol}', params, keyArgs] as const
}

export function getV1beta1OptionsSnapshotsUnderlyingSymbolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.snapshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.snapshots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.options.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.options.snapshots>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.snapshots>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1OptionsSnapshotsUnderlyingSymbolQueryKey>
  >({
    queryKey: getV1beta1OptionsSnapshotsUnderlyingSymbolQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.options
        .snapshots(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1OptionsSnapshotsUnderlyingSymbol<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.snapshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.snapshots>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta1.options.snapshots>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.options.snapshots>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1OptionsSnapshotsUnderlyingSymbolQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.options.snapshots>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta1OptionsSnapshotsUnderlyingSymbolQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1beta1OptionsTradesQueryKey(
  options: Parameters<typeof client.v1beta1.options.trades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/options/trades', keyArgs] as const
}

export function getV1beta1OptionsTradesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.trades.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.options.trades.get>>['error'], null>,
>(options: Parameters<typeof client.v1beta1.options.trades.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.options.trades.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1OptionsTradesQueryKey>
  >({
    queryKey: getV1beta1OptionsTradesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.options.trades.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1OptionsTrades<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.trades.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.options.trades.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.trades.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1OptionsTradesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.options.trades.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1beta1OptionsTradesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1beta1OptionsTradesLatestQueryKey(
  options: Parameters<typeof client.v1beta1.options.trades.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/options/trades/latest', keyArgs] as const
}

export function getV1beta1OptionsTradesLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.trades.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.options.trades.latest.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1beta1.options.trades.latest.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta1.options.trades.latest.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1OptionsTradesLatestQueryKey>
  >({
    queryKey: getV1beta1OptionsTradesLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.options.trades.latest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1OptionsTradesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.options.trades.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.options.trades.latest.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.options.trades.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1OptionsTradesLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1beta1.options.trades.latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1beta1OptionsTradesLatestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1beta1ScreenerMarketTypeMoversQueryKey(
  params: Parameters<typeof client.v1beta1.screener>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.screener>['movers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/screener/{market_type}/movers', params, keyArgs] as const
}

export function getV1beta1ScreenerMarketTypeMoversQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.screener>['movers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.screener>['movers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1.screener>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1.screener>['movers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.screener>['movers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ScreenerMarketTypeMoversQueryKey>
  >({
    queryKey: getV1beta1ScreenerMarketTypeMoversQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1
        .screener(params)
        .movers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1ScreenerMarketTypeMovers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.screener>['movers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.screener>['movers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta1.screener>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.screener>['movers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1ScreenerMarketTypeMoversQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.screener>['movers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta1ScreenerMarketTypeMoversQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta1ScreenerStocksMostActivesQueryKey(
  options?: Parameters<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/screener/stocks/most-actives', keyArgs] as const
}

export function getV1beta1ScreenerStocksMostActivesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ScreenerStocksMostActivesQueryKey>
  >({
    queryKey: getV1beta1ScreenerStocksMostActivesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.screener.stocks['most-actives'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1ScreenerStocksMostActives<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1ScreenerStocksMostActivesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1beta1.screener.stocks)['most-actives']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta1ScreenerStocksMostActivesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta3CryptoLocBarsQueryKey(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/bars', params, keyArgs] as const
}

export function getV1beta3CryptoLocBarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta3CryptoLocBarsQueryKey>
  >({
    queryKey: getV1beta3CryptoLocBarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta3
        .crypto(params)
        .bars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta3CryptoLocBars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta3.crypto>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta3CryptoLocBarsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['bars']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1beta3CryptoLocBarsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta3CryptoLocLatestBarsQueryKey(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/latest/bars', params, keyArgs] as const
}

export function getV1beta3CryptoLocLatestBarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta3CryptoLocLatestBarsQueryKey>
  >({
    queryKey: getV1beta3CryptoLocLatestBarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta3
        .crypto(params)
        .latest.bars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta3CryptoLocLatestBars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta3.crypto>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta3CryptoLocLatestBarsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['bars']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1beta3CryptoLocLatestBarsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta3CryptoLocLatestOrderbooksQueryKey(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/latest/orderbooks', params, keyArgs] as const
}

export function getV1beta3CryptoLocLatestOrderbooksQueryOptions<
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
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta3CryptoLocLatestOrderbooksQueryKey>
  >({
    queryKey: getV1beta3CryptoLocLatestOrderbooksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta3
        .crypto(params)
        .latest.orderbooks.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta3CryptoLocLatestOrderbooks<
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
  params: () => Parameters<typeof client.v1beta3.crypto>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta3CryptoLocLatestOrderbooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['orderbooks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1beta3CryptoLocLatestOrderbooksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta3CryptoLocLatestQuotesQueryKey(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/latest/quotes', params, keyArgs] as const
}

export function getV1beta3CryptoLocLatestQuotesQueryOptions<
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
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta3CryptoLocLatestQuotesQueryKey>
  >({
    queryKey: getV1beta3CryptoLocLatestQuotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta3
        .crypto(params)
        .latest.quotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta3CryptoLocLatestQuotes<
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
  params: () => Parameters<typeof client.v1beta3.crypto>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta3CryptoLocLatestQuotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['quotes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1beta3CryptoLocLatestQuotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta3CryptoLocLatestTradesQueryKey(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/latest/trades', params, keyArgs] as const
}

export function getV1beta3CryptoLocLatestTradesQueryOptions<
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
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta3CryptoLocLatestTradesQueryKey>
  >({
    queryKey: getV1beta3CryptoLocLatestTradesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta3
        .crypto(params)
        .latest.trades.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta3CryptoLocLatestTrades<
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
  params: () => Parameters<typeof client.v1beta3.crypto>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta3CryptoLocLatestTradesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['latest']['trades']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1beta3CryptoLocLatestTradesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta3CryptoLocQuotesQueryKey(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/quotes', params, keyArgs] as const
}

export function getV1beta3CryptoLocQuotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta3CryptoLocQuotesQueryKey>
  >({
    queryKey: getV1beta3CryptoLocQuotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta3
        .crypto(params)
        .quotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta3CryptoLocQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta3.crypto>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta3CryptoLocQuotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['quotes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1beta3CryptoLocQuotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta3CryptoLocSnapshotsQueryKey(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/snapshots', params, keyArgs] as const
}

export function getV1beta3CryptoLocSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta3CryptoLocSnapshotsQueryKey>
  >({
    queryKey: getV1beta3CryptoLocSnapshotsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta3
        .crypto(params)
        .snapshots.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta3CryptoLocSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta3.crypto>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta3CryptoLocSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['snapshots']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1beta3CryptoLocSnapshotsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta3CryptoLocTradesQueryKey(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/crypto/{loc}/trades', params, keyArgs] as const
}

export function getV1beta3CryptoLocTradesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3.crypto>[0],
  options: Parameters<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta3CryptoLocTradesQueryKey>
  >({
    queryKey: getV1beta3CryptoLocTradesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta3
        .crypto(params)
        .trades.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta3CryptoLocTrades<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta3.crypto>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta3CryptoLocTradesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1beta3.crypto>['trades']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1beta3CryptoLocTradesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1CorporateActionsQueryKey(
  options?: Parameters<(typeof client.v1)['corporate-actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/corporate-actions', keyArgs] as const
}

export function getV1CorporateActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['corporate-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['corporate-actions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['corporate-actions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['corporate-actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CorporateActionsQueryKey>
  >({
    queryKey: getV1CorporateActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['corporate-actions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1CorporateActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['corporate-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['corporate-actions']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['corporate-actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1CorporateActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['corporate-actions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1CorporateActionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2StocksSymbolAuctionsQueryKey(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['auctions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/auctions', params, keyArgs] as const
}

export function getV2StocksSymbolAuctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['auctions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['auctions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['auctions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['auctions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksSymbolAuctionsQueryKey>
  >({
    queryKey: getV2StocksSymbolAuctionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .stocks(params)
        .auctions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksSymbolAuctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['auctions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['auctions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.stocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['auctions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksSymbolAuctionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['auctions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2StocksSymbolAuctionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2StocksSymbolBarsQueryKey(
  params: Parameters<typeof client.v2.stocks>[0],
  options: Parameters<ReturnType<typeof client.v2.stocks>['bars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/bars', params, keyArgs] as const
}

export function getV2StocksSymbolBarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.stocks>[0],
  options: Parameters<ReturnType<typeof client.v2.stocks>['bars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksSymbolBarsQueryKey>
  >({
    queryKey: getV2StocksSymbolBarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .stocks(params)
        .bars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksSymbolBars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.stocks>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksSymbolBarsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.stocks>['bars']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV2StocksSymbolBarsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2StocksSymbolBarsLatestQueryKey(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/bars/latest', params, keyArgs] as const
}

export function getV2StocksSymbolBarsLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksSymbolBarsLatestQueryKey>
  >({
    queryKey: getV2StocksSymbolBarsLatestQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .stocks(params)
        .bars.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksSymbolBarsLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.stocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksSymbolBarsLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['bars']['latest']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2StocksSymbolBarsLatestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2StocksSymbolQuotesQueryKey(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/quotes', params, keyArgs] as const
}

export function getV2StocksSymbolQuotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksSymbolQuotesQueryKey>
  >({
    queryKey: getV2StocksSymbolQuotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .stocks(params)
        .quotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksSymbolQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.stocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksSymbolQuotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2StocksSymbolQuotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2StocksSymbolQuotesLatestQueryKey(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/quotes/latest', params, keyArgs] as const
}

export function getV2StocksSymbolQuotesLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksSymbolQuotesLatestQueryKey>
  >({
    queryKey: getV2StocksSymbolQuotesLatestQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .stocks(params)
        .quotes.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksSymbolQuotesLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.stocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksSymbolQuotesLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['quotes']['latest']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2StocksSymbolQuotesLatestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2StocksSymbolSnapshotQueryKey(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['snapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/snapshot', params, keyArgs] as const
}

export function getV2StocksSymbolSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['snapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['snapshot']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['snapshot']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['snapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksSymbolSnapshotQueryKey>
  >({
    queryKey: getV2StocksSymbolSnapshotQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .stocks(params)
        .snapshot.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksSymbolSnapshot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['snapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['snapshot']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.stocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['snapshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksSymbolSnapshotQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['snapshot']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2StocksSymbolSnapshotQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2StocksSymbolTradesQueryKey(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/trades', params, keyArgs] as const
}

export function getV2StocksSymbolTradesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksSymbolTradesQueryKey>
  >({
    queryKey: getV2StocksSymbolTradesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .stocks(params)
        .trades.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksSymbolTrades<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.stocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksSymbolTradesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2StocksSymbolTradesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2StocksSymbolTradesLatestQueryKey(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/{symbol}/trades/latest', params, keyArgs] as const
}

export function getV2StocksSymbolTradesLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksSymbolTradesLatestQueryKey>
  >({
    queryKey: getV2StocksSymbolTradesLatestQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .stocks(params)
        .trades.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksSymbolTradesLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.stocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksSymbolTradesLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.stocks>['trades']['latest']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2StocksSymbolTradesLatestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2StocksAuctionsQueryKey(
  options: Parameters<typeof client.v2.stocks.auctions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/auctions', keyArgs] as const
}

export function getV2StocksAuctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.auctions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.auctions.get>>['error'], null>,
>(options: Parameters<typeof client.v2.stocks.auctions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.stocks.auctions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksAuctionsQueryKey>
  >({
    queryKey: getV2StocksAuctionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stocks.auctions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksAuctions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.auctions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.auctions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.auctions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksAuctionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.auctions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV2StocksAuctionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2StocksBarsQueryKey(options: Parameters<typeof client.v2.stocks.bars.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/bars', keyArgs] as const
}

export function getV2StocksBarsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stocks.bars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.bars.get>>['error'], null>,
>(options: Parameters<typeof client.v2.stocks.bars.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.stocks.bars.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksBarsQueryKey>
  >({
    queryKey: getV2StocksBarsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stocks.bars.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksBars<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stocks.bars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.bars.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.stocks.bars.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksBarsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.bars.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV2StocksBarsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2StocksBarsLatestQueryKey(
  options: Parameters<typeof client.v2.stocks.bars.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/bars/latest', keyArgs] as const
}

export function getV2StocksBarsLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.bars.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.bars.latest.get>>['error'], null>,
>(options: Parameters<typeof client.v2.stocks.bars.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.stocks.bars.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksBarsLatestQueryKey>
  >({
    queryKey: getV2StocksBarsLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stocks.bars.latest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksBarsLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.bars.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.bars.latest.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.bars.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksBarsLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.bars.latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV2StocksBarsLatestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2StocksMetaConditionsTicktypeQueryKey(
  params: Parameters<typeof client.v2.stocks.meta.conditions>[0],
  options: Parameters<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/meta/conditions/{ticktype}', params, keyArgs] as const
}

export function getV2StocksMetaConditionsTicktypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.stocks.meta.conditions>[0],
  options: Parameters<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksMetaConditionsTicktypeQueryKey>
  >({
    queryKey: getV2StocksMetaConditionsTicktypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stocks.meta
        .conditions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksMetaConditionsTicktype<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.stocks.meta.conditions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksMetaConditionsTicktypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.stocks.meta.conditions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV2StocksMetaConditionsTicktypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2StocksMetaExchangesQueryKey() {
  return ['v2', '/v2/stocks/meta/exchanges'] as const
}

export function getV2StocksMetaExchangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.meta.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.meta.exchanges.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.stocks.meta.exchanges.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.stocks.meta.exchanges.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksMetaExchangesQueryKey>
  >({
    queryKey: getV2StocksMetaExchangesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stocks.meta.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksMetaExchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.meta.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.meta.exchanges.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.meta.exchanges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksMetaExchangesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.stocks.meta.exchanges.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2StocksMetaExchangesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2StocksQuotesQueryKey(
  options: Parameters<typeof client.v2.stocks.quotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/quotes', keyArgs] as const
}

export function getV2StocksQuotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stocks.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.quotes.get>>['error'], null>,
>(options: Parameters<typeof client.v2.stocks.quotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.stocks.quotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksQuotesQueryKey>
  >({
    queryKey: getV2StocksQuotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stocks.quotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksQuotes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stocks.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.quotes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.stocks.quotes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksQuotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.quotes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV2StocksQuotesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2StocksQuotesLatestQueryKey(
  options: Parameters<typeof client.v2.stocks.quotes.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/quotes/latest', keyArgs] as const
}

export function getV2StocksQuotesLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.quotes.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.quotes.latest.get>>['error'], null>,
>(options: Parameters<typeof client.v2.stocks.quotes.latest.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.stocks.quotes.latest.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksQuotesLatestQueryKey>
  >({
    queryKey: getV2StocksQuotesLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stocks.quotes.latest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksQuotesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.quotes.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.quotes.latest.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.quotes.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksQuotesLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.quotes.latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV2StocksQuotesLatestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2StocksSnapshotsQueryKey(
  options: Parameters<typeof client.v2.stocks.snapshots.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/snapshots', keyArgs] as const
}

export function getV2StocksSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.snapshots.get>>['error'], null>,
>(options: Parameters<typeof client.v2.stocks.snapshots.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.stocks.snapshots.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksSnapshotsQueryKey>
  >({
    queryKey: getV2StocksSnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stocks.snapshots.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksSnapshots<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.snapshots.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.snapshots.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.snapshots.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV2StocksSnapshotsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2StocksTradesQueryKey(
  options: Parameters<typeof client.v2.stocks.trades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/trades', keyArgs] as const
}

export function getV2StocksTradesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stocks.trades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.trades.get>>['error'], null>,
>(options: Parameters<typeof client.v2.stocks.trades.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.stocks.trades.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksTradesQueryKey>
  >({
    queryKey: getV2StocksTradesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stocks.trades.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksTrades<
  TData = Extract<Awaited<ReturnType<typeof client.v2.stocks.trades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.trades.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.stocks.trades.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksTradesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.trades.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV2StocksTradesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2StocksTradesLatestQueryKey(
  options: Parameters<typeof client.v2.stocks.trades.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/stocks/trades/latest', keyArgs] as const
}

export function getV2StocksTradesLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.trades.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.trades.latest.get>>['error'], null>,
>(options: Parameters<typeof client.v2.stocks.trades.latest.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.stocks.trades.latest.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2StocksTradesLatestQueryKey>
  >({
    queryKey: getV2StocksTradesLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.stocks.trades.latest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2StocksTradesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.stocks.trades.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.stocks.trades.latest.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.stocks.trades.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2StocksTradesLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.stocks.trades.latest.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV2StocksTradesLatestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV3StocksFeedBarsQueryKey(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['bars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/bars', params, keyArgs] as const
}

export function getV3StocksFeedBarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['bars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['bars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['bars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StocksFeedBarsQueryKey>
  >({
    queryKey: getV3StocksFeedBarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .stocks(params)
        .bars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3StocksFeedBars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['bars']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.stocks>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['bars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3StocksFeedBarsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['bars']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV3StocksFeedBarsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV3StocksFeedLatestBarsQueryKey(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/latest/bars', params, keyArgs] as const
}

export function getV3StocksFeedLatestBarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StocksFeedLatestBarsQueryKey>
  >({
    queryKey: getV3StocksFeedLatestBarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .stocks(params)
        .latest.bars.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3StocksFeedLatestBars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.stocks>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3StocksFeedLatestBarsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['bars']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV3StocksFeedLatestBarsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3StocksFeedLatestQuotesQueryKey(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/latest/quotes', params, keyArgs] as const
}

export function getV3StocksFeedLatestQuotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StocksFeedLatestQuotesQueryKey>
  >({
    queryKey: getV3StocksFeedLatestQuotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .stocks(params)
        .latest.quotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3StocksFeedLatestQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.stocks>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3StocksFeedLatestQuotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['quotes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV3StocksFeedLatestQuotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3StocksFeedLatestTradesQueryKey(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/latest/trades', params, keyArgs] as const
}

export function getV3StocksFeedLatestTradesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StocksFeedLatestTradesQueryKey>
  >({
    queryKey: getV3StocksFeedLatestTradesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .stocks(params)
        .latest.trades.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3StocksFeedLatestTrades<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.stocks>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3StocksFeedLatestTradesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['latest']['trades']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV3StocksFeedLatestTradesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3StocksFeedQuotesQueryKey(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/quotes', params, keyArgs] as const
}

export function getV3StocksFeedQuotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['quotes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['quotes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StocksFeedQuotesQueryKey>
  >({
    queryKey: getV3StocksFeedQuotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .stocks(params)
        .quotes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3StocksFeedQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['quotes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.stocks>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3StocksFeedQuotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['quotes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV3StocksFeedQuotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3StocksFeedSnapshotsQueryKey(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['snapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/snapshots', params, keyArgs] as const
}

export function getV3StocksFeedSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['snapshots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['snapshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StocksFeedSnapshotsQueryKey>
  >({
    queryKey: getV3StocksFeedSnapshotsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .stocks(params)
        .snapshots.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3StocksFeedSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.stocks>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['snapshots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3StocksFeedSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['snapshots']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV3StocksFeedSnapshotsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV3StocksFeedTradesQueryKey(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stocks/{feed}/trades', params, keyArgs] as const
}

export function getV3StocksFeedTradesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['trades']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stocks>[0],
  options: Parameters<ReturnType<typeof client.v3.stocks>['trades']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['trades']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StocksFeedTradesQueryKey>
  >({
    queryKey: getV3StocksFeedTradesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .stocks(params)
        .trades.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3StocksFeedTrades<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['trades']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.stocks>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.stocks>['trades']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3StocksFeedTradesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.stocks>['trades']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV3StocksFeedTradesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
