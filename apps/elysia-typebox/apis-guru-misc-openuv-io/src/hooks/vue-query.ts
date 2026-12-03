import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getForecastKey() {
  return ['forecast'] as const
}

export function getProtectionKey() {
  return ['protection'] as const
}

export function getUvKey() {
  return ['uv'] as const
}

export function getForecastQueryKey(options: Parameters<typeof client.forecast.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forecast', '/forecast', keyArgs] as const
}

export function getForecastQueryOptions(options: Parameters<typeof client.forecast.get>[0]) {
  return {
    queryKey: getForecastQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.forecast.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useForecast<
  TData = Extract<Awaited<ReturnType<typeof client.forecast.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.forecast.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.forecast.get>>, { error: null }>['data'],
          ReturnType<typeof getForecastQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.forecast.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getForecastQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.forecast.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProtectionQueryKey(options: Parameters<typeof client.protection.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['protection', '/protection', keyArgs] as const
}

export function getProtectionQueryOptions(options: Parameters<typeof client.protection.get>[0]) {
  return {
    queryKey: getProtectionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.protection.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProtection<
  TData = Extract<Awaited<ReturnType<typeof client.protection.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.protection.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.protection.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.protection.get>>, { error: null }>['data'],
          ReturnType<typeof getProtectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.protection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProtectionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.protection.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUvQueryKey(options: Parameters<typeof client.uv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['uv', '/uv', keyArgs] as const
}

export function getUvQueryOptions(options: Parameters<typeof client.uv.get>[0]) {
  return {
    queryKey: getUvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.uv.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUv<
  TData = Extract<Awaited<ReturnType<typeof client.uv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uv.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.uv.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.uv.get>>, { error: null }>['data'],
          ReturnType<typeof getUvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.uv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.uv.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
