import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getChartQueryOptions(options?: Parameters<typeof client.chart.get>[0]) {
  return {
    queryKey: getChartQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chart.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChart<
  TData = Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
          ReturnType<typeof getChartQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChartQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chart.get({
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

export function usePostChart<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chart.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chart.post>[0]
            options?: Parameters<typeof client.chart.post>[1]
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
  const mutationDefaults = getPostChartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQrQueryKey(options?: Parameters<typeof client.qr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['qr', '/qr', keyArgs] as const
}

export function getQrQueryOptions(options?: Parameters<typeof client.qr.get>[0]) {
  return {
    queryKey: getQrQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.qr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQr<
  TData = Extract<Awaited<ReturnType<typeof client.qr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qr.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.qr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.qr.get>>, { error: null }>['data'],
          ReturnType<typeof getQrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.qr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQrQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.qr.get({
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

export function usePostQr<
  TError = Exclude<Awaited<ReturnType<typeof client.qr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.qr.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.qr.post>[0]
            options?: Parameters<typeof client.qr.post>[1]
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
  const mutationDefaults = getPostQrMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
