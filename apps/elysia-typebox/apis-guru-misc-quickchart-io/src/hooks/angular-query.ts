import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectChart<
  TData = Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChartQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostChart<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chart.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.chart.post>[0]
          options?: Parameters<typeof client.chart.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectQr<
  TData = Extract<Awaited<ReturnType<typeof client.qr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.qr.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.qr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.qr.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQrQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostQr<
  TError = Exclude<Awaited<ReturnType<typeof client.qr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.qr.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.qr.post>[0]
          options?: Parameters<typeof client.qr.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQrMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
