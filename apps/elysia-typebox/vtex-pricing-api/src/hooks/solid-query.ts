import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { computed } from 'vue'
import { client } from '../lib'

export function getPricingKey() {
  return ['pricing'] as const
}

export function getPricingConfigQueryKey() {
  return ['pricing', '/pricing/config'] as const
}

export function getPricingConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.config.get>>['error'], null>,
>(options: Parameters<typeof client.pricing.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPricingConfigQueryKey>
  >({
    queryKey: getPricingConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pricing.config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPricingConfig<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.config.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPricingConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPricingConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPricingMigrationQueryKey() {
  return ['pricing', '/pricing/migration'] as const
}

export function getPricingMigrationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pricing.migration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.migration.get>>['error'], null>,
>(options: Parameters<typeof client.pricing.migration.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pricing.migration.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPricingMigrationQueryKey>
  >({
    queryKey: getPricingMigrationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pricing.migration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPricingMigration<
  TData = Extract<
    Awaited<ReturnType<typeof client.pricing.migration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.migration.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pricing.migration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPricingMigrationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.migration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPricingMigrationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPricingPipelineCatalogQueryKey() {
  return ['pricing', '/pricing/pipeline/catalog'] as const
}

export function getPricingPipelineCatalogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>['error'], null>,
>(options: Parameters<typeof client.pricing.pipeline.catalog.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPricingPipelineCatalogQueryKey>
  >({
    queryKey: getPricingPipelineCatalogQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pricing.pipeline.catalog.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPricingPipelineCatalog<
  TData = Extract<
    Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPricingPipelineCatalogQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.pipeline.catalog.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPricingPipelineCatalogQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPricingPipelineCatalogPriceTableIdQueryKey(
  params: Parameters<typeof client.pricing.pipeline.catalog>[0],
) {
  return ['pricing', '/pricing/pipeline/catalog/{priceTableId}', params] as const
}

export function getPricingPipelineCatalogPriceTableIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.pipeline.catalog>[0],
  options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPricingPipelineCatalogPriceTableIdQueryKey>
  >({
    queryKey: getPricingPipelineCatalogPriceTableIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pricing.pipeline
        .catalog(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPricingPipelineCatalogPriceTableId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pricing.pipeline.catalog>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPricingPipelineCatalogPriceTableIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPricingPipelineCatalogPriceTableIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.pricing.pipeline.catalog>[0]) {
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
      const { data, error } = await client.pricing.pipeline.catalog(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPricingPipelineCatalogPriceTableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.pricing.pipeline.catalog>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPricingPipelineCatalogPriceTableIdMutationOptions<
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

export function getPricingPricesItemIdQueryKey(
  params: Parameters<typeof client.pricing.prices>[0],
) {
  return ['pricing', '/pricing/prices/{itemId}', params] as const
}

export function getPricingPricesItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  options: Parameters<ReturnType<typeof client.pricing.prices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPricingPricesItemIdQueryKey>
  >({
    queryKey: getPricingPricesItemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pricing
        .prices(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPricingPricesItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pricing.prices>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPricingPricesItemIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pricing.prices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPricingPricesItemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.pricing.prices>[0]) {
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
      const { data, error } = await client.pricing.prices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPricingPricesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.pricing.prices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPricingPricesItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.pricing.prices>[0]) {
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
      const { data, error } = await client.pricing.prices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePricingPricesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.pricing.prices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePricingPricesItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPricingPricesItemIdComputedPriceTableIdQueryKey(
  params: Parameters<typeof client.pricing.prices>[0],
  params2: Parameters<ReturnType<typeof client.pricing.prices>['computed']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'pricing',
    '/pricing/prices/{itemId}/computed/{priceTableId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getPricingPricesItemIdComputedPriceTableIdQueryOptions<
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
  params: Parameters<typeof client.pricing.prices>[0],
  params2: Parameters<ReturnType<typeof client.pricing.prices>['computed']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPricingPricesItemIdComputedPriceTableIdQueryKey>
  >({
    queryKey: getPricingPricesItemIdComputedPriceTableIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pricing
        .prices(params)
        .computed(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPricingPricesItemIdComputedPriceTableId<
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
  params: () => Parameters<typeof client.pricing.prices>[0],
  params2: () => Parameters<ReturnType<typeof client.pricing.prices>['computed']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPricingPricesItemIdComputedPriceTableIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPricingPricesItemIdComputedPriceTableIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPricingPricesItemIdFixedQueryKey(
  params: Parameters<typeof client.pricing.prices>[0],
) {
  return ['pricing', '/pricing/prices/{itemId}/fixed', params] as const
}

export function getPricingPricesItemIdFixedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  options: Parameters<ReturnType<typeof client.pricing.prices>['fixed']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPricingPricesItemIdFixedQueryKey>
  >({
    queryKey: getPricingPricesItemIdFixedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pricing
        .prices(params)
        .fixed.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPricingPricesItemIdFixed<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pricing.prices>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPricingPricesItemIdFixedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pricing.prices>['fixed']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPricingPricesItemIdFixedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPricingPricesItemIdFixedPriceTableIdQueryKey(
  params: Parameters<typeof client.pricing.prices>[0],
  params2: Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0],
) {
  return ['pricing', '/pricing/prices/{itemId}/fixed/{priceTableId}', params, params2] as const
}

export function getPricingPricesItemIdFixedPriceTableIdQueryOptions<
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
  params: Parameters<typeof client.pricing.prices>[0],
  params2: Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPricingPricesItemIdFixedPriceTableIdQueryKey>
  >({
    queryKey: getPricingPricesItemIdFixedPriceTableIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pricing
        .prices(params)
        .fixed(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPricingPricesItemIdFixedPriceTableId<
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
  params: () => Parameters<typeof client.pricing.prices>[0],
  params2: () => Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPricingPricesItemIdFixedPriceTableIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPricingPricesItemIdFixedPriceTableIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.pricing.prices>[0],
  params2: Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0],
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
      const { data, error } = await client.pricing.prices(params).fixed(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPricingPricesItemIdFixedPriceTableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.pricing.prices>[0],
  params2: () => Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPricingPricesItemIdFixedPriceTableIdMutationOptions<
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
  params: Parameters<typeof client.pricing.prices>[0],
  params2: Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0],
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
        .prices(params)
        .fixed(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePricingPricesItemIdFixedPriceTableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.pricing.prices>[0],
  params2: () => Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePricingPricesItemIdFixedPriceTableIdMutationOptions<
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

export function getPricingTablesQueryKey() {
  return ['pricing', '/pricing/tables'] as const
}

export function getPricingTablesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.tables.get>>['error'], null>,
>(options: Parameters<typeof client.pricing.tables.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPricingTablesQueryKey>
  >({
    queryKey: getPricingTablesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pricing.tables.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPricingTables<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.tables.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPricingTablesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.tables.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPricingTablesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
