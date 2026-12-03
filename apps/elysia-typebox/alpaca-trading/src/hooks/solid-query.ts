import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV2beta1Key() {
  return ['v2beta1'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV1LocatesQueryKey(options?: Parameters<typeof client.v1.locates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/locates', keyArgs] as const
}

export function getV1LocatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.locates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locates.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.locates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.locates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocatesQueryKey>
  >({
    queryKey: getV1LocatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.locates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Locates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.locates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.locates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1LocatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.locates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1LocatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1LocatesMutationKey() {
  return ['v1', '/v1/locates', 'POST'] as const
}

export function getPostV1LocatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.locates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.locates.post>[0]
      options?: Parameters<typeof client.v1.locates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LocatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.locates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Locates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.locates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.locates.post>[0]
            options?: Parameters<typeof client.v1.locates.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1LocatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1LocatesLocateIdQueryKey(params: Parameters<typeof client.v1.locates>[0]) {
  return ['v1', '/v1/locates/{locate_id}', params] as const
}

export function getV1LocatesLocateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.locates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.locates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.locates>[0],
  options?: Parameters<ReturnType<typeof client.v1.locates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.locates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocatesLocateIdQueryKey>
  >({
    queryKey: getV1LocatesLocateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .locates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1LocatesLocateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.locates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.locates>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.locates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.locates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1LocatesLocateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.locates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1LocatesLocateIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1LocatesQuotesQueryKey(
  options: Parameters<typeof client.v1.locates.quotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/locates/quotes', keyArgs] as const
}

export function getV1LocatesQuotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.locates.quotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locates.quotes.get>>['error'], null>,
>(options: Parameters<typeof client.v1.locates.quotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.locates.quotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocatesQuotesQueryKey>
  >({
    queryKey: getV1LocatesQuotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.locates.quotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1LocatesQuotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.locates.quotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locates.quotes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.locates.quotes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1LocatesQuotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.locates.quotes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1LocatesQuotesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2beta1EventsActivitiesQueryKey(
  options?: Parameters<typeof client.v2beta1.events.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/events/activities', keyArgs] as const
}

export function getV2beta1EventsActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>['error'], null>,
>(options?: Parameters<typeof client.v2beta1.events.activities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1EventsActivitiesQueryKey>
  >({
    queryKey: getV2beta1EventsActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1.events.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2beta1EventsActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2beta1EventsActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2beta1.events.activities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2beta1EventsActivitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2AccountQueryKey() {
  return ['v2', '/v2/account'] as const
}

export function getV2AccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.account.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AccountQueryKey>
  >({
    queryKey: getV2AccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Account<
  TData = Extract<Awaited<ReturnType<typeof client.v2.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.account.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2AccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2AccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2AccountActivitiesQueryKey(
  options?: Parameters<typeof client.v2.account.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/account/activities', keyArgs] as const
}

export function getV2AccountActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.account.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.account.activities.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.account.activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.account.activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AccountActivitiesQueryKey>
  >({
    queryKey: getV2AccountActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.account.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2AccountActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.account.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.account.activities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.account.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2AccountActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.account.activities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2AccountActivitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2AccountActivitiesActivityTypeQueryKey(
  params: Parameters<typeof client.v2.account.activities>[0],
  options?: Parameters<ReturnType<typeof client.v2.account.activities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/account/activities/{activity_type}', params, keyArgs] as const
}

export function getV2AccountActivitiesActivityTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.account.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.account.activities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.account.activities>[0],
  options?: Parameters<ReturnType<typeof client.v2.account.activities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.account.activities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AccountActivitiesActivityTypeQueryKey>
  >({
    queryKey: getV2AccountActivitiesActivityTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.account
        .activities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2AccountActivitiesActivityType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.account.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.account.activities>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.account.activities>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.account.activities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2AccountActivitiesActivityTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.account.activities>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2AccountActivitiesActivityTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2AccountConfigurationsQueryKey() {
  return ['v2', '/v2/account/configurations'] as const
}

export function getV2AccountConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.account.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.account.configurations.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.account.configurations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.account.configurations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AccountConfigurationsQueryKey>
  >({
    queryKey: getV2AccountConfigurationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.account.configurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2AccountConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.account.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.account.configurations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.account.configurations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2AccountConfigurationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.account.configurations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2AccountConfigurationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchV2AccountConfigurationsMutationKey() {
  return ['v2', '/v2/account/configurations', 'PATCH'] as const
}

export function getPatchV2AccountConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.account.configurations.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.account.configurations.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.account.configurations.patch>[0]
      options?: Parameters<typeof client.v2.account.configurations.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2AccountConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.account.configurations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV2AccountConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.account.configurations.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.account.configurations.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.account.configurations.patch>[0]
            options?: Parameters<typeof client.v2.account.configurations.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchV2AccountConfigurationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2AccountPortfolioHistoryQueryKey(
  options?: Parameters<typeof client.v2.account.portfolio.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/account/portfolio/history', keyArgs] as const
}

export function getV2AccountPortfolioHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.account.portfolio.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.account.portfolio.history.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.account.portfolio.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.account.portfolio.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AccountPortfolioHistoryQueryKey>
  >({
    queryKey: getV2AccountPortfolioHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.account.portfolio.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2AccountPortfolioHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.account.portfolio.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.account.portfolio.history.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.account.portfolio.history.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2AccountPortfolioHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.account.portfolio.history.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2AccountPortfolioHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2AssetsQueryKey(options?: Parameters<typeof client.v2.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/assets', keyArgs] as const
}

export function getV2AssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.assets.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AssetsQueryKey>
  >({
    queryKey: getV2AssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Assets<
  TData = Extract<Awaited<ReturnType<typeof client.v2.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.assets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.assets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2AssetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.assets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2AssetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2AssetsSymbolOrAssetIdQueryKey(params: Parameters<typeof client.v2.assets>[0]) {
  return ['v2', '/v2/assets/{symbol_or_asset_id}', params] as const
}

export function getV2AssetsSymbolOrAssetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.assets>[0],
  options?: Parameters<ReturnType<typeof client.v2.assets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.assets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AssetsSymbolOrAssetIdQueryKey>
  >({
    queryKey: getV2AssetsSymbolOrAssetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2AssetsSymbolOrAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.assets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v2.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2AssetsSymbolOrAssetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.assets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2AssetsSymbolOrAssetIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2CalendarQueryKey(options?: Parameters<typeof client.v2.calendar.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendar', keyArgs] as const
}

export function getV2CalendarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendar.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.calendar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.calendar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CalendarQueryKey>
  >({
    queryKey: getV2CalendarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Calendar<
  TData = Extract<Awaited<ReturnType<typeof client.v2.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendar.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.calendar.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2CalendarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.calendar.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2CalendarQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2ClockQueryKey() {
  return ['v2', '/v2/clock'] as const
}

export function getV2ClockQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.clock.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.clock.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.clock.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ClockQueryKey>
  >({
    queryKey: getV2ClockQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.clock.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Clock<
  TData = Extract<Awaited<ReturnType<typeof client.v2.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.clock.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.clock.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2ClockQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.clock.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2ClockQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2CorporateActionsAnnouncementsQueryKey(
  options: Parameters<typeof client.v2.corporate_actions.announcements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/corporate_actions/announcements', keyArgs] as const
}

export function getV2CorporateActionsAnnouncementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.corporate_actions.announcements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.corporate_actions.announcements.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v2.corporate_actions.announcements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.corporate_actions.announcements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CorporateActionsAnnouncementsQueryKey>
  >({
    queryKey: getV2CorporateActionsAnnouncementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.corporate_actions.announcements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2CorporateActionsAnnouncements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.corporate_actions.announcements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.corporate_actions.announcements.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.corporate_actions.announcements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2CorporateActionsAnnouncementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.corporate_actions.announcements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV2CorporateActionsAnnouncementsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2CorporateActionsAnnouncementsIdQueryKey(
  params: Parameters<typeof client.v2.corporate_actions.announcements>[0],
) {
  return ['v2', '/v2/corporate_actions/announcements/{id}', params] as const
}

export function getV2CorporateActionsAnnouncementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.corporate_actions.announcements>[0],
  options?: Parameters<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CorporateActionsAnnouncementsIdQueryKey>
  >({
    queryKey: getV2CorporateActionsAnnouncementsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.corporate_actions
        .announcements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2CorporateActionsAnnouncementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.corporate_actions.announcements>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2CorporateActionsAnnouncementsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2CorporateActionsAnnouncementsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2OptionsContractsQueryKey(
  options?: Parameters<typeof client.v2.options.contracts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/options/contracts', keyArgs] as const
}

export function getV2OptionsContractsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.options.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.options.contracts.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.options.contracts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.options.contracts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2OptionsContractsQueryKey>
  >({
    queryKey: getV2OptionsContractsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.options.contracts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2OptionsContracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.options.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.options.contracts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.options.contracts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2OptionsContractsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.options.contracts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2OptionsContractsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2OptionsContractsSymbolOrIdQueryKey(
  params: Parameters<typeof client.v2.options.contracts>[0],
) {
  return ['v2', '/v2/options/contracts/{symbol_or_id}', params] as const
}

export function getV2OptionsContractsSymbolOrIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.options.contracts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.options.contracts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.options.contracts>[0],
  options?: Parameters<ReturnType<typeof client.v2.options.contracts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.options.contracts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OptionsContractsSymbolOrIdQueryKey>
  >({
    queryKey: getV2OptionsContractsSymbolOrIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.options
        .contracts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2OptionsContractsSymbolOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.options.contracts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.options.contracts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.options.contracts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.options.contracts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2OptionsContractsSymbolOrIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.options.contracts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2OptionsContractsSymbolOrIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2OrdersQueryKey(options?: Parameters<typeof client.v2.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/orders', keyArgs] as const
}

export function getV2OrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2OrdersQueryKey>
  >({
    queryKey: getV2OrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Orders<
  TData = Extract<Awaited<ReturnType<typeof client.v2.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.orders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2OrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2OrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV2OrdersMutationKey() {
  return ['v2', '/v2/orders', 'POST'] as const
}

export function getPostV2OrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.orders.post>[0]
      options?: Parameters<typeof client.v2.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2Orders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.orders.post>[0]
            options?: Parameters<typeof client.v2.orders.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV2OrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV2OrdersMutationKey() {
  return ['v2', '/v2/orders', 'DELETE'] as const
}

export function getDeleteV2OrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.orders.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.orders.delete>[0]
      options?: Parameters<typeof client.v2.orders.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2OrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.orders.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2Orders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.orders.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.orders.delete>[0]
            options?: Parameters<typeof client.v2.orders.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV2OrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2OrdersOrderIdQueryKey(
  params: Parameters<typeof client.v2.orders>[0],
  options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/orders/{order_id}', params, keyArgs] as const
}

export function getV2OrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.orders>[0],
  options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OrdersOrderIdQueryKey>
  >({
    queryKey: getV2OrdersOrderIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2OrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v2.orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2OrdersOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2OrdersOrderIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV2OrdersOrderIdMutationKey() {
  return ['v2', '/v2/orders/{order_id}', 'DELETE'] as const
}

export function getDeleteV2OrdersOrderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.orders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.orders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.orders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2OrdersOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.orders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2OrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.orders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.orders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.orders>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV2OrdersOrderIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV2OrdersOrderIdMutationKey() {
  return ['v2', '/v2/orders/{order_id}', 'PATCH'] as const
}

export function getPatchV2OrdersOrderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2OrdersOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.orders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV2OrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.orders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.orders>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchV2OrdersOrderIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2OrdersByClientOrderIdQueryKey(
  options: Parameters<(typeof client.v2)['orders:by_client_order_id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/orders:by_client_order_id', keyArgs] as const
}

export function getV2OrdersByClientOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['orders:by_client_order_id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['orders:by_client_order_id']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v2)['orders:by_client_order_id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['orders:by_client_order_id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OrdersByClientOrderIdQueryKey>
  >({
    queryKey: getV2OrdersByClientOrderIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['orders:by_client_order_id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2OrdersByClientOrderId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['orders:by_client_order_id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['orders:by_client_order_id']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['orders:by_client_order_id']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2OrdersByClientOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['orders:by_client_order_id']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV2OrdersByClientOrderIdQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2PositionsQueryKey() {
  return ['v2', '/v2/positions'] as const
}

export function getV2PositionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.positions.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.positions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.positions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2PositionsQueryKey>
  >({
    queryKey: getV2PositionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.positions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Positions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.positions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.positions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2PositionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.positions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2PositionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV2PositionsMutationKey() {
  return ['v2', '/v2/positions', 'DELETE'] as const
}

export function getDeleteV2PositionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.positions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.positions.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.positions.delete>[0]
      options?: Parameters<typeof client.v2.positions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2PositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.positions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2Positions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.positions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.positions.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.positions.delete>[0]
            options?: Parameters<typeof client.v2.positions.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV2PositionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2PositionsSymbolOrAssetIdQueryKey(
  params: Parameters<typeof client.v2.positions>[0],
) {
  return ['v2', '/v2/positions/{symbol_or_asset_id}', params] as const
}

export function getV2PositionsSymbolOrAssetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.positions>[0],
  options?: Parameters<ReturnType<typeof client.v2.positions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.positions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PositionsSymbolOrAssetIdQueryKey>
  >({
    queryKey: getV2PositionsSymbolOrAssetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .positions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2PositionsSymbolOrAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.positions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.positions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2PositionsSymbolOrAssetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.positions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2PositionsSymbolOrAssetIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV2PositionsSymbolOrAssetIdMutationKey() {
  return ['v2', '/v2/positions/{symbol_or_asset_id}', 'DELETE'] as const
}

export function getDeleteV2PositionsSymbolOrAssetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.positions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.positions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.positions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.positions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2PositionsSymbolOrAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.positions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2PositionsSymbolOrAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.positions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.positions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.positions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.positions>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV2PositionsSymbolOrAssetIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV2PositionsSymbolOrContractIdDoNotExerciseMutationKey() {
  return ['v2', '/v2/positions/{symbol_or_contract_id}/do-not-exercise', 'POST'] as const
}

export function getPostV2PositionsSymbolOrContractIdDoNotExerciseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['do-not-exercise']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.positions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.positions>['do-not-exercise']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.positions>['do-not-exercise']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.positions>['do-not-exercise']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PositionsSymbolOrContractIdDoNotExerciseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .positions(params)
        ['do-not-exercise'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2PositionsSymbolOrContractIdDoNotExercise<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['do-not-exercise']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.positions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.positions>['do-not-exercise']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.positions>['do-not-exercise']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.positions>['do-not-exercise']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV2PositionsSymbolOrContractIdDoNotExerciseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV2PositionsSymbolOrContractIdExerciseMutationKey() {
  return ['v2', '/v2/positions/{symbol_or_contract_id}/exercise', 'POST'] as const
}

export function getPostV2PositionsSymbolOrContractIdExerciseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['exercise']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.positions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.positions>['exercise']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.positions>['exercise']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.positions>['exercise']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PositionsSymbolOrContractIdExerciseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.positions(params).exercise.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2PositionsSymbolOrContractIdExercise<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['exercise']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.positions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.positions>['exercise']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.positions>['exercise']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.positions>['exercise']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV2PositionsSymbolOrContractIdExerciseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV2TokenizationMintMutationKey() {
  return ['v2', '/v2/tokenization/mint', 'POST'] as const
}

export function getPostV2TokenizationMintMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tokenization.mint.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.tokenization.mint.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.tokenization.mint.post>[0]
      options?: Parameters<typeof client.v2.tokenization.mint.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TokenizationMintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.tokenization.mint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2TokenizationMint<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tokenization.mint.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.tokenization.mint.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.tokenization.mint.post>[0]
            options?: Parameters<typeof client.v2.tokenization.mint.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV2TokenizationMintMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2TokenizationRequestsQueryKey(
  options?: Parameters<typeof client.v2.tokenization.requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/tokenization/requests', keyArgs] as const
}

export function getV2TokenizationRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.tokenization.requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tokenization.requests.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.tokenization.requests.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.tokenization.requests.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TokenizationRequestsQueryKey>
  >({
    queryKey: getV2TokenizationRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.tokenization.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2TokenizationRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.tokenization.requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tokenization.requests.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.tokenization.requests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2TokenizationRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.tokenization.requests.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2TokenizationRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2TokenizationRequestsTokenizationRequestIdQueryKey(
  params: Parameters<typeof client.v2.tokenization.requests>[0],
) {
  return ['v2', '/v2/tokenization/requests/{tokenization_request_id}', params] as const
}

export function getV2TokenizationRequestsTokenizationRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tokenization.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.tokenization.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.tokenization.requests>[0],
  options?: Parameters<ReturnType<typeof client.v2.tokenization.requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.tokenization.requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TokenizationRequestsTokenizationRequestIdQueryKey>
  >({
    queryKey: getV2TokenizationRequestsTokenizationRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.tokenization
        .requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2TokenizationRequestsTokenizationRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tokenization.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.tokenization.requests>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.tokenization.requests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.tokenization.requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2TokenizationRequestsTokenizationRequestIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.tokenization.requests>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2TokenizationRequestsTokenizationRequestIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV2TokenizationRequestsByClientRequestIdQueryKey(
  options: Parameters<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/tokenization/requests:by_client_request_id', keyArgs] as const
}

export function getV2TokenizationRequestsByClientRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TokenizationRequestsByClientRequestIdQueryKey>
  >({
    queryKey: getV2TokenizationRequestsByClientRequestIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.tokenization['requests:by_client_request_id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2TokenizationRequestsByClientRequestId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2TokenizationRequestsByClientRequestIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV2TokenizationRequestsByClientRequestIdQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2WalletsQueryKey() {
  return ['v2', '/v2/wallets'] as const
}

export function getV2WalletsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.wallets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.wallets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.wallets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2WalletsQueryKey>
  >({
    queryKey: getV2WalletsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.wallets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Wallets<
  TData = Extract<Awaited<ReturnType<typeof client.v2.wallets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.wallets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2WalletsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.wallets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2WalletsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2WalletsFeesEstimateQueryKey(
  options?: Parameters<typeof client.v2.wallets.fees.estimate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/wallets/fees/estimate', keyArgs] as const
}

export function getV2WalletsFeesEstimateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.wallets.fees.estimate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.fees.estimate.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.wallets.fees.estimate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.wallets.fees.estimate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WalletsFeesEstimateQueryKey>
  >({
    queryKey: getV2WalletsFeesEstimateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.wallets.fees.estimate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2WalletsFeesEstimate<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.wallets.fees.estimate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.fees.estimate.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.wallets.fees.estimate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2WalletsFeesEstimateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.wallets.fees.estimate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2WalletsFeesEstimateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2WalletsTransfersQueryKey() {
  return ['v2', '/v2/wallets/transfers'] as const
}

export function getV2WalletsTransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.wallets.transfers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.transfers.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.wallets.transfers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.wallets.transfers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2WalletsTransfersQueryKey>
  >({
    queryKey: getV2WalletsTransfersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.wallets.transfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2WalletsTransfers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.wallets.transfers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.transfers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.wallets.transfers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2WalletsTransfersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.wallets.transfers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2WalletsTransfersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2WalletsTransfersTransferIdQueryKey(
  params: Parameters<typeof client.v2.wallets.transfers>[0],
) {
  return ['v2', '/v2/wallets/transfers/{transfer_id}', params] as const
}

export function getV2WalletsTransfersTransferIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.wallets.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.wallets.transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.wallets.transfers>[0],
  options?: Parameters<ReturnType<typeof client.v2.wallets.transfers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.wallets.transfers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WalletsTransfersTransferIdQueryKey>
  >({
    queryKey: getV2WalletsTransfersTransferIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.wallets
        .transfers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2WalletsTransfersTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.wallets.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.wallets.transfers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.wallets.transfers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.wallets.transfers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2WalletsTransfersTransferIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.wallets.transfers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2WalletsTransfersTransferIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2WalletsTravelRuleVaspsQueryKey(
  options?: Parameters<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/wallets/travel-rule/vasps', keyArgs] as const
}

export function getV2WalletsTravelRuleVaspsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WalletsTravelRuleVaspsQueryKey>
  >({
    queryKey: getV2WalletsTravelRuleVaspsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.wallets['travel-rule'].vasps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2WalletsTravelRuleVasps<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2WalletsTravelRuleVaspsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2WalletsTravelRuleVaspsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2WalletsWhitelistsQueryKey() {
  return ['v2', '/v2/wallets/whitelists'] as const
}

export function getV2WalletsWhitelistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.wallets.whitelists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.whitelists.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.wallets.whitelists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.wallets.whitelists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2WalletsWhitelistsQueryKey>
  >({
    queryKey: getV2WalletsWhitelistsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.wallets.whitelists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2WalletsWhitelists<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.wallets.whitelists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.whitelists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.wallets.whitelists.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2WalletsWhitelistsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.wallets.whitelists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2WalletsWhitelistsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV2WalletsWhitelistsMutationKey() {
  return ['v2', '/v2/wallets/whitelists', 'POST'] as const
}

export function getPostV2WalletsWhitelistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.whitelists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.wallets.whitelists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.wallets.whitelists.post>[0]
      options?: Parameters<typeof client.v2.wallets.whitelists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WalletsWhitelistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.wallets.whitelists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2WalletsWhitelists<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.whitelists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.wallets.whitelists.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.wallets.whitelists.post>[0]
            options?: Parameters<typeof client.v2.wallets.whitelists.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV2WalletsWhitelistsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV2WalletsWhitelistsWhitelistedAddressIdMutationKey() {
  return ['v2', '/v2/wallets/whitelists/{whitelisted_address_id}', 'DELETE'] as const
}

export function getDeleteV2WalletsWhitelistsWhitelistedAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.wallets.whitelists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.wallets.whitelists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.wallets.whitelists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.wallets.whitelists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.wallets.whitelists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WalletsWhitelistsWhitelistedAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.wallets.whitelists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2WalletsWhitelistsWhitelistedAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.wallets.whitelists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.wallets.whitelists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.wallets.whitelists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.wallets.whitelists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.wallets.whitelists>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV2WalletsWhitelistsWhitelistedAddressIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoMutationKey() {
  return [
    'v2',
    '/v2/wallets/whitelists/{whitelisted_address_id}/travel-rule-info',
    'PATCH',
  ] as const
}

export function getPatchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.wallets.whitelists>['travel-rule-info']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.wallets.whitelists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.wallets.whitelists>['travel-rule-info']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.wallets.whitelists>['travel-rule-info']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.wallets.whitelists>['travel-rule-info']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.wallets
        .whitelists(params)
        ['travel-rule-info'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.wallets.whitelists>['travel-rule-info']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.wallets.whitelists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.wallets.whitelists>['travel-rule-info']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.wallets.whitelists>['travel-rule-info']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.wallets.whitelists>['travel-rule-info']['patch']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2WatchlistsQueryKey() {
  return ['v2', '/v2/watchlists'] as const
}

export function getV2WatchlistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.watchlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.watchlists.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.watchlists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.watchlists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2WatchlistsQueryKey>
  >({
    queryKey: getV2WatchlistsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.watchlists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Watchlists<
  TData = Extract<Awaited<ReturnType<typeof client.v2.watchlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.watchlists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.watchlists.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2WatchlistsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.watchlists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2WatchlistsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV2WatchlistsMutationKey() {
  return ['v2', '/v2/watchlists', 'POST'] as const
}

export function getPostV2WatchlistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.watchlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.watchlists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.watchlists.post>[0]
      options?: Parameters<typeof client.v2.watchlists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WatchlistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.watchlists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2Watchlists<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.watchlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.watchlists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.watchlists.post>[0]
            options?: Parameters<typeof client.v2.watchlists.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV2WatchlistsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2WatchlistsWatchlistIdQueryKey(
  params: Parameters<typeof client.v2.watchlists>[0],
) {
  return ['v2', '/v2/watchlists/{watchlist_id}', params] as const
}

export function getV2WatchlistsWatchlistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.watchlists>[0],
  options?: Parameters<ReturnType<typeof client.v2.watchlists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WatchlistsWatchlistIdQueryKey>
  >({
    queryKey: getV2WatchlistsWatchlistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .watchlists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2WatchlistsWatchlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.watchlists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2WatchlistsWatchlistIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.watchlists>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2WatchlistsWatchlistIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutV2WatchlistsWatchlistIdMutationKey() {
  return ['v2', '/v2/watchlists/{watchlist_id}', 'PUT'] as const
}

export function getPutV2WatchlistsWatchlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.watchlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.watchlists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.watchlists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2WatchlistsWatchlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.watchlists(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV2WatchlistsWatchlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.watchlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.watchlists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.watchlists>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV2WatchlistsWatchlistIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV2WatchlistsWatchlistIdMutationKey() {
  return ['v2', '/v2/watchlists/{watchlist_id}', 'POST'] as const
}

export function getPostV2WatchlistsWatchlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.watchlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.watchlists>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.watchlists>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WatchlistsWatchlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.watchlists(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2WatchlistsWatchlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.watchlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.watchlists>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.watchlists>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV2WatchlistsWatchlistIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV2WatchlistsWatchlistIdMutationKey() {
  return ['v2', '/v2/watchlists/{watchlist_id}', 'DELETE'] as const
}

export function getDeleteV2WatchlistsWatchlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.watchlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.watchlists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.watchlists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WatchlistsWatchlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.watchlists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2WatchlistsWatchlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.watchlists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.watchlists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.watchlists>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV2WatchlistsWatchlistIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV2WatchlistsWatchlistIdSymbolMutationKey() {
  return ['v2', '/v2/watchlists/{watchlist_id}/{symbol}', 'DELETE'] as const
}

export function getDeleteV2WatchlistsWatchlistIdSymbolMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.watchlists>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.watchlists>[0],
  params2: Parameters<ReturnType<typeof client.v2.watchlists>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.watchlists>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.watchlists>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.watchlists>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WatchlistsWatchlistIdSymbolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.watchlists(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2WatchlistsWatchlistIdSymbol<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.watchlists>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.watchlists>[0],
  params2: () => Parameters<ReturnType<typeof client.v2.watchlists>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.watchlists>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v2.watchlists>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v2.watchlists>>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV2WatchlistsWatchlistIdSymbolMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2WatchlistsByNameQueryKey(
  options: Parameters<(typeof client.v2)['watchlists:by_name']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/watchlists:by_name', keyArgs] as const
}

export function getV2WatchlistsByNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v2)['watchlists:by_name']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WatchlistsByNameQueryKey>
  >({
    queryKey: getV2WatchlistsByNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['watchlists:by_name'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2WatchlistsByName<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2WatchlistsByNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['watchlists:by_name']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV2WatchlistsByNameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutV2WatchlistsByNameMutationKey() {
  return ['v2', '/v2/watchlists:by_name', 'PUT'] as const
}

export function getPutV2WatchlistsByNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['watchlists:by_name']['put']>[0]
      options: Parameters<(typeof client.v2)['watchlists:by_name']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2WatchlistsByNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['watchlists:by_name'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV2WatchlistsByName<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['watchlists:by_name']['put']>[0]
            options: Parameters<(typeof client.v2)['watchlists:by_name']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV2WatchlistsByNameMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV2WatchlistsByNameMutationKey() {
  return ['v2', '/v2/watchlists:by_name', 'POST'] as const
}

export function getPostV2WatchlistsByNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['watchlists:by_name']['post']>[0]
      options: Parameters<(typeof client.v2)['watchlists:by_name']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WatchlistsByNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['watchlists:by_name'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2WatchlistsByName<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['watchlists:by_name']['post']>[0]
            options: Parameters<(typeof client.v2)['watchlists:by_name']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV2WatchlistsByNameMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV2WatchlistsByNameMutationKey() {
  return ['v2', '/v2/watchlists:by_name', 'DELETE'] as const
}

export function getDeleteV2WatchlistsByNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v2)['watchlists:by_name']['delete']>[0]
      options: Parameters<(typeof client.v2)['watchlists:by_name']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WatchlistsByNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['watchlists:by_name'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2WatchlistsByName<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.v2)['watchlists:by_name']['delete']>[0]
            options: Parameters<(typeof client.v2)['watchlists:by_name']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV2WatchlistsByNameMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3CalendarMarketQueryKey(
  params: Parameters<typeof client.v3.calendar>[0],
  options?: Parameters<ReturnType<typeof client.v3.calendar>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/calendar/{market}', params, keyArgs] as const
}

export function getV3CalendarMarketQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.calendar>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.calendar>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.calendar>[0],
  options?: Parameters<ReturnType<typeof client.v3.calendar>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.calendar>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3CalendarMarketQueryKey>
  >({
    queryKey: getV3CalendarMarketQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .calendar(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3CalendarMarket<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.calendar>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.calendar>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.calendar>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.calendar>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3CalendarMarketQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.calendar>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3CalendarMarketQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV3ClockQueryKey(options?: Parameters<typeof client.v3.clock.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/clock', keyArgs] as const
}

export function getV3ClockQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.clock.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.clock.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.clock.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3ClockQueryKey>
  >({
    queryKey: getV3ClockQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.clock.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3Clock<
  TData = Extract<Awaited<ReturnType<typeof client.v3.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.clock.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v3.clock.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV3ClockQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.clock.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3ClockQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
