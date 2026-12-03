import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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
  params: Parameters<(typeof client)['get-full-pricing']['outbound']>[0],
  options: Parameters<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get-full-pricing', '/get-full-pricing/outbound/{type}', params, keyArgs] as const
}

export function getGetFullPricingOutboundTypeQueryOptions<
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
  params: Parameters<(typeof client)['get-full-pricing']['outbound']>[0],
  options: Parameters<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetFullPricingOutboundTypeQueryKey>
  >({
    queryKey: getGetFullPricingOutboundTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['get-full-pricing']
        .outbound(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGetFullPricingOutboundType<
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
  params: () => Parameters<(typeof client)['get-full-pricing']['outbound']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetFullPricingOutboundTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['get-full-pricing']['outbound']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGetFullPricingOutboundTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGetPrefixPricingOutboundTypeQueryKey(
  params: Parameters<(typeof client)['get-prefix-pricing']['outbound']>[0],
  options: Parameters<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get-prefix-pricing', '/get-prefix-pricing/outbound/{type}', params, keyArgs] as const
}

export function getGetPrefixPricingOutboundTypeQueryOptions<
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
  params: Parameters<(typeof client)['get-prefix-pricing']['outbound']>[0],
  options: Parameters<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetPrefixPricingOutboundTypeQueryKey>
  >({
    queryKey: getGetPrefixPricingOutboundTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['get-prefix-pricing']
        .outbound(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGetPrefixPricingOutboundType<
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
  params: () => Parameters<(typeof client)['get-prefix-pricing']['outbound']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetPrefixPricingOutboundTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['get-prefix-pricing']['outbound']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGetPrefixPricingOutboundTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGetPricingOutboundTypeQueryKey(
  params: Parameters<(typeof client)['get-pricing']['outbound']>[0],
  options: Parameters<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get-pricing', '/get-pricing/outbound/{type}', params, keyArgs] as const
}

export function getGetPricingOutboundTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['get-pricing']['outbound']>[0],
  options: Parameters<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetPricingOutboundTypeQueryKey>
  >({
    queryKey: getGetPricingOutboundTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['get-pricing']
        .outbound(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGetPricingOutboundType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['get-pricing']['outbound']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetPricingOutboundTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['get-pricing']['outbound']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGetPricingOutboundTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
