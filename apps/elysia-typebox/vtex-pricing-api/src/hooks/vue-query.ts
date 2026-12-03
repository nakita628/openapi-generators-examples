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

export function getPricingKey() {
  return ['pricing'] as const
}

export function getPricingConfigQueryKey() {
  return ['pricing', '/pricing/config'] as const
}

export function getPricingConfigQueryOptions(
  options: Parameters<typeof client.pricing.config.get>[0],
) {
  return {
    queryKey: getPricingConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pricing.config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePricingConfig<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.config.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
          ReturnType<typeof getPricingConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPricingConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pricing.config.get({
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

export function getPricingMigrationQueryKey() {
  return ['pricing', '/pricing/migration'] as const
}

export function getPricingMigrationQueryOptions(
  options: Parameters<typeof client.pricing.migration.get>[0],
) {
  return {
    queryKey: getPricingMigrationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pricing.migration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePricingMigration<
  TData = Extract<
    Awaited<ReturnType<typeof client.pricing.migration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.migration.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pricing.migration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pricing.migration.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPricingMigrationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.migration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPricingMigrationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pricing.migration.get({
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

export function getPricingPipelineCatalogQueryKey() {
  return ['pricing', '/pricing/pipeline/catalog'] as const
}

export function getPricingPipelineCatalogQueryOptions(
  options: Parameters<typeof client.pricing.pipeline.catalog.get>[0],
) {
  return {
    queryKey: getPricingPipelineCatalogQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pricing.pipeline.catalog.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePricingPipelineCatalog<
  TData = Extract<
    Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPricingPipelineCatalogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.pipeline.catalog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPricingPipelineCatalogQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pricing.pipeline.catalog.get({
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

export function getPricingPipelineCatalogPriceTableIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.pipeline.catalog>[0]>,
) {
  return ['pricing', '/pricing/pipeline/catalog/{priceTableId}', toValue(params)] as const
}

export function getPricingPipelineCatalogPriceTableIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.pipeline.catalog>[0]>,
  options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['get']>[0],
) {
  return {
    queryKey: computed(() => getPricingPipelineCatalogPriceTableIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pricing.pipeline
        .catalog(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePricingPipelineCatalogPriceTableId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.pipeline.catalog>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPricingPipelineCatalogPriceTableIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPricingPipelineCatalogPriceTableIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pricing.pipeline
          .catalog(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPricingPipelineCatalogPriceTableIdMutationKey() {
  return ['pricing', '/pricing/pipeline/catalog/{priceTableId}', 'PUT'] as const
}

export function getPutPricingPipelineCatalogPriceTableIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.pricing.pipeline.catalog>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['put']>[0]
      options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPricingPipelineCatalogPriceTableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing.pipeline
        .catalog(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPricingPipelineCatalogPriceTableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.pipeline.catalog>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['put']>[0]
            options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['put']>[1]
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
  const mutationDefaults = getPutPricingPipelineCatalogPriceTableIdMutationOptions<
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

export function getPricingPricesItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
) {
  return ['pricing', '/pricing/prices/{itemId}', toValue(params)] as const
}

export function getPricingPricesItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  options: Parameters<ReturnType<typeof client.pricing.prices>['get']>[0],
) {
  return {
    queryKey: computed(() => getPricingPricesItemIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pricing
        .prices(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePricingPricesItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPricingPricesItemIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pricing.prices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPricingPricesItemIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pricing
          .prices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPricingPricesItemIdMutationKey() {
  return ['pricing', '/pricing/prices/{itemId}', 'PUT'] as const
}

export function getPutPricingPricesItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pricing.prices>['put']>[0]
      options: Parameters<ReturnType<typeof client.pricing.prices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPricingPricesItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing.prices(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPricingPricesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.pricing.prices>['put']>[0]
            options: Parameters<ReturnType<typeof client.pricing.prices>['put']>[1]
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
  const mutationDefaults = getPutPricingPricesItemIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePricingPricesItemIdMutationKey() {
  return ['pricing', '/pricing/prices/{itemId}', 'DELETE'] as const
}

export function getDeletePricingPricesItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pricing.prices>['delete']>[0]
      options: Parameters<ReturnType<typeof client.pricing.prices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePricingPricesItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing.prices(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePricingPricesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.pricing.prices>['delete']>[0]
            options: Parameters<ReturnType<typeof client.pricing.prices>['delete']>[1]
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
  const mutationDefaults = getDeletePricingPricesItemIdMutationOptions<TError, TOnMutateResult>(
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

export function getPricingPricesItemIdComputedPriceTableIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pricing.prices>['computed']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'pricing',
    '/pricing/prices/{itemId}/computed/{priceTableId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getPricingPricesItemIdComputedPriceTableIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pricing.prices>['computed']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getPricingPricesItemIdComputedPriceTableIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pricing
        .prices(toValue(params))
        .computed(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePricingPricesItemIdComputedPriceTableId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pricing.prices>['computed']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPricingPricesItemIdComputedPriceTableIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPricingPricesItemIdComputedPriceTableIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pricing
          .prices(toValue(params))
          .computed(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPricingPricesItemIdFixedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
) {
  return ['pricing', '/pricing/prices/{itemId}/fixed', toValue(params)] as const
}

export function getPricingPricesItemIdFixedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  options: Parameters<ReturnType<typeof client.pricing.prices>['fixed']['get']>[0],
) {
  return {
    queryKey: computed(() => getPricingPricesItemIdFixedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pricing
        .prices(toValue(params))
        .fixed.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePricingPricesItemIdFixed<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPricingPricesItemIdFixedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pricing.prices>['fixed']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPricingPricesItemIdFixedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pricing
          .prices(toValue(params))
          .fixed.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPricingPricesItemIdFixedPriceTableIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0]>,
) {
  return [
    'pricing',
    '/pricing/prices/{itemId}/fixed/{priceTableId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPricingPricesItemIdFixedPriceTableIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPricingPricesItemIdFixedPriceTableIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pricing
        .prices(toValue(params))
        .fixed(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePricingPricesItemIdFixedPriceTableId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPricingPricesItemIdFixedPriceTableIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPricingPricesItemIdFixedPriceTableIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pricing
          .prices(toValue(params))
          .fixed(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPricingPricesItemIdFixedPriceTableIdMutationKey() {
  return ['pricing', '/pricing/prices/{itemId}/fixed/{priceTableId}', 'POST'] as const
}

export function getPostPricingPricesItemIdFixedPriceTableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPricingPricesItemIdFixedPriceTableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing
        .prices(toValue(params))
        .fixed(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPricingPricesItemIdFixedPriceTableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']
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
  const mutationDefaults = getPostPricingPricesItemIdFixedPriceTableIdMutationOptions<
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

export function getDeletePricingPricesItemIdFixedPriceTableIdMutationKey() {
  return ['pricing', '/pricing/prices/{itemId}/fixed/{priceTableId}', 'DELETE'] as const
}

export function getDeletePricingPricesItemIdFixedPriceTableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePricingPricesItemIdFixedPriceTableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pricing
        .prices(toValue(params))
        .fixed(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePricingPricesItemIdFixedPriceTableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pricing.prices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']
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
  const mutationDefaults = getDeletePricingPricesItemIdFixedPriceTableIdMutationOptions<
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

export function getPricingTablesQueryKey() {
  return ['pricing', '/pricing/tables'] as const
}

export function getPricingTablesQueryOptions(
  options: Parameters<typeof client.pricing.tables.get>[0],
) {
  return {
    queryKey: getPricingTablesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pricing.tables.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePricingTables<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.tables.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
          ReturnType<typeof getPricingTablesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.tables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPricingTablesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pricing.tables.get({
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
