import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getPricingKey() {
  return ['pricing'] as const
}

export function getGetPricingConfigKey() {
  return ['pricing', '/pricing/config'] as const
}

export function useGetPricingConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.config.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pricing.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPricingConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPricingConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.config.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pricing.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPricingConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.pricing.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPricingMigrationKey() {
  return ['pricing', '/pricing/migration'] as const
}

export function useGetPricingMigration<
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.migration.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pricing.migration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pricing.migration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPricingMigrationKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.pricing.migration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.migration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPricingMigration<
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.migration.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pricing.migration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pricing.migration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPricingMigrationKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.pricing.migration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.migration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPricingPipelineCatalogKey() {
  return ['pricing', '/pricing/pipeline/catalog'] as const
}

export function useGetPricingPipelineCatalog<
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pricing.pipeline.catalog.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPipelineCatalogKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.pipeline.catalog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPricingPipelineCatalog<
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pricing.pipeline.catalog.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPipelineCatalogKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pricing.pipeline.catalog.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.pipeline.catalog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPricingPipelineCatalogPriceTableIdKey(
  params: Parameters<typeof client.pricing.pipeline.catalog>[0],
) {
  return ['pricing', '/pricing/pipeline/catalog/{priceTableId}', params] as const
}

export function useGetPricingPipelineCatalogPriceTableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.pipeline.catalog>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPipelineCatalogPriceTableIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.pipeline.catalog(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPricingPipelineCatalogPriceTableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.pipeline.catalog>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPipelineCatalogPriceTableIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.pipeline.catalog(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPricingPipelineCatalogPriceTableIdKey() {
  return ['pricing', '/pricing/pipeline/catalog/{priceTableId}', 'PUT'] as const
}

export function usePutPricingPipelineCatalogPriceTableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.pipeline.catalog>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['put']>[0]
        options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPricingPipelineCatalogPriceTableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.pipeline.catalog>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['put']>[0]
        options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['put']>[0]
            options: Parameters<ReturnType<typeof client.pricing.pipeline.catalog>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing.pipeline
          .catalog(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPricingPricesItemIdKey(params: Parameters<typeof client.pricing.prices>[0]) {
  return ['pricing', '/pricing/prices/{itemId}', params] as const
}

export function useGetPricingPricesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.pricing.prices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPricesItemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.prices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPricingPricesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.pricing.prices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPricesItemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.prices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPricingPricesItemIdKey() {
  return ['pricing', '/pricing/prices/{itemId}', 'PUT'] as const
}

export function usePutPricingPricesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pricing.prices>['put']>[0]
        options: Parameters<ReturnType<typeof client.pricing.prices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPricingPricesItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pricing.prices>['put']>[0]
        options: Parameters<ReturnType<typeof client.pricing.prices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.pricing.prices>['put']>[0]
            options: Parameters<ReturnType<typeof client.pricing.prices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing.prices(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePricingPricesItemIdKey() {
  return ['pricing', '/pricing/prices/{itemId}', 'DELETE'] as const
}

export function useDeletePricingPricesItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.pricing.prices>['delete']>[0]
        options: Parameters<ReturnType<typeof client.pricing.prices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePricingPricesItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.pricing.prices>['delete']>[0]
        options: Parameters<ReturnType<typeof client.pricing.prices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.pricing.prices>['delete']>[0]
            options: Parameters<ReturnType<typeof client.pricing.prices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing.prices(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPricingPricesItemIdComputedPriceTableIdKey(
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

export function useGetPricingPricesItemIdComputedPriceTableId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPricesItemIdComputedPriceTableIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing
          .prices(params)
          .computed(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPricingPricesItemIdComputedPriceTableId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPricesItemIdComputedPriceTableIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['computed']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing
          .prices(params)
          .computed(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPricingPricesItemIdFixedKey(
  params: Parameters<typeof client.pricing.prices>[0],
) {
  return ['pricing', '/pricing/prices/{itemId}/fixed', params] as const
}

export function useGetPricingPricesItemIdFixed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.pricing.prices>['fixed']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPricesItemIdFixedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.prices(params).fixed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPricingPricesItemIdFixed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.pricing.prices>['fixed']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPricesItemIdFixedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.prices(params).fixed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPricingPricesItemIdFixedPriceTableIdKey(
  params: Parameters<typeof client.pricing.prices>[0],
  params2: Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0],
) {
  return ['pricing', '/pricing/prices/{itemId}/fixed/{priceTableId}', params, params2] as const
}

export function useGetPricingPricesItemIdFixedPriceTableId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPricesItemIdFixedPriceTableIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing
          .prices(params)
          .fixed(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPricingPricesItemIdFixedPriceTableId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPricingPricesItemIdFixedPriceTableIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing
          .prices(params)
          .fixed(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPricingPricesItemIdFixedPriceTableIdKey() {
  return ['pricing', '/pricing/prices/{itemId}/fixed/{priceTableId}', 'POST'] as const
}

export function usePostPricingPricesItemIdFixedPriceTableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  params2: Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPricingPricesItemIdFixedPriceTableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing
          .prices(params)
          .fixed(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePricingPricesItemIdFixedPriceTableIdKey() {
  return ['pricing', '/pricing/prices/{itemId}/fixed/{priceTableId}', 'DELETE'] as const
}

export function useDeletePricingPricesItemIdFixedPriceTableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.pricing.prices>[0],
  params2: Parameters<ReturnType<typeof client.pricing.prices>['fixed']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePricingPricesItemIdFixedPriceTableIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.pricing.prices>['fixed']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing
          .prices(params)
          .fixed(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPricingTablesKey() {
  return ['pricing', '/pricing/tables'] as const
}

export function useGetPricingTables<
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.tables.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pricing.tables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPricingTablesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPricingTables<
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.tables.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pricing.tables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPricingTablesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.pricing.tables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pricing.tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
