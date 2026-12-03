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

export function getV1LocatesQueryOptions(options?: Parameters<typeof client.v1.locates.get>[0]) {
  return {
    queryKey: getV1LocatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.locates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Locates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.locates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.locates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.locates.get>>, { error: null }>['data'],
          ReturnType<typeof getV1LocatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.locates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1LocatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.locates.get({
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

export function usePostV1Locates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.locates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.locates.post>[0]
            options?: Parameters<typeof client.v1.locates.post>[1]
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
  const mutationDefaults = getPostV1LocatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1LocatesLocateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.locates>[0]>,
) {
  return ['v1', '/v1/locates/{locate_id}', toValue(params)] as const
}

export function getV1LocatesLocateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.locates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.locates>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LocatesLocateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .locates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1LocatesLocateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.locates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.locates>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.locates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.locates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.locates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LocatesLocateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.locates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1LocatesLocateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .locates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1LocatesQuotesQueryKey(
  options: Parameters<typeof client.v1.locates.quotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/locates/quotes', keyArgs] as const
}

export function getV1LocatesQuotesQueryOptions(
  options: Parameters<typeof client.v1.locates.quotes.get>[0],
) {
  return {
    queryKey: getV1LocatesQuotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.locates.quotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1LocatesQuotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.locates.quotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locates.quotes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.locates.quotes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.locates.quotes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LocatesQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.locates.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1LocatesQuotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.locates.quotes.get({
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

export function getV2beta1EventsActivitiesQueryKey(
  options?: Parameters<typeof client.v2beta1.events.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/events/activities', keyArgs] as const
}

export function getV2beta1EventsActivitiesQueryOptions(
  options?: Parameters<typeof client.v2beta1.events.activities.get>[0],
) {
  return {
    queryKey: getV2beta1EventsActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1.events.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2beta1EventsActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1EventsActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2beta1.events.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2beta1EventsActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1.events.activities.get({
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

export function getV2AccountQueryKey() {
  return ['v2', '/v2/account'] as const
}

export function getV2AccountQueryOptions(options?: Parameters<typeof client.v2.account.get>[0]) {
  return {
    queryKey: getV2AccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Account<
  TData = Extract<Awaited<ReturnType<typeof client.v2.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.account.get>>, { error: null }>['data'],
          ReturnType<typeof getV2AccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.account.get({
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

export function getV2AccountActivitiesQueryKey(
  options?: Parameters<typeof client.v2.account.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/account/activities', keyArgs] as const
}

export function getV2AccountActivitiesQueryOptions(
  options?: Parameters<typeof client.v2.account.activities.get>[0],
) {
  return {
    queryKey: getV2AccountActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.account.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AccountActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.account.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.account.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.account.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.account.activities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AccountActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.account.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AccountActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.account.activities.get({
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

export function getV2AccountActivitiesActivityTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.account.activities>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.account.activities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/account/activities/{activity_type}', toValue(params), keyArgs] as const
}

export function getV2AccountActivitiesActivityTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.account.activities>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.account.activities>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AccountActivitiesActivityTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.account
        .activities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AccountActivitiesActivityType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.account.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.account.activities>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.account.activities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.account.activities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.account.activities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AccountActivitiesActivityTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.account.activities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AccountActivitiesActivityTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.account
          .activities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AccountConfigurationsQueryKey() {
  return ['v2', '/v2/account/configurations'] as const
}

export function getV2AccountConfigurationsQueryOptions(
  options?: Parameters<typeof client.v2.account.configurations.get>[0],
) {
  return {
    queryKey: getV2AccountConfigurationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.account.configurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AccountConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.account.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.account.configurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.account.configurations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.account.configurations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AccountConfigurationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.account.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AccountConfigurationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.account.configurations.get({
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

export function usePatchV2AccountConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.account.configurations.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2AccountConfigurationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AccountPortfolioHistoryQueryKey(
  options?: Parameters<typeof client.v2.account.portfolio.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/account/portfolio/history', keyArgs] as const
}

export function getV2AccountPortfolioHistoryQueryOptions(
  options?: Parameters<typeof client.v2.account.portfolio.history.get>[0],
) {
  return {
    queryKey: getV2AccountPortfolioHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.account.portfolio.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AccountPortfolioHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.account.portfolio.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.account.portfolio.history.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.account.portfolio.history.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.account.portfolio.history.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AccountPortfolioHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.account.portfolio.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AccountPortfolioHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.account.portfolio.history.get({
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

export function getV2AssetsQueryKey(options?: Parameters<typeof client.v2.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/assets', keyArgs] as const
}

export function getV2AssetsQueryOptions(options?: Parameters<typeof client.v2.assets.get>[0]) {
  return {
    queryKey: getV2AssetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Assets<
  TData = Extract<Awaited<ReturnType<typeof client.v2.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.assets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.assets.get>>, { error: null }>['data'],
          ReturnType<typeof getV2AssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AssetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.assets.get({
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

export function getV2AssetsSymbolOrAssetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.assets>[0]>,
) {
  return ['v2', '/v2/assets/{symbol_or_asset_id}', toValue(params)] as const
}

export function getV2AssetsSymbolOrAssetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.assets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AssetsSymbolOrAssetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .assets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AssetsSymbolOrAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.assets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.assets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AssetsSymbolOrAssetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AssetsSymbolOrAssetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .assets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CalendarQueryKey(options?: Parameters<typeof client.v2.calendar.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendar', keyArgs] as const
}

export function getV2CalendarQueryOptions(options?: Parameters<typeof client.v2.calendar.get>[0]) {
  return {
    queryKey: getV2CalendarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Calendar<
  TData = Extract<Awaited<ReturnType<typeof client.v2.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.calendar.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.calendar.get>>, { error: null }>['data'],
          ReturnType<typeof getV2CalendarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CalendarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.calendar.get({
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

export function getV2ClockQueryKey() {
  return ['v2', '/v2/clock'] as const
}

export function getV2ClockQueryOptions(options?: Parameters<typeof client.v2.clock.get>[0]) {
  return {
    queryKey: getV2ClockQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.clock.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Clock<
  TData = Extract<Awaited<ReturnType<typeof client.v2.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.clock.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.clock.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.clock.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ClockQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.clock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ClockQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.clock.get({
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

export function getV2CorporateActionsAnnouncementsQueryKey(
  options: Parameters<typeof client.v2.corporate_actions.announcements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/corporate_actions/announcements', keyArgs] as const
}

export function getV2CorporateActionsAnnouncementsQueryOptions(
  options: Parameters<typeof client.v2.corporate_actions.announcements.get>[0],
) {
  return {
    queryKey: getV2CorporateActionsAnnouncementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.corporate_actions.announcements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CorporateActionsAnnouncements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.corporate_actions.announcements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.corporate_actions.announcements.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.corporate_actions.announcements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.corporate_actions.announcements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CorporateActionsAnnouncementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.corporate_actions.announcements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CorporateActionsAnnouncementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.corporate_actions.announcements.get({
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

export function getV2CorporateActionsAnnouncementsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.corporate_actions.announcements>[0]>,
) {
  return ['v2', '/v2/corporate_actions/announcements/{id}', toValue(params)] as const
}

export function getV2CorporateActionsAnnouncementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.corporate_actions.announcements>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CorporateActionsAnnouncementsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.corporate_actions
        .announcements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CorporateActionsAnnouncementsId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.corporate_actions.announcements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CorporateActionsAnnouncementsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.corporate_actions.announcements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2CorporateActionsAnnouncementsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.corporate_actions
          .announcements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2OptionsContractsQueryKey(
  options?: Parameters<typeof client.v2.options.contracts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/options/contracts', keyArgs] as const
}

export function getV2OptionsContractsQueryOptions(
  options?: Parameters<typeof client.v2.options.contracts.get>[0],
) {
  return {
    queryKey: getV2OptionsContractsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.options.contracts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2OptionsContracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.options.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.options.contracts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.options.contracts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.options.contracts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2OptionsContractsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.options.contracts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2OptionsContractsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.options.contracts.get({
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

export function getV2OptionsContractsSymbolOrIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.options.contracts>[0]>,
) {
  return ['v2', '/v2/options/contracts/{symbol_or_id}', toValue(params)] as const
}

export function getV2OptionsContractsSymbolOrIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.options.contracts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.options.contracts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2OptionsContractsSymbolOrIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.options
        .contracts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2OptionsContractsSymbolOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.options.contracts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.options.contracts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.options.contracts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.options.contracts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.options.contracts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2OptionsContractsSymbolOrIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.options.contracts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2OptionsContractsSymbolOrIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.options
          .contracts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2OrdersQueryKey(options?: Parameters<typeof client.v2.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/orders', keyArgs] as const
}

export function getV2OrdersQueryOptions(options?: Parameters<typeof client.v2.orders.get>[0]) {
  return {
    queryKey: getV2OrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Orders<
  TData = Extract<Awaited<ReturnType<typeof client.v2.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.orders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.orders.get>>, { error: null }>['data'],
          ReturnType<typeof getV2OrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2OrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.orders.get({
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

export function usePostV2Orders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.orders.post>[0]
            options?: Parameters<typeof client.v2.orders.post>[1]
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
  const mutationDefaults = getPostV2OrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteV2Orders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.orders.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.orders.delete>[0]
            options?: Parameters<typeof client.v2.orders.delete>[1]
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
  const mutationDefaults = getDeleteV2OrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2OrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/orders/{order_id}', toValue(params), keyArgs] as const
}

export function getV2OrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2OrdersOrderIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2OrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2OrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2OrdersOrderIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>) {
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
      const { data, error } = await client.v2.orders(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2OrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2OrdersOrderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>) {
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
      const { data, error } = await client.v2.orders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2OrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2OrdersOrderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2OrdersByClientOrderIdQueryKey(
  options: Parameters<(typeof client.v2)['orders:by_client_order_id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/orders:by_client_order_id', keyArgs] as const
}

export function getV2OrdersByClientOrderIdQueryOptions(
  options: Parameters<(typeof client.v2)['orders:by_client_order_id']['get']>[0],
) {
  return {
    queryKey: getV2OrdersByClientOrderIdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['orders:by_client_order_id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2OrdersByClientOrderId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['orders:by_client_order_id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['orders:by_client_order_id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['orders:by_client_order_id']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['orders:by_client_order_id']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2OrdersByClientOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['orders:by_client_order_id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2OrdersByClientOrderIdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['orders:by_client_order_id'].get({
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

export function getV2PositionsQueryKey() {
  return ['v2', '/v2/positions'] as const
}

export function getV2PositionsQueryOptions(
  options?: Parameters<typeof client.v2.positions.get>[0],
) {
  return {
    queryKey: getV2PositionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.positions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Positions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.positions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.positions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.positions.get>>, { error: null }>['data'],
          ReturnType<typeof getV2PositionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2PositionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.positions.get({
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

export function useDeleteV2Positions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.positions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.positions.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.positions.delete>[0]
            options?: Parameters<typeof client.v2.positions.delete>[1]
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
  const mutationDefaults = getDeleteV2PositionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PositionsSymbolOrAssetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.positions>[0]>,
) {
  return ['v2', '/v2/positions/{symbol_or_asset_id}', toValue(params)] as const
}

export function getV2PositionsSymbolOrAssetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.positions>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.positions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PositionsSymbolOrAssetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .positions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PositionsSymbolOrAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.positions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.positions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.positions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PositionsSymbolOrAssetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.positions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PositionsSymbolOrAssetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .positions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.positions>[0]>) {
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
      const { data, error } = await client.v2.positions(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2PositionsSymbolOrAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.positions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2PositionsSymbolOrAssetIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.positions>[0]>) {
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
        .positions(toValue(params))
        ['do-not-exercise'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PositionsSymbolOrContractIdDoNotExercise<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['do-not-exercise']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.positions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PositionsSymbolOrContractIdDoNotExerciseMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.positions>[0]>) {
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
      const { data, error } = await client.v2
        .positions(toValue(params))
        .exercise.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PositionsSymbolOrContractIdExercise<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.positions>['exercise']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.positions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PositionsSymbolOrContractIdExerciseMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostV2TokenizationMint<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tokenization.mint.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TokenizationMintMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TokenizationRequestsQueryKey(
  options?: Parameters<typeof client.v2.tokenization.requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/tokenization/requests', keyArgs] as const
}

export function getV2TokenizationRequestsQueryOptions(
  options?: Parameters<typeof client.v2.tokenization.requests.get>[0],
) {
  return {
    queryKey: getV2TokenizationRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.tokenization.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2TokenizationRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.tokenization.requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tokenization.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.tokenization.requests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.tokenization.requests.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TokenizationRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.tokenization.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TokenizationRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.tokenization.requests.get({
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

export function getV2TokenizationRequestsTokenizationRequestIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tokenization.requests>[0]>,
) {
  return ['v2', '/v2/tokenization/requests/{tokenization_request_id}', toValue(params)] as const
}

export function getV2TokenizationRequestsTokenizationRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tokenization.requests>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.tokenization.requests>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TokenizationRequestsTokenizationRequestIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.tokenization
        .requests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TokenizationRequestsTokenizationRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tokenization.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.tokenization.requests>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tokenization.requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.tokenization.requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.tokenization.requests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TokenizationRequestsTokenizationRequestIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.tokenization.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2TokenizationRequestsTokenizationRequestIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.tokenization
          .requests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2TokenizationRequestsByClientRequestIdQueryKey(
  options: Parameters<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/tokenization/requests:by_client_request_id', keyArgs] as const
}

export function getV2TokenizationRequestsByClientRequestIdQueryOptions(
  options: Parameters<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>[0],
) {
  return {
    queryKey: getV2TokenizationRequestsByClientRequestIdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.tokenization['requests:by_client_request_id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2TokenizationRequestsByClientRequestId<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TokenizationRequestsByClientRequestIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.tokenization)['requests:by_client_request_id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TokenizationRequestsByClientRequestIdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.tokenization['requests:by_client_request_id'].get({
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

export function getV2WalletsQueryKey() {
  return ['v2', '/v2/wallets'] as const
}

export function getV2WalletsQueryOptions(options?: Parameters<typeof client.v2.wallets.get>[0]) {
  return {
    queryKey: getV2WalletsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.wallets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Wallets<
  TData = Extract<Awaited<ReturnType<typeof client.v2.wallets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.wallets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.wallets.get>>, { error: null }>['data'],
          ReturnType<typeof getV2WalletsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.wallets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WalletsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.wallets.get({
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

export function getV2WalletsFeesEstimateQueryKey(
  options?: Parameters<typeof client.v2.wallets.fees.estimate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/wallets/fees/estimate', keyArgs] as const
}

export function getV2WalletsFeesEstimateQueryOptions(
  options?: Parameters<typeof client.v2.wallets.fees.estimate.get>[0],
) {
  return {
    queryKey: getV2WalletsFeesEstimateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.wallets.fees.estimate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2WalletsFeesEstimate<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.wallets.fees.estimate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.fees.estimate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.wallets.fees.estimate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.wallets.fees.estimate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WalletsFeesEstimateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.wallets.fees.estimate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WalletsFeesEstimateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.wallets.fees.estimate.get({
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

export function getV2WalletsTransfersQueryKey() {
  return ['v2', '/v2/wallets/transfers'] as const
}

export function getV2WalletsTransfersQueryOptions(
  options?: Parameters<typeof client.v2.wallets.transfers.get>[0],
) {
  return {
    queryKey: getV2WalletsTransfersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.wallets.transfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2WalletsTransfers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.wallets.transfers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.wallets.transfers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.wallets.transfers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WalletsTransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.wallets.transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WalletsTransfersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.wallets.transfers.get({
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

export function getV2WalletsTransfersTransferIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.wallets.transfers>[0]>,
) {
  return ['v2', '/v2/wallets/transfers/{transfer_id}', toValue(params)] as const
}

export function getV2WalletsTransfersTransferIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.wallets.transfers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.wallets.transfers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2WalletsTransfersTransferIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.wallets
        .transfers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2WalletsTransfersTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.wallets.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.wallets.transfers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.wallets.transfers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.wallets.transfers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.wallets.transfers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WalletsTransfersTransferIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.wallets.transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2WalletsTransfersTransferIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.wallets
          .transfers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2WalletsTravelRuleVaspsQueryKey(
  options?: Parameters<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/wallets/travel-rule/vasps', keyArgs] as const
}

export function getV2WalletsTravelRuleVaspsQueryOptions(
  options?: Parameters<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>[0],
) {
  return {
    queryKey: getV2WalletsTravelRuleVaspsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.wallets['travel-rule'].vasps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2WalletsTravelRuleVasps<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WalletsTravelRuleVaspsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.wallets)['travel-rule']['vasps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WalletsTravelRuleVaspsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.wallets['travel-rule'].vasps.get({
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

export function getV2WalletsWhitelistsQueryKey() {
  return ['v2', '/v2/wallets/whitelists'] as const
}

export function getV2WalletsWhitelistsQueryOptions(
  options?: Parameters<typeof client.v2.wallets.whitelists.get>[0],
) {
  return {
    queryKey: getV2WalletsWhitelistsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.wallets.whitelists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2WalletsWhitelists<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.wallets.whitelists.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.whitelists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.wallets.whitelists.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.wallets.whitelists.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WalletsWhitelistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.wallets.whitelists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WalletsWhitelistsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.wallets.whitelists.get({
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

export function usePostV2WalletsWhitelists<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.wallets.whitelists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2WalletsWhitelistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.wallets.whitelists>[0]>) {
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
      const { data, error } = await client.v2.wallets
        .whitelists(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WalletsWhitelistsWhitelistedAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.wallets.whitelists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.wallets.whitelists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2WalletsWhitelistsWhitelistedAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.wallets.whitelists>[0]>) {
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
        .whitelists(toValue(params))
        ['travel-rule-info'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.wallets.whitelists>['travel-rule-info']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.wallets.whitelists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WatchlistsQueryKey() {
  return ['v2', '/v2/watchlists'] as const
}

export function getV2WatchlistsQueryOptions(
  options?: Parameters<typeof client.v2.watchlists.get>[0],
) {
  return {
    queryKey: getV2WatchlistsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.watchlists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Watchlists<
  TData = Extract<Awaited<ReturnType<typeof client.v2.watchlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.watchlists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.watchlists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.watchlists.get>>, { error: null }>['data'],
          ReturnType<typeof getV2WatchlistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.watchlists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WatchlistsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.watchlists.get({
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

export function usePostV2Watchlists<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.watchlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.watchlists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.watchlists.post>[0]
            options?: Parameters<typeof client.v2.watchlists.post>[1]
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
  const mutationDefaults = getPostV2WatchlistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WatchlistsWatchlistIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.watchlists>[0]>,
) {
  return ['v2', '/v2/watchlists/{watchlist_id}', toValue(params)] as const
}

export function getV2WatchlistsWatchlistIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.watchlists>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.watchlists>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2WatchlistsWatchlistIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .watchlists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2WatchlistsWatchlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.watchlists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WatchlistsWatchlistIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.watchlists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2WatchlistsWatchlistIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .watchlists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.watchlists>[0]>) {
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
      const { data, error } = await client.v2.watchlists(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2WatchlistsWatchlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.watchlists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2WatchlistsWatchlistIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.watchlists>[0]>) {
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
      const { data, error } = await client.v2.watchlists(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WatchlistsWatchlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.watchlists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2WatchlistsWatchlistIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.watchlists>[0]>) {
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
      const { data, error } = await client.v2.watchlists(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WatchlistsWatchlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.watchlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.watchlists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2WatchlistsWatchlistIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.watchlists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.watchlists>>[0]>,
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
      const { data, error } = await client.v2
        .watchlists(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WatchlistsWatchlistIdSymbol<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.watchlists>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.watchlists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.watchlists>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2WatchlistsWatchlistIdSymbolMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WatchlistsByNameQueryKey(
  options: Parameters<(typeof client.v2)['watchlists:by_name']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/watchlists:by_name', keyArgs] as const
}

export function getV2WatchlistsByNameQueryOptions(
  options: Parameters<(typeof client.v2)['watchlists:by_name']['get']>[0],
) {
  return {
    queryKey: getV2WatchlistsByNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['watchlists:by_name'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2WatchlistsByName<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WatchlistsByNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['watchlists:by_name']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WatchlistsByNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['watchlists:by_name'].get({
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

export function usePutV2WatchlistsByName<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2WatchlistsByNameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostV2WatchlistsByName<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2WatchlistsByNameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteV2WatchlistsByName<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['watchlists:by_name']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2WatchlistsByNameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3CalendarMarketQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.calendar>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.calendar>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/calendar/{market}', toValue(params), keyArgs] as const
}

export function getV3CalendarMarketQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.calendar>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.calendar>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3CalendarMarketQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .calendar(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3CalendarMarket<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.calendar>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.calendar>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.calendar>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.calendar>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.calendar>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3CalendarMarketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.calendar>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3CalendarMarketQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .calendar(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ClockQueryKey(options?: Parameters<typeof client.v3.clock.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/clock', keyArgs] as const
}

export function getV3ClockQueryOptions(options?: Parameters<typeof client.v3.clock.get>[0]) {
  return {
    queryKey: getV3ClockQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.clock.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Clock<
  TData = Extract<Awaited<ReturnType<typeof client.v3.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.clock.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.clock.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.clock.get>>, { error: null }>['data'],
          ReturnType<typeof getV3ClockQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.clock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3ClockQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.clock.get({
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
