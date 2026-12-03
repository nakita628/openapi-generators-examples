import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1ResourceCatalogsSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['catalogs:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{resource}/catalogs:search', toValue(params), keyArgs] as const
}

export function getV1beta1ResourceCatalogsSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['catalogs:search']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ResourceCatalogsSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        ['catalogs:search'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1ResourceCatalogsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs:search']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs:search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ResourceCatalogsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['catalogs:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1ResourceCatalogsSearchQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          ['catalogs:search'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ResourceProductsSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['products:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{resource}/products:search', toValue(params), keyArgs] as const
}

export function getV1beta1ResourceProductsSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['products:search']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ResourceProductsSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        ['products:search'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1ResourceProductsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['products:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['products:search']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['products:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['products:search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ResourceProductsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['products:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1ResourceProductsSearchQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          ['products:search'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ResourceVersionsSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['versions:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{resource}/versions:search', toValue(params), keyArgs] as const
}

export function getV1beta1ResourceVersionsSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['versions:search']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ResourceVersionsSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        ['versions:search'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1ResourceVersionsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions:search']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['versions:search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ResourceVersionsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['versions:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1ResourceVersionsSearchQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          ['versions:search'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
