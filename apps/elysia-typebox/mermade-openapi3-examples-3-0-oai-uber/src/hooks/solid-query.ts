import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getEstimatesKey() {
  return ['estimates'] as const
}

export function getHistoryKey() {
  return ['history'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getProductsQueryKey(options: Parameters<typeof client.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products', keyArgs] as const
}

export function getProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(options: Parameters<typeof client.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsQueryKey>
  >({
    queryKey: getProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProductsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.products.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProductsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEstimatesPriceQueryKey(
  options: Parameters<typeof client.estimates.price.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['estimates', '/estimates/price', keyArgs] as const
}

export function getEstimatesPriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.estimates.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.estimates.price.get>>['error'], null>,
>(options: Parameters<typeof client.estimates.price.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.estimates.price.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEstimatesPriceQueryKey>
  >({
    queryKey: getEstimatesPriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.estimates.price.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEstimatesPrice<
  TData = Extract<Awaited<ReturnType<typeof client.estimates.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.estimates.price.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.estimates.price.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEstimatesPriceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.estimates.price.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEstimatesPriceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEstimatesTimeQueryKey(options: Parameters<typeof client.estimates.time.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['estimates', '/estimates/time', keyArgs] as const
}

export function getEstimatesTimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.estimates.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.estimates.time.get>>['error'], null>,
>(options: Parameters<typeof client.estimates.time.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.estimates.time.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEstimatesTimeQueryKey>
  >({
    queryKey: getEstimatesTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.estimates.time.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEstimatesTime<
  TData = Extract<Awaited<ReturnType<typeof client.estimates.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.estimates.time.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.estimates.time.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEstimatesTimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.estimates.time.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEstimatesTimeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHistoryQueryKey(options?: Parameters<typeof client.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history', keyArgs] as const
}

export function getHistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(options?: Parameters<typeof client.history.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryQueryKey>
  >({
    queryKey: getHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHistory<
  TData = Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
