import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function getForecastQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.forecast.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.get>>['error'], null>,
>(options: Parameters<typeof client.forecast.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.forecast.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getForecastQueryKey>
  >({
    queryKey: getForecastQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.forecast.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectForecast<
  TData = Extract<Awaited<ReturnType<typeof client.forecast.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.forecast.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getForecastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.forecast.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getForecastQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getProtectionQueryKey(options: Parameters<typeof client.protection.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['protection', '/protection', keyArgs] as const
}

export function getProtectionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.protection.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.protection.get>>['error'], null>,
>(options: Parameters<typeof client.protection.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.protection.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProtectionQueryKey>
  >({
    queryKey: getProtectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.protection.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProtection<
  TData = Extract<Awaited<ReturnType<typeof client.protection.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.protection.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.protection.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.protection.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProtectionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUvQueryKey(options: Parameters<typeof client.uv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['uv', '/uv', keyArgs] as const
}

export function getUvQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.uv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uv.get>>['error'], null>,
>(options: Parameters<typeof client.uv.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.uv.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUvQueryKey>
  >({
    queryKey: getUvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.uv.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUv<
  TData = Extract<Awaited<ReturnType<typeof client.uv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uv.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.uv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.uv.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUvQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
