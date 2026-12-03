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

export function getV1CatalogsProductsQueryKey(
  options?: Parameters<typeof client.v1.catalogs.products.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/catalogs/products', keyArgs] as const
}

export function getV1CatalogsProductsQueryOptions(
  options?: Parameters<typeof client.v1.catalogs.products.get>[0],
) {
  return {
    queryKey: getV1CatalogsProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.catalogs.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CatalogsProducts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.catalogs.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.catalogs.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.catalogs.products.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.catalogs.products.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CatalogsProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.catalogs.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CatalogsProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.catalogs.products.get({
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

export function getPostV1CatalogsProductsMutationKey() {
  return ['v1', '/v1/catalogs/products', 'POST'] as const
}

export function getPostV1CatalogsProductsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.catalogs.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.catalogs.products.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.catalogs.products.post>[0]
      options?: Parameters<typeof client.v1.catalogs.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CatalogsProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.catalogs.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CatalogsProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.catalogs.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.catalogs.products.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.catalogs.products.post>[0]
            options?: Parameters<typeof client.v1.catalogs.products.post>[1]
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
  const mutationDefaults = getPostV1CatalogsProductsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CatalogsProductsProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.catalogs.products>[0]>,
) {
  return ['v1', '/v1/catalogs/products/{product_id}', toValue(params)] as const
}

export function getV1CatalogsProductsProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.catalogs.products>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.catalogs.products>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CatalogsProductsProductIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.catalogs
        .products(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CatalogsProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.catalogs.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CatalogsProductsProductIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.catalogs.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CatalogsProductsProductIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.catalogs
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1CatalogsProductsProductIdMutationKey() {
  return ['v1', '/v1/catalogs/products/{product_id}', 'PATCH'] as const
}

export function getPatchV1CatalogsProductsProductIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.catalogs.products>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.catalogs.products>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.catalogs.products>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1CatalogsProductsProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.catalogs
        .products(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1CatalogsProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.catalogs.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.catalogs.products>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.catalogs.products>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.catalogs.products>['patch']>[1]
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
  const mutationDefaults = getPatchV1CatalogsProductsProductIdMutationOptions<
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
