import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1OrdersQueryKey(options?: Parameters<typeof client.v1.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/orders', keyArgs] as const
}

export function getV1OrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.orders.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrdersQueryKey>
  >({
    queryKey: getV1OrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Orders<
  TData = Extract<Awaited<ReturnType<typeof client.v1.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.orders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1OrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1OrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1OrdersOrderIdQueryKey(params: Parameters<typeof client.v1.orders>[0]) {
  return ['v1', '/v1/orders/{orderId}', params] as const
}

export function getV1OrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.orders>[0],
  options?: Parameters<ReturnType<typeof client.v1.orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrdersOrderIdQueryKey>
  >({
    queryKey: getV1OrdersOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1OrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.orders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1OrdersOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1OrdersOrderIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
