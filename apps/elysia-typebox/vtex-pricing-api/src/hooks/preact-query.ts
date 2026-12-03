import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function usePricingConfig<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.config.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPricingConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPricingConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePricingConfig<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.config.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPricingConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPricingConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePricingMigration<
  TData = Extract<
    Awaited<ReturnType<typeof client.pricing.migration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.migration.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pricing.migration.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPricingMigrationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.migration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPricingMigrationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePricingMigration<
  TData = Extract<
    Awaited<ReturnType<typeof client.pricing.migration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.migration.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pricing.migration.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPricingMigrationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.migration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPricingMigrationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePricingPipelineCatalog<
  TData = Extract<
    Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPipelineCatalogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.pipeline.catalog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPricingPipelineCatalogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePricingPipelineCatalog<
  TData = Extract<
    Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPipelineCatalogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.pipeline.catalog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPricingPipelineCatalogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.pricing.pipeline.catalog>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPipelineCatalogPriceTableIdQueryKey>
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
      ...getPricingPipelineCatalogPriceTableIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePricingPipelineCatalogPriceTableId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPipelineCatalogPriceTableIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPricingPipelineCatalogPriceTableIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePutPricingPipelineCatalogPriceTableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pricing.pipeline.catalog>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.pricing.prices>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPricesItemIdQueryKey>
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
      ...getPricingPricesItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePricingPricesItemId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPricesItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pricing.prices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPricingPricesItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function usePutPricingPricesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  options?: {
    mutation?: Omit<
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

export function useDeletePricingPricesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.pricing.prices>[0],
  params2: Parameters<ReturnType<typeof client.pricing.prices>['computed']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPricesItemIdComputedPriceTableIdQueryKey>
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
      ...getPricingPricesItemIdComputedPriceTableIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePricingPricesItemIdComputedPriceTableId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPricesItemIdComputedPriceTableIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPricingPricesItemIdComputedPriceTableIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.pricing.prices>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPricesItemIdFixedQueryKey>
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
      ...getPricingPricesItemIdFixedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePricingPricesItemIdFixed<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPricesItemIdFixedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pricing.prices>['fixed']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPricingPricesItemIdFixedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.pricing.prices>[0],
  params2: Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPricesItemIdFixedPriceTableIdQueryKey>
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
      ...getPricingPricesItemIdFixedPriceTableIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePricingPricesItemIdFixedPriceTableId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPricingPricesItemIdFixedPriceTableIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPricingPricesItemIdFixedPriceTableIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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

export function usePostPricingPricesItemIdFixedPriceTableId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']
          >[1]
        },
        TOnMutateResult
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

export function useDeletePricingPricesItemIdFixedPriceTableId<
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
  options?: {
    mutation?: Omit<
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

export function usePricingTables<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.tables.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPricingTablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.tables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPricingTablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePricingTables<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.tables.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPricingTablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pricing.tables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPricingTablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
