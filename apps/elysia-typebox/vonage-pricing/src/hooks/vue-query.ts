import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getGetFullPricingKey() {
  return ['get-full-pricing'] as const
}

export function getGetPrefixPricingKey() {
  return ['get-prefix-pricing'] as const
}

export function getGetPricingKey() {
  return ['get-pricing'] as const
}

export function getGetFullPricingOutboundTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['get-full-pricing']['outbound']>[0]>,
  options: Parameters<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'get-full-pricing',
    '/get-full-pricing/outbound/{type}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGetFullPricingOutboundTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['get-full-pricing']['outbound']>[0]>,
  options: Parameters<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetFullPricingOutboundTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['get-full-pricing']
        .outbound(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGetFullPricingOutboundType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['get-full-pricing']['outbound']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetFullPricingOutboundTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGetFullPricingOutboundTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['get-full-pricing']
          .outbound(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetPrefixPricingOutboundTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['get-prefix-pricing']['outbound']>[0]>,
  options: Parameters<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'get-prefix-pricing',
    '/get-prefix-pricing/outbound/{type}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGetPrefixPricingOutboundTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['get-prefix-pricing']['outbound']>[0]>,
  options: Parameters<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetPrefixPricingOutboundTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['get-prefix-pricing']
        .outbound(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGetPrefixPricingOutboundType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['get-prefix-pricing']['outbound']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGetPrefixPricingOutboundTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGetPrefixPricingOutboundTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['get-prefix-pricing']
          .outbound(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetPricingOutboundTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['get-pricing']['outbound']>[0]>,
  options: Parameters<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get-pricing', '/get-pricing/outbound/{type}', toValue(params), keyArgs] as const
}

export function getGetPricingOutboundTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['get-pricing']['outbound']>[0]>,
  options: Parameters<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetPricingOutboundTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['get-pricing']
        .outbound(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGetPricingOutboundType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['get-pricing']['outbound']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetPricingOutboundTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGetPricingOutboundTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['get-pricing']
          .outbound(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
