import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getChartKey() {
  return ['chart'] as const
}

export function getQrKey() {
  return ['qr'] as const
}

export function getChartQueryKey(options?: Parameters<typeof client.chart.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart', keyArgs] as const
}

export function getChartQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.get>>['error'], null>,
>(options?: Parameters<typeof client.chart.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChartQueryKey>
  >({
    queryKey: getChartQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chart.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChart<
  TData = Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChartQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostChartMutationKey() {
  return ['chart', '/chart', 'POST'] as const
}

export function getPostChartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chart.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chart.post>[0]
      options?: Parameters<typeof client.chart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChart<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chart.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chart.post>[0]
            options?: Parameters<typeof client.chart.post>[1]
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
    const mutationDefaults = getPostChartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQrQueryKey(options?: Parameters<typeof client.qr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qr', '/qr', keyArgs] as const
}

export function getQrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.qr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qr.get>>['error'], null>,
>(options?: Parameters<typeof client.qr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.qr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQrQueryKey>
  >({
    queryKey: getQrQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.qr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQr<
  TData = Extract<Awaited<ReturnType<typeof client.qr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qr.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.qr.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getQrQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.qr.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQrQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostQrMutationKey() {
  return ['qr', '/qr', 'POST'] as const
}

export function getPostQrMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.qr.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.qr.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.qr.post>[0]; options?: Parameters<typeof client.qr.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostQrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.qr.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQr<
  TError = Exclude<Awaited<ReturnType<typeof client.qr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qr.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.qr.post>[0]
            options?: Parameters<typeof client.qr.post>[1]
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
    const mutationDefaults = getPostQrMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
