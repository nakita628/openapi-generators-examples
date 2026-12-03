import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1CatalogsProductsKey(
  options?: Parameters<typeof client.v1.catalogs.products.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/catalogs/products', keyArgs] as const
}

export function useGetV1CatalogsProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.catalogs.products.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.catalogs.products.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.catalogs.products.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CatalogsProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.catalogs.products.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.catalogs.products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CatalogsProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.catalogs.products.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.catalogs.products.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.catalogs.products.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CatalogsProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.catalogs.products.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.catalogs.products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CatalogsProductsKey() {
  return ['v1', '/v1/catalogs/products', 'POST'] as const
}

export function usePostV1CatalogsProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.catalogs.products.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.catalogs.products.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.catalogs.products.post>[0]
      options?: Parameters<typeof client.v1.catalogs.products.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CatalogsProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.catalogs.products.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.catalogs.products.post>[0]
        options?: Parameters<typeof client.v1.catalogs.products.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.catalogs.products.post>[0]
            options?: Parameters<typeof client.v1.catalogs.products.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.catalogs.products.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CatalogsProductsProductIdKey(
  params: Parameters<typeof client.v1.catalogs.products>[0],
) {
  return ['v1', '/v1/catalogs/products/{product_id}', params] as const
}

export function useGetV1CatalogsProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.catalogs.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.catalogs.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CatalogsProductsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.catalogs.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CatalogsProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.catalogs.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.catalogs.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CatalogsProductsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.catalogs.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1CatalogsProductsProductIdKey() {
  return ['v1', '/v1/catalogs/products/{product_id}', 'PATCH'] as const
}

export function usePatchV1CatalogsProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.catalogs.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.catalogs.products>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.catalogs.products>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1CatalogsProductsProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.catalogs.products>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.catalogs.products>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.catalogs.products>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.catalogs.products>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.catalogs
          .products(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
